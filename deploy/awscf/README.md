# AWS CloudFront + S3 배포 시행령

상위 법령 `.kiro/steering/deploy.md`에 따른 AWS CloudFront + S3 배포 프로바이더 시행령입니다.

## 아키텍처

```
[S3 Bucket] ← 정적 파일 업로드
     ↑
[CloudFront Distribution] ← CDN, HTTPS
     ↑
[사용자 브라우저]
```

## 인스턴스 설정

`instances/<name>/config.toml` 형식:

```toml
[aws]
profile = "default"           # AWS CLI 프로파일 이름
region = "ap-northeast-2"     # S3 버킷 리전

[s3]
bucket = "my-slide-decks"     # S3 버킷 이름
prefix = ""                   # 버킷 내 경로 접두사 (선택, 기본 "")

[cloudfront]
distribution_id = "E1234567890ABC"  # CloudFront 배포 ID
domain = "slides.example.com"       # 접근 도메인 (CF 도메인 또는 커스텀 도메인)
```

## 배포 프로세스

1. 덱 디렉토리에서 배포 아티팩트를 임시 디렉토리에 조립
   - viewer.html → `<deck-name>/index.html` (경로 리라이트 적용)
   - slide-*.html → `<deck-name>/slides/` (에셋 경로 리라이트)
   - assets/* → `<deck-name>/assets/`
   - shared/animations/index.css → `<deck-name>/shared/animations/index.css`
2. `aws s3 sync`로 S3에 업로드
3. 스테이징에 조립된 실제 파일 경로만 개별 무효화 (와일드카드 금지)
4. endpoint URL 출력

## 캐시 무효화

상위 법령의 캐시 무효화 원칙에 따라, 와일드카드(`/*`)를 사용하지 않습니다.

- 스테이징 디렉토리의 파일 목록을 `find`로 수집
- 각 파일의 S3 키를 CloudFront 경로로 변환하여 개별 무효화
- 예: `/<deck-name>/index.html`, `/<deck-name>/slides/slide-01.html`, `/<deck-name>/assets/image1.png` 등

## 경로 리라이트 규칙

| 원본 경로 | 배포 후 경로 | 적용 대상 |
|----------|------------|----------|
| `./assets/` | `../assets/` | slide-*.html 내 이미지/동영상 참조 |
| `../../shared/animations/index.css` | `../shared/animations/index.css` | slide-*.html 내 CSS 참조 |
| `slide-XX.html` (viewer 내 iframe src) | `slides/slide-XX.html` | viewer.html → index.html |

## viewer.html 리라이트

viewer.html의 iframe srcdoc 또는 src 속성에서 슬라이드를 참조하는 경우:
- srcdoc 방식: 각 슬라이드 HTML이 인라인되어 있으므로 에셋 경로만 리라이트. srcdoc 속성 안에서는 `"` 가 `&quot;`로 이스케이프되어 있으므로, sed 패턴에서 `"` 와 `&quot;` 양쪽 모두 매칭해야 함
- src 방식: `slide-XX.html` → `slides/slide-XX.html`

## S3 업로드 시 Content-Type 매핑

| 확장자 | Content-Type |
|--------|-------------|
| `.html` | `text/html; charset=utf-8` |
| `.css` | `text/css` |
| `.js` | `application/javascript` |
| `.svg` | `image/svg+xml` |
| `.png` | `image/png` |
| `.jpeg`, `.jpg` | `image/jpeg` |
| `.mp4` | `video/mp4` |
| `.json` | `application/json` |

## 명령어

```bash
# 배포 실행
./deploy/awscf/deploy.sh <deck-name> <instance-name>

# 예시
./deploy/awscf/deploy.sh kiro-fcd-korean prod
```

## 인스턴스가 없는 경우

인스턴스가 한 개도 없으면:
1. 사용자에게 S3 버킷 이름, CloudFront 배포 ID, AWS 프로파일, 도메인을 질문
2. `instances/<name>/config.toml` 생성
3. 배포 진행

## 신규 인프라 프로비저닝

기존 S3/CF가 없어서 새로 만들어야 하는 경우:

1. S3 버킷 생성 (리전 지정)
2. 퍼블릭 액세스 완전 차단 (`put-public-access-block` — Block/Ignore/Restrict 모두 true)
3. CloudFront OAC 생성 (`sigv4`, `always`)
4. CloudFront 배포 생성 (OAC 연결, `redirect-to-https`, `DefaultRootObject: index.html`)
5. S3 버킷 정책 설정 — CF 서비스 프린시펄 + 해당 배포 ARN 조건으로 `s3:GetObject`만 허용
6. `instances/<name>/config.toml` 생성

S3 버킷은 절대 퍼블릭에 공개하지 않으며, CloudFront OAC를 통해서만 접근을 허용합니다.

## SNS 공유 메타태그 (Open Graph)

상위 법령 `.kiro/steering/deploy.md`의 OG 규약에 따라, awscf 프로바이더는 다음 방식으로 구현합니다:

- 썸네일: Playwright로 slide-01.html을 1200×630px 스크린샷 → `assets/og-thumbnail.png`
- 메타데이터 소스: `deck.json`의 `name` (og:title), `description` 필드가 있으면 og:description으로 사용
- 삽입 위치: 스테이징 단계에서 index.html의 `</head>` 앞에 OG 메타태그 삽입
- 썸네일 URL: `https://<domain>/<deck-name>/assets/og-thumbnail.png`

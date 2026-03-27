---
inclusion: manual
---

# 배포 법령 (Deployment Protocol)

덱을 외부에 배포할 때 에이전트가 따라야 하는 상위 프로토콜입니다.

## 배포 대상

`decks/<deck-name>/` 디렉토리의 정적 슬라이드 덱을 웹에서 접근 가능한 형태로 배포합니다.

## 배포 아티팩트 구성

하나의 덱은 다음 파일들로 구성됩니다:

| 파일 | 역할 |
|------|------|
| `viewer.html` | 슬라이드 뷰어 (진입점). `build-viewer.js`로 생성된 srcdoc 인라인 방식 또는 배포 스크립트가 자동 생성하는 src 방식 |
| `slide-*.html` | 개별 슬라이드 HTML |
| `assets/*` | 이미지, SVG, 패턴, 동영상 등 |
| `../../shared/animations/index.css` | 공용 애니메이션 (배포 시 인라인 또는 동봉) |

## 배포 프로바이더

`deploy/` 디렉토리에 프로바이더별 하위 시행령이 위치합니다.

```
deploy/
└── <provider>/           프로바이더별 디렉토리 (예: awscf)
    ├── README.md         시행령 문서
    ├── deploy.sh         배포 스크립트 (bash + aws cli)
    └── instances/        배포 인스턴스 목록
        └── <name>/       인스턴스별 디렉토리
            └── config.toml  인스턴스 설정
```

## 인스턴스 규약

- 각 인스턴스는 `deploy/<provider>/instances/<name>/config.toml`로 정의
- 인스턴스가 한 개도 없으면 에이전트는 사용자에게 인스턴스 생성을 안내하고, 필요한 정보를 수집하여 config.toml을 생성해야 함
- config.toml의 필수 필드는 프로바이더별 시행령에서 정의
- S3 등 오리진 스토리지는 퍼블릭 접근을 차단하고, CDN(OAC 등)을 통해서만 접근 허용

## 배포 시 오브젝트 구조

덱은 다음 경로 패턴으로 배포됩니다:

```
/<deck-name>/
├── index.html            viewer.html의 복사본 (진입점)
├── slides/
│   ├── slide-01.html
│   ├── slide-02.html
│   └── ...
├── assets/
│   ├── *.png, *.svg, *.jpeg
│   └── *.mp4
└── shared/
    └── animations/
        └── index.css
```

- `index.html`이 진입점이며, iframe으로 `slides/slide-XX.html`을 로드
- viewer.html이 srcdoc 인라인 방식(build-viewer.js 생성)인 경우: 에셋 경로만 리라이트하여 index.html로 복사
- viewer.html이 없는 경우: 배포 스크립트가 src 방식의 간이 뷰어를 자동 생성
- 각 슬라이드 HTML 내의 `./assets/` 참조는 `../assets/`로 리라이트
- `../../shared/animations/index.css` 참조는 `../shared/animations/index.css`로 리라이트
- 동영상(mp4)은 `assets/` 하위에 포함

## 캐시 무효화 원칙

CDN 캐시 무효화 시 와일드카드(`/*`, `/<deck>/*`)를 사용하지 않습니다.
실제 배포(업로드)한 파일 경로만 개별적으로 무효화합니다.

- 스테이징 디렉토리에 조립된 파일 목록을 기준으로 무효화 경로를 생성
- 와일드카드 무효화는 불필요한 캐시 퍼지와 추가 비용을 유발하므로 금지
- 구체적인 무효화 경로 생성 방식은 각 프로바이더 시행령에서 정의

## 배포 완료 시 출력

배포가 완료되면 반드시 접근 가능한 endpoint URL을 출력합니다:

```
✅ 배포 완료
   덱: <deck-name>
   URL: https://<domain>/<deck-name>/index.html
```

## SNS 공유 메타태그 (Open Graph)

배포 시 index.html의 `<head>`에 Open Graph / Twitter Card 메타태그를 삽입하여, SNS에서 URL을 공유할 때 썸네일과 설명이 표시되도록 합니다.

### 필수 메타태그

```html
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://<domain>/<deck-name>/assets/og-thumbnail.png">
<meta property="og:url" content="https://<domain>/<deck-name>/index.html">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```

### 프로바이더 구현 규약

- 썸네일 이미지 생성 방법(Playwright 스크린샷, 수동 지정 등)은 각 프로바이더 시행령에서 결정
- 메타데이터 소스(deck.json, slide-outline.md, 하드코딩 등)는 각 프로바이더가 자율 선택
- 썸네일 권장 크기: 1200×630px (OG 표준)
- 썸네일은 배포 에셋(`assets/og-thumbnail.png`)으로 함께 업로드

## 현재 지원 프로바이더

| 프로바이더 | 디렉토리 | 설명 |
|-----------|---------|------|
| AWS CloudFront + S3 | `deploy/awscf/` | S3 정적 호스팅 + CloudFront CDN |

---
inclusion: manual
---

# 배포 법령 (Deployment Protocol)

덱을 외부에 배포할 때 에이전트가 따라야 하는 상위 프로토콜입니다.

## 배포 대상

`decks/<deck-name>/viewer.html` — Shadow DOM 기반 단일 파일 뷰어.
모든 에셋(이미지, CSS)이 인라인되어 있으므로 이 파일 하나가 배포 아티팩트입니다.

## 배포 아티팩트

| 파일 | 역할 |
|------|------|
| `viewer.html` → `index.html` | Shadow DOM 뷰어 (진입점, 모든 에셋 인라인) |
| `assets/og-thumbnail.png` | OG 썸네일 (SNS 공유용, 선택) |

> 프로바이더는 호환성 또는 폴백 목적으로 개별 슬라이드(`slide-*.html`)와 에셋을 추가 배포할 수 있습니다.
> 이 경우의 배포 구조와 경로 리라이트 규칙은 각 프로바이더 시행령에서 정의합니다.

## 배포 구조

```
/<deck-name>/
├── index.html              viewer.html + OG 메타태그
└── assets/
    └── og-thumbnail.png    OG 썸네일 (1200×630px)
```

## 배포 절차

1. `build-viewer.js --mode shadow`로 viewer.html 생성
2. OG 썸네일 생성 (Playwright 스크린샷 또는 `remotion still`)
3. viewer.html에 OG 메타태그 삽입 → index.html
4. S3 업로드 (index.html + og-thumbnail.png)
5. CloudFront 캐시 무효화 (2개 파일만)
6. URL 출력

## 배포 프로바이더

```
deploy/
└── <provider>/
    ├── README.md         시행령 문서
    ├── deploy.sh         배포 스크립트
    └── instances/
        └── <name>/
            └── config.toml
```

## 인스턴스 규약

- `deploy/<provider>/instances/<name>/config.toml`로 정의
- S3 오리진은 퍼블릭 접근 차단, CDN(OAC)을 통해서만 접근

## 캐시 무효화

와일드카드 금지. 무효화 대상:
- `/<deck-name>/index.html`
- `/<deck-name>/assets/og-thumbnail.png` (있는 경우)

## 배포 완료 시 출력

```
✅ 배포 완료
   덱: <deck-name>
   URL: https://<domain>/<deck-name>/index.html
```

## OG 메타태그

```html
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://<domain>/<deck-name>/assets/og-thumbnail.png">
<meta property="og:url" content="https://<domain>/<deck-name>/index.html">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```

## 현재 지원 프로바이더

| 프로바이더 | 디렉토리 | 설명 |
|-----------|---------|------|
| AWS CloudFront + S3 | `deploy/awscf/` | S3 + CloudFront CDN |

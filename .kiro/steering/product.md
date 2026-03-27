# 프로젝트 개요

## 왜 HTML 장표인가

프레젠테이션은 오랫동안 닫힌 바이너리 포맷(PPTX, KEY)에 갇혀 있었습니다.
HTML/CSS는 이 모든 제약에서 자유롭습니다.

- 텍스트 기반 → Git 버전 관리, diff
- 브라우저만 있으면 어디서든 열림, URL 하나로 공유
- CSS 애니메이션, 그라디언트, clip-path 등 PPT 불가능한 동적 표현
- AI 에이전트가 직접 읽고 쓸 수 있는 유일한 프레젠테이션 포맷
- S3+CDN 배포 → 전 세계 밀리초 로딩
- PDF, PPTX, 영상으로 역변환 가능

---

## 제품 정체성

이 워크스페이스는 Kiro 에이전트와 사람이 함께 프레젠테이션을 만들고, 검증하고, 배포하는 e2e 파이프라인입니다.

### 지원 워크플로우

| # | 워크플로우 | 관련 법령 |
|---|-----------|----------|
| 1 | HTML 기반 프레젠테이션 덱 제작 (Kiro 에이전트) | `agents.md` |
| 2 | 프레젠테이션 PDF/PPTX 내보내기 | `tech.md` (주요 명령어) |
| 3 | 프레젠테이션 콘텐츠 편집 (Kiro 에이전트) | `agents.md` |
| 4 | 프레젠테이션 영상 제작/편집 (Remotion) | `remotion-video.md` |
| 5 | 프레젠테이션 웹 배포 (OpenGraph 지원) | `deploy.md` |

### e2e 파이프라인

```
Kiro 에이전트
  ↓ slide-*.html 작성 (HTML/CSS가 소스 오브 트루스)
  ↓ build-viewer.js --mode shadow (Shadow DOM 뷰어 빌드)
  ↓ viewer.html (단일 파일, 에셋 인라인, CSS 애니메이션 네이티브)
  ↓ deploy.sh (S3+CloudFront 배포)
  → https://<domain>/<deck>/index.html
```

### 출력 포맷

| 포맷 | 도구 | 용도 |
|------|------|------|
| viewer.html (Shadow DOM) | build-viewer.js | 발표, 공유, 배포 |
| PDF | Playwright 캡처 | 인쇄, 오프라인 |
| PPTX | Playwright + pptxgenjs | 레거시 호환 |
| MP4 | Remotion | 영상 콘텐츠 (로컬 전용) |

## 핵심 구성 요소

### 슬라이드 HTML (소스 오브 트루스)

Kiro가 직접 작성하는 `slide-*.html` 파일. 각 슬라이드는 독립적인 HTML 문서이며, CSS 애니메이션과 인라인 스타일로 디자인됩니다.

### Shadow DOM 뷰어

`build-viewer.js --mode shadow`로 생성되는 단일 HTML 파일.
- Shadow DOM으로 슬라이드 CSS 격리
- 이미지 base64 인라인 (자기 완결적)
- CSS 애니메이션 네이티브 동작 (iframe 없음)
- 슬라이드 전환 시 clone-replace로 애니메이션 리트리거
- deploy.sh와 100% 호환 (단일 파일 업로드)

> iframe srcdoc 방식은 sunset 되었습니다. `--mode shadow`가 기본입니다.

### Remotion (영상 출력 vertical)

> ⚠️ `remotion/` 디렉토리는 `.gitignore` 처리되어 있습니다. 로컬 전용 파이프라인이며, git clone 후 별도 설정이 필요합니다.

프레젠테이션 영상(MP4) 생성 전용. 상위 법령: `remotion-video.md`
- Remotion Studio로 프레임 단위 편집
- 발표 녹화본, 소셜 미디어 클립 등
- 장표 뷰어와는 별개 파이프라인

### 빌드 스크립트 (scripts/)

레거시 서브모듈은 제거되었습니다. 핵심 스크립트는 `scripts/` 디렉토리에 존재합니다:
- `build-viewer.js` — viewer.html 빌드 (Shadow DOM 모드)
- `validate-slides.js` — Playwright 기반 슬라이드 검증
- `deck2pdf.js` — 간이 PDF 내보내기 (Playwright + pdf-lib)
- `deck2pptx.js` — 간이 PPTX 변환 (Playwright + pptxgenjs)
- `html2pdf.js` — 고급 PDF 내보내기 (해상도 프리셋, 프레임 감지)
- `html2pptx.js` — 고급 PPTX 내보내기 (해상도 프리셋, 프레임 감지)

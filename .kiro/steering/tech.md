# 기술 스택 (slides-grab)

## 런타임 및 언어
- Node.js >= 18
- JavaScript (ES Modules, `import/export`). TypeScript 사용하지 않음
- `.cjs` 확장자는 CommonJS 호환이 필요한 경우에만 사용
- 타입 힌트가 필요하면 JSDoc 사용

## 주요 의존성
- `commander` — CLI 프레임워크
- `express` — 에디터 서버
- `playwright` (Chromium) — 브라우저 자동화, 슬라이드 검증, PDF 캡처
- `pptxgenjs` — PowerPoint 생성
- `sharp` — 이미지 처리 (CSS 그라디언트 래스터화 등)
- `pdf-lib` — PDF 조작
- `tldraw`, `react`, `react-dom` — tldraw 다이어그램 렌더링

## 테스트
- Node.js 내장 테스트 러너 (`node:test`, `node:assert/strict`)
- 외부 테스트 프레임워크 없음 (Jest, Vitest 등 미사용)
- Playwright를 사용하는 E2E 테스트 별도 존재

## 주요 명령어

```bash
# 단위 + 통합 테스트
npm test

# E2E 테스트 (에디터 UI, 동시성)
npm run test:e2e

# 슬라이드 검증
npm run validate -- --slides-dir <path>

# PPTX 변환 (실험적)
npm run html2pptx -- --slides-dir <path>

# 개발 환경 설정
npm ci
npx playwright install chromium
```

## 환경 변수
- `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` — API 키 (절대 하드코딩 금지)
- `PPT_AGENT_PACKAGE_ROOT` — 패키지 루트 경로 (CLI가 자동 설정)
- `PPT_AGENT_SLIDES_DIR` — 슬라이드 디렉토리 기본값 오버라이드

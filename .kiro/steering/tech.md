# 기술 스택

## 런타임 및 언어
- Node.js >= 18
- JavaScript (ES Modules, `import/export`). TypeScript 사용하지 않음
- `.cjs` 확장자는 CommonJS 호환이 필요한 경우에만 사용
- 타입 힌트가 필요하면 JSDoc 사용

## 주요 의존성

### 슬라이드 빌드 (scripts/)
- `playwright` (Chromium) — 슬라이드 검증, PDF 캡처, OG 썸네일
- `pptxgenjs` — PowerPoint 생성
- `sharp` — 이미지 처리
- `pdf-lib` — PDF 조작

### 영상 출력 (remotion/)

> ⚠️ `remotion/` 디렉토리는 `.gitignore` 처리되어 있습니다. 로컬 전용이며, git clone 후 별도 설정이 필요합니다.

- `remotion` 4.0.x — 프레임 기반 영상 프레임워크
- `@remotion/cli` — Studio, render, still
- `react` 18, `react-dom` 18
- TypeScript (remotion 워크스페이스만)

### CLI (cli/)
- `commander` — CLI 프레임워크
- `express` — 프리뷰 서버

## 테스트
- Node.js 내장 테스트 러너 (`node:test`, `node:assert/strict`)
- Playwright E2E 테스트

## 주요 명령어

```bash
# viewer.html 빌드 (Shadow DOM)
node scripts/build-viewer.js --slides-dir decks/<name> --mode shadow

# 슬라이드 검증
npm run validate -- --slides-dir <path>

# PDF 내보내기
npm run deck:export -- <name> --format pdf

# Remotion Studio
npx remotion studio remotion/src/index.ts --public-dir=remotion/public

# MP4 렌더링
npx remotion render remotion/src/index.ts SlideDeck out/deck.mp4 --public-dir=remotion/public

# 타입 체크 (remotion만)
npx tsc --noEmit --project remotion/tsconfig.json

# 환경 설정
npm ci
npx playwright install chromium
```

## 환경 변수
- `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` — API 키 (절대 하드코딩 금지)
- `PPT_AGENT_PACKAGE_ROOT` — 패키지 루트 경로 (CLI가 자동 설정)
- `PPT_AGENT_SLIDES_DIR` — 슬라이드 디렉토리 기본값 오버라이드

## 알려진 이슈
- `@types/react` 버전 충돌: 루트 `@19` vs remotion `@18` → remotion `tsconfig.json`의 `paths`로 해결
- Remotion `staticFile()`: 모노레포 루트 실행 시 `--public-dir=remotion/public` 필수

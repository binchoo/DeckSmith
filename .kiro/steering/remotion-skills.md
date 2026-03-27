---
inclusion: auto
description: when making Remotion project for a dynamic presentation
---

# Remotion 프로젝트 스킬 가이드

Remotion 프로젝트 작업 시 참고할 스킬(skill) 및 커맨드(command) 모음입니다.

---

## Skills

### 1. CLI 옵션 추가 (add-cli-option)

하드코딩된 CLI 플래그를 `AnyRemotionOption`으로 변환하거나 새 옵션을 추가하는 절차:

1. `packages/renderer/src/options/<name>.tsx`에 옵션 정의 생성
   - `cliFlag`, `description`, `ssrName`, `type`, `getValue`, `setConfig` 포함
2. `packages/renderer/src/options/index.tsx`의 `allOptions`에 등록
3. `packages/cli/src/parsed-cli.ts`에 CLI 플래그 등록 (boolean이면 `BooleanFlags` 배열에 추가)
4. `packages/cli/src/parse-command-line.ts`의 `CommandLineOptions` 타입에 추가
5. 사용처에서 `myFlagOption.getValue({commandLine: parsedCli}).value`로 값 읽기
6. `packages/cli/src/config/index.ts`에 Config setter 추가
7. 문서 업데이트 필수: CLI 페이지에 `<Options id="my-flag" />`, `config.mdx`에 섹션 추가
8. 빌드: `cd packages/renderer && bun run make && cd packages/cli && bun run make`

참조 파일: `packages/renderer/src/options/ask-ai.tsx` (좋은 예시)

### 2. Expert 추가 (add-expert)

Remotion experts 페이지에 새 전문가 추가:

1. 사진을 `packages/docs/static/img/freelancers/`와 `packages/promo-pages/public/img/freelancers/`에 추가 (정사각형 PNG)
2. `packages/promo-pages/src/components/experts/experts-data.tsx`의 `experts` 배열 끝에 엔트리 추가
3. `packages/docs`에서 `bun render-cards` 실행

### 3. 새 패키지 추가 (add-new-package)

1. `packages/<name>/` 생성: `package.json`, `tsconfig.json`, `src/index.ts`, `bundle.ts`, `eslint.config.mjs`, `.npmignore`, `README.md`
   - `@remotion/light-leaks`를 템플릿으로 사용
   - `"type": "module"`, ES2020 모듈, ES2022 타겟
2. 모노레포 등록: 루트 `tsconfig.json`, `list-of-remotion-packages.ts` (cli, create-video), `studio-shared/package-info.ts`
3. 문서: `packages/docs/docs/<name>/` (index.mdx, table-of-contents.tsx, 개별 API 페이지), sidebars.ts, api.tsx
4. 예제: `packages/example/`에 사용 예시 추가
5. `bun i` → `cd packages/<name> && bun run make`

패턴: `"workspace:*"` (내부 의존성), `"catalog:"` (공유 외부 의존성)

### 4. 효과음 추가 (add-sfx)

1. `remotion.media` 저장소에 WAV 파일 추가 (CC0, -3dB 정규화)
2. `packages/sfx/src/index.ts`에 export 추가
3. `packages/docs/docs/sfx/<name>.mdx` 문서 페이지 생성
4. `sidebars.ts`와 `table-of-contents.tsx`에 등록
5. `packages/skills/skills/remotion/rules/sfx.md` 업데이트
6. `cd packages/sfx && bun run make`

### 5. 문서 데모 추가 (docs-demo)

1. `packages/docs/components/demos/`에 React 컴포넌트 생성
2. `types.ts`에 `DemoType` 객체 등록 (id, comp, 크기, fps, duration, options)
3. `index.tsx`의 `demos` 배열에 추가
4. MDX에서 `<Demo type="your-id" />` 사용

옵션 타입: `numeric` (슬라이더), `boolean` (체크박스), `enum` (드롭다운), `string` (텍스트)

### 6. 문서 작성 (writing-docs)

문서 위치: `packages/docs/docs/*.mdx`

핵심 규칙:
- 간결하게 작성, 개발자는 읽기 싫어함
- "you"로 지칭, "we" 사용 금지
- "simply", "just" 사용 금지
- 감정 표현 제거 ("Great! Let's move on..." 등)
- API당 하나의 페이지
- 공개 API만 문서화

코드 스니펫: `twoslash`로 타입 체크, `// ---cut---`으로 import 숨기기, `title` 속성 추가

특수 컴포넌트: `<Step>`, `<ExperimentalBadge>`, `<Demo>`, `<AvailableFrom>`, `<CompatibilityTable>`, `<Options>`

선택적 파라미터: 제목에 `?` 추가, `_optional_` 텍스트 사용 금지

빌드 검증: `bun run build-docs`, 프리뷰 카드: `cd packages/docs && bun render-cards.ts`

### 7. 비디오 리포트 (video-report)

사용자가 동작하지 않는 비디오를 보고할 때:
1. URL을 다운로드하여 `packages/example/src/NewVideo.tsx`의 `src`에 설정
2. `packages/example`에서 `bunx remotion render NewVideo --log=verbose` 실행

### 8. 웹 렌더러 테스트 (web-renderer-test)

1. `packages/web-renderer/src/test/fixtures/`에 픽스처 생성
2. `packages/web-renderer/src/test/Root.tsx`에 픽스처 등록 (프리뷰용)
3. `packages/web-renderer/src/test/`에 테스트 파일 생성
4. `bunx vitest src/test/video.test.tsx`로 실행
5. `packages/docs/docs/client-side-rendering/limitations.mdx` 업데이트

---

## Commands

### PR 생성 (make-pr)
- main 브랜치가 아닌지 확인, 필요시 브랜치 생성
- 영향받는 패키지에 `bunx oxfmt src --write` 실행
- 커밋 형식: `` `[package-name]`: [commit-message] `` (package.json에서 이름 확인)
- `gh` CLI로 PR 생성, 동일 형식의 제목 사용

### 버그 추가 (add-bug)
- `packages/bugs/api/[v].ts`의 `bugs` 배열 맨 위에 새 엔트리 추가
- 형식: `{ title, description, link, versions }`
- description에 업그레이드 안내 포함

### 체크아웃 (checkout)
- 지정된 브랜치 체크아웃 후 `bun i && bun run build`

### 포매팅 (formatting)
- `bun run stylecheck`를 exit code 0이 될 때까지 실행
- lambda-go 에러는 무시

### 릴리스 (release)
- turbo 프로세스 종료 → npm 로그인 → 토큰 생성 → `bun i` → `bun run build` → 버전 설정 → Lambda 테스트 → 릴리스 → 체인지로그 생성
- 1Password로 NPM 인증 정보 관리

### GitHub Stars 업데이트 (update-stars)
- GitHub 별 수 확인 (1000 단위 내림)
- `CommunityStatsItems.tsx`와 `GitHubButton.tsx` 업데이트

### caniuse 업그레이드 (upgrade-caniuse)
- `package.json` overrides의 `caniuse-lite` 최신 버전으로 업데이트
- `bun i` → 커밋 & 푸시

### Mediabunny 업그레이드 (upgrade-mediabunny)
- 최신 버전 확인 → 루트 `package.json` catalog 업데이트
- `@mediabunny/mp3-encoder`, `@mediabunny/ac3`도 동일 버전으로
- `packages/template-*/package.json` 수동 업데이트 (명시적 버전 사용)
- `packages/cli/src/extra-packages.ts`, `packages/studio-shared/src/package-info.ts` 업데이트
- `packages/docs/docs/mediabunny/version.mdx` 호환성 테이블 업데이트
- `bun i`

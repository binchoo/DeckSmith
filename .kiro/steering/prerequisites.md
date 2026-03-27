# 전제 조건 (Prerequisites)

이 워크스페이스가 정상 작동하기 위해 호스트 머신에 사전 설치되어야 하는 도구와 환경입니다.
에이전트는 이 목록을 기준으로 환경 검증을 수행하고, 누락된 항목이 있으면 사용자에게 안내합니다.

## 계층 구조

```
┌─────────────────────────────────────────────┐
│  Layer 0: OS + Shell                        │
│  macOS / Linux, bash                        │
├─────────────────────────────────────────────┤
│  Layer 1: 런타임 + 패키지 매니저             │
│  Node.js >= 18, npm, npx, Git               │
├─────────────────────────────────────────────┤
│  Layer 2: 브라우저 자동화                    │
│  Playwright Chromium                        │
├─────────────────────────────────────────────┤
│  Layer 3: 클라우드 CLI (배포 시)             │
│  AWS CLI v2, 유효한 AWS 프로파일             │
├─────────────────────────────────────────────┤
│  Layer 4: AI 에이전트 (제작 시)              │
│  Kiro 또는 호환 에이전트 IDE                 │
│  LLM API 키 (선택)                          │
└─────────────────────────────────────────────┘
```

## Layer 0: OS + Shell

| 항목 | 요구 사항 | 비고 |
|------|----------|------|
| OS | macOS 또는 Linux | Windows WSL2도 가능 |
| Shell | bash | deploy.sh 등 스크립트가 bash 전제 |

## Layer 1: 런타임 + 패키지 매니저

| 항목 | 최소 버전 | 확인 명령 | 비고 |
|------|----------|----------|------|
| Node.js | >= 18 | `node -v` | ES Modules, `node:test` 내장 테스트 러너 사용 |
| npm | >= 9 | `npm -v` | workspaces 지원 필요 |
| npx | (npm 동봉) | `npx -v` | Playwright, Remotion CLI 실행에 사용 |
| Git | >= 2.x | `git --version` | 버전 관리, 클론 |

### 초기 설정

```bash
git clone <repo-url> decksmith
cd decksmith
npm ci                    # 루트 + workspaces 의존성 설치
```

## Layer 2: 브라우저 자동화

| 항목 | 설치 명령 | 용도 |
|------|----------|------|
| Playwright Chromium | `npx playwright install chromium` | 슬라이드 검증, PDF 캡처, OG 썸네일 생성 |

- `npm ci` 후 반드시 별도 실행 필요 (Chromium 바이너리는 npm 패키지에 포함되지 않음)
- CI 환경에서는 `npx playwright install --with-deps chromium`으로 시스템 의존성까지 설치

## Layer 3: 클라우드 CLI (배포 시)

배포(`deploy/awscf/deploy.sh`)를 실행하려면 추가로 필요합니다.

| 항목 | 최소 버전 | 확인 명령 | 비고 |
|------|----------|----------|------|
| AWS CLI | v2 | `aws --version` | S3 sync, CloudFront invalidation |
| AWS 프로파일 | — | `aws sts get-caller-identity --profile <name>` | config.toml의 `profile` 값과 일치해야 함 |

- 배포하지 않고 슬라이드 제작/프리뷰만 하는 경우에는 불필요

## Layer 4: AI 에이전트 (제작 시)

에이전트가 슬라이드를 자동 생성하려면 필요합니다.

| 항목 | 비고 |
|------|------|
| Kiro (또는 호환 에이전트 IDE) | `.kiro/steering/` 법령 체계를 해석하고 실행 |
| LLM API 키 (선택) | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY` 중 하나. 에이전트 IDE가 자체 모델을 제공하면 불필요 |

- API 키는 환경 변수로만 설정 (절대 하드코딩 금지)
- 에이전트 없이 수동으로 HTML 슬라이드를 작성하는 것도 가능

## 환경 검증 원라이너

```bash
# 모든 전제 조건을 한 번에 확인
node -v && npm -v && git --version && npx playwright --version && aws --version
```

## 기능별 필요 계층

| 기능 | Layer 0 | Layer 1 | Layer 2 | Layer 3 | Layer 4 | 비고 |
|------|---------|---------|---------|---------|---------|------|
| 슬라이드 HTML 작성 | ✅ | ✅ | — | — | ✅ | |
| viewer.html 빌드 (Shadow DOM) | ✅ | ✅ | — | — | — | |
| 슬라이드 검증 | ✅ | ✅ | ✅ | — | — | |
| PDF 내보내기 | ✅ | ✅ | ✅ | — | — | |
| PPTX 내보내기 | ✅ | ✅ | ✅ | — | — | |
| S3+CF 배포 | ✅ | ✅ | ✅ | ✅ | — | |
| 영상 렌더링 (Remotion) | ✅ | ✅ | — | — | — | 로컬 전용, remotion/ 별도 설정 필요 |
| Remotion Studio | ✅ | ✅ | — | — | — | 로컬 전용, remotion/ 별도 설정 필요 |
| 에이전트 e2e (작성→빌드→배포) | ✅ | ✅ | ✅ | ✅ | ✅ | |

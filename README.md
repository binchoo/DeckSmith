# DeckSmith

<p align="center">
  <img src="shared/brands/decksmith/assets/logos/decksmith-logo-dark.png" alt="DeckSmith Logo" width="120">
</p>

AI 에이전트와 사람이 함께 프레젠테이션을 제작하고, 검증하고, 배포하는 end-to-end 파이프라인입니다.
각 슬라이드는 독립된 HTML/CSS 문서로 작성되며, 이것이 모든 출력 포맷의 소스 오브 트루스가 됩니다.
브라우저에서 바로 발표하실 수 있고, PDF, PPTX, MP4로 내보내실 수 있으며, S3+CloudFront CDN에 한 번에 배포하실 수 있습니다.

| Dark theme | Light theme (CDN) | Remotion Studio |
|:---:|:---:|:---:|
| ![Dark](docs/viral-deck-dark-cover.png) | ![Light](docs/viral-deck-light-cover-deployed.png) | ![Studio](docs/viral-studio-cover.png) |

| Dark cards | Light cards | Studio timeline |
|:---:|:---:|:---:|
| ![Dark cards](docs/viral-deck-dark-cards.png) | ![Light cards](docs/viral-deck-light-cards.png) | ![Studio cards](docs/viral-studio-cards.png) |

### DeckSmith FCD — 이 도구가 스스로 만든 자기소개 덱

> [https://d1m0s0nu5k3s68.cloudfront.net/decksmith-fcd/index.html](https://d1m0s0nu5k3s68.cloudfront.net/decksmith-fcd/index.html)

### 예제 덱

| 덱 | 테마 | 링크 |
|----|------|------|
| Kiro FCD (Korean) | Dark | [보기](https://d1m0s0nu5k3s68.cloudfront.net/kiro-fcd-korean/index.html) |
| Kiro FCD (Korean Bright) | Light | [보기](https://d1m0s0nu5k3s68.cloudfront.net/kiro-fcd-korean-bright/index.html) |

## 파이프라인

```
slide-*.html → build-viewer.js → viewer.html → deploy.sh → CDN
                                      ↓
                              deck2pdf.js → PDF
                              deck2pptx.js → PPTX
                              remotion render → MP4
```

## 빠른 시작

```bash
git clone git@github.com:binchoo/DeckSmith.git && cd DeckSmith
npm ci && npx playwright install chromium

npm run deck:new -- my-talk                                          # 새 덱
node scripts/build-viewer.js --slides-dir decks/my-talk --mode shadow # 뷰어 빌드
npm run deck:export -- my-talk --format pdf                           # PDF
./deploy/awscf/deploy.sh my-talk <instance>                           # CDN 배포
```

## 규범 체계

2계층 거버넌스. 상위 법령이 인터페이스를 정의하고, 하위 시행령이 구현합니다.

```
.kiro/steering/           상위 법령 — 에이전트가 항상 참조
shared/brands/<brand>/    하위 시행령 — 브랜드별 구현
deploy/<provider>/        하위 시행령 — 배포 프로바이더별 구현
```

상위 법령:

| 파일 | 역할 |
|------|------|
| `product.md` | 제품 정체성, e2e 파이프라인 |
| `structure.md` | 워크스페이스 구조, CLI, 애니메이션 |
| `tech.md` | 기술 스택, 의존성 |
| `prerequisites.md` | 전제 조건 (Layer 0~4) |
| `agents.md` | 에이전트 역할 및 수행 절차 |
| `brand-design.md` | 브랜드 폴더 규약, 필수 섹션 10개, 테마 CSS 변수 7개 |
| `visual-qa.md` | 비주얼 QA 3축 체크리스트 |
| `deploy.md` | 배포 프로토콜, OG, 캐시 무효화 |
| `remotion-video.md` | 영상 제작 |
| `remotion-skills.md` | Remotion TSX 가이드 |

하위 시행령:

| 경로 | 구현 대상 |
|------|----------|
| `shared/brands/aws/` | AWS 브랜드 (색상, 타이포, 로고, 패턴 등) |
| `shared/brands/decksmith/` | DeckSmith 자체 브랜드 |
| `deploy/awscf/` | S3 + CloudFront 배포 |

새 브랜드 추가: `shared/brands/<name>/` 생성 → `guide/brand-design.md` (10개 섹션) + `themes/dark.css` (7개 CSS 변수) + `assets/logos/` 구현.

## 구조

```
DeckSmith/
├── .kiro/steering/       상위 법령
├── cli/                  CLI (new-deck, preview, export)
├── scripts/              빌드 (viewer, pdf, pptx, validate)
├── decks/                덱 (.gitignore)
├── shared/
│   ├── animations/       CSS 애니메이션
│   └── brands/           하위 시행령 (aws, decksmith)
├── templates/            슬라이드 템플릿
├── deploy/awscf/         하위 시행령 (S3+CF)
└── remotion/             영상 (Remotion)
```

## 파이프라인

```
slide-*.html → build-viewer.js → viewer.html → deploy.sh → CDN
                                      ↓
                              deck2pdf.js → PDF
                              deck2pptx.js → PPTX
                              remotion render → MP4
```

각 슬라이드는 720pt × 405pt (16:9) 캔버스의 독립된 HTML 문서입니다.
`build-viewer.js`가 이들을 Shadow DOM 기반 단일 파일(`viewer.html`)로 조립하며, 모든 이미지는 base64로 인라인됩니다.
이 파일 하나를 S3에 업로드하면 CloudFront CDN을 통해 전 세계에 배포됩니다.

## 빠른 시작

```bash
git clone git@github.com:binchoo/DeckSmith.git && cd DeckSmith
npm ci && npx playwright install chromium
```

```bash
npm run deck:new -- my-talk                                            # 새 덱 생성
node scripts/build-viewer.js --slides-dir decks/my-talk --mode shadow  # 뷰어 빌드
npm run deck:export -- my-talk --format pdf                            # PDF 내보내기
./deploy/awscf/deploy.sh my-talk <instance>                            # CDN 배포
```

Remotion을 사용한 영상 렌더링도 지원합니다.

```bash
npx remotion render remotion/src/index.ts SlideDeck out/deck.mp4 --public-dir=remotion/public
```

## 규범 체계

DeckSmith는 2계층 거버넌스 구조를 사용합니다. 상위 법령이 인터페이스를 정의하고, 하위 시행령이 이를 구현합니다.

```
.kiro/steering/           상위 법령 — 에이전트가 항상 참조하는 프로토콜
shared/brands/<brand>/    하위 시행령 — 브랜드별 구현체
deploy/<provider>/        하위 시행령 — 배포 프로바이더별 구현체
```

상위 법령은 `.kiro/steering/`에 위치하며, 에이전트가 작업을 시작할 때 항상 참조합니다.
하위 시행령은 해당 구현체 디렉토리 안에 위치하며, 에이전트가 특정 브랜드나 배포 대상을 다룰 때만 참조합니다.

예를 들어, 에이전트가 AWS 브랜드 덱을 만들 때 `brand-design.md`(상위)에서 "브랜드 가이드는 10개 섹션을 포함해야 한다"는 규칙을 읽고, `shared/brands/aws/guide/brand-design.md`(하위)에서 구체적인 색상, 타이포그래피, 로고 규칙을 가져옵니다.

새 브랜드를 추가하려면 `shared/brands/<name>/` 디렉토리를 생성하고, 상위 법령이 정한 인터페이스(10개 필수 섹션, 7개 테마 CSS 변수, 로고 에셋)를 구현하면 됩니다.

### 상위 법령

| 파일 | 역할 |
|------|------|
| `product.md` | 제품 정체성, 워크플로우, e2e 파이프라인 정의 |
| `structure.md` | 워크스페이스 구조, CLI 명령어, 애니메이션 카탈로그 |
| `tech.md` | 기술 스택, 의존성, 환경 변수 규칙 |
| `prerequisites.md` | 전제 조건 (Layer 0~4 계층 구조) |
| `agents.md` | 에이전트 역할 (Organizer, Research) 및 수행 절차 |
| `brand-design.md` | 브랜드 폴더 규약, 필수 섹션 10개, 테마 CSS 변수 7개 |
| `visual-qa.md` | 비주얼 QA 3축 (브랜딩, 색감, 접근성) 체크리스트 |
| `deploy.md` | 배포 프로토콜, OG 메타태그, 캐시 무효화 규칙 |
| `remotion-video.md` | 영상 제작 법령 |
| `remotion-skills.md` | Remotion TSX 작성 가이드 |

### 하위 시행령

| 경로 | 구현 대상 |
|------|----------|
| `shared/brands/aws/` | AWS 브랜드 (색상, 타이포, 로고, 패턴 등 10개 섹션) |
| `shared/brands/decksmith/` | DeckSmith 자체 브랜드 |
| `deploy/awscf/` | S3 + CloudFront 배포 프로바이더 |

## 워크스페이스 구조

```
DeckSmith/
├── .kiro/steering/       상위 법령 (에이전트가 항상 참조)
├── cli/                  통합 CLI (new-deck, preview, export)
├── scripts/              빌드 스크립트 (viewer, pdf, pptx, validate)
├── decks/                프레젠테이션 덱 (프로젝트별, .gitignore)
├── shared/
│   ├── animations/       CSS 애니메이션 라이브러리 (12개 클래스 + 딜레이 헬퍼)
│   └── brands/           하위 시행령 (브랜드별 가이드, 테마, 에셋)
│       ├── aws/          AWS 브랜드
│       └── decksmith/    DeckSmith 자체 브랜드
├── templates/            슬라이드 템플릿
├── deploy/
│   └── awscf/            하위 시행령 (S3 + CloudFront 배포)
└── remotion/             영상 출력 (Remotion 4.x)
```

## 전제 조건

| 계층 | 항목 | 용도 |
|------|------|------|
| 런타임 | Node.js >= 18, npm >= 9, Git | 빌드 및 의존성 관리 |
| 브라우저 자동화 | Playwright Chromium | 슬라이드 검증, PDF 캡처, OG 썸네일 |
| 클라우드 CLI | AWS CLI v2 (배포 시에만 필요) | S3 업로드, CloudFront 무효화 |
| 에이전트 | Kiro 또는 호환 에이전트 IDE (선택) | 자동 슬라이드 생성 |

자세한 내용은 `.kiro/steering/prerequisites.md`를 참조하세요.

## 라이선스

이 프로젝트는 [MIT License](LICENSE)에 따라 배포됩니다.

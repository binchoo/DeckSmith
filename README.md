# slide-tools

HTML 기반 프레젠테이션 프레임워크. 에이전트와 사람이 함께 슬라이드를 만들고, 검증하고, 웹에 배포합니다.

## 왜 HTML 장표인가

프레젠테이션은 오랫동안 닫힌 바이너리 포맷(PPTX, KEY)에 갇혀 있었습니다. 이 포맷들은 특정 소프트웨어에 종속되고, 버전 관리가 어렵고, 협업이 제한적이며, 표현력에 한계가 있습니다.

HTML/CSS는 이 모든 제약에서 자유롭습니다.

- **버전 관리**: 텍스트 기반이므로 Git으로 diff를 보고 PR을 올릴 수 있습니다
- **접근성**: 브라우저만 있으면 어디서든 열리고, URL 하나로 공유됩니다
- **표현력**: CSS 애니메이션, 그라디언트, clip-path 등 PPT에서 불가능한 동적 표현이 가능합니다
- **에이전트 친화**: AI 에이전트가 직접 읽고 쓸 수 있는 유일한 프레젠테이션 포맷입니다
- **배포**: S3+CDN으로 배포하면 전 세계 어디서든 밀리초 단위로 로딩됩니다
- **역변환**: 필요하면 PDF, PPTX로 내보낼 수 있습니다

이 워크스페이스는 HTML을 프레젠테이션의 소스 오브 트루스(source of truth)로 삼고, 에이전트와 사람이 함께 장표를 만들고, 검증하고, 배포하는 전체 파이프라인을 제공합니다.

## 전제 조건

| 계층 | 항목 | 용도 |
|------|------|------|
| 런타임 | Node.js >= 18, npm, Git | 빌드, 의존성 관리 |
| 브라우저 자동화 | Playwright Chromium | 슬라이드 검증, PDF 캡처 |
| 클라우드 CLI | AWS CLI v2 (배포 시) | S3 업로드, CloudFront 무효화 |
| 에이전트 | Kiro 또는 호환 에이전트 IDE (선택) | 자동 슬라이드 생성 |

```bash
git clone <repo-url> slide-tools
cd slide-tools
npm ci
npx playwright install chromium
```

자세한 내용은 `.kiro/steering/prerequisites.md`를 참조하세요.

## 워크스페이스 구조

```
slide-tools/
├── .kiro/steering/       ← 법령 체계 (아래 "거버넌스" 참조)
├── cli/                  통합 CLI
├── decks/                프레젠테이션 덱 (프로젝트별 디렉토리)
│   └── <deck-name>/
│       ├── deck.json     메타데이터
│       ├── slide-*.html  슬라이드 HTML
│       ├── viewer.html   뷰어 (build-viewer.js로 생성)
│       └── assets/       이미지, SVG 등
├── shared/               공유 리소스
│   ├── animations/       CSS 애니메이션 라이브러리
│   └── brands/           브랜드 가이드, 테마, 로고
├── deploy/               배포 프로바이더
│   └── awscf/            S3 + CloudFront 배포
├── slides-grab/          HTML 슬라이드 프레임워크
└── docs/                 이슈 리포트 등
```

## 사용법

### 새 덱 만들기

```bash
npm run deck:new -- my-talk
```

`decks/my-talk/` 디렉토리가 생성됩니다. `slide-01.html`부터 작성을 시작하세요.

### 슬라이드 작성

각 슬라이드는 독립된 HTML 파일입니다. 720pt × 405pt (16:9) 캔버스에 자유롭게 디자인합니다.

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="../../shared/animations/index.css">
  <style>
    body {
      width: 720pt; height: 405pt;
      font-family: 'Amazon Ember Display', sans-serif;
      background: #0F141A;
    }
  </style>
</head>
<body>
  <h1 class="anim-up">Hello, slides</h1>
</body>
</html>
```

### 뷰어 빌드

슬라이드를 작성하거나 수정한 후, 뷰어를 빌드합니다.

```bash
node slides-grab/scripts/build-viewer.js --slides-dir decks/my-talk
```

`viewer.html`이 생성됩니다. 브라우저에서 열면 슬라이드를 넘기며 볼 수 있습니다. 키보드 화살표, 터치 스와이프, 드롭다운 네비게이션을 지원합니다.

### 슬라이드 검증

```bash
npm run validate --prefix slides-grab -- --slides-dir decks/my-talk
```

Playwright로 각 슬라이드를 렌더링하여 이미지 경로, 레이아웃 문제 등을 자동 검증합니다.

### PDF 내보내기

```bash
npm run deck:export -- my-talk --format pdf
```

### 웹 배포

S3 + CloudFront로 배포합니다. 배포 인스턴스 설정이 필요합니다.

```bash
# 인스턴스 설정 (최초 1회)
# deploy/awscf/instances/<name>/config.toml 생성

# 배포
./deploy/awscf/deploy.sh my-talk <instance-name>
```

배포 스크립트는 다음을 자동으로 수행합니다.
- 슬라이드 HTML의 에셋 경로 리라이트
- OG 메타태그 삽입 (SNS 공유 썸네일)
- S3 업로드 + CloudFront 캐시 무효화 (개별 경로 기반)

## 브랜딩

`shared/brands/` 디렉토리에 브랜드별 가이드, 테마, 로고가 있습니다.

```
shared/brands/aws/
├── guide/brand-design.md   브랜드 디자인 가이드
├── themes/dark.css         다크 테마 CSS 변수
├── themes/light.css        라이트 테마 CSS 변수
└── assets/logos/            로고 SVG
```

슬라이드에서 테마를 적용하려면 CSS 변수를 참조하세요. 브랜드 가이드는 색상, 타이포그래피, 로고 배치, 데이터 시각화 등의 규칙을 정의합니다.

## AI 에이전트와 함께 사용하기

이 워크스페이스는 Kiro와 같은 에이전트 IDE에서 사용하도록 설계되었습니다.

`.kiro/steering/` 디렉토리의 법령 파일들이 에이전트의 행동을 안내합니다. 에이전트에게 "새 프레젠테이션을 만들어줘"라고 요청하면, 법령 체계에 따라 리서치 → 구조 설계 → HTML 슬라이드 작성 → 뷰어 빌드 → 배포까지 수행합니다.

에이전트가 슬라이드를 작성할 때 참조하는 주요 법령:
- `brand-design.md` — 브랜드 색상, 폰트, 로고 규칙
- `structure.md` — 워크스페이스 구조, 애니메이션 사용법
- `slides-grab-agents.md` — 리서치/구조 정리 에이전트 역할 정의
- `deploy.md` — 배포 프로토콜

## 거버넌스: 법령 체계

이 워크스페이스는 2계층 거버넌스 구조를 사용합니다.

```
.kiro/steering/           ← 상위 법령 (프로토콜)
deploy/awscf/README.md    ← 하위 시행령 (프로바이더별 구현)
```

**상위 법령** (`.kiro/steering/`)은 "무엇을 해야 하는가"를 정의합니다. 예를 들어 `deploy.md`는 "CDN 캐시 무효화 시 와일드카드를 사용하지 않는다"는 원칙을 선언합니다.

**하위 시행령** (각 퍼실리티 디렉토리의 `README.md`)은 "어떻게 구현하는가"를 정의합니다. 예를 들어 `deploy/awscf/README.md`는 "스테이징 디렉토리의 파일 목록을 `find`로 수집하여 개별 경로만 무효화한다"는 구체적 구현을 기술합니다.

| 법령 | 역할 |
|------|------|
| `prerequisites.md` | 전제 조건 (Layer 0~4) |
| `product.md` | 프로젝트 개요, 철학 |
| `structure.md` | 워크스페이스 구조, CLI, 애니메이션 |
| `tech.md` | 기술 스택, 테스트, 환경 변수 |
| `deploy.md` | 배포 프로토콜 (수동 포함) |
| `brand-design.md` | 브랜드 디자인 가이드 |
| `slides-grab-agents.md` | 에이전트 역할 정의 |
| `visual-qa.md` | 비주얼 QA 체크리스트 |

## 라이선스

내부 사용 전용.

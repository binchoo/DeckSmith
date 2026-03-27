# DeckSmith 워크스페이스 구조

## 모노레포 구성

```
DeckSmith/                    ← 루트 (npm workspaces)
├── cli/                      통합 CLI (new-deck, preview, export)
├── decks/                    프레젠테이션 덱 (프로젝트별 디렉토리)
│   └── <deck-name>/
│       ├── deck.json         메타데이터 (mode, theme, animations)
│       ├── slide-*.html      슬라이드 HTML (소스 오브 트루스)
│       ├── viewer.html       Shadow DOM 뷰어 (build-viewer.js로 생성, 단일 파일)
│       ├── assets/           이미지, SVG 등
│       └── slide-outline.md  슬라이드 구조 문서 (에이전트 생성)
├── shared/                   공유 리소스
│   ├── animations/           CSS 애니메이션 라이브러리
│   ├── brands/               브랜드별 디자인 가이드 + 에셋
│   ├── transitions/          슬라이드 간 전환 효과
│   └── components/           재사용 HTML 컴포넌트
├── scripts/                  빌드 스크립트
│   ├── build-viewer.js       viewer.html 빌드 (--mode shadow)
│   ├── validate-slides.js    슬라이드 검증
│   ├── deck2pdf.js            PDF 내보내기 (Playwright + pdf-lib)
│   ├── deck2pptx.js           PPTX 내보내기 (Playwright + pptxgenjs)
├── templates/                슬라이드 템플릿
├── deploy/                   배포 프로바이더 (법령: deploy.md)
│   └── awscf/                S3 + CloudFront 배포
└── remotion/                 영상 출력 전용 (법령: remotion-video.md)
```

## CLI 명령어

```bash
# 새 덱 생성
npm run deck:new -- my-talk

# 프리뷰 (브라우저)
npm run deck:preview -- my-talk

# viewer.html 빌드 (Shadow DOM 모드)
node scripts/build-viewer.js --slides-dir decks/my-talk --mode shadow

# 내보내기
npm run deck:export -- my-talk --format pdf
npm run deck:export -- my-talk --format pptx

# 영상 렌더링 (Remotion)
npx remotion render remotion/src/index.ts SlideDeck out/deck.mp4 --public-dir=remotion/public

# 배포
./deploy/awscf/deploy.sh my-talk <instance>
```

## 애니메이션

슬라이드 HTML `<head>`에 추가:
```html
<link rel="stylesheet" href="../../shared/animations/index.css">
```

| 클래스 | 효과 |
|--------|------|
| `anim-fade` | 페이드 인 |
| `anim-up` | 아래→위 슬라이드 |
| `anim-left` | 오른쪽→왼쪽 슬라이드 |
| `anim-right` | 왼쪽→오른쪽 슬라이드 |
| `anim-pop` | 스케일 팝 (탄성) |
| `anim-punch` | 강조 펀치 |
| `anim-shake` | 흔들기 |
| `anim-reveal-right` | clip-path 우측 리빌 |
| `anim-reveal-left` | clip-path 좌측 리빌 |
| `anim-grow-x` | 수평 바 성장 |
| `anim-pulse` | 무한 펄스 글로우 |
| `anim-float` | 둥둥 떠다니기 |
| `d1`~`d8` | 딜레이 (100ms 단위) |

Shadow DOM 뷰어에서 이 애니메이션들은 슬라이드 전환 시 clone-replace로 자동 리트리거됩니다.

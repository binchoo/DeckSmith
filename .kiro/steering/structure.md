# slide-tools 워크스페이스 구조

## 모노레포 구성

```
slide-tools/                  ← 루트 (npm workspaces)
├── cli/                      통합 CLI (new-deck, preview, export)
├── decks/                    프레젠테이션 덱 (프로젝트별 디렉토리)
│   └── <deck-name>/
│       ├── deck.json         메타데이터 (mode, theme, animations)
│       ├── slide-*.html      정적 슬라이드 (slides-grab 호환)
│       ├── viewer.html       슬라이드 뷰어 (build-viewer.js로 생성, iframe srcdoc 인라인, 전환 시 애니메이션 리트리거)
│       ├── assets/           이미지, SVG 등
│       └── motion/           Remotion 컴포지션 (hybrid/motion 모드)
├── shared/                   양쪽 도구가 공유하는 리소스
│   ├── animations/           CSS 애니메이션 라이브러리 (등장, 강조)
│   ├── transitions/          슬라이드 간 전환 효과
│   └── components/           재사용 HTML 컴포넌트 스니펫
├── deploy/                   배포 프로바이더 (법령: .kiro/steering/deploy.md)
│   └── awscf/                S3 + CloudFront 배포
│       ├── deploy.sh         배포 스크립트 (bash + aws cli)
│       └── instances/        배포 인스턴스 설정 (config.toml)
├── slides-grab/              HTML 슬라이드 프레임워크 (기존)
└── remotion/                 React 영상 프레임워크 (참조)
```

## 덱 모드

| 모드 | 설명 | 출력 |
|------|------|------|
| `static` | slides-grab HTML 슬라이드 전용 (기본) | PDF, PPTX |
| `motion` | Remotion 영상 전용 | MP4 |
| `hybrid` | HTML 슬라이드 + 모션 영상 | PDF + MP4 |

## CLI 명령어

```bash
# 새 덱 생성
npm run deck:new -- my-talk                        # static (기본)
npm run deck:new -- my-talk --mode hybrid          # 양쪽 모두

# 프리뷰 (브라우저, 애니메이션 포함)
npm run deck:preview -- my-talk

# 내보내기
npm run deck:export -- my-talk --format pdf
npm run deck:export -- my-talk --format pptx
npm run deck:export -- my-talk --format video      # motion/hybrid만

# viewer.html 빌드 (슬라이드 변경 후 재생성)
node slides-grab/scripts/build-viewer.js --slides-dir decks/my-talk
```

## 애니메이션 사용법

슬라이드 HTML `<head>`에 추가:
```html
<link rel="stylesheet" href="../../shared/animations/index.css">
```

요소에 클래스 적용:
```html
<h1 class="anim-up">빵 하고 등장</h1>
<p class="anim-pop d2">0.2초 뒤 팝</p>
<div class="anim-left d4">0.4초 뒤 슬라이드</div>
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
| `anim-reveal-right` | clip-path 우측 리빌 (패턴/이미지용) |
| `anim-reveal-left` | clip-path 좌측 리빌 |
| `anim-grow-x` | 수평 선/바 성장 (transform-origin: left) |
| `anim-pulse` | 무한 펄스 글로우 (현재 단계 강조 등) |
| `anim-float` | 둥둥 떠다니기 (유령 효과, 무한) |
| `d1`~`d8` | 딜레이 (100ms 단위) |

### 커스텀 애니메이션

공용 라이브러리에 없는 슬라이드 고유 애니메이션은 해당 슬라이드의 `<style>` 블록에 인라인으로 작성합니다.

- 순차 등장이 필요한 경우: 커스텀 클래스(`.step-1`, `.card-1` 등)에 `animation-delay`를 다르게 지정
- 2회 이상 재사용되는 패턴은 `shared/animations/index.css`로 승격을 검토

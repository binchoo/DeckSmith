---
inclusion: manual
---

# 프레젠테이션 영상 제작 법령 (Remotion Video Protocol)

프레젠테이션 슬라이드를 MP4 영상으로 변환할 때 에이전트가 따라야 하는 상위 프로토콜입니다.

## 목적

발표 녹화본, 소셜 미디어 클립, 교육 콘텐츠 등 프레젠테이션을 영상 포맷으로 출력합니다.
Remotion 프레임워크를 사용하여 React 컴포넌트 기반의 프레임 정밀 영상을 생성합니다.

## 아키텍처

```
슬라이드 HTML (소스 오브 트루스)
     ↓ (에이전트가 TSX로 변환 또는 직접 TSX 작성)
React 컴포넌트 (SlideXX.tsx)
     ↓
Remotion 컴포지션 (Sequence + 프레임 타이밍)
     ↓
┌──────────────┬──────────────┐
│ Studio       │ CLI Render   │
│ (편집/프리뷰)│ (MP4 출력)   │
└──────────────┴──────────────┘
```

## 역할 분리

| 도구 | 역할 | 사용 시점 |
|------|------|----------|
| scripts/ | 슬라이드 검증, PDF/PPTX 출력 | 빌드 스크립트 |
| Remotion | 영상(MP4) 렌더링, 프레임 단위 편집 | 영상 출력이 필요할 때만 |
| Remotion Studio | 영상 프리뷰, 타이밍 조정, 프레임 단위 편집 | 사람이 영상을 수정할 때 |

> 장표 발표용 뷰어(viewer.html)는 `scripts/build-viewer.js`가 담당합니다. Remotion은 영상 전용입니다.

## 영상 제작 파이프라인

### 1단계: 슬라이드 → TSX 변환

기존 HTML 슬라이드를 React 컴포넌트로 변환합니다.

- 파일 위치: `remotion/src/slides/SlideXX<Name>.tsx`
- 네이밍: `Slide01Cover.tsx`, `Slide02Agenda.tsx` (2자리 번호 + PascalCase)
- 에셋: `remotion/public/assets/`에 배치, `staticFile('assets/파일명')`으로 참조
- 테마: `remotion/src/theme.ts`의 디자인 토큰 사용
- 애니메이션: `useCurrentFrame()` + `spring()` 기반 (CSS 애니메이션 대신)

### 2단계: 컴포지션 구성

`SlideDeck.tsx`에서 슬라이드를 `Sequence`로 연결합니다.

```tsx
const slides = [
  { id: 'cover', component: Slide01Cover },
  { id: 'agenda', component: Slide02Agenda },
];
```

- 슬라이드당 기본 5초 (조정 가능)
- 전환 효과는 `@remotion/transitions` 사용

### 3단계: 렌더링

```bash
# MP4 렌더링 (루트에서 실행)
npx remotion render remotion/src/index.ts SlideDeck out/deck.mp4 --public-dir=remotion/public

# OG 썸네일 (첫 슬라이드 1초 지점)
npx remotion still remotion/src/index.ts SlideDeck out/thumb.png --public-dir=remotion/public --frame=30
```

### 4단계: (선택) Studio 편집

```bash
npx remotion studio remotion/src/index.ts --public-dir=remotion/public
```

- 프레임 단위 탐색으로 타이밍 확인
- 슬라이드 순서, 전환 효과 조정
- 렌더링 전 최종 프리뷰

## 영상 사양

| 항목 | 기본값 | 비고 |
|------|--------|------|
| 해상도 | 960×540 (16:9) | 슬라이드 크기와 동일 |
| FPS | 30 | |
| 코덱 | H.264 | 범용 호환 |
| 슬라이드당 시간 | 5초 | 컴포지션에서 조정 가능 |

## 에이전트 규칙

- HTML 슬라이드가 먼저 완성된 후 영상 변환을 진행합니다
- TSX 변환 시 원본 HTML의 디자인을 정확히 재현합니다
- `theme.ts`의 디자인 토큰을 사용하여 일관성을 유지합니다
- 영상 전용 애니메이션(프레임 타이밍)은 HTML의 CSS 애니메이션과 별개로 설계합니다
- `remotion/public/assets/`의 에셋은 `decks/<name>/assets/`에서 복사합니다

## 알려진 제약

- `@types/react` 버전 충돌: 루트 `@19` vs remotion `@18` → `tsconfig.json` `paths`로 해결
- `staticFile()` 에셋: 모노레포 루트 실행 시 `--public-dir=remotion/public` 필수
- Remotion 라이선스: 개인/교육 무료, 상업적 사용 시 라이선스 확인 필요

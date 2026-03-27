---
inclusion: fileMatch
fileMatchPattern: "remotion/**/*.tsx,remotion/**/*.ts"
---

# Remotion TSX 슬라이드 작성 가이드

> 상위 법령: `remotion-video.md` (프레젠테이션 영상 제작 법령)
> 이 가이드는 Remotion 컴포넌트 작성 시에만 활성화됩니다.

## 슬라이드 컴포넌트 패턴

```tsx
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, slideUp, fadeIn } from '../animations';

export const SlideXXName: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const content = useAnimatedValue(9); // 0.3초 딜레이 (30fps 기준)

  return (
    <SlideLayout>
      <div style={{ ...fadeIn(headerFade) }}>헤더</div>
      <div style={{ ...slideUp(content) }}>본문</div>
    </SlideLayout>
  );
};
```

## 애니메이션 유틸

| 함수 | 효과 | CSS 대응 |
|------|------|----------|
| `fadeIn(progress)` | 페이드 인 | `anim-fade` |
| `slideUp(progress)` | 아래→위 | `anim-up` |
| `slideLeft(progress)` | 오른쪽→왼쪽 | `anim-left` |
| `slideRight(progress)` | 왼쪽→오른쪽 | `anim-right` |
| `scalePop(progress)` | 스케일 팝 | `anim-pop` |
| `revealRight(progress)` | clip-path 리빌 | `anim-reveal-right` |
| `growX(progress)` | 수평 바 성장 | `anim-grow-x` |

딜레이: `useAnimatedValue(프레임수)` — 30fps 기준 `9` = 0.3초

## 테마 토큰

- `theme.colors.*` — bg, primary, primaryLight, accent, warning, danger, white, textPrimary, textSecondary, textMuted
- `theme.fonts.*` — display, mono
- `theme.slide.*` — width: 960, height: 540
- `theme.padding.*` — x: 64, y: 53

## 슬라이드 등록

`SlideDeck.tsx`의 `slides` 배열에 추가:
```tsx
{ id: 'my-slide', component: SlideXXName },
```

## CLI

```bash
# Studio
npx remotion studio remotion/src/index.ts --public-dir=remotion/public

# MP4
npx remotion render remotion/src/index.ts SlideDeck out/deck.mp4 --public-dir=remotion/public

# 타입 체크
npx tsc --noEmit --project remotion/tsconfig.json
```

/**
 * Remotion Root — 컴포지션 등록
 */
import React from 'react';
import { Composition } from 'remotion';
import { SlideDeck, getTotalFrames } from './SlideDeck';
import { theme } from './theme';

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SlideDeck"
        component={SlideDeck}
        durationInFrames={getTotalFrames(FPS)}
        fps={FPS}
        width={theme.slide.width}
        height={theme.slide.height}
      />
    </>
  );
};

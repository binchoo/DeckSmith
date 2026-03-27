/**
 * 웹 프리뷰용 Player 페이지
 * @remotion/player를 사용해 브라우저에서 슬라이드 덱을 재생
 * 키보드 좌/우 화살표로 슬라이드 이동 지원
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { SlideDeck, getTotalFrames, SLIDE_COUNT } from './SlideDeck';
import { theme } from './theme';

const FPS = 30;
const FRAMES_PER_SLIDE = 5 * FPS; // 5초

export const PlayerPage: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, SLIDE_COUNT - 1));
    setCurrentSlide(clamped);
    playerRef.current?.seekTo(clamped * FRAMES_PER_SLIDE);
    playerRef.current?.pause();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        // 풀스크린 토글
        const el = document.documentElement;
        if (!document.fullscreenElement) {
          el.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentSlide, goToSlide]);

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: '#111',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: theme.fonts.display,
      }}
    >
      <Player
        ref={playerRef}
        component={SlideDeck}
        durationInFrames={getTotalFrames(FPS)}
        fps={FPS}
        compositionWidth={theme.slide.width}
        compositionHeight={theme.slide.height}
        style={{
          width: '100%',
          maxWidth: 1280,
          aspectRatio: '16/9',
        }}
        controls
      />
      {/* 슬라이드 카운터 */}
      <div
        style={{
          marginTop: 16,
          color: '#aaa',
          fontSize: 14,
          display: 'flex',
          gap: 16,
          alignItems: 'center',
        }}
      >
        <span>
          {currentSlide + 1} / {SLIDE_COUNT}
        </span>
        <span style={{ fontSize: 11, color: '#666' }}>
          ← → 슬라이드 이동 · F 풀스크린
        </span>
      </div>
    </div>
  );
};

/**
 * 슬라이드 01: 표지
 * 그라디언트 배경 + Kiro 로고 + 타이틀 + 패턴 리빌
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { theme } from '../theme';
import {
  useAnimatedValue,
  useBouncyValue,
  fadeIn,
  slideUp,
  scalePop,
  revealRight,
} from '../animations';

export const Slide01Cover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 순차 애니메이션 (d1~d6)
  const logoFade = useAnimatedValue(3);     // d1
  const kiroPop = useBouncyValue(3);        // d1
  const subtitleFade = useAnimatedValue(6); // d2
  const titleUp = useAnimatedValue(9);      // d3
  const speakerFade = useAnimatedValue(15); // d5
  const metaFade = useAnimatedValue(18);    // d6

  // 패턴 리빌 (0.3s 딜레이)
  const patternReveal = spring({
    frame: Math.max(0, frame - 9),
    fps,
    config: { damping: 200, mass: 0.5, stiffness: 200 },
  });

  // 그라디언트 배경 시프트 (8초 주기)
  const gradientPos = 50 + Math.sin((frame / fps) * Math.PI * 2 / 8) * 50;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, #0F141A 0%, #1a0a2e 30%, #2d1b69 50%, #1a0a2e 70%, #0F141A 100%)`,
        backgroundSize: '200% 200%',
        backgroundPosition: `${gradientPos}% 50%`,
        fontFamily: theme.fonts.display,
        display: 'flex',
      }}
    >
      {/* 좌측: 콘텐츠 (60%) */}
      <div
        style={{
          width: '60%',
          padding: '44px 48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* 상단: AWS 로고 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...fadeIn(logoFade) }}>
          <Img
            src={staticFile('assets/AWS_logo_RGB_1c_White.svg')}
            style={{ height: 20 }}
          />
        </div>

        {/* 중앙: 타이틀 */}
        <div>
          <Img
            src={staticFile('assets/kiro-logo.png')}
            style={{ height: 36, marginBottom: 12, ...scalePop(kiroPop) }}
          />
          <p
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 10,
              color: theme.colors.primaryLight,
              letterSpacing: '0.04em',
              textTransform: 'uppercase' as const,
              marginBottom: 14,
              ...fadeIn(subtitleFade),
            }}
          >
            Kiro First Call Deck
          </p>
          <h1
            style={{
              fontSize: 36,
              fontWeight: 400,
              color: theme.colors.white,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              ...slideUp(titleUp),
            }}
          >
            프로토타입부터
            <br />
            프로덕션까지 지원하는
            <br />
            <span style={{ color: theme.colors.primaryLight }}>에이전틱 개발 환경</span>
          </h1>
          <p
            style={{
              fontSize: 12,
              color: theme.colors.textSecondary,
              marginTop: 16,
              ...fadeIn(speakerFade),
            }}
          >
            {'{ Speaker Name }'}
          </p>
        </div>

        {/* 하단: 메타 */}
        <div style={{ display: 'flex', gap: 24, ...fadeIn(metaFade) }}>
          <p
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 8,
              color: theme.colors.textMuted,
              letterSpacing: '0.04em',
              textTransform: 'uppercase' as const,
            }}
          >
            EXTERNAL USE
          </p>
        </div>
      </div>

      {/* 우측: 패턴 배경 (40%) */}
      <div
        style={{
          width: '40%',
          position: 'relative',
          ...revealRight(patternReveal),
        }}
      >
        <Img
          src={staticFile('assets/pattern-abstract-dark-purple.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: 0.7,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

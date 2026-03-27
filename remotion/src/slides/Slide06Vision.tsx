/**
 * 슬라이드 06: AI 에이전트 협업 비전
 * 전체 화면 그라디언트 + 패턴 배경 + 중앙 텍스트
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

export const Slide06Vision: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = useBouncyValue(3);   // d1
  const titleUp = useAnimatedValue(6); // d2
  const awsFade = useAnimatedValue(18); // d6

  // 그라디언트 시프트 (6초 주기)
  const gradientPos = 50 + Math.sin((frame / fps) * Math.PI * 2 / 6) * 50;

  // 텍스트 글로우 (3초 주기, 1초 딜레이)
  const glowPhase = Math.max(0, frame - fps);
  const glowOpacity = 0.3 * (0.5 + 0.5 * Math.sin((glowPhase / fps) * Math.PI * 2 / 3));

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, #0F141A 0%, #1a0a2e 40%, #0F141A 100%)`,
        backgroundSize: '200% 200%',
        backgroundPosition: `${gradientPos}% 50%`,
        fontFamily: theme.fonts.display,
      }}
    >
      {/* 패턴 배경 */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
        <Img
          src={staticFile('assets/pattern-code-dark-purple.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* 콘텐츠 중앙 */}
      <div
        style={{
          width: '100%',
          height: '100%',
          padding: '64px 85px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Img
          src={staticFile('assets/image2.png')}
          style={{
            height: 128,
            opacity: 0.6,
            marginBottom: 32,
            filter: 'drop-shadow(0 0 27px rgba(104,66,255,0.4))',
            ...scalePop(logoPop),
          }}
        />
        <h1
          style={{
            fontSize: 43,
            fontWeight: 400,
            color: theme.colors.white,
            lineHeight: 1.4,
            letterSpacing: '-0.02em',
            textAlign: 'center',
            maxWidth: 667,
            textShadow: `0 0 40px rgba(104,66,255,${glowOpacity})`,
            ...slideUp(titleUp),
          }}
        >
          AI 에이전트와의 협업을 최대한 활용할 수 있다면, 개발 환경은 어떤 모습으로 변화할까요?
        </h1>
      </div>

      {/* 하단 AWS 로고 */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: 64,
          ...fadeIn(awsFade),
        }}
      >
        <Img
          src={staticFile('assets/AWS_logo_RGB_1c_White.svg')}
          style={{ height: 19 }}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 슬라이드 42: 빈 전환 슬라이드
 * 그라디언트 배경 + 패턴
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide42Transition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gradientPos = 50 + Math.sin((frame / fps) * Math.PI * 2 / 6) * 50;
  const awsFade = useAnimatedValue(18);

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, #0F141A 0%, #1a0a2e 40%, #0F141A 100%)`, backgroundSize: '200% 200%', backgroundPosition: `${gradientPos}% 50%`, fontFamily: theme.fonts.display }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.1 }}>
        <Img src={staticFile('assets/pattern-abstract-dark-purple.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ position: 'absolute', bottom: 32, left: 64, ...fadeIn(awsFade) }}>
        <Img src={staticFile('assets/AWS_logo_RGB_1c_White.svg')} style={{ height: 19 }} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * 슬라이드 44: 감사합니다
 * 좌측 패턴 + 우측 감사 메시지
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop, revealRight } from '../animations';

export const Slide44ThankYou: React.FC = () => {
  const patternReveal = useAnimatedValue(0);
  const logoPop = useBouncyValue(3);
  const titleUp = useAnimatedValue(6);
  const awsFade = useAnimatedValue(15);

  return (
    <AbsoluteFill style={{ fontFamily: theme.fonts.display, background: theme.colors.bg, display: 'flex' }}>
      {/* 좌측 40%: 패턴 */}
      <div style={{ width: '40%', position: 'relative', overflow: 'hidden', ...revealRight(patternReveal) }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.25 }}>
          <Img src={staticFile('assets/pattern-abstract-dark-purple.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(104,66,255,0.15) 0%, rgba(173,92,255,0.1) 50%, rgba(15,20,26,0.8) 100%)' }} />
      </div>

      {/* 우측 60% */}
      <div style={{ width: '60%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 64, position: 'relative' }}>
        <Img src={staticFile('assets/image2.png')} style={{ height: 40, marginBottom: 16, ...scalePop(logoPop) }} />
        <h1 style={{ fontSize: 36, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', marginBottom: 32, ...slideUp(titleUp) }}>감사합니다</h1>
        <div style={{ ...fadeIn(awsFade) }}>
          <Img src={staticFile('assets/AWS_logo_RGB_1c_White.svg')} style={{ height: 24 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

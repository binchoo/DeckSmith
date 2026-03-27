/**
 * 슬라이드 43: CTA — Kiro.dev
 * 그라디언트 배경 + 로고 + CTA 버튼
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

export const Slide43CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoPop = useBouncyValue(3);
  const titlePop = useBouncyValue(3);
  const ctaUp = useAnimatedValue(9);
  const awsFade = useAnimatedValue(18);
  const gradientPos = 50 + Math.sin((frame / fps) * Math.PI * 2 / 6) * 50;
  const glowPhase = Math.max(0, frame - fps);
  const glowOpacity = 0.4 * (0.5 + 0.5 * Math.sin((glowPhase / fps) * Math.PI * 2 / 3));
  // CTA 버튼 펄스
  const btnPhase = Math.max(0, frame - 1.5 * fps);
  const btnGlow = 12 * (0.5 + 0.5 * Math.sin((btnPhase / fps) * Math.PI * 2 / 2));

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, #0F141A 0%, #1a0a2e 30%, #2d1052 60%, #0F141A 100%)`, backgroundSize: '200% 200%', backgroundPosition: `${gradientPos}% 50%`, fontFamily: theme.fonts.display }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.12 }}>
        <Img src={staticFile('assets/pattern-code-dark-purple.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', zIndex: 1, gap: 32 }}>
        <Img src={staticFile('assets/image2.png')} style={{ height: 160, marginBottom: 27, filter: 'drop-shadow(0 0 40px rgba(104,66,255,0.5))', ...scalePop(logoPop) }} />
        <h1 style={{ fontSize: 48, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.03em', textShadow: `0 0 60px rgba(173,92,255,${glowOpacity})`, ...scalePop(titlePop) }}>Kiro.dev</h1>
        <div style={{ background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`, padding: '12px 48px', borderRadius: 32, boxShadow: `0 0 0 ${btnGlow}px rgba(104,66,255,0.1)`, ...slideUp(ctaUp) }}>
          <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, letterSpacing: '0.01em' }}>무료로 Kiro 시작하기</p>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 32, left: 64, ...fadeIn(awsFade) }}>
        <Img src={staticFile('assets/AWS_logo_RGB_1c_White.svg')} style={{ height: 19 }} />
      </div>
    </AbsoluteFill>
  );
};

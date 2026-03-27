/**
 * 슬라이드 22: 자율 에이전트 비전 (전체 화면)
 * 그라디언트 배경 + 패턴 + 중앙 텍스트
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

export const Slide22AutonomousVision: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoPop = useBouncyValue(3);
  const titleUp = useAnimatedValue(6);
  const awsFade = useAnimatedValue(18);
  const gradientPos = 50 + Math.sin((frame / fps) * Math.PI * 2 / 6) * 50;
  const glowPhase = Math.max(0, frame - fps);
  const glowOpacity = 0.3 * (0.5 + 0.5 * Math.sin((glowPhase / fps) * Math.PI * 2 / 3));

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, #0F141A 0%, #1a0a2e 40%, #0F141A 100%)`, backgroundSize: '200% 200%', backgroundPosition: `${gradientPos}% 50%`, fontFamily: theme.fonts.display }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
        <Img src={staticFile('assets/pattern-code-dark-purple.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ width: '100%', height: '100%', padding: '64px 85px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <Img src={staticFile('assets/image2.png')} style={{ height: 128, opacity: 0.6, marginBottom: 32, filter: 'drop-shadow(0 0 27px rgba(104,66,255,0.4))', ...scalePop(logoPop) }} />
        <h1 style={{ fontSize: 37, fontWeight: 400, color: theme.colors.white, lineHeight: 1.4, letterSpacing: '-0.02em', textAlign: 'center', maxWidth: 693, textShadow: `0 0 40px rgba(104,66,255,${glowOpacity})`, ...slideUp(titleUp) }}>
          Kiro가 단순히 업무를 돕는 데 그치지 않고 — 사용자의 감독 하에 — 사용자가 어떻게 일하는지 학습하고 사용자를 위해 독립적으로 문제를 해결할 수 있다면?
        </h1>
      </div>
      <div style={{ position: 'absolute', bottom: 32, left: 64, ...fadeIn(awsFade) }}>
        <Img src={staticFile('assets/AWS_logo_RGB_1c_White.svg')} style={{ height: 19 }} />
      </div>
    </AbsoluteFill>
  );
};

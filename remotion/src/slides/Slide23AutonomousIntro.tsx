/**
 * 슬라이드 23: Kiro autonomous agent 소개
 * 배경 이미지 + 그라디언트 오버레이 + 텍스트
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

export const Slide23AutonomousIntro: React.FC = () => {
  const eyebrowFade = useAnimatedValue(0);
  const titleUp = useAnimatedValue(3);
  const descUp = useAnimatedValue(9);
  const awsFade = useAnimatedValue(18);

  return (
    <AbsoluteFill style={{ fontFamily: theme.fonts.display }}>
      {/* 배경 이미지 */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
        <Img src={staticFile('assets/image30.jpeg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      {/* 그라디언트 오버레이 */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(15,20,26,0.95) 0%, rgba(15,20,26,0.7) 50%, rgba(15,20,26,0.9) 100%)' }} />

      {/* 콘텐츠 */}
      <div style={{ width: '100%', padding: '80px 85px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 16, ...fadeIn(eyebrowFade) }}>AUTONOMOUS AGENT</p>
        <h1 style={{ fontSize: 30, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', marginBottom: 16, ...slideUp(titleUp) }}>
          Kiro autonomous agent를<br />소개합니다
        </h1>
        <p style={{ fontSize: 14, color: theme.colors.textSecondary, lineHeight: 1.6, maxWidth: 440, ...slideUp(descUp) }}>
          사용자의 플로우를 확장하는 autonomous agent는, 개인과 팀을 위해 제한된 미리 보기로 제공됩니다
        </p>
      </div>

      <div style={{ position: 'absolute', bottom: 32, left: 64, zIndex: 1, ...fadeIn(awsFade) }}>
        <Img src={staticFile('assets/AWS_logo_RGB_1c_White.svg')} style={{ height: 19 }} />
      </div>
    </AbsoluteFill>
  );
};

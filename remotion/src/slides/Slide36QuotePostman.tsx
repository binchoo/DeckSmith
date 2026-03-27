/**
 * 슬라이드 36: 고객 인용 — Postman
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide36QuotePostman: React.FC = () => {
  const leftFade = useAnimatedValue(0);
  const quoteFade = useAnimatedValue(6);

  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display, padding: '64px 64px', display: 'flex', gap: 43, alignItems: 'center' }}>
      <div style={{ width: '35%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...fadeIn(leftFade) }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 32 }}>
          <path d="M14 28H8c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6zm20 0h-6c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6z" fill={theme.colors.primary} />
        </svg>
        <Img src={staticFile('assets/image66.png')} style={{ height: 24, marginBottom: 12, opacity: 0.8 }} />
        <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>Balaji Raghavan</p>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, lineHeight: 1.4 }}>Head of Engineering<br />Postman</p>
      </div>
      <div style={{ width: '65%', borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 24, ...fadeIn(quoteFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
          API 사양을 컬렉션으로 변환하고, 해당 컬렉션을 테스트한 후 향후 변경 사항에 맞춰 사양과 컬렉션을 최신 상태로 유지할 수 있었습니다. Kiro의 워크플로우가 API 개발 라이프사이클 전체를 효율적으로 관리해 줍니다.
        </p>
      </div>
    </AbsoluteFill>
  );
};

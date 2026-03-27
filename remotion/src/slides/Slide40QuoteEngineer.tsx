/**
 * 슬라이드 40: 고객 인용 — Principal Software Engineer
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide40QuoteEngineer: React.FC = () => {
  const leftFade = useAnimatedValue(0);
  const quoteFade = useAnimatedValue(6);

  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display, padding: '64px 64px', display: 'flex', gap: 43, alignItems: 'center' }}>
      <div style={{ width: '35%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...fadeIn(leftFade) }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 32 }}>
          <path d="M14 28H8c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6zm20 0h-6c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6z" fill={theme.colors.primary} />
        </svg>
        <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>Sathiesh Veera</p>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, lineHeight: 1.4 }}>Principal Software Engineer</p>
      </div>
      <div style={{ width: '65%', borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 24, ...fadeIn(quoteFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
          단 네 줄의 스펙으로, Kiro는 제품 관리자처럼 사용자 스토리를 작성하고, 며칠의 작업을 절약해 주었습니다. 요구사항 정의부터 구현까지의 과정이 놀라울 정도로 매끄러웠습니다.
        </p>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 슬라이드 38: 고객 인용 — Hughes Network Systems
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide38QuoteHughes: React.FC = () => {
  const leftFade = useAnimatedValue(0);
  const quoteFade = useAnimatedValue(6);

  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display, padding: '64px 64px', display: 'flex', gap: 43, alignItems: 'center' }}>
      <div style={{ width: '35%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...fadeIn(leftFade) }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 32 }}>
          <path d="M14 28H8c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6zm20 0h-6c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6z" fill={theme.colors.primary} />
        </svg>
        <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>Amar Sadar</p>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, lineHeight: 1.4 }}>Director of AI<br />Hughes Network Systems</p>
      </div>
      <div style={{ width: '65%', borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 24, ...fadeIn(quoteFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
          Kiro의 가벼운 느낌과 고품질의 결과물, 스펙 및 에이전트 훅과 같은 강력한 기능이 결합되어 환상적이었습니다. 복잡한 AI 워크로드를 처리하면서도 개발자 경험이 매끄럽게 유지됩니다.
        </p>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 슬라이드 33: 고객 인용 — Rackspace
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide33QuoteRackspace: React.FC = () => {
  const leftFade = useAnimatedValue(0);
  const quoteFade = useAnimatedValue(6);

  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display, padding: '64px 64px', display: 'flex', gap: 43, alignItems: 'center' }}>
      <div style={{ width: '35%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...fadeIn(leftFade) }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 32 }}>
          <path d="M14 28H8c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6zm20 0h-6c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6z" fill={theme.colors.primary} />
        </svg>
        <Img src={staticFile('assets/image61.png')} style={{ height: 24, marginBottom: 12, opacity: 0.8 }} />
        <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>Brian Lichtle</p>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, lineHeight: 1.4 }}>CTO<br />ITS Rackspace Technology</p>
      </div>
      <div style={{ width: '65%', borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 24, ...fadeIn(quoteFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
          Kiro를 통해 우리 조직의 놀라운 변화를 목격했습니다. 52주로 예상된 작업을 단 3주 만에 완료하여 효율성이 90% 향상되었습니다. Kiro의 스펙 기반 접근 방식은 복잡한 프로젝트를 체계적으로 관리할 수 있게 해주었고, 팀 전체의 생산성을 극적으로 높였습니다.
        </p>
      </div>
    </AbsoluteFill>
  );
};

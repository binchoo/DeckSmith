/**
 * 슬라이드 41: 고객 인용 — Cloud Engineering Lead
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide41QuoteCloudLead: React.FC = () => {
  const leftFade = useAnimatedValue(0);
  const quoteFade = useAnimatedValue(6);

  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display, padding: '64px 64px', display: 'flex', gap: 43, alignItems: 'center' }}>
      <div style={{ width: '35%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...fadeIn(leftFade) }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 32 }}>
          <path d="M14 28H8c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6zm20 0h-6c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6z" fill={theme.colors.primary} />
        </svg>
        <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>Vivek Velso</p>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, lineHeight: 1.4 }}>Cloud Engineering Lead</p>
      </div>
      <div style={{ width: '65%', borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 24, ...fadeIn(quoteFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
          Kiro의 스펙 문서 접근 방식은 완벽한 프레임워크를 자율적으로 제공하였습니다. 복잡한 클라우드 아키텍처 설계에서도 일관된 품질의 코드를 생성하며, 팀의 개발 표준을 자연스럽게 따릅니다.
        </p>
      </div>
    </AbsoluteFill>
  );
};

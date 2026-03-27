/**
 * 슬라이드 34: 고객 인용 — Socure
 */
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { useAnimatedValue, fadeIn } from '../animations';

export const Slide34QuoteSocure: React.FC = () => {
  const leftFade = useAnimatedValue(0);
  const quoteFade = useAnimatedValue(6);

  return (
    <AbsoluteFill style={{ background: theme.colors.bg, fontFamily: theme.fonts.display, padding: '64px 64px', display: 'flex', gap: 43, alignItems: 'center' }}>
      <div style={{ width: '35%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ...fadeIn(leftFade) }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 32 }}>
          <path d="M14 28H8c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6zm20 0h-6c0-6.627 5.373-12 12-12v6c-3.314 0-6 2.686-6 6z" fill={theme.colors.primary} />
        </svg>
        <Img src={staticFile('assets/image63.png')} style={{ height: 24, marginBottom: 12, opacity: 0.8 }} />
        <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>Arun Kumar</p>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, lineHeight: 1.4 }}>CTO<br />Socure</p>
      </div>
      <div style={{ width: '65%', borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 24, ...fadeIn(quoteFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
          스펙 모드를 사용하여 일반적으로 2-3주가 소요되는 Scala에서 Go로의 마이그레이션 프로젝트를 단 2일 만에 완료했습니다. Kiro의 체계적인 접근 방식이 복잡한 언어 마이그레이션을 놀라울 정도로 효율적으로 만들어 주었습니다.
        </p>
      </div>
    </AbsoluteFill>
  );
};

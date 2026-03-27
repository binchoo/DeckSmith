/**
 * 슬라이드 30: 팀을 위한 Kiro (엔터프라이즈)
 * 3 카드 (아이콘 + 제목 + 설명)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideRight } from '../animations';

const items = [
  { borderColor: theme.colors.primary, iconColor: theme.colors.primary, title: '사용량 모니터링', desc: '향상된 대시보드를 통해 사용량을 파악하고 모니터링', icon: (c: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18 20V10M12 20V4M6 20v-6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { borderColor: theme.colors.primaryLight, iconColor: theme.colors.primaryLight, title: '관리 제어', desc: '관리 제어 기능을 통해 설정을 관리', icon: (c: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke={c} strokeWidth="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke={c} strokeWidth="2"/></svg> },
  { borderColor: theme.colors.warning, iconColor: theme.colors.warning, title: 'AWS IAM Identity Center', desc: 'AWS IAM Identity Center 기반으로 구독 가능', icon: (c: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
];

export const Slide30Enterprise: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const s1 = useAnimatedValue(9);
  const s2 = useAnimatedValue(15);
  const s3 = useAnimatedValue(21);
  const anims = [s1, s2, s3];

  return (
    <SlideLayout>
      <div style={{ marginBottom: 28, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>ENTERPRISE</p>
        <h2 style={{ fontSize: 22, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>팀을 위한 Kiro</h2>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
        {items.map((item, i) => (
          <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 8, padding: '22px 24px', borderLeft: `3px solid ${item.borderColor}`, display: 'flex', gap: 16, alignItems: 'flex-start', ...slideRight(anims[i]) }}>
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon(item.iconColor)}</div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 4 }}>{item.title}</p>
              <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

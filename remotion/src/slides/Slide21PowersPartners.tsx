/**
 * 슬라이드 21: Kiro powers 파트너
 * 3x3 카테고리 그리드
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, useBouncyValue, fadeIn, scalePop } from '../animations';

const categories = [
  { label: 'UI Development', color: theme.colors.primary, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" stroke={c} strokeWidth="2"/><rect x="14" y="3" width="7" height="7" stroke={c} strokeWidth="2"/><rect x="3" y="14" width="7" height="7" stroke={c} strokeWidth="2"/><rect x="14" y="14" width="7" height="7" stroke={c} strokeWidth="2"/></svg> },
  { label: 'Backend', color: theme.colors.primaryLight, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" stroke={c} strokeWidth="2"/><path d="M8 21h8M12 17v4" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'API', color: theme.colors.accent, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 4h16v16H4z" stroke={c} strokeWidth="2"/><path d="M4 9h16M9 4v16" stroke={c} strokeWidth="2"/></svg> },
  { label: 'Full-stack', color: theme.colors.primary, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { label: 'Databases', color: theme.colors.primaryLight, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="5" rx="9" ry="3" stroke={c} strokeWidth="2"/><path d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3" stroke={c} strokeWidth="2"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke={c} strokeWidth="2"/></svg> },
  { label: 'Observability', color: theme.colors.accent, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2"/><path d="M12 6v6l4 2" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg> },
  { label: 'Deployment', color: theme.colors.primary, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { label: 'Agentcore', color: theme.colors.primaryLight, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 10 10" stroke={c} strokeWidth="2" strokeLinecap="round"/><path d="M12 2v10l7-7" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { label: 'Agent Development', color: theme.colors.accent, icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={c} strokeWidth="2" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke={c} strokeWidth="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={c} strokeWidth="2" strokeLinecap="round"/></svg> },
];

export const Slide21PowersPartners: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const catAnims = categories.map((_, i) => useBouncyValue(6 + i * 2.4));

  return (
    <SlideLayout>
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>POWERS · PARTNERS</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>Kiro powers — 파트너</h2>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, alignContent: 'start' }}>
        {categories.map((cat, i) => (
          <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 6, padding: '14px 16px', border: `1px solid ${theme.colors.bgCardBorder}`, display: 'flex', alignItems: 'center', gap: 10, ...scalePop(catAnims[i]) }}>
            <div style={{ width: 28, height: 28, background: theme.colors.bgCardBorder, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {cat.icon(cat.color)}
            </div>
            <p style={{ fontSize: 9, color: theme.colors.white }}>{cat.label}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

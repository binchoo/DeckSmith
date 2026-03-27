/**
 * 슬라이드 26: 작업과 함께 남아있는 맥락
 * 3 카드 (아이콘 + 설명)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideRight } from '../animations';

const items = [
  { borderColor: theme.colors.primary, iconColor: theme.colors.primary, desc: 'Kiro는 피드백을 기억하고 그 패턴을 후속 변경 사항에 적용합니다', icon: (c: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" stroke={c} strokeWidth="2"/><path d="M9 12l2 2 4-4" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { borderColor: theme.colors.primaryLight, iconColor: theme.colors.primaryLight, desc: '기존의 구현과 선호도를 고려합니다', icon: (c: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { borderColor: theme.colors.accent, iconColor: theme.colors.accent, desc: '코드를 다시 설명하거나 동일한 작업을 반복할 필요가 없습니다', icon: (c: string) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
];

export const Slide26Context: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const s1 = useAnimatedValue(9);
  const s2 = useAnimatedValue(15);
  const s3 = useAnimatedValue(21);
  const anims = [s1, s2, s3];

  return (
    <SlideLayout>
      <div style={{ marginBottom: 28, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>AUTONOMOUS AGENT</p>
        <h2 style={{ fontSize: 22, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>작업과 함께 남아있는 맥락</h2>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
        {items.map((item, i) => (
          <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 8, padding: '20px 24px', borderLeft: `3px solid ${item.borderColor}`, display: 'flex', gap: 16, alignItems: 'flex-start', ...slideRight(anims[i]) }}>
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon(item.iconColor)}</div>
            <p style={{ fontSize: 12, color: theme.colors.white, lineHeight: 1.5 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

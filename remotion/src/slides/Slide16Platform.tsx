/**
 * 슬라이드 16: 강력함, 유연성, 그리고 보안
 * 3개 카드 (친숙한 환경, 엔터프라이즈급 보안, 최첨단 모델)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, scalePop } from '../animations';

const cards = [
  {
    title: '친숙한 환경',
    desc: 'VS Code 설정을 간소화된 AI 지원 환경으로 가져올 수 있으며, 터미널에서도 사용 가능',
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke={c} strokeWidth="2" />
        <line x1="8" y1="21" x2="16" y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="17" x2="12" y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    iconColor: theme.colors.primary,
  },
  {
    title: '엔터프라이즈급 보안',
    desc: 'AWS가 만들고 운영합니다',
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="9,12 11,14 15,10" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    iconColor: theme.colors.primaryLight,
  },
  {
    title: '최첨단 모델',
    desc: 'Claude Sonnet 4, 4.5 또는 Haiku 4 모델 선택, Auto 모드',
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    iconColor: theme.colors.accent,
  },
];

export const Slide16Platform: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(15);
  const c3 = useAnimatedValue(21);
  const cardAnims = [c1, c2, c3];

  return (
    <SlideLayout>
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>PLATFORM</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>강력함, 유연성, 그리고 보안</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 16, alignItems: 'stretch' }}>
        {cards.map((card, i) => (
          <div key={i} style={{ flex: 1, background: theme.colors.bgCard, borderRadius: 8, padding: 24, border: `1px solid ${theme.colors.bgCardBorder}`, display: 'flex', flexDirection: 'column', ...scalePop(cardAnims[i]) }}>
            <div style={{ width: 40, height: 40, background: theme.colors.bgCardBorder, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              {card.icon(card.iconColor)}
            </div>
            <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 8 }}>{card.title}</p>
            <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>{card.desc}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

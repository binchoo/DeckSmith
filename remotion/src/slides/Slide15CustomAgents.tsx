/**
 * 슬라이드 15: 사용자 지정 에이전트
 * 3개 카드 (Optimize, Configure, Feedback)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const cards = [
  {
    borderColor: theme.colors.primary,
    iconColor: theme.colors.primary,
    label: 'OPTIMIZE',
    desc: '문서화, 코드 리뷰, 단위 테스트와 같은 특정 작업을 위해 Kiro를 최적화할 수 있습니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 12l10 5 10-5" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.primaryLight,
    iconColor: theme.colors.primaryLight,
    label: 'CONFIGURE',
    desc: '사전 승인된 도구 권한, 컨텍스트 파일 및 프롬프트를 제공합니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.accent,
    iconColor: theme.colors.accent,
    label: 'FEEDBACK',
    desc: '여러분의 피드백을 바탕으로 구축되어 개발 중단을 줄이면서 지능적인 결과물을 제공합니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export const Slide15CustomAgents: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(15);
  const c3 = useAnimatedValue(21);
  const cardAnims = [c1, c2, c3];

  return (
    <SlideLayout>
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>
          CLI · CUSTOM AGENTS
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>
          사용자 지정 에이전트
        </h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 16, alignItems: 'stretch' }}>
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: theme.colors.bgCard,
              borderRadius: 8,
              padding: 24,
              borderTop: `3px solid ${card.borderColor}`,
              display: 'flex',
              flexDirection: 'column',
              ...slideUp(cardAnims[i]),
            }}
          >
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              {card.icon(card.iconColor)}
            </div>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: card.iconColor, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 8 }}>
              {card.label}
            </p>
            <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

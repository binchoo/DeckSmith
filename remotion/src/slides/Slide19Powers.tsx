/**
 * 슬라이드 19: Kiro powers 소개
 * 3개 카드 (Steering, MCP, Hooks) + 하단 태그
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const cards = [
  {
    borderColor: theme.colors.primary,
    iconColor: theme.colors.primary,
    title: 'Steering files for context',
    desc: '에이전트에게 프로젝트별 맞춤 컨텍스트를 제공하는 가이드 파일',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.primaryLight,
    iconColor: theme.colors.primaryLight,
    title: 'MCP servers for access',
    desc: '외부 도구와 서비스에 대한 접근을 제공하는 MCP 서버',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.accent,
    iconColor: theme.colors.accent,
    title: 'Hooks for actions',
    desc: '이벤트 기반 자동화 액션을 트리거하는 훅',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export const Slide19Powers: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(15);
  const c3 = useAnimatedValue(21);
  const cardAnims = [c1, c2, c3];
  const tagsFade = useAnimatedValue(24);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 8, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>POWERS</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', marginBottom: 6 }}>Kiro powers를 소개합니다</h2>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>공유 가능한 모범 사례를 통해 Kiro 에이전트 기능을 확장합니다</p>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 16, alignItems: 'stretch', marginTop: 16 }}>
        {cards.map((card, i) => (
          <div key={i} style={{ flex: 1, background: theme.colors.bgCard, borderRadius: 8, padding: 24, borderTop: `3px solid ${card.borderColor}`, display: 'flex', flexDirection: 'column', ...slideUp(cardAnims[i]) }}>
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              {card.icon(card.iconColor)}
            </div>
            <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 8 }}>{card.title}</p>
            <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{card.desc}</p>
          </div>
        ))}
      </div>

      {/* 하단 태그 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 16, marginBottom: 12, ...fadeIn(tagsFade) }}>
        <span style={{ fontSize: 9, color: theme.colors.textMuted }}>커뮤니티 교류</span>
        <span style={{ fontSize: 9, color: theme.colors.textMuted }}>·</span>
        <span style={{ fontSize: 9, color: theme.colors.textMuted }}>ISV 사용 사례</span>
        <span style={{ fontSize: 9, color: theme.colors.textMuted }}>·</span>
        <span style={{ fontSize: 9, color: theme.colors.textMuted }}>전문 사용 사례</span>
      </div>
    </SlideLayout>
  );
};

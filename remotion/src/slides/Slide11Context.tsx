/**
 * 슬라이드 11: 고급 컨텍스트 관리
 * 3개 카드 (MCP, Steering Files, Visual Input)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const cards = [
  {
    borderColor: theme.colors.primary,
    iconColor: theme.colors.primary,
    label: 'MCP INTEGRATION',
    desc: '네이티브 MCP 통합을 통해 문서, 데이터베이스, API 등에 연결합니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.primaryLight,
    iconColor: theme.colors.primaryLight,
    label: 'STEERING FILES',
    desc: '각 프로젝트의 스티어링 파일을 통해 Kiro 에이전트가 상호작용하는 방식을 설정합니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="14,2 14,8 20,8" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.accent,
    iconColor: theme.colors.accent,
    label: 'VISUAL INPUT',
    desc: 'UI 디자인 이미지나 아키텍처 화이트보드 세션의 사진을 전달하면, Kiro가 이를 사용하여 구현을 안내할 수 있습니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke={c} strokeWidth="2" />
        <circle cx="8.5" cy="8.5" r="1.5" fill={c} />
        <polyline points="21,15 16,10 5,21" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export const Slide11Context: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(15);
  const c3 = useAnimatedValue(21);
  const cardAnims = [c1, c2, c3];

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>
          IDE · CONTEXT
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>
          고급 컨텍스트 관리
        </h2>
      </div>

      {/* 카드 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              background: theme.colors.bgCard,
              borderRadius: 8,
              padding: '18px 24px',
              borderLeft: `3px solid ${card.borderColor}`,
              display: 'flex',
              gap: 16,
              alignItems: 'flex-start',
              ...slideUp(cardAnims[i]),
            }}
          >
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {card.icon(card.iconColor)}
            </div>
            <div>
              <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: card.iconColor, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 6 }}>
                {card.label}
              </p>
              <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

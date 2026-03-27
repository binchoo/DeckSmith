/**
 * 슬라이드 04: 에이전트 개발이 가져올 미래
 * 3개 카드 (자율성, 더 높은 품질, 진정한 협업)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const cards = [
  {
    label: '자율성',
    labelColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    desc: '에이전트는 자율적으로 점점 더 까다로워지는 작업을 수행하고 완료할 수 있습니다',
  },
  {
    label: '더 높은 품질',
    labelColor: theme.colors.primaryLight,
    borderColor: theme.colors.primaryLight,
    desc: '테스트 커버리지 확대, 코드 문서화, 성능 최적화, 보안 취약점 해결과 같은 어려운 작업을 처리합니다',
  },
  {
    label: '진정한 협업',
    labelColor: theme.colors.accent,
    borderColor: theme.colors.accent,
    desc: '개발자와 에이전트가 서로 협력하여 더 많은 것을 완성합니다',
  },
];

export const Slide04Future: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const card1 = useAnimatedValue(9);   // 0.3s
  const card2 = useAnimatedValue(15);  // 0.5s
  const card3 = useAnimatedValue(21);  // 0.7s
  const cardAnims = [card1, card2, card3];

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 28, ...fadeIn(headerFade) }}>
        <p
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 9,
            color: theme.colors.primaryLight,
            letterSpacing: '0.04em',
            textTransform: 'uppercase' as const,
            marginBottom: 8,
          }}
        >
          FUTURE OF DEVELOPMENT
        </p>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          에이전트 개발이 가져올 미래
        </h2>
      </div>

      {/* 카드 3개 */}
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
            <p
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 9,
                color: card.labelColor,
                textTransform: 'uppercase' as const,
                letterSpacing: '0.04em',
                marginBottom: 10,
              }}
            >
              {card.label}
            </p>
            <p style={{ fontSize: 11, color: theme.colors.textSecondary, lineHeight: 1.5 }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

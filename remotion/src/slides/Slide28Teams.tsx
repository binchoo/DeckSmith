/**
 * 슬라이드 28: Kiro autonomous agent for teams
 * 2x2 그리드 + 배지
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

const cards = [
  { title: '스택 전반에서 작동', desc: '프론트엔드부터 인프라까지 전체 기술 스택을 이해하고 작업합니다', color: theme.colors.primary },
  { title: '팀으로부터 배움', desc: '팀의 코딩 패턴과 선호도를 학습하여 일관된 결과를 제공합니다', color: theme.colors.primaryLight },
  { title: '집중할 시간 보호', desc: '반복적인 작업을 대신 처리하여 개발자가 핵심 문제에 집중할 수 있게 합니다', color: theme.colors.accent },
  { title: '함께 빠르게 출시', desc: '팀 전체의 개발 속도를 높여 더 빠른 제품 출시를 지원합니다', color: theme.colors.warning },
];

export const Slide28Teams: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(14);
  const c3 = useAnimatedValue(18);
  const c4 = useAnimatedValue(23);
  const cardAnims = [c1, c2, c3, c4];
  const badgePop = useBouncyValue(27);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 6, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>AUTONOMOUS AGENT · TEAMS</p>
        <h2 style={{ fontSize: 22, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', marginBottom: 6 }}>Kiro autonomous agent for teams</h2>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>맥락과 협업을 하나로 모아, 엔지니어링 팀과 함께 협력하여 영향력을 극대화합니다</p>
      </div>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
        {cards.map((card, i) => (
          <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 8, padding: 20, borderTop: `3px solid ${card.color}`, display: 'flex', flexDirection: 'column', ...slideUp(cardAnims[i]) }}>
            <p style={{ fontSize: 14, fontWeight: 500, color: theme.colors.white, marginBottom: 6 }}>{card.title}</p>
            <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{card.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12, marginBottom: 10, ...scalePop(badgePop) }}>
        <span style={{ background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`, color: theme.colors.white, fontSize: 9, fontWeight: 500, padding: '6px 16px', borderRadius: 20, letterSpacing: '0.02em' }}>Now available in gated preview!</span>
      </div>
    </SlideLayout>
  );
};

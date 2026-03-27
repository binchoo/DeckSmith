/**
 * 슬라이드 29: 자율 에이전트 요약
 * 2x2 그리드 + 배지
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

const cards = [
  { label: '지속적인 맥락', desc: '내구성이 뛰어나고 세션에 구애 받지 않는 작업 메모리', color: theme.colors.primary },
  { label: '매번 더 나아지는 상호작용', desc: '모든 상호작용에서 배우고 적응합니다', color: theme.colors.primaryLight },
  { label: '저장소 전반 범위', desc: '하나의 계획으로 여러 저장소에 일관된 변경사항 적용', color: theme.colors.accent },
  { label: '자율 작업', desc: '자체적으로 맞춤화된 환경에서도 독립적으로 수행', color: theme.colors.warning },
];

export const Slide29AutonomousSummary: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(14);
  const c3 = useAnimatedValue(18);
  const c4 = useAnimatedValue(23);
  const cardAnims = [c1, c2, c3, c4];
  const badgePop = useBouncyValue(27);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 20, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>AUTONOMOUS AGENT</p>
        <h2 style={{ fontSize: 22, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>당신의 흐름을 확장하는 자율 에이전트</h2>
      </div>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {cards.map((card, i) => (
          <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 8, padding: '18px 20px', border: `1px solid ${theme.colors.bgCardBorder}`, ...slideUp(cardAnims[i]) }}>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: card.color, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 8 }}>{card.label}</p>
            <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{card.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14, marginBottom: 10, ...scalePop(badgePop) }}>
        <span style={{ background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`, color: theme.colors.white, fontSize: 9, fontWeight: 500, padding: '6px 16px', borderRadius: 20, letterSpacing: '0.02em' }}>Now available in gated preview!</span>
      </div>
    </SlideLayout>
  );
};

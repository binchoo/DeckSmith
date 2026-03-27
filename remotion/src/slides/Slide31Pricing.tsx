/**
 * 슬라이드 31: 가격
 * 4개 가격 카드 (Free, Pro, Pro+, Power)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const tiers = [
  { label: 'Free Tier', price: '$0', credits: '50 크레딧', note: '소셜 로그인 시\n월간', color: theme.colors.textMuted, borderColor: theme.colors.bgCardBorder },
  { label: 'Pro Tier', price: '$20', credits: '1,000 크레딧', note: '포함', color: theme.colors.primary, borderColor: theme.colors.primary },
  { label: 'Pro+ Tier', price: '$40', credits: '2,000 크레딧', note: '포함', color: theme.colors.primaryLight, borderColor: theme.colors.primaryLight },
  { label: 'Power Tier', price: '$200', credits: '10,000 크레딧', note: '포함', color: theme.colors.warning, borderColor: theme.colors.warning },
];

export const Slide31Pricing: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const t1 = useAnimatedValue(6);
  const t2 = useAnimatedValue(11);
  const t3 = useAnimatedValue(15);
  const t4 = useAnimatedValue(20);
  const tierAnims = [t1, t2, t3, t4];
  const noteFade = useAnimatedValue(18);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 20, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>PRICING</p>
        <h2 style={{ fontSize: 22, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>가격</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 12, alignItems: 'stretch' }}>
        {tiers.map((tier, i) => (
          <div key={i} style={{ flex: 1, background: theme.colors.bgCard, borderRadius: 8, padding: '18px 16px', border: `1px solid ${tier.borderColor}`, display: 'flex', flexDirection: 'column', ...slideUp(tierAnims[i]) }}>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: tier.color, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 10 }}>{tier.label}</p>
            <p style={{ fontSize: 20, fontWeight: 400, color: theme.colors.white, marginBottom: 4 }}>
              {tier.price}<span style={{ fontSize: 10, color: theme.colors.textMuted }}>/월</span>
            </p>
            <div style={{ borderTop: `1px solid ${theme.colors.bgCardBorder}`, margin: '10px 0', paddingTop: 10 }}>
              <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>
                {i === 0 ? '소셜 로그인 시' : ''}{i === 0 && <br />}
                {i === 0 ? '월간 ' : ''}<span style={{ color: theme.colors.white, fontWeight: 500 }}>{tier.credits}</span>
                {i > 0 && <><br />포함</>}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', ...fadeIn(noteFade) }}>
        <p style={{ fontSize: 9, color: theme.colors.textMuted, textAlign: 'center' }}>유료 플랜에서는 추가 사용에 대해 추가 크레딧 당 $0.04 과금이 적용됩니다</p>
        <p style={{ fontSize: 9, color: theme.colors.primaryLight, textAlign: 'center' }}>하나의 구독으로 Kiro IDE와 CLI 모두 사용 가능</p>
      </div>
    </SlideLayout>
  );
};

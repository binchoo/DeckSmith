/**
 * 슬라이드 18: 전문적 개발을 위한 에이전트 어려움
 * 좌측 문제점 리스트 + 우측 큰 텍스트
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideRight } from '../animations';

const problems = [
  { label: '컨텍스트 과부하', color: theme.colors.danger },
  { label: '개발자 전문가 협업 제한', color: theme.colors.warning },
  { label: '개발 도구 방법론 없음', color: theme.colors.primaryLight },
  { label: '도메인 전문 지식 미체계화', color: theme.colors.primary },
];

export const Slide18PowersChallenge: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const i1 = useAnimatedValue(9);
  const i2 = useAnimatedValue(14);
  const i3 = useAnimatedValue(18);
  const i4 = useAnimatedValue(23);
  const itemAnims = [i1, i2, i3, i4];
  const rightFade = useAnimatedValue(15);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>POWERS</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
          전문적 개발을 위해,<br />에이전트들은 어려움을 겪고 있습니다
        </h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 24, alignItems: 'stretch' }}>
        {/* 좌측 */}
        <div style={{ width: '40%', display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center' }}>
          {problems.map((p, i) => (
            <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 6, padding: '12px 16px', borderLeft: `3px solid ${p.color}`, ...slideRight(itemAnims[i]) }}>
              <p style={{ fontSize: 12, color: theme.colors.white }}>{p.label}</p>
            </div>
          ))}
        </div>
        {/* 우측 */}
        <div style={{ width: '60%', display: 'flex', alignItems: 'center', padding: 24, background: theme.colors.bgCard, borderRadius: 8, border: `1px solid ${theme.colors.bgCardBorder}`, ...fadeIn(rightFade) }}>
          <p style={{ fontSize: 18, fontWeight: 400, color: theme.colors.white, lineHeight: 1.5, letterSpacing: '-0.01em' }}>
            AI 에이전트는 사용 사례 전문가가 제공한 <span style={{ color: theme.colors.primaryLight }}>맞춤형 컨텍스트</span>에 동적으로 접근할 수 있어야 합니다
          </p>
        </div>
      </div>
    </SlideLayout>
  );
};

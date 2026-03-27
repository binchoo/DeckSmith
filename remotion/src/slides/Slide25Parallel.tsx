/**
 * 슬라이드 25: 병렬 수행
 * 3 스텝 카드 (원형 번호)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideRight } from '../animations';

const steps = [
  { num: '1', color: theme.colors.primary, desc: '채팅하고, 필요한 변경사항이나 원하는 개선 사항을 설명하세요' },
  { num: '2', color: theme.colors.primaryLight, desc: (<>최대 <span style={{ color: theme.colors.primaryLight, fontWeight: 500 }}>10개의 작업</span>을 동시에 실행할 수 있습니다</>) },
  { num: '3', color: theme.colors.accent, desc: '작업 완료 시점을 스스로 파악합니다' },
];

export const Slide25Parallel: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const s1 = useAnimatedValue(9);
  const s2 = useAnimatedValue(15);
  const s3 = useAnimatedValue(21);
  const stepAnims = [s1, s2, s3];

  return (
    <SlideLayout>
      <div style={{ marginBottom: 28, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>AUTONOMOUS AGENT</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>작업 흐름을 차단하지 않는 병렬 수행</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
        {steps.map((step, i) => (
          <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 8, padding: '20px 24px', borderLeft: `3px solid ${step.color}`, display: 'flex', gap: 16, alignItems: 'center', ...slideRight(stepAnims[i]) }}>
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontFamily: theme.fonts.mono, fontSize: 12, color: step.color, fontWeight: 600 }}>{step.num}</span>
            </div>
            <p style={{ fontSize: 12, color: theme.colors.white, lineHeight: 1.5 }}>{step.desc}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

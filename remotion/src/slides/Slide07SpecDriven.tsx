/**
 * 슬라이드 07: 스펙 기반 개발 프로세스 플로우
 * 좌측 설명 + 우측 6단계 프로세스 카드
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const steps = [
  { num: '01', label: '디자인 기획', color: theme.colors.primaryLight, borderColor: theme.colors.bgCardBorder },
  { num: '02', label: '구현', color: theme.colors.primary, borderColor: theme.colors.bgCardBorder },
  { num: '03', label: '테스트 & QA', color: theme.colors.primaryLight, borderColor: theme.colors.bgCardBorder },
  { num: '04', label: '배포', color: theme.colors.primary, borderColor: theme.colors.bgCardBorder },
  { num: '05', label: '관리', color: theme.colors.primaryLight, borderColor: theme.colors.bgCardBorder },
  { num: '06', label: '이슈 발견', color: theme.colors.danger, borderColor: theme.colors.danger },
];

export const Slide07SpecDriven: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const descUp = useAnimatedValue(6); // d2
  // 스텝 애니메이션: 0.4s 간격으로 시작
  const s1 = useAnimatedValue(12);
  const s2 = useAnimatedValue(17);
  const s3 = useAnimatedValue(21);
  const s4 = useAnimatedValue(26);
  const s5 = useAnimatedValue(30);
  const s6 = useAnimatedValue(35);
  const stepAnims = [s1, s2, s3, s4, s5, s6];
  // 화살표 페이드
  const a1 = useAnimatedValue(17);
  const a2 = useAnimatedValue(21);
  const a3 = useAnimatedValue(26);
  const a4 = useAnimatedValue(30);
  const a5 = useAnimatedValue(35);
  const arrowAnims = [a1, a2, a3, a4, a5];

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 32, ...fadeIn(headerFade) }}>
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
          SOLUTION
        </p>
        <h2
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          해결책: 스펙 기반 <span style={{ color: theme.colors.primaryLight }}>Spec-driven</span> 개발
        </h2>
      </div>

      {/* 본문: 좌 40% / 우 60% */}
      <div style={{ flex: 1, display: 'flex', gap: 32, alignItems: 'center' }}>
        {/* 좌측 설명 */}
        <div style={{ width: '40%', ...slideUp(descUp) }}>
          <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.7 }}>
            "Vibe coding"으로 프로토타입을 출시하고, 기존 SDLC 방식으로 제품을 출시합니다
          </p>
        </div>

        {/* 우측 프로세스 플로우 */}
        <div style={{ width: '60%', display: 'flex', flexWrap: 'wrap', gap: 11, alignItems: 'center', justifyContent: 'center' }}>
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <div
                style={{
                  background: theme.colors.bgCard,
                  borderRadius: 8,
                  padding: '13px 19px',
                  border: `1px solid ${step.borderColor}`,
                  textAlign: 'center',
                  minWidth: 107,
                  opacity: stepAnims[i],
                  transform: `translateY(${(1 - stepAnims[i]) * 21}px)`,
                }}
              >
                <p style={{ fontSize: 9, color: step.color, marginBottom: 4 }}>{step.num}</p>
                <p style={{ fontSize: 9, color: theme.colors.white }}>{step.label}</p>
              </div>
              {i < 5 && (
                <span style={{ color: theme.colors.textMuted, fontSize: 10, opacity: arrowAnims[i] * 0.5 }}>→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

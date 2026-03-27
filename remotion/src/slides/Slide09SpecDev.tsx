/**
 * 슬라이드 09: 스펙 기반 개발 상세
 * 좌측 3스텝 카드 + 우측 데모 스크린샷
 */
import React from 'react';
import { Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const steps = [
  {
    num: '1',
    numColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    label: 'REQUIREMENTS',
    desc: '프롬프트를 요구사항, 디자인, 작업으로 명확하게 전환',
  },
  {
    num: '2',
    numColor: theme.colors.primaryLight,
    borderColor: theme.colors.primaryLight,
    label: 'ITERATE',
    desc: '스펙과 아키텍처를 Kiro와 반복 작업',
  },
  {
    num: '3',
    numColor: theme.colors.accent,
    borderColor: theme.colors.accent,
    label: 'IMPLEMENT',
    desc: '사용자가 제어권을 유지하며 스펙 구현',
  },
];

export const Slide09SpecDev: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const s1 = useAnimatedValue(9);   // 0.3s
  const s2 = useAnimatedValue(15);  // 0.5s
  const s3 = useAnimatedValue(21);  // 0.7s
  const stepAnims = [s1, s2, s3];
  const imgFade = useAnimatedValue(12); // d4

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 16, ...fadeIn(headerFade) }}>
        <p
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 9,
            color: theme.colors.primaryLight,
            letterSpacing: '0.04em',
            textTransform: 'uppercase' as const,
            marginBottom: 6,
          }}
        >
          IDE · SPEC-DRIVEN
        </p>
        <h2
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          스펙 기반 개발
        </h2>
      </div>

      {/* 메인: 좌측 스텝 + 우측 이미지 */}
      <div style={{ flex: 1, display: 'flex', gap: 20, minHeight: 0 }}>
        {/* 좌측: 3 스텝 */}
        <div style={{ width: 200, display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                background: theme.colors.bgCard,
                borderRadius: 6,
                padding: '12px 14px',
                borderLeft: `3px solid ${step.borderColor}`,
                ...slideUp(stepAnims[i]),
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 9,
                    color: step.numColor,
                    fontWeight: 600,
                  }}
                >
                  {step.num}
                </span>
                <p
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 7,
                    color: theme.colors.textMuted,
                    textTransform: 'uppercase' as const,
                    letterSpacing: '0.04em',
                  }}
                >
                  {step.label}
                </p>
              </div>
              <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 우측: 데모 스크린샷 */}
        <div
          style={{
            flex: 1,
            borderRadius: 8,
            border: `1px solid ${theme.colors.bgCardBorder}`,
            overflow: 'hidden',
            minHeight: 0,
            ...fadeIn(imgFade),
          }}
        >
          <Img
            src={staticFile('assets/image6.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 7 }}
          />
        </div>
      </div>
    </SlideLayout>
  );
};

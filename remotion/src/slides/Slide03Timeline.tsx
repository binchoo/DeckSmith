/**
 * 슬라이드 03: AI Evolution 타임라인
 * 2024 어시스턴트 → 2025 에이전트 → 2026 자율성
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp, growX } from '../animations';

const eras = [
  {
    year: '2024',
    label: '어시스턴트',
    desc: '개발자들이 코드를 더 빠르게 작성하도록 지원',
    highlight: false,
    yearBg: `${theme.colors.bgInput}`,
    yearBorder: `1px solid ${theme.colors.bgInput}`,
    yearColor: theme.colors.textSecondary,
    labelColor: theme.colors.white,
  },
  {
    year: '2025',
    label: '에이전트',
    desc: '제한된 독립성 안에서 전체 개발 작업을 완성',
    highlight: true,
    yearBg: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`,
    yearBorder: 'none',
    yearColor: theme.colors.white,
    labelColor: theme.colors.primaryLight,
  },
  {
    year: '2026',
    label: '자율성',
    desc: '사람과 반복하여 전체 개발 작업을 완성',
    highlight: false,
    yearBg: `${theme.colors.bgInput}`,
    yearBorder: `1px solid ${theme.colors.bgInput}`,
    yearColor: theme.colors.textSecondary,
    labelColor: theme.colors.white,
  },
];

export const Slide03Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerFade = useAnimatedValue(0);
  const era1 = useAnimatedValue(9);   // 0.3s
  const era2 = useAnimatedValue(18);  // 0.6s
  const era3 = useAnimatedValue(27);  // 0.9s
  const eraAnims = [era1, era2, era3];

  // 연결선 성장
  const line1 = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 200, mass: 0.5, stiffness: 200 } });
  const line2 = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 200, mass: 0.5, stiffness: 200 } });
  const lines = [line1, line2];

  // 자율성 바
  const barFade = useAnimatedValue(21); // d7
  const barGrow = spring({ frame: Math.max(0, frame - 21), fps, config: { damping: 200, mass: 0.5, stiffness: 200 } });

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
          AI EVOLUTION
        </p>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          AI는 소프트웨어를 변화시키고 있습니다
        </h2>
      </div>

      {/* 타임라인 */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', width: '100%', gap: 0 }}>
          {eras.map((era, i) => (
            <div key={i} style={{ flex: 1, ...slideUp(eraAnims[i]) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <div
                  style={{
                    padding: '4px 12px',
                    background: era.yearBg,
                    borderRadius: 4,
                    border: era.yearBorder,
                  }}
                >
                  <p
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 11,
                      color: era.yearColor,
                    }}
                  >
                    {era.year}
                  </p>
                </div>
                {/* 연결선 (마지막 era 제외) */}
                {i < 2 && (
                  <div
                    style={{
                      flex: 1,
                      height: 2,
                      background: i === 0
                        ? `linear-gradient(to right, ${theme.colors.textMuted}, ${theme.colors.primary})`
                        : `linear-gradient(to right, ${theme.colors.primaryLight}, ${theme.colors.bgInput})`,
                      transformOrigin: 'left',
                      transform: `scaleX(${lines[i]})`,
                    }}
                  />
                )}
              </div>
              <p style={{ fontSize: 15, color: era.labelColor, marginBottom: 6 }}>{era.label}</p>
              <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{era.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 자율성 스케일 바 */}
      <div style={{ marginTop: 16, marginBottom: 16, ...fadeIn(barFade) }}>
        <div
          style={{
            height: 4,
            background: theme.colors.bgCardBorder,
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '66%',
              height: '100%',
              background: `linear-gradient(to right, ${theme.colors.primary}, ${theme.colors.primaryLight})`,
              borderRadius: 2,
              transformOrigin: 'left',
              transform: `scaleX(${barGrow})`,
            }}
          />
        </div>
        <p
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 8,
            color: theme.colors.textMuted,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.04em',
            marginTop: 4,
            textAlign: 'right' as const,
          }}
        >
          자율성 →
        </p>
      </div>
    </SlideLayout>
  );
};

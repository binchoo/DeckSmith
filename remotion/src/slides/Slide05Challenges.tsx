/**
 * 슬라이드 05: AI 개발의 도전 과제
 * 3개 챌린지 카드 (좌측 컬러 보더 + 아이콘)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideLeft } from '../animations';

const challenges = [
  {
    borderColor: theme.colors.danger,
    iconColor: theme.colors.danger,
    title: 'AI 개발 확장',
    desc: 'AI 코딩 도구는 작은 작업에는 탁월하지만 복잡한 프로젝트에서는 실패할 수 있습니다',
    // 번개 아이콘 SVG path
    iconPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  },
  {
    borderColor: theme.colors.warning,
    iconColor: theme.colors.warning,
    title: '코드 품질',
    desc: '코드 품질을 유지하면서 PoC 단계부터 프로덕션까지 진행하는 것은 점점 더 어려워지고 있습니다',
    // 방패 아이콘 SVG path
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
  {
    borderColor: theme.colors.primaryLight,
    iconColor: theme.colors.primaryLight,
    title: '제한적인 제어',
    desc: '기존 도구는 에이전트와 협업하거나 관리하기가 어렵습니다',
    // 원+십자 아이콘 (circle + plus)
    iconPath: '',
    isCirclePlus: true,
  },
];

const IconSvg: React.FC<{ color: string; path: string }> = ({ color, path }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d={path} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CirclePlusIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
    <path d="M8 12h8M12 8v8" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Slide05Challenges: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const ch1 = useAnimatedValue(9);   // 0.3s
  const ch2 = useAnimatedValue(15);  // 0.5s
  const ch3 = useAnimatedValue(21);  // 0.7s
  const chAnims = [ch1, ch2, ch3];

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
          CHALLENGES
        </p>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          AI 개발의 도전 과제
        </h2>
      </div>

      {/* 챌린지 카드 */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        {challenges.map((ch, i) => (
          <div
            key={i}
            style={{
              background: theme.colors.bgCard,
              borderRadius: 8,
              padding: '18px 24px',
              borderLeft: `3px solid ${ch.borderColor}`,
              display: 'flex',
              gap: 16,
              alignItems: 'flex-start',
              ...slideLeft(chAnims[i]),
            }}
          >
            {/* 아이콘 */}
            <div
              style={{
                width: 36,
                height: 36,
                background: theme.colors.bgCardBorder,
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {ch.isCirclePlus ? (
                <CirclePlusIcon color={ch.iconColor} />
              ) : (
                <IconSvg color={ch.iconColor} path={ch.iconPath} />
              )}
            </div>
            {/* 텍스트 */}
            <div>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: theme.colors.white,
                  marginBottom: 4,
                }}
              >
                {ch.title}
              </p>
              <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>
                {ch.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

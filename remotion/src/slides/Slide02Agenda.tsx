/**
 * 슬라이드 02: Agenda
 * 4개 아젠다 항목이 순차적으로 슬라이드 업
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const agendaItems = [
  'AI가 소프트웨어 구축 및 운영 방식을 변화시키고 있습니다',
  '스펙 기반 개발',
  'Kiro 클라이언트들',
  '엔터프라이즈 가격 정책',
];

export const Slide02Agenda: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const item1 = useAnimatedValue(9);   // 0.3s
  const item2 = useAnimatedValue(15);  // 0.5s
  const item3 = useAnimatedValue(21);  // 0.7s
  const item4 = useAnimatedValue(27);  // 0.9s
  const footerFade = useAnimatedValue(24); // d8

  const itemAnimations = [item1, item2, item3, item4];

  return (
    <SlideLayout showFooter={true}>
      {/* 헤더 */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 32,
          ...fadeIn(headerFade),
        }}
      >
        <h2
          style={{
            fontSize: 24,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          Agenda
        </h2>
        <p
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 9,
            color: theme.colors.textMuted,
          }}
        >
          02
        </p>
      </div>

      {/* 아젠다 리스트 */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {agendaItems.map((text, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '14px 0',
              borderBottom:
                i < agendaItems.length - 1
                  ? `1px solid ${theme.colors.bgCardBorder}`
                  : 'none',
              ...slideUp(itemAnimations[i]),
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: theme.fonts.mono,
                fontSize: 14,
                color: theme.colors.white,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <p style={{ fontSize: 16, color: theme.colors.white }}>{text}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

/**
 * 슬라이드 17: AI 에이전트는 다재다능
 * 좌측 일반 작업 리스트 + 우측 전문 작업 그리드
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp, slideRight, slideLeft } from '../animations';

const generalTasks = ['코드 구조화', '테스트', '리뷰', '완성', '업데이트', '문서화'];
const specialTasks = [
  { label: '프론트엔드', color: theme.colors.primaryLight },
  { label: '데이터베이스', color: theme.colors.primary },
  { label: 'API', color: theme.colors.primaryLight },
  { label: '백엔드', color: theme.colors.primary },
  { label: '배포', color: theme.colors.primaryLight },
  { label: 'AI 에이전트', color: theme.colors.primary },
];

export const Slide17Versatile: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const titleUp = useAnimatedValue(3);
  const leftSlide = useAnimatedValue(12);
  const rightSlide = useAnimatedValue(18);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 16, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const }}>POWERS</p>
      </div>
      <div style={{ marginBottom: 32, ...slideUp(titleUp) }}>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', lineHeight: 1.4 }}>
          AI 에이전트는 전문가라기보다는<br />여전히 <span style={{ color: theme.colors.primaryLight }}>다재다능</span>합니다
        </h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 24, alignItems: 'stretch' }}>
        {/* 좌측 */}
        <div style={{ width: '40%', background: theme.colors.bgCard, borderRadius: 8, padding: '20px 24px', border: `1px solid ${theme.colors.bgCardBorder}`, ...slideRight(leftSlide) }}>
          <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: theme.colors.textMuted, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 14 }}>일반적인 개발 작업</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {generalTasks.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: theme.colors.textMuted, flexShrink: 0 }} />
                <p style={{ fontSize: 12, color: theme.colors.textSecondary }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
        {/* 우측 */}
        <div style={{ width: '60%', background: theme.colors.bgCard, borderRadius: 8, padding: '20px 24px', border: `1px solid ${theme.colors.primaryLight}`, ...slideLeft(rightSlide) }}>
          <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: theme.colors.primaryLight, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 14 }}>전문적 개발 작업</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {specialTasks.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                <p style={{ fontSize: 12, color: theme.colors.white }}>{t.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

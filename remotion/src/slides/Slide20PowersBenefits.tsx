/**
 * 슬라이드 20: Kiro powers 혜택
 * 좌측 개발~배포 + 우측 Power 혜택
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideRight, slideLeft } from '../animations';

const leftItems = ['풀스택 개발 지원', '자동화된 빌드 및 배포', '성능 및 보안 가시성'];
const rightItems = ['ISV 모범 사례 내장', '타게팅된 컨텍스트 제공', '동적 로딩으로 효율적 리소스 관리', '원클릭 다운로드 및 설치', '팀 요구에 맞는 커스터마이징'];

export const Slide20PowersBenefits: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const leftSlide = useAnimatedValue(9);
  const rightSlide = useAnimatedValue(15);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>POWERS</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>Kiro powers — 혜택</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 24, alignItems: 'stretch' }}>
        <div style={{ flex: 1, background: theme.colors.bgCard, borderRadius: 8, padding: '20px 24px', border: `1px solid ${theme.colors.bgCardBorder}`, ...slideRight(leftSlide) }}>
          <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: theme.colors.primaryLight, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 16 }}>개발부터 배포까지</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {leftItems.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: theme.colors.primaryLight, flexShrink: 0, marginTop: 5 }} />
                <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, background: theme.colors.bgCard, borderRadius: 8, padding: '20px 24px', border: `1px solid ${theme.colors.primaryLight}`, ...slideLeft(rightSlide) }}>
          <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: theme.colors.primaryLight, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 16 }}>Kiro Power 혜택</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {rightItems.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: theme.colors.primary, flexShrink: 0, marginTop: 5 }} />
                <p style={{ fontSize: 12, color: theme.colors.white, lineHeight: 1.5 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

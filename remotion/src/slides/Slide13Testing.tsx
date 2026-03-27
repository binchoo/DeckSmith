/**
 * 슬라이드 13: 속성 기반 테스트
 * 좌측 Q&A 카드 + 우측 코드 블록 수식
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, slideRight, scalePop } from '../animations';

export const Slide13Testing: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const qUp = useAnimatedValue(3);    // d1
  const aUp = useAnimatedValue(9);    // d3
  const codePop = useAnimatedValue(6); // d2
  const line1 = useAnimatedValue(18);  // 0.6s
  const line2 = useAnimatedValue(27);  // 0.9s
  const line3 = useAnimatedValue(36);  // 1.2s

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 16, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 6 }}>
          IDE · TESTING
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>
          속성 기반 테스트를 통한 사양 정확성
        </h2>
      </div>

      {/* 메인 */}
      <div style={{ flex: 1, display: 'flex', gap: 24, minHeight: 0 }}>
        {/* 좌측 */}
        <div style={{ width: 210, display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0, justifyContent: 'center' }}>
          <div style={{ background: theme.colors.bgCard, borderRadius: 6, padding: 14, borderLeft: `3px solid ${theme.colors.primary}`, ...slideUp(qUp) }}>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 7, color: theme.colors.primary, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 6 }}>QUESTION</p>
            <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>사용자의 의도가 생성된 결과물과 일치하는지 어떻게 검증하나요?</p>
          </div>
          <div style={{ background: theme.colors.bgCard, borderRadius: 6, padding: 14, borderLeft: `3px solid ${theme.colors.primaryLight}`, ...slideUp(aUp) }}>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 7, color: theme.colors.primaryLight, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 6 }}>ANSWER</p>
            <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>스펙에서 속성(property)을 추출하고, 임의 입력으로 전제조건과 술어를 반복 검증합니다</p>
          </div>
        </div>

        {/* 우측: 코드 블록 */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: theme.colors.bgCard, borderRadius: 10, padding: '32px 36px', border: `1px solid ${theme.colors.bgCardBorder}`, width: '100%', ...scalePop(codePop) }}>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: '#9999A5', marginBottom: 20, letterSpacing: '0.02em' }}>A property looks like:</p>
            <div style={{ paddingLeft: 8, borderLeft: `2px solid ${theme.colors.primary}` }}>
              <p style={{ fontFamily: theme.fonts.mono, fontSize: 14, color: theme.colors.white, lineHeight: 2.2, letterSpacing: '-0.01em', ...slideRight(line1) }}>
                <span style={{ color: '#C88AFF', fontStyle: 'italic' }}>for any</span>{' '}
                <span style={{ color: '#9999A5' }}>(</span>
                <span style={{ color: '#33D6C9' }}>x</span>
                <span style={{ color: '#9999A5' }}>,</span>{' '}
                <span style={{ color: '#33D6C9' }}>y</span>
                <span style={{ color: '#9999A5' }}>, …)</span>
              </p>
              <p style={{ fontFamily: theme.fonts.mono, fontSize: 14, color: theme.colors.white, lineHeight: 2.2, letterSpacing: '-0.01em', paddingLeft: 16, ...slideRight(line2) }}>
                <span style={{ color: '#C88AFF', fontStyle: 'italic' }}>such that</span>{' '}
                <span style={{ color: '#8B6CFF' }}>precondition</span>
                <span style={{ color: '#9999A5' }}>(</span>
                <span style={{ color: '#33D6C9' }}>x</span>
                <span style={{ color: '#9999A5' }}>,</span>{' '}
                <span style={{ color: '#33D6C9' }}>y</span>
                <span style={{ color: '#9999A5' }}>, …)</span>{' '}
                <span style={{ color: '#C88AFF', fontStyle: 'italic' }}>holds</span>
              </p>
              <p style={{ fontFamily: theme.fonts.mono, fontSize: 14, color: theme.colors.white, lineHeight: 2.2, letterSpacing: '-0.01em', paddingLeft: 16, ...slideRight(line3) }}>
                <span style={{ color: '#8B6CFF' }}>predicate</span>
                <span style={{ color: '#9999A5' }}>(</span>
                <span style={{ color: '#33D6C9' }}>x</span>
                <span style={{ color: '#9999A5' }}>,</span>{' '}
                <span style={{ color: '#33D6C9' }}>y</span>
                <span style={{ color: '#9999A5' }}>, …)</span>{' '}
                <span style={{ color: '#C88AFF', fontStyle: 'italic' }}>is true</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

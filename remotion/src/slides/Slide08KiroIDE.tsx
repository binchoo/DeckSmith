/**
 * 슬라이드 08: Kiro IDE 소개
 * 로고 + 헤더 + 중앙 텍스트 + IDE 스크린샷
 */
import React from 'react';
import { Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

export const Slide08KiroIDE: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const logoPop = useBouncyValue(3);    // d1
  const descUp = useAnimatedValue(6);   // d2
  const imgPop = useAnimatedValue(12);  // d4

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 20, ...fadeIn(headerFade) }}>
        <Img
          src={staticFile('assets/image2.png')}
          style={{ height: 36, marginBottom: 10, ...scalePop(logoPop) }}
        />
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
          IDE
        </p>
        <h2
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          프로토타입부터 프로덕션까지 지원하는 AI IDE
        </h2>
      </div>

      {/* 중앙 텍스트 */}
      <div style={{ marginBottom: 20, ...slideUp(descUp) }}>
        <p
          style={{
            fontSize: 14,
            color: theme.colors.textSecondary,
            lineHeight: 1.6,
            textAlign: 'center',
            maxWidth: 520,
            margin: '0 auto',
          }}
        >
          Kiro는 스펙 기반 개발을 통해 AI 코딩에 구조를 도입하여 최상의 작업을 수행할 수 있도록 도와줍니다
        </p>
      </div>

      {/* 이미지 영역 */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderRadius: 8,
          border: `1px solid ${theme.colors.bgCardBorder}`,
          background: theme.colors.bgCard,
          ...scalePop(imgPop),
        }}
      >
        <Img
          src={staticFile('assets/image4.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 7 }}
        />
      </div>
    </SlideLayout>
  );
};

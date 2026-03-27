/**
 * 슬라이드 14: Kiro CLI
 * 헤더 + 설명 + CLI 스크린샷
 */
import React from 'react';
import { Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp, scalePop } from '../animations';

export const Slide14CLI: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const descUp = useAnimatedValue(6);   // d2
  const imgPop = useAnimatedValue(12);  // d4

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 20, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>
          CLI
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>
          이제 터미널에서도 Kiro를 사용할 수 있습니다
        </h2>
      </div>

      {/* 본문 */}
      <div style={{ marginBottom: 20, ...slideUp(descUp) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6, maxWidth: 480 }}>
          아이디어를 신속하고 정확하게 구현하면서, 모든 단계에서 완벽한 통제력을 유지합니다
        </p>
      </div>

      {/* CLI 스크린샷 */}
      <div
        style={{
          flex: 1,
          background: theme.colors.bgCard,
          borderRadius: 8,
          overflow: 'hidden',
          ...scalePop(imgPop),
        }}
      >
        <Img
          src={staticFile('assets/kiro-cli.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 7 }}
        />
      </div>
    </SlideLayout>
  );
};

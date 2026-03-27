/**
 * 슬라이드 27: 다중 저장소 변경
 * 5개 아이템 리스트
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideRight } from '../animations';

const items = [
  { label: '영향 받는 저장소 식별', color: theme.colors.primary },
  { label: '라이브러리 사용 분석', color: theme.colors.primaryLight },
  { label: '패턴에 따라 코드 업데이트', color: theme.colors.primary },
  { label: '테스트 스위트 실행', color: theme.colors.primaryLight },
  { label: '풀 리퀘스트 오픈', color: theme.colors.accent },
];

export const Slide27MultiRepo: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const descFade = useAnimatedValue(6);
  const anims = items.map((_, i) => useAnimatedValue(12 + i * 3));

  return (
    <SlideLayout>
      <div style={{ marginBottom: 20, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>AUTONOMOUS AGENT</p>
        <h2 style={{ fontSize: 22, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em', marginBottom: 8 }}>한 번에 여러 저장소의 변경 수행</h2>
      </div>
      <div style={{ marginBottom: 20, ...fadeIn(descFade) }}>
        <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>작업에 대해 한 번만 설명하세요. Kiro는 다중 저장소 작업을 통합된 작업으로 처리합니다</p>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center' }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, background: theme.colors.bgCard, borderRadius: 6, padding: '14px 20px', ...slideRight(anims[i]) }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
            <p style={{ fontSize: 11, color: theme.colors.white }}>{item.label}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

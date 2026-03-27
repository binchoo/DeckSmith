/**
 * 슬라이드 12: 타임라인 체크포인트
 * 3개 카드 (Rollback, Safety Net, Snapshot)
 */
import React from 'react';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const cards = [
  {
    borderColor: theme.colors.primary,
    iconColor: theme.colors.primary,
    label: 'ROLLBACK',
    desc: '실행 로그 내의 기존 지점으로 롤백합니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <polyline points="1,4 1,10 7,10" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.primaryLight,
    iconColor: theme.colors.primaryLight,
    label: 'SAFETY NET',
    desc: '문제를 해결하기 위한 다양한 접근 과정에서 안전하게 탐색할 수 있도록 도와주는 안전망',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.accent,
    iconColor: theme.colors.accent,
    label: 'SNAPSHOT',
    desc: '각 파일의 수정된 내용을 스냅샷으로 저장하며, 추후 체크포인트로 되돌릴 때 해당 스냅샷으로 복원합니다',
    icon: (c: string) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke={c} strokeWidth="2" />
        <line x1="8" y1="21" x2="16" y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="17" x2="12" y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export const Slide12Timeline: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const c1 = useAnimatedValue(9);
  const c2 = useAnimatedValue(15);
  const c3 = useAnimatedValue(21);
  const cardAnims = [c1, c2, c3];

  return (
    <SlideLayout>
      <div style={{ marginBottom: 24, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 8 }}>
          IDE · TIMELINE
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>
          타임라인 체크포인트
        </h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 16, alignItems: 'stretch' }}>
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: theme.colors.bgCard,
              borderRadius: 8,
              padding: 24,
              borderTop: `3px solid ${card.borderColor}`,
              display: 'flex',
              flexDirection: 'column',
              ...slideUp(cardAnims[i]),
            }}
          >
            <div style={{ width: 36, height: 36, background: theme.colors.bgCardBorder, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              {card.icon(card.iconColor)}
            </div>
            <p style={{ fontFamily: theme.fonts.mono, fontSize: 8, color: card.iconColor, textTransform: 'uppercase' as const, letterSpacing: '0.04em', marginBottom: 8 }}>
              {card.label}
            </p>
            <p style={{ fontSize: 12, color: theme.colors.textSecondary, lineHeight: 1.6 }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
};

/**
 * 슬라이드 10: 에이전트 훅
 * 좌측 3 불릿 카드 (SVG 아이콘) + 우측 데모 스크린샷
 */
import React from 'react';
import { Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, fadeIn, slideUp } from '../animations';

const bullets = [
  {
    borderColor: theme.colors.primary,
    iconColor: theme.colors.primary,
    label: 'EVENT TRIGGER',
    desc: '파일 저장 등 이벤트에서 AI 에이전트에게 작업 위임',
    icon: (color: string) => (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.primaryLight,
    iconColor: theme.colors.primaryLight,
    label: 'AUTONOMOUS',
    desc: '사전 정의된 프롬프트로 백그라운드 자율 실행',
    icon: (color: string) => (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    borderColor: theme.colors.accent,
    iconColor: theme.colors.accent,
    label: 'EXTENSIBLE',
    desc: '문서화, 테스트 생성, 성능 최적화 등으로 확장',
    icon: (color: string) => (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M4 6h16M4 12h16M4 18h16" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export const Slide10AgentHooks: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const b1 = useAnimatedValue(9);   // 0.3s
  const b2 = useAnimatedValue(15);  // 0.5s
  const b3 = useAnimatedValue(21);  // 0.7s
  const bulletAnims = [b1, b2, b3];
  const imgFade = useAnimatedValue(12); // d4

  return (
    <SlideLayout>
      {/* 헤더 */}
      <div style={{ marginBottom: 16, ...fadeIn(headerFade) }}>
        <p
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 9,
            color: theme.colors.primaryLight,
            letterSpacing: '0.04em',
            textTransform: 'uppercase' as const,
            marginBottom: 6,
          }}
        >
          IDE · AGENT HOOKS
        </p>
        <h2
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: theme.colors.white,
            letterSpacing: '-0.02em',
          }}
        >
          에이전트 훅
        </h2>
      </div>

      {/* 메인: 좌측 불릿 + 우측 이미지 */}
      <div style={{ flex: 1, display: 'flex', gap: 20, minHeight: 0 }}>
        {/* 좌측: 3 불릿 */}
        <div style={{ width: 200, display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
          {bullets.map((b, i) => (
            <div
              key={i}
              style={{
                background: theme.colors.bgCard,
                borderRadius: 6,
                padding: '12px 14px',
                borderLeft: `3px solid ${b.borderColor}`,
                ...slideUp(bulletAnims[i]),
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                {b.icon(b.iconColor)}
                <p
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 7,
                    color: theme.colors.textMuted,
                    textTransform: 'uppercase' as const,
                    letterSpacing: '0.04em',
                  }}
                >
                  {b.label}
                </p>
              </div>
              <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>
                {b.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 우측: 데모 스크린샷 */}
        <div
          style={{
            flex: 1,
            borderRadius: 8,
            border: `1px solid ${theme.colors.bgCardBorder}`,
            overflow: 'hidden',
            minHeight: 0,
            ...fadeIn(imgFade),
          }}
        >
          <Img
            src={staticFile('assets/image8.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 7 }}
          />
        </div>
      </div>
    </SlideLayout>
  );
};

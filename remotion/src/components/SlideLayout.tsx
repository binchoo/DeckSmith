/**
 * 공유 슬라이드 레이아웃 — 모든 슬라이드의 기본 래퍼
 * 배경, 폰트, 푸터를 일관되게 적용
 */
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { theme } from '../theme';

interface SlideLayoutProps {
  children: React.ReactNode;
  /** 커스텀 배경 스타일 (그라디언트 등) */
  backgroundStyle?: React.CSSProperties;
  /** 푸터 표시 여부 (기본: true) */
  showFooter?: boolean;
  /** 슬라이드 번호 (푸터에 표시) */
  slideNumber?: string;
  /** 패딩 적용 여부 (기본: true, 표지 등에서 false) */
  padded?: boolean;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({
  children,
  backgroundStyle,
  showFooter = true,
  slideNumber,
  padded = true,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.bg,
        fontFamily: theme.fonts.display,
        ...backgroundStyle,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          ...(padded
            ? { padding: `${theme.padding.y}px ${theme.padding.x}px` }
            : {}),
        }}
      >
        {/* 메인 콘텐츠 */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>

        {/* 푸터 */}
        {showFooter && (
          <div
            style={{
              borderTop: `1px solid ${theme.colors.bgCardBorder}`,
              paddingTop: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
              alt="AWS"
              style={{ height: 14, filter: 'brightness(0) invert(1)' }}
            />
            <span
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 8,
                color: theme.colors.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
              }}
            >
              Kiro First Call Deck
              {slideNumber && ` · ${slideNumber}`}
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * 테마 시스템 — AWS Anchor Dark Purple
 * 모든 슬라이드가 공유하는 디자인 토큰
 */

export const theme = {
  // 색상
  colors: {
    bg: '#0F141A',
    bgCard: '#161D26',
    bgCardBorder: '#232B37',
    bgInput: '#333843',
    primary: '#6842FF',
    primaryLight: '#AD5CFF',
    accent: '#00ADA2',
    warning: '#FF9900',
    danger: '#FF4B14',
    white: '#FFFFFF',
    textPrimary: '#FFFFFF',
    textSecondary: '#B4B4BB',
    textMuted: '#656871',
  },

  // 폰트
  fonts: {
    display: "'Amazon Ember Display', 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'Amazon Ember Mono', 'Pretendard', monospace",
  },

  // 슬라이드 크기 (pt → px 변환: 1pt = 4/3 px)
  slide: {
    width: 960,   // 720pt
    height: 540,  // 405pt
  },

  // 패딩
  padding: {
    x: 64,  // 48pt
    y: 53,  // 40pt
  },
} as const;

export type Theme = typeof theme;

/**
 * Remotion 애니메이션 유틸리티
 * CSS 애니메이션을 useCurrentFrame() + spring() 기반으로 포팅
 */
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

/** spring 기본 설정 — "샤하고 빵한" 느낌 */
const SPRING_CONFIG = { damping: 200, mass: 0.5, stiffness: 200 };
const BOUNCY_CONFIG = { damping: 12, mass: 0.4, stiffness: 200 };

/**
 * 프레임 딜레이를 적용한 spring 값 (0→1)
 * @param delayFrames - 시작 전 대기 프레임 수
 */
export function useAnimatedValue(delayFrames = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delayed = Math.max(0, frame - delayFrames);
  return spring({ frame: delayed, fps, config: SPRING_CONFIG });
}

/**
 * 탄성 있는 spring (pop, punch 등)
 */
export function useBouncyValue(delayFrames = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delayed = Math.max(0, frame - delayFrames);
  return spring({ frame: delayed, fps, config: BOUNCY_CONFIG });
}

/** 딜레이 헬퍼: d1~d8 (100ms 단위) → 프레임 변환 */
export function delayToFrames(d: number, fps: number): number {
  return Math.round((d * 0.1) * fps);
}

/** 페이드 인 스타일 */
export function fadeIn(progress: number): React.CSSProperties {
  return { opacity: progress };
}

/** 아래→위 슬라이드 */
export function slideUp(progress: number, distance = 40): React.CSSProperties {
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`,
  };
}

/** 오른쪽→왼쪽 슬라이드 */
export function slideLeft(progress: number, distance = 60): React.CSSProperties {
  return {
    opacity: progress,
    transform: `translateX(${(1 - progress) * distance}px)`,
  };
}

/** 왼쪽→오른쪽 슬라이드 */
export function slideRight(progress: number, distance = 60): React.CSSProperties {
  return {
    opacity: progress,
    transform: `translateX(${-(1 - progress) * distance}px)`,
  };
}

/** 스케일 팝 */
export function scalePop(progress: number): React.CSSProperties {
  const scale = 0.85 + progress * 0.15;
  return {
    opacity: progress,
    transform: `scale(${scale})`,
  };
}

/** clip-path 우측 리빌 */
export function revealRight(progress: number): React.CSSProperties {
  const insetRight = (1 - progress) * 100;
  return {
    clipPath: `inset(0 ${insetRight}% 0 0)`,
  };
}

/** 수평 바 성장 */
export function growX(progress: number): React.CSSProperties {
  return {
    transform: `scaleX(${progress})`,
    transformOrigin: 'left',
  };
}

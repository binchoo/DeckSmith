/**
 * 슬라이드 24: 자율 에이전트 기능
 * 좌측 3 카드 + 배지 + 우측 스크린샷
 */
import React from 'react';
import { Img, staticFile } from 'remotion';
import { theme } from '../theme';
import { SlideLayout } from '../components/SlideLayout';
import { useAnimatedValue, useBouncyValue, fadeIn, slideUp, scalePop } from '../animations';

const features = [
  { borderColor: theme.colors.primary, iconColor: theme.colors.primary, label: 'INDEPENDENT', desc: 'Kiro가 개발 작업을 자율적으로 처리', icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 10 10" stroke={c} strokeWidth="2" strokeLinecap="round"/><path d="M12 6v6l4 2" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { borderColor: theme.colors.primaryLight, iconColor: theme.colors.primaryLight, label: 'CONTEXT', desc: '중단한 부분으로 돌아가 이어서 작업', icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { borderColor: theme.colors.accent, iconColor: theme.colors.accent, label: 'MULTI-REPO', desc: '여러 저장소에 걸쳐 계획하고 구현', icon: (c: string) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke={c} strokeWidth="2"/><rect x="8" y="2" width="8" height="4" rx="1" stroke={c} strokeWidth="2"/></svg> },
];

export const Slide24AutonomousAgent: React.FC = () => {
  const headerFade = useAnimatedValue(0);
  const f1 = useAnimatedValue(9);
  const f2 = useAnimatedValue(15);
  const f3 = useAnimatedValue(21);
  const fAnims = [f1, f2, f3];
  const badgePop = useBouncyValue(27);
  const imgFade = useAnimatedValue(12);

  return (
    <SlideLayout>
      <div style={{ marginBottom: 16, ...fadeIn(headerFade) }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 9, color: theme.colors.primaryLight, letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: 6 }}>AUTONOMOUS AGENT</p>
        <h2 style={{ fontSize: 28, fontWeight: 400, color: theme.colors.white, letterSpacing: '-0.02em' }}>당신의 흐름을 확장하는 자율 에이전트</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', gap: 20, minHeight: 0 }}>
        <div style={{ width: 200, display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
          {features.map((f, i) => (
            <div key={i} style={{ background: theme.colors.bgCard, borderRadius: 6, padding: '12px 14px', borderLeft: `3px solid ${f.borderColor}`, ...slideUp(fAnims[i]) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                {f.icon(f.iconColor)}
                <p style={{ fontFamily: theme.fonts.mono, fontSize: 7, color: theme.colors.textMuted, textTransform: 'uppercase' as const, letterSpacing: '0.04em' }}>{f.label}</p>
              </div>
              <p style={{ fontSize: 10, color: theme.colors.textSecondary, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
          <div style={{ textAlign: 'center', marginTop: 4, ...scalePop(badgePop) }}>
            <span style={{ background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`, color: theme.colors.white, fontSize: 7.5, fontWeight: 500, padding: '4px 12px', borderRadius: 16, letterSpacing: '0.02em' }}>Now available in gated preview</span>
          </div>
        </div>

        <div style={{ flex: 1, borderRadius: 8, border: `1px solid ${theme.colors.bgCardBorder}`, overflow: 'hidden', minHeight: 0, ...fadeIn(imgFade) }}>
          <Img src={staticFile('assets/image41.jpeg')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left', borderRadius: 7 }} />
        </div>
      </div>
    </SlideLayout>
  );
};

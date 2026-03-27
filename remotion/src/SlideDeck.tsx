/**
 * SlideDeck — 메인 컴포지션
 * 모든 슬라이드를 Sequence로 연결하고 전환 효과 적용
 */
import React from 'react';
import { Sequence, useVideoConfig } from 'remotion';
import { Slide01Cover } from './slides/Slide01Cover';
import { Slide02Agenda } from './slides/Slide02Agenda';
import { Slide03Timeline } from './slides/Slide03Timeline';
import { Slide04Future } from './slides/Slide04Future';
import { Slide05Challenges } from './slides/Slide05Challenges';
import { Slide06Vision } from './slides/Slide06Vision';
import { Slide07SpecDriven } from './slides/Slide07SpecDriven';
import { Slide08KiroIDE } from './slides/Slide08KiroIDE';
import { Slide09SpecDev } from './slides/Slide09SpecDev';
import { Slide10AgentHooks } from './slides/Slide10AgentHooks';
import { Slide11Context } from './slides/Slide11Context';
import { Slide12Timeline } from './slides/Slide12Timeline';
import { Slide13Testing } from './slides/Slide13Testing';
import { Slide14CLI } from './slides/Slide14CLI';
import { Slide15CustomAgents } from './slides/Slide15CustomAgents';
import { Slide16Platform } from './slides/Slide16Platform';
import { Slide17Versatile } from './slides/Slide17Versatile';
import { Slide18PowersChallenge } from './slides/Slide18PowersChallenge';
import { Slide19Powers } from './slides/Slide19Powers';
import { Slide20PowersBenefits } from './slides/Slide20PowersBenefits';
import { Slide21PowersPartners } from './slides/Slide21PowersPartners';
import { Slide22AutonomousVision } from './slides/Slide22AutonomousVision';
import { Slide23AutonomousIntro } from './slides/Slide23AutonomousIntro';
import { Slide24AutonomousAgent } from './slides/Slide24AutonomousAgent';
import { Slide25Parallel } from './slides/Slide25Parallel';
import { Slide26Context } from './slides/Slide26Context';
import { Slide27MultiRepo } from './slides/Slide27MultiRepo';
import { Slide28Teams } from './slides/Slide28Teams';
import { Slide29AutonomousSummary } from './slides/Slide29AutonomousSummary';
import { Slide30Enterprise } from './slides/Slide30Enterprise';
import { Slide31Pricing } from './slides/Slide31Pricing';
import { Slide32CustomerLove } from './slides/Slide32CustomerLove';
import { Slide33QuoteRackspace } from './slides/Slide33QuoteRackspace';
import { Slide34QuoteSocure } from './slides/Slide34QuoteSocure';
import { Slide35QuoteSmugMug } from './slides/Slide35QuoteSmugMug';
import { Slide36QuotePostman } from './slides/Slide36QuotePostman';
import { Slide37QuoteClassmethod } from './slides/Slide37QuoteClassmethod';
import { Slide38QuoteHughes } from './slides/Slide38QuoteHughes';
import { Slide39QuoteTechMagic } from './slides/Slide39QuoteTechMagic';
import { Slide40QuoteEngineer } from './slides/Slide40QuoteEngineer';
import { Slide41QuoteCloudLead } from './slides/Slide41QuoteCloudLead';
import { Slide42Transition } from './slides/Slide42Transition';
import { Slide43CTA } from './slides/Slide43CTA';
import { Slide44ThankYou } from './slides/Slide44ThankYou';

/** 슬라이드당 표시 시간 (초) */
const SECONDS_PER_SLIDE = 5;

/** 슬라이드 목록 — 여기에 추가하면 자동으로 덱에 포함 */
const slides: Array<{ id: string; component: React.FC }> = [
  { id: 'cover', component: Slide01Cover },
  { id: 'agenda', component: Slide02Agenda },
  { id: 'timeline', component: Slide03Timeline },
  { id: 'future', component: Slide04Future },
  { id: 'challenges', component: Slide05Challenges },
  { id: 'vision', component: Slide06Vision },
  { id: 'spec-driven', component: Slide07SpecDriven },
  { id: 'kiro-ide', component: Slide08KiroIDE },
  { id: 'spec-dev', component: Slide09SpecDev },
  { id: 'agent-hooks', component: Slide10AgentHooks },
  { id: 'context', component: Slide11Context },
  { id: 'timeline-checkpoint', component: Slide12Timeline },
  { id: 'testing', component: Slide13Testing },
  { id: 'cli', component: Slide14CLI },
  { id: 'custom-agents', component: Slide15CustomAgents },
  { id: 'platform', component: Slide16Platform },
  { id: 'versatile', component: Slide17Versatile },
  { id: 'powers-challenge', component: Slide18PowersChallenge },
  { id: 'powers', component: Slide19Powers },
  { id: 'powers-benefits', component: Slide20PowersBenefits },
  { id: 'powers-partners', component: Slide21PowersPartners },
  { id: 'autonomous-vision', component: Slide22AutonomousVision },
  { id: 'autonomous-intro', component: Slide23AutonomousIntro },
  { id: 'autonomous-agent', component: Slide24AutonomousAgent },
  { id: 'parallel', component: Slide25Parallel },
  { id: 'context-persist', component: Slide26Context },
  { id: 'multi-repo', component: Slide27MultiRepo },
  { id: 'teams', component: Slide28Teams },
  { id: 'autonomous-summary', component: Slide29AutonomousSummary },
  { id: 'enterprise', component: Slide30Enterprise },
  { id: 'pricing', component: Slide31Pricing },
  { id: 'customer-love', component: Slide32CustomerLove },
  { id: 'quote-rackspace', component: Slide33QuoteRackspace },
  { id: 'quote-socure', component: Slide34QuoteSocure },
  { id: 'quote-smugmug', component: Slide35QuoteSmugMug },
  { id: 'quote-postman', component: Slide36QuotePostman },
  { id: 'quote-classmethod', component: Slide37QuoteClassmethod },
  { id: 'quote-hughes', component: Slide38QuoteHughes },
  { id: 'quote-techmagic', component: Slide39QuoteTechMagic },
  { id: 'quote-engineer', component: Slide40QuoteEngineer },
  { id: 'quote-cloud-lead', component: Slide41QuoteCloudLead },
  { id: 'transition', component: Slide42Transition },
  { id: 'cta', component: Slide43CTA },
  { id: 'thank-you', component: Slide44ThankYou },
];

export const SlideDeck: React.FC = () => {
  const { fps } = useVideoConfig();
  const framesPerSlide = SECONDS_PER_SLIDE * fps;

  return (
    <>
      {slides.map((slide, i) => {
        const SlideComponent = slide.component;
        return (
          <Sequence
            key={slide.id}
            from={i * framesPerSlide}
            durationInFrames={framesPerSlide}
            name={`Slide ${String(i + 1).padStart(2, '0')}: ${slide.id}`}
          >
            <SlideComponent />
          </Sequence>
        );
      })}
    </>
  );
};

/** 전체 덱의 총 프레임 수 계산 */
export function getTotalFrames(fps: number): number {
  return slides.length * SECONDS_PER_SLIDE * fps;
}

/** 슬라이드 수 */
export const SLIDE_COUNT = slides.length;

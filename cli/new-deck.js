#!/usr/bin/env node
/**
 * cli/new-deck.js — 새 프레젠테이션 덱 스캐폴딩
 *
 * Usage: node cli/new-deck.js <deck-name> [--mode static|motion|hybrid]
 *
 * static  → slides-grab HTML 슬라이드 전용 (기본값)
 * motion  → Remotion 영상 프레젠테이션 전용
 * hybrid  → 양쪽 모두 (HTML 슬라이드 + 모션 영상 소스)
 */
import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const args = process.argv.slice(2);
const name = args.find(a => !a.startsWith('--'));
if (!name) { console.error('Usage: node cli/new-deck.js <deck-name> [--mode static|motion|hybrid]'); process.exit(1); }

const modeFlag = args.find(a => a.startsWith('--mode'));
const mode = modeFlag ? modeFlag.split('=')[1] || args[args.indexOf(modeFlag) + 1] || 'static' : 'static';

const root = join(process.cwd(), 'decks', name);
if (existsSync(root)) { console.error(`이미 존재: ${root}`); process.exit(1); }

// 공통
mkdirSync(join(root, 'assets'), { recursive: true });

// 메타데이터
writeFileSync(join(root, 'deck.json'), JSON.stringify({
  name,
  mode,
  created: new Date().toISOString().slice(0, 10),
  theme: 'modern-dark',
  animations: true,
}, null, 2) + '\n');

// static / hybrid → slides-grab 슬라이드
if (mode !== 'motion') {
  const cover = `<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <link rel="stylesheet" href="../../shared/animations/index.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 720pt; height: 405pt; font-family: 'Pretendard', sans-serif; background: #0f0f0f; display: flex; align-items: center; justify-content: center; }
  </style>
</head>
<body>
  <h1 class="anim-up" style="font-size: 56pt; color: #fff; font-weight: 600;">${name}</h1>
</body>
</html>`;
  writeFileSync(join(root, 'slide-01.html'), cover);
}

// motion / hybrid → Remotion 컴포지션 스텁
if (mode !== 'static') {
  mkdirSync(join(root, 'motion'), { recursive: true });
  writeFileSync(join(root, 'motion', 'index.tsx'), `import { Composition } from 'remotion';
import { Deck } from './Deck';

export const RemotionRoot = () => (
  <Composition id="${name}" component={Deck} durationInFrames={300} fps={30} width={1920} height={1080} />
);
`);
  writeFileSync(join(root, 'motion', 'Deck.tsx'), `import { AbsoluteFill } from 'remotion';

export const Deck = () => (
  <AbsoluteFill style={{ background: '#0f0f0f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <h1 style={{ color: '#fff', fontSize: 80, fontFamily: 'Pretendard' }}>${name}</h1>
  </AbsoluteFill>
);
`);
}

console.log(`✅ 덱 생성 완료: decks/${name}/ (mode: ${mode})`);

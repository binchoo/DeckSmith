#!/usr/bin/env node
/**
 * cli/export.js — 덱 내보내기 통합 진입점
 *
 * Usage:
 *   node cli/export.js <deck-name> --format pdf
 *   node cli/export.js <deck-name> --format pptx
 *   node cli/export.js <deck-name> --format video   (Remotion)
 *
 * DeckSmith 내부 스크립트 / remotion CLI를 적절히 위임.
 */
import { execSync } from 'child_process';
import { join, resolve } from 'path';
import { existsSync, readFileSync } from 'fs';

const args = process.argv.slice(2);
const name = args.find(a => !a.startsWith('--'));
const fmtIdx = args.indexOf('--format');
const format = fmtIdx !== -1 ? args[fmtIdx + 1] : 'pdf';

if (!name) { console.error('Usage: node cli/export.js <deck-name> --format pdf|pptx|video'); process.exit(1); }

const deckDir = resolve('decks', name);
if (!existsSync(deckDir)) { console.error(`덱 없음: ${deckDir}`); process.exit(1); }

const meta = existsSync(join(deckDir, 'deck.json'))
  ? JSON.parse(readFileSync(join(deckDir, 'deck.json'), 'utf8'))
  : {};

const run = cmd => { console.log(`$ ${cmd}`); execSync(cmd, { stdio: 'inherit' }); };

switch (format) {
  case 'pdf':
    run(`node scripts/deck2pdf.js --slides-dir ${deckDir} --output ${deckDir}/${name}.pdf`);
    break;
  case 'pptx':
    run(`node scripts/deck2pptx.js --slides-dir ${deckDir} --output ${deckDir}/${name}.pptx`);
    break;
  case 'video':
    if (!existsSync(join(deckDir, 'motion'))) {
      console.error('motion/ 디렉토리 없음 — hybrid 또는 motion 모드 덱이 필요합니다');
      process.exit(1);
    }
    run(`cd ${deckDir}/motion && npx remotion render ${name} ${deckDir}/${name}.mp4`);
    break;
  default:
    console.error(`지원하지 않는 포맷: ${format}`);
    process.exit(1);
}

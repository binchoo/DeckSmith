#!/usr/bin/env node
/**
 * scripts/deck2pptx.js — 슬라이드 HTML → PPTX 변환
 * Playwright로 각 슬라이드를 960x540에서 PNG 캡처 후 pptxgenjs로 삽입
 *
 * Usage: node scripts/deck2pptx.js --slides-dir decks/<name> [--output <path>]
 */
import { chromium } from 'playwright';
import { readdirSync, writeFileSync } from 'fs';
import { join, resolve } from 'path';
import PptxGenJS from 'pptxgenjs';

const args = process.argv.slice(2);
const dirIdx = args.indexOf('--slides-dir');
const slidesDir = dirIdx !== -1 ? resolve(args[dirIdx + 1]) : null;
const outIdx = args.indexOf('--output');
const deckName = slidesDir ? slidesDir.split('/').pop() : 'deck';
const output = outIdx !== -1 ? args[outIdx + 1] : (slidesDir ? join(slidesDir, `${deckName}.pptx`) : null);

if (!slidesDir) {
  console.error('Usage: node scripts/deck2pptx.js --slides-dir <path> [--output <path>]');
  process.exit(1);
}

const slides = readdirSync(slidesDir).filter(f => /^slide-\d+\.html$/.test(f)).sort();
console.log(`📊 PPTX 생성: ${slides.length}장 → ${output}`);

const browser = await chromium.launch();
const pptx = new PptxGenJS();
pptx.defineLayout({ name: 'SLIDE_16_9', width: 10, height: 5.625 });
pptx.layout = 'SLIDE_16_9';

for (let i = 0; i < slides.length; i++) {
  const file = join(slidesDir, slides[i]);
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
  const page = await ctx.newPage();
  await page.goto(`file://${file}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const pngBuf = await page.screenshot({ type: 'png' });
  const base64 = pngBuf.toString('base64');

  const slide = pptx.addSlide();
  slide.addImage({
    data: `image/png;base64,${base64}`,
    x: 0, y: 0, w: 10, h: 5.625,
  });

  await ctx.close();
  process.stdout.write(`  [${i + 1}/${slides.length}] ${slides[i]}\r`);
}

await browser.close();
await pptx.writeFile({ fileName: output });
console.log(`\n✅ PPTX 생성 완료: ${output}`);

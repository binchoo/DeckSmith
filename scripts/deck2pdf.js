#!/usr/bin/env node
/**
 * scripts/deck2pdf.js — 슬라이드 HTML → PDF 변환
 * Playwright로 각 슬라이드를 960x540 뷰포트에서 렌더링 후 PDF 페이지로 합성
 *
 * Usage: node scripts/deck2pdf.js --slides-dir decks/<name>
 */
import { chromium } from 'playwright';
import { readdirSync, writeFileSync } from 'fs';
import { join, resolve } from 'path';
import { PDFDocument } from 'pdf-lib';

const args = process.argv.slice(2);
const dirIdx = args.indexOf('--slides-dir');
const slidesDir = dirIdx !== -1 ? resolve(args[dirIdx + 1]) : null;
const outIdx = args.indexOf('--output');
const output = outIdx !== -1 ? args[outIdx + 1] : null;

if (!slidesDir) { console.error('Usage: node scripts/deck2pdf.js --slides-dir <path> [--output <path>]'); process.exit(1); }

const slides = readdirSync(slidesDir).filter(f => /^slide-\d+\.html$/.test(f)).sort();
const deckName = slidesDir.split('/').pop();
const outPath = output || join(slidesDir, `${deckName}.pdf`);

console.log(`📄 PDF 생성: ${slides.length}장 → ${outPath}`);

const browser = await chromium.launch();
const pdfDoc = await PDFDocument.create();

for (let i = 0; i < slides.length; i++) {
  const file = join(slidesDir, slides[i]);
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
  const page = await ctx.newPage();
  await page.goto(`file://${file}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // PNG 스크린샷 → PDF 페이지로 삽입
  const png = await page.screenshot({ type: 'png' });
  const img = await pdfDoc.embedPng(png);
  // 16:9 비율 유지, 가로 기준
  const pageWidth = 960;
  const pageHeight = 540;
  const pdfPage = pdfDoc.addPage([pageWidth, pageHeight]);
  pdfPage.drawImage(img, { x: 0, y: 0, width: pageWidth, height: pageHeight });

  await ctx.close();
  process.stdout.write(`  [${i + 1}/${slides.length}] ${slides[i]}\r`);
}

await browser.close();
const pdfBytes = await pdfDoc.save();
writeFileSync(outPath, pdfBytes);
console.log(`\n✅ PDF 생성 완료: ${outPath} (${(pdfBytes.length / 1024 / 1024).toFixed(1)}MB)`);

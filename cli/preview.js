#!/usr/bin/env node
/**
 * cli/preview.js — 덱 브라우저 프리뷰 (애니메이션 포함)
 *
 * Usage: node cli/preview.js <deck-name> [--port 3333]
 *
 * 슬라이드 HTML을 순서대로 로드하고, 키보드(←→)로 전환하며
 * shared/transitions + shared/animations CSS를 자동 주입.
 */
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { createServer } from 'http';

const args = process.argv.slice(2);
const name = args.find(a => !a.startsWith('--'));
if (!name) { console.error('Usage: node cli/preview.js <deck-name> [--port N]'); process.exit(1); }

const portIdx = args.indexOf('--port');
const port = portIdx !== -1 ? Number(args[portIdx + 1]) : 3333;
const deckDir = join(process.cwd(), 'decks', name);

const slides = readdirSync(deckDir)
  .filter(f => /^slide-\d+\.html$/.test(f))
  .sort();

if (!slides.length) { console.error('슬라이드 없음'); process.exit(1); }

const viewer = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8">
<title>${name} — Preview</title>
<link rel="stylesheet" href="/shared/animations/index.css">
<link rel="stylesheet" href="/shared/transitions/index.css">
<style>
  * { margin:0; padding:0 }
  body { background:#111; display:flex; align-items:center; justify-content:center; height:100vh }
  iframe { width:720pt; height:405pt; border:none; border-radius:8px; box-shadow:0 8px 40px rgba(0,0,0,.6) }
  .nav { position:fixed; bottom:24px; color:#666; font:13px/1 sans-serif }
</style>
</head><body>
<iframe id="stage"></iframe>
<div class="nav">← → 키로 이동 · <span id="idx">1</span>/${slides.length}</div>
<script>
const slides = ${JSON.stringify(slides)};
let cur = 0;
const stage = document.getElementById('stage');
const idx = document.getElementById('idx');
function go(n) { cur = Math.max(0, Math.min(slides.length-1, n)); stage.src = '/slide/' + slides[cur]; idx.textContent = cur+1; }
document.addEventListener('keydown', e => { if(e.key==='ArrowRight') go(cur+1); if(e.key==='ArrowLeft') go(cur-1); });
go(0);
</script>
</body></html>`;

const server = createServer((req, res) => {
  if (req.url === '/') { res.writeHead(200, {'Content-Type':'text/html'}); return res.end(viewer); }
  if (req.url.startsWith('/slide/')) {
    const file = req.url.replace('/slide/', '');
    try { res.writeHead(200, {'Content-Type':'text/html'}); res.end(readFileSync(join(deckDir, file))); }
    catch { res.writeHead(404); res.end('Not found'); }
    return;
  }
  if (req.url.startsWith('/shared/')) {
    try { res.writeHead(200, {'Content-Type':'text/css'}); res.end(readFileSync(join(process.cwd(), req.url.slice(1)))); }
    catch { res.writeHead(404); res.end('Not found'); }
    return;
  }
  res.writeHead(404); res.end('Not found');
});

server.listen(port, () => console.log(`🎬 프리뷰: http://localhost:${port}  (${slides.length}장)`));

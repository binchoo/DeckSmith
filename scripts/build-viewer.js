#!/usr/bin/env node

/**
 * build-viewer.js
 *
 * 슬라이드 HTML 파일들을 단일 viewer.html로 빌드합니다.
 * 각 슬라이드는 iframe srcdoc으로 임베딩 (완벽한 CSS 격리).
 *
 * 최적화:
 * - shared/animations/index.css를 빌드 시점에 인라인 → 슬라이드당 CSS 네트워크 요청 제거
 * - image-contract.js 런타임 스크립트 미주입 (개발/검증 전용이므로 viewer에서 제외)
 * - iOS Safari: lazy load/unload (현재 ±2장만 srcdoc 로드)
 * - sessionStorage로 리프레시 시 마지막 페이지 복원
 */

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { join, resolve, dirname } from 'path';

const DEFAULT_SLIDES_DIR = 'slides';

function printUsage() {
  process.stdout.write(
    [
      'Usage: node scripts/build-viewer.js [options]',
      '',
      'Options:',
      `  --slides-dir <path>  Slide directory (default: ${DEFAULT_SLIDES_DIR})`,
      '  -h, --help           Show this help message',
    ].join('\n'),
  );
  process.stdout.write('\n');
}

function readOptionValue(args, index, optionName) {
  const next = args[index + 1];
  if (!next || next.startsWith('-')) {
    throw new Error(`Missing value for ${optionName}.`);
  }
  return next;
}

export function parseCliArgs(args) {
  const options = { slidesDir: DEFAULT_SLIDES_DIR, help: false, mode: 'srcdoc' };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '-h' || arg === '--help') { options.help = true; continue; }
    if (arg === '--slides-dir') { options.slidesDir = readOptionValue(args, i, '--slides-dir'); i += 1; continue; }
    if (arg.startsWith('--slides-dir=')) { options.slidesDir = arg.slice('--slides-dir='.length); continue; }
    if (arg === '--mode') { options.mode = readOptionValue(args, i, '--mode'); i += 1; continue; }
    if (arg.startsWith('--mode=')) { options.mode = arg.slice('--mode='.length); continue; }
    throw new Error(`Unknown option: ${arg}`);
  }
  if (typeof options.slidesDir !== 'string' || options.slidesDir.trim() === '') {
    throw new Error('--slides-dir must be a non-empty string.');
  }
  options.slidesDir = options.slidesDir.trim();
  return options;
}

export function findSlideFiles(slidesDir) {
  return readdirSync(slidesDir)
    .filter((file) => /^slide-\d+\.html$/i.test(file))
    .sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)[0], 10);
      const numB = parseInt(b.match(/\d+/)[0], 10);
      return numA - numB || a.localeCompare(b);
    });
}

export function escapeForSrcdoc(html) {
  return html
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');
}

/**
 * shared/animations/index.css 경로를 탐색합니다.
 * slidesDir 기준으로 ../../shared/animations/index.css 를 찾습니다.
 */
function findSharedAnimationsCss(slidesDir) {
  // decks/<name>/ 기준 → ../../shared/animations/index.css
  const candidate = resolve(slidesDir, '../../shared/animations/index.css');
  if (existsSync(candidate)) return readFileSync(candidate, 'utf-8');
  return null;
}

/**
 * 슬라이드 HTML에서 shared/animations/index.css <link>를 인라인 <style>로 치환합니다.
 * 외부 네트워크 요청을 빌드 시점에 제거합니다.
 */
function inlineSharedCss(html, sharedCss) {
  if (!sharedCss) return html;
  // ../../shared/animations/index.css 참조하는 <link> 태그를 <style>로 치환
  const linkRe = /<link\s+[^>]*href\s*=\s*["'][^"']*shared\/animations\/index\.css["'][^>]*>/gi;
  return html.replace(linkRe, `<style>\n${sharedCss}\n</style>`);
}

export function loadSlides(slidesDir) {
  const sharedCss = findSharedAnimationsCss(slidesDir);
  const inlined = sharedCss ? true : false;

  return {
    inlinedSharedCss: inlined,
    slides: findSlideFiles(slidesDir).map((file) => {
      let html = readFileSync(join(slidesDir, file), 'utf-8');
      // shared CSS 인라인
      html = inlineSharedCss(html, sharedCss);
      return { file, html };
    }),
  };
}

export function buildViewerHtml(slides) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slide Viewer</title>
  <link rel="preload" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" as="style">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%; height: 100%; overflow: hidden; background: #111;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      overscroll-behavior: none; -webkit-overflow-scrolling: auto; touch-action: none;
    }
    .viewer-container { width: 100%; height: 100%; display: flex; flex-direction: column; }
    .nav-bar {
      height: 48px; background: #1a1a1a; border-bottom: 1px solid #333;
      display: flex; align-items: center; justify-content: center; gap: 16px;
      flex-shrink: 0; z-index: 100;
    }
    .nav-bar button {
      background: #333; color: #fff; border: none; border-radius: 6px;
      padding: 6px 16px; font-size: 13px; font-family: inherit; cursor: pointer;
      transition: background 0.15s;
    }
    .nav-bar button:hover { background: #555; }
    .nav-bar button:disabled { opacity: 0.3; cursor: default; }
    .slide-counter {
      color: #aaa; font-size: 14px; font-weight: 500;
      min-width: 60px; text-align: center; font-variant-numeric: tabular-nums;
      cursor: pointer; position: relative; user-select: none;
      padding: 4px 8px; border-radius: 4px; transition: background 0.15s;
    }
    .slide-counter:hover { background: #333; }
    .slide-dropdown {
      display: none; position: absolute; top: 100%; left: 50%;
      transform: translateX(-50%); margin-top: 8px;
      background: #222; border: 1px solid #444; border-radius: 8px;
      max-height: 320px; overflow-y: auto; overflow-x: hidden;
      min-width: 64px; padding: 4px 0; z-index: 200;
      scrollbar-width: thin; scrollbar-color: #555 #222;
      -webkit-overflow-scrolling: touch;
    }
    .slide-dropdown.open { display: block; }
    .slide-dropdown-item {
      padding: 6px 16px; color: #ccc; font-size: 13px; cursor: pointer;
      text-align: center; white-space: nowrap; transition: background 0.1s;
    }
    .slide-dropdown-item:hover { background: #444; color: #fff; }
    .slide-dropdown-item.current { color: #fff; background: #555; }
    .btn-fullscreen {
      position: absolute; right: 16px;
      background: transparent !important; font-size: 18px; padding: 6px 10px !important;
    }
    .slide-viewport {
      flex: 1; display: flex; align-items: flex-start; justify-content: flex-start;
      overflow: hidden; position: relative;
    }
    .slide-scaler {
      width: 960px; height: 540px; position: absolute; transform-origin: 0 0;
    }
    .slide-frame {
      position: absolute; inset: 0; width: 960px; height: 540px;
      border: none; overflow: hidden;
      opacity: 0; pointer-events: none; transition: opacity 0.25s ease;
    }
    .slide-frame.active { opacity: 1; pointer-events: auto; }

    /* 모바일 반응형 */
    @media (max-width: 600px) {
      .nav-bar { height: 40px; gap: 8px; }
      .nav-bar button { padding: 4px 10px; font-size: 12px; }
      .slide-counter { font-size: 12px; min-width: 50px; padding: 3px 6px; }
      .btn-fullscreen { right: 8px; font-size: 14px; padding: 4px 6px !important; }
      .slide-dropdown { max-height: 50vh; }
      .slide-dropdown-item { padding: 10px 20px; font-size: 15px; }
    }
  </style>
</head>
<body>
  <div class="viewer-container">
    <div class="nav-bar">
      <button id="btn-prev" title="Previous (\\u2190)">Prev</button>
      <span class="slide-counter" id="counter"><span id="counter-text">1 / ${slides.length}</span><span style="position:absolute;bottom:-14px;left:50%;transform:translateX(-50%);font-size:16px;color:#FFD700;line-height:1;pointer-events:none">▾</span><div class="slide-dropdown" id="slide-dropdown"></div></span>
      <button id="btn-next" title="Next (\\u2192)">Next</button>
      <button class="btn-fullscreen" id="btn-fs" title="Fullscreen (F)">&#x26F6;</button>
    </div>
    <div class="slide-viewport" id="viewport">
      <div class="slide-scaler" id="scaler">
${slides.map((s, i) => `        <iframe class="slide-frame${i === 0 ? ' active' : ''}" data-slide="${i + 1}" data-srcdoc="${escapeForSrcdoc(s.html)}"></iframe>`).join('\n')}
      </div>
    </div>
  </div>

  <script>
    const TOTAL = ${slides.length};
    const LOAD_RADIUS = 2;
    const SS_KEY = 'slide-viewer-current';
    let current = 1;

    const frames = document.querySelectorAll('.slide-frame');
    const counter = document.getElementById('counter');
    const counterText = document.getElementById('counter-text');
    const dropdown = document.getElementById('slide-dropdown');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const scaler = document.getElementById('scaler');
    const viewport = document.getElementById('viewport');

    function ensureLoaded(idx) {
      const f = frames[idx];
      if (f.srcdoc) return;
      const src = f.getAttribute('data-srcdoc');
      if (src) f.srcdoc = src;
    }
    function unloadFrame(idx) {
      const f = frames[idx];
      if (!f.srcdoc) return;
      f.srcdoc = '';
    }
    function manageFrames(center) {
      const lo = center - LOAD_RADIUS, hi = center + LOAD_RADIUS;
      for (let i = 0; i < TOTAL; i++) {
        if (i >= lo && i <= hi) ensureLoaded(i);
        else unloadFrame(i);
      }
    }
    function retriggerAnimations(frame) {
      try {
        const doc = frame.contentDocument;
        if (!doc || !doc.body) return;
        doc.body.style.display = 'none';
        void doc.body.offsetHeight;
        doc.body.style.display = '';
      } catch (e) {}
    }
    function goTo(n) {
      n = Math.max(1, Math.min(TOTAL, n));
      if (n === current) return;
      frames[current - 1].classList.remove('active');
      current = n;
      manageFrames(current - 1);
      const frame = frames[current - 1];
      retriggerAnimations(frame);
      frame.classList.add('active');
      counterText.textContent = current + ' / ' + TOTAL;
      btnPrev.disabled = current === 1;
      btnNext.disabled = current === TOTAL;
      updateDropdownHighlight();
      try { sessionStorage.setItem(SS_KEY, String(current)); } catch (e) {}
    }
    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    btnPrev.addEventListener('click', prev);
    btnNext.addEventListener('click', next);

    try {
      const saved = parseInt(sessionStorage.getItem(SS_KEY), 10);
      if (saved >= 1 && saved <= TOTAL) current = saved;
    } catch (e) {}

    for (const f of frames) f.classList.remove('active');
    frames[current - 1].classList.add('active');
    manageFrames(current - 1);
    counterText.textContent = current + ' / ' + TOTAL;
    btnPrev.disabled = current === 1;
    btnNext.disabled = current === TOTAL;

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(1); }
      else if (e.key === 'End') { e.preventDefault(); goTo(TOTAL); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
    });

    function toggleFullscreen() {
      // iOS Safari는 Fullscreen API 미지원 → nav-bar 숨김 모드로 대체
      if (document.fullscreenElement) {
        document.exitFullscreen();
        return;
      }
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          // Fullscreen API 실패 시 (iOS 등) → 프레젠테이션 모드
          togglePresentMode();
        });
      } else {
        togglePresentMode();
      }
    }
    let presentMode = false;
    function togglePresentMode() {
      presentMode = !presentMode;
      const nav = document.querySelector('.nav-bar');
      nav.style.display = presentMode ? 'none' : '';
      document.getElementById('btn-fs').textContent = presentMode ? '✕' : '⛶';
      // 프레젠테이션 모드에서는 버튼을 슬라이드 위에 플로팅
      if (presentMode) {
        const exitBtn = document.createElement('button');
        exitBtn.id = 'exit-present';
        exitBtn.textContent = '✕';
        exitBtn.style.cssText = 'position:fixed;top:8px;right:8px;z-index:300;background:rgba(0,0,0,0.5);color:#fff;border:none;border-radius:50%;width:36px;height:36px;font-size:18px;cursor:pointer;';
        exitBtn.addEventListener('click', togglePresentMode);
        document.body.appendChild(exitBtn);
      } else {
        const exitBtn = document.getElementById('exit-present');
        if (exitBtn) exitBtn.remove();
      }
      setTimeout(rescale, 50);
    }
    document.getElementById('btn-fs').addEventListener('click', toggleFullscreen);

    // 슬라이드 드롭다운 네비게이션
    function buildDropdown() {
      dropdown.innerHTML = '';
      for (let i = 1; i <= TOTAL; i++) {
        const item = document.createElement('div');
        item.className = 'slide-dropdown-item' + (i === current ? ' current' : '');
        item.textContent = i;
        item.dataset.page = i;
        dropdown.appendChild(item);
      }
    }
    function updateDropdownHighlight() {
      for (const item of dropdown.children) {
        item.classList.toggle('current', parseInt(item.dataset.page) === current);
      }
    }
    function toggleDropdown() {
      const isOpen = dropdown.classList.toggle('open');
      if (isOpen) {
        updateDropdownHighlight();
        // 현재 슬라이드가 보이도록 스크롤
        const cur = dropdown.querySelector('.current');
        if (cur) cur.scrollIntoView({ block: 'center' });
      }
    }
    counter.addEventListener('click', (e) => {
      if (e.target.classList.contains('slide-dropdown-item')) {
        const page = parseInt(e.target.dataset.page);
        dropdown.classList.remove('open');
        if (page !== current) goTo(page);
      } else {
        toggleDropdown();
      }
    });
    // 외부 클릭 시 닫기
    document.addEventListener('click', (e) => {
      if (!counter.contains(e.target)) dropdown.classList.remove('open');
    });
    // Escape 키로 닫기
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') dropdown.classList.remove('open');
    });
    buildDropdown();

    function rescale() {
      const vw = viewport.clientWidth, vh = viewport.clientHeight;
      const fit = vw < 600 ? 1.0 : 0.95;
      const scale = Math.min(vw / 960, vh / 540) * fit;
      scaler.style.transform = 'scale(' + scale + ')';
      // scale 후 실제 표시 크기 기준으로 중앙 정렬
      const renderedW = 960 * scale;
      const renderedH = 540 * scale;
      scaler.style.marginLeft = ((vw - renderedW) / 2) + 'px';
      scaler.style.marginTop = ((vh - renderedH) / 2) + 'px';
    }

    let touchStartX = 0, touchStartY = 0, touchStartTime = 0;
    viewport.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      touchStartX = t.clientX; touchStartY = t.clientY; touchStartTime = Date.now();
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX, dy = t.clientY - touchStartY;
      const dt = Date.now() - touchStartTime;
      if (dt > 500 || Math.abs(dy) > 80) return;
      if (dx < -50) next(); else if (dx > 50) prev();
    }, { passive: true });
    // Safari 뒤로가기 제스처 차단 (드롭다운 스크롤은 허용)
    document.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1 && !dropdown.contains(e.target)) e.preventDefault();
    }, { passive: false });

    window.addEventListener('resize', rescale);
    document.addEventListener('fullscreenchange', () => setTimeout(rescale, 100));
    rescale();
  </script>
</body>
</html>`;
}

/**
 * Shadow DOM 기반 뷰어 HTML 생성
 * iframe 대신 Shadow DOM으로 슬라이드를 격리하여 CSS 애니메이션이 자연스럽게 동작
 */
export function buildShadowViewerHtml(slides, slidesDir) {
  // 이미지 MIME 타입 매핑
  const mimeTypes = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.webp': 'image/webp' };

  // 슬라이드 HTML 내의 로컬 이미지를 base64 data URI로 인라인
  function inlineImages(html) {
    // src="./assets/파일명" 또는 src="assets/파일명" 패턴
    let result = html.replace(/(src\s*=\s*["'])(\.\/assets\/|assets\/)([^"']+)(["'])/gi, (match, pre, pathPrefix, filename, post) => {
      const ext = '.' + filename.split('.').pop().toLowerCase();
      const mime = mimeTypes[ext];
      if (!mime) return match;
      const filePath = join(slidesDir, 'assets', filename);
      try {
        if (mime === 'image/svg+xml') {
          const svg = readFileSync(filePath, 'utf-8');
          return pre + 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + post;
        }
        const buf = readFileSync(filePath);
        return pre + 'data:' + mime + ';base64,' + buf.toString('base64') + post;
      } catch { return match; }
    });
    // CSS url(./assets/파일명) 패턴도 인라인
    result = result.replace(/(url\s*\(\s*["']?)(\.\/assets\/|assets\/)([^"')]+)(["']?\s*\))/gi, (match, pre, pathPrefix, filename, post) => {
      const ext = '.' + filename.split('.').pop().toLowerCase();
      const mime = mimeTypes[ext];
      if (!mime) return match;
      const filePath = join(slidesDir, 'assets', filename);
      try {
        if (mime === 'image/svg+xml') {
          const svg = readFileSync(filePath, 'utf-8');
          return pre + 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + post;
        }
        const buf = readFileSync(filePath);
        return pre + 'data:' + mime + ';base64,' + buf.toString('base64') + post;
      } catch { return match; }
    });
    return result;
  }
  // 각 슬라이드에서 <style>과 <body> 내용을 추출
  const slideData = slides.map((s, i) => {
    const html = inlineImages(s.html);
    // <style> 태그 전체 추출 (여러 개 가능)
    const styles = [];
    html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_, css) => { styles.push(css); });
    // <body> 내용 추출
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    const bodyContent = bodyMatch ? bodyMatch[1] : '';
    // <body> 태그의 class/style 속성 추출
    const bodyTagMatch = html.match(/<body([^>]*)>/i);
    const bodyAttrs = bodyTagMatch ? bodyTagMatch[1] : '';
    // 외부 폰트 link 추출
    const fontLinks = [];
    html.replace(/<link[^>]*href\s*=\s*["']([^"']*(?:fonts|pretendard)[^"']*)["'][^>]*>/gi, (m, url) => { fontLinks.push(url); });
    // body 셀렉터를 wrapper div에 매핑 (빌드 시점)
    const mappedStyles = styles.join('\n')
      .replace(/\bbody\s*\{/g, ':host > div {')
      .replace(/\bbody\s*\./g, ':host > div.');
    return { styles: mappedStyles, bodyContent, bodyAttrs, fontLinks, index: i };
  });

  // 모든 슬라이드에서 사용하는 폰트 URL 수집 (중복 제거)
  const allFontUrls = [...new Set(slideData.flatMap(s => s.fontLinks))];

  // 슬라이드 데이터를 JSON으로 직렬화 (JS에서 Shadow DOM 주입용)
  const slidesJson = JSON.stringify(slideData.map(s => ({
    styles: s.styles,
    bodyContent: s.bodyContent,
    bodyAttrs: s.bodyAttrs,
  })));

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slide Viewer</title>
${allFontUrls.map(u => `  <link rel="stylesheet" href="${u}">`).join('\n')}
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%; height: 100%; overflow: hidden; background: #111;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      overscroll-behavior: none; touch-action: none;
    }
    .viewer-container { width: 100%; height: 100%; display: flex; flex-direction: column; }
    .nav-bar {
      height: 48px; background: #1a1a1a; border-bottom: 1px solid #333;
      display: flex; align-items: center; justify-content: center; gap: 16px;
      flex-shrink: 0; z-index: 100;
    }
    .nav-bar button {
      background: #333; color: #fff; border: none; border-radius: 6px;
      padding: 6px 16px; font-size: 13px; font-family: inherit; cursor: pointer;
      transition: background 0.15s;
    }
    .nav-bar button:hover { background: #555; }
    .nav-bar button:disabled { opacity: 0.3; cursor: default; }
    .slide-counter {
      color: #aaa; font-size: 14px; font-weight: 500;
      min-width: 60px; text-align: center; font-variant-numeric: tabular-nums;
      cursor: pointer; position: relative; user-select: none;
      padding: 4px 8px; border-radius: 4px; transition: background 0.15s;
    }
    .slide-counter:hover { background: #333; }
    .slide-dropdown {
      display: none; position: absolute; top: 100%; left: 50%;
      transform: translateX(-50%); margin-top: 8px;
      background: #222; border: 1px solid #444; border-radius: 8px;
      max-height: 320px; overflow-y: auto; min-width: 64px; padding: 4px 0; z-index: 200;
    }
    .slide-dropdown.open { display: block; }
    .slide-dropdown-item {
      padding: 6px 16px; color: #ccc; font-size: 13px; cursor: pointer;
      text-align: center; transition: background 0.1s;
    }
    .slide-dropdown-item:hover { background: #444; color: #fff; }
    .slide-dropdown-item.current { color: #fff; background: #555; }
    .btn-fullscreen {
      position: absolute; right: 16px;
      background: transparent !important; font-size: 18px; padding: 6px 10px !important;
    }
    .slide-viewport {
      flex: 1; display: flex; align-items: flex-start; justify-content: flex-start;
      overflow: hidden; position: relative;
    }
    .slide-scaler {
      width: 960px; height: 540px; position: absolute; transform-origin: 0 0;
    }
    .slide-host {
      position: absolute; inset: 0; width: 960px; height: 540px;
      overflow: hidden; opacity: 0; pointer-events: none;
      transition: opacity 0.25s ease;
    }
    .slide-host.active { opacity: 1; pointer-events: auto; }
    @media (max-width: 600px) {
      .nav-bar { height: 40px; gap: 8px; }
      .nav-bar button { padding: 4px 10px; font-size: 12px; }
      .slide-counter { font-size: 12px; min-width: 50px; }
      .btn-fullscreen { right: 8px; font-size: 14px; }
    }
  </style>
</head>
<body>
  <div class="viewer-container">
    <div class="nav-bar">
      <button id="btn-prev" title="Previous">Prev</button>
      <span class="slide-counter" id="counter">
        <span id="counter-text">1 / ${slides.length}</span>
        <span style="position:absolute;bottom:-14px;left:50%;transform:translateX(-50%);font-size:16px;color:#FFD700;line-height:1;pointer-events:none">▾</span>
        <div class="slide-dropdown" id="slide-dropdown"></div>
      </span>
      <button id="btn-next" title="Next">Next</button>
      <button class="btn-fullscreen" id="btn-fs" title="Fullscreen (F)">&#x26F6;</button>
    </div>
    <div class="slide-viewport" id="viewport">
      <div class="slide-scaler" id="scaler">
${slides.map((_, i) => `        <div class="slide-host${i === 0 ? ' active' : ''}" id="slide-${i}"></div>`).join('\n')}
      </div>
    </div>
  </div>

  <script>
    const SLIDES = ${slidesJson};
    const TOTAL = SLIDES.length;
    const SS_KEY = 'slide-viewer-current';
    let current = 0;
    const hosts = document.querySelectorAll('.slide-host');

    // Shadow DOM 초기화: 각 슬라이드에 shadow root 생성 + 콘텐츠 주입
    function initSlide(idx) {
      const host = hosts[idx];
      if (host.shadowRoot) return; // 이미 초기화됨
      const shadow = host.attachShadow({ mode: 'open' });
      const data = SLIDES[idx];

      // 폰트를 shadow 안에서도 사용하기 위해 @import 또는 link 주입
      // (Shadow DOM은 외부 CSS를 상속하지 않으므로)
      const fontLinks = document.querySelectorAll('head link[rel="stylesheet"]');
      let fontImports = '';
      fontLinks.forEach(l => { fontImports += '<link rel="stylesheet" href="' + l.href + '">\\n'; });

      // body 태그 속성에서 class와 style 추출
      const classMatch = data.bodyAttrs.match(/class\\s*=\\s*["']([^"']*)["']/i);
      const styleMatch = data.bodyAttrs.match(/style\\s*=\\s*["']([^"']*)["']/i);
      const bodyClass = classMatch ? classMatch[1] : '';
      const bodyStyle = styleMatch ? styleMatch[1] : '';

      shadow.innerHTML = fontImports
        + '<style>' + data.styles + '</style>'
        + '<div class="' + bodyClass + '" style="width:960px;height:540px;' + bodyStyle + '">'
        + data.bodyContent
        + '</div>';
    }

    // 애니메이션 리트리거: shadow 내부의 모든 요소를 clone-replace
    function retriggerAnimations(idx) {
      const shadow = hosts[idx].shadowRoot;
      if (!shadow) return;
      const wrapper = shadow.querySelector('div');
      if (!wrapper) return;
      // clone + replace로 모든 CSS 애니메이션 리트리거
      const clone = wrapper.cloneNode(true);
      wrapper.replaceWith(clone);
    }

    function goTo(n) {
      n = Math.max(0, Math.min(TOTAL - 1, n));
      if (n === current && hosts[current].shadowRoot) return;
      hosts[current].classList.remove('active');
      current = n;
      // 현재 ± 2 범위 초기화
      for (let i = Math.max(0, n - 2); i <= Math.min(TOTAL - 1, n + 2); i++) initSlide(i);
      retriggerAnimations(current);
      hosts[current].classList.add('active');
      document.getElementById('counter-text').textContent = (current + 1) + ' / ' + TOTAL;
      document.getElementById('btn-prev').disabled = current === 0;
      document.getElementById('btn-next').disabled = current === TOTAL - 1;
      updateDropdownHighlight();
      try { sessionStorage.setItem(SS_KEY, String(current)); } catch(e) {}
    }

    // 초기 로드
    try {
      const saved = parseInt(sessionStorage.getItem(SS_KEY), 10);
      if (saved >= 0 && saved < TOTAL) current = saved;
    } catch(e) {}
    for (let i = 0; i < hosts.length; i++) hosts[i].classList.remove('active');
    hosts[current].classList.add('active');
    initSlide(current);
    for (let i = Math.max(0, current - 2); i <= Math.min(TOTAL - 1, current + 2); i++) initSlide(i);
    retriggerAnimations(current);
    document.getElementById('counter-text').textContent = (current + 1) + ' / ' + TOTAL;
    document.getElementById('btn-prev').disabled = current === 0;
    document.getElementById('btn-next').disabled = current === TOTAL - 1;

    document.getElementById('btn-prev').addEventListener('click', () => goTo(current - 1));
    document.getElementById('btn-next').addEventListener('click', () => goTo(current + 1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); goTo(current + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goTo(current - 1); }
      else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); goTo(TOTAL - 1); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
      else if (e.key === 'Escape') { document.getElementById('slide-dropdown').classList.remove('open'); }
    });

    function toggleFullscreen() {
      // iOS Safari는 Fullscreen API 미지원 → nav-bar 숨김 모드로 대체
      if (document.fullscreenElement) {
        document.exitFullscreen();
        return;
      }
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          togglePresentMode();
        });
      } else {
        togglePresentMode();
      }
    }
    let presentMode = false;
    function togglePresentMode() {
      presentMode = !presentMode;
      const nav = document.querySelector('.nav-bar');
      nav.style.display = presentMode ? 'none' : '';
      document.getElementById('btn-fs').textContent = presentMode ? '\\u2715' : '\\u26F6';
      if (presentMode) {
        const exitBtn = document.createElement('button');
        exitBtn.id = 'exit-present';
        exitBtn.textContent = '\\u2715';
        exitBtn.style.cssText = 'position:fixed;top:8px;right:8px;z-index:300;background:rgba(0,0,0,0.5);color:#fff;border:none;border-radius:50%;width:36px;height:36px;font-size:18px;cursor:pointer;-webkit-tap-highlight-color:transparent;';
        exitBtn.addEventListener('click', togglePresentMode);
        document.body.appendChild(exitBtn);
      } else {
        const exitBtn = document.getElementById('exit-present');
        if (exitBtn) exitBtn.remove();
      }
      setTimeout(rescale, 50);
    }
    document.getElementById('btn-fs').addEventListener('click', toggleFullscreen);

    // 드롭다운
    const dropdown = document.getElementById('slide-dropdown');
    const counter = document.getElementById('counter');
    function buildDropdown() {
      dropdown.innerHTML = '';
      for (let i = 0; i < TOTAL; i++) {
        const item = document.createElement('div');
        item.className = 'slide-dropdown-item' + (i === current ? ' current' : '');
        item.textContent = i + 1;
        item.dataset.page = i;
        dropdown.appendChild(item);
      }
    }
    function updateDropdownHighlight() {
      for (const item of dropdown.children) {
        item.classList.toggle('current', parseInt(item.dataset.page) === current);
      }
    }
    counter.addEventListener('click', (e) => {
      if (e.target.classList.contains('slide-dropdown-item')) {
        dropdown.classList.remove('open');
        goTo(parseInt(e.target.dataset.page));
      } else { dropdown.classList.toggle('open'); }
    });
    document.addEventListener('click', (e) => { if (!counter.contains(e.target)) dropdown.classList.remove('open'); });
    buildDropdown();

    // 스케일링
    const scaler = document.getElementById('scaler');
    const viewport = document.getElementById('viewport');
    function rescale() {
      const vw = viewport.clientWidth, vh = viewport.clientHeight;
      const fit = vw < 600 ? 1.0 : 0.95;
      const scale = Math.min(vw / 960, vh / 540) * fit;
      scaler.style.transform = 'scale(' + scale + ')';
      const rw = 960 * scale, rh = 540 * scale;
      scaler.style.marginLeft = ((vw - rw) / 2) + 'px';
      scaler.style.marginTop = ((vh - rh) / 2) + 'px';
    }
    window.addEventListener('resize', rescale);
    document.addEventListener('fullscreenchange', () => setTimeout(rescale, 100));
    rescale();

    // 터치 스와이프
    let touchX = 0;
    viewport.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) { dx < 0 ? goTo(current + 1) : goTo(current - 1); }
    }, { passive: true });
  </script>
</body>
</html>`;
}

export function main(args = process.argv.slice(2)) {
  const options = parseCliArgs(args);
  if (options.help) { printUsage(); return null; }

  const slidesDir = resolve(process.cwd(), options.slidesDir);
  const output = join(slidesDir, 'viewer.html');

  let result;
  try {
    result = loadSlides(slidesDir);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Failed to read slide directory: ${slidesDir}\n${message}\n`);
    process.exitCode = 1;
    return null;
  }

  const { slides, inlinedSharedCss } = result;

  if (slides.length === 0) {
    console.error(`No slide-*.html files found in: ${slidesDir}`);
    process.exitCode = 1;
    return null;
  }

  console.log(`Found ${slides.length} slides`);
  if (inlinedSharedCss) console.log('  ✓ shared/animations/index.css inlined');

  const builder = options.mode === 'shadow' ? buildShadowViewerHtml : buildViewerHtml;
  if (options.mode === 'shadow') console.log('  ✓ Shadow DOM 모드');

  const viewerArgs = options.mode === 'shadow' ? [slides, slidesDir] : [slides];
  writeFileSync(output, builder(...viewerArgs), 'utf-8');
  console.log(`Built viewer: ${output}`);
  return { slidesDir, output, slides };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  try {
    main();
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exit(1);
  }
}

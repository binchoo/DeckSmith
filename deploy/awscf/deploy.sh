#!/usr/bin/env bash
# deploy/awscf/deploy.sh — S3 + CloudFront 배포 스크립트
# 사용법: ./deploy/awscf/deploy.sh <deck-name> <instance-name>
set -euo pipefail

DECK_NAME="${1:?사용법: $0 <deck-name> <instance-name>}"
INSTANCE="${2:?사용법: $0 <deck-name> <instance-name>}"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
DECK_DIR="$REPO_ROOT/decks/$DECK_NAME"
CONFIG="$SCRIPT_DIR/instances/$INSTANCE/config.toml"
STAGING="/tmp/slide-deploy-$$"

# ── config.toml 파싱 (간이 TOML 파서) ──
if [[ ! -f "$CONFIG" ]]; then
  echo "❌ 인스턴스 설정 없음: $CONFIG"
  echo "   deploy/awscf/instances/$INSTANCE/config.toml 을 먼저 생성하세요"
  exit 1
fi

parse_toml() {
  grep "^$1" "$CONFIG" | head -1 | sed 's/.*= *"\(.*\)"/\1/'
}

AWS_PROFILE=$(parse_toml "profile")
AWS_REGION=$(parse_toml "region")
S3_BUCKET=$(parse_toml "bucket")
S3_PREFIX=$(parse_toml "prefix")
CF_DIST=$(parse_toml "distribution_id")
CF_DOMAIN=$(parse_toml "domain")

# prefix 가 있으면 슬래시 붙이기
if [[ -n "$S3_PREFIX" ]]; then
  S3_PATH="s3://$S3_BUCKET/$S3_PREFIX/$DECK_NAME"
  URL_BASE="https://$CF_DOMAIN/$S3_PREFIX/$DECK_NAME"
else
  S3_PATH="s3://$S3_BUCKET/$DECK_NAME"
  URL_BASE="https://$CF_DOMAIN/$DECK_NAME"
fi

echo "📦 배포 준비"
echo "   덱: $DECK_NAME"
echo "   인스턴스: $INSTANCE"
echo "   S3: $S3_PATH"
echo ""

# ── 덱 디렉토리 확인 ──
if [[ ! -d "$DECK_DIR" ]]; then
  echo "❌ 덱 디렉토리 없음: $DECK_DIR"
  exit 1
fi

# ── 스테이징 디렉토리 조립 ──
rm -rf "$STAGING"
mkdir -p "$STAGING/$DECK_NAME/slides" "$STAGING/$DECK_NAME/assets" "$STAGING/$DECK_NAME/shared/animations"

# 1) 공용 애니메이션 CSS 복사
if [[ -f "$REPO_ROOT/shared/animations/index.css" ]]; then
  cp "$REPO_ROOT/shared/animations/index.css" "$STAGING/$DECK_NAME/shared/animations/"
fi

# 2) 슬라이드 HTML 복사 + 경로 리라이트
for slide in "$DECK_DIR"/slide-*.html; do
  [[ -f "$slide" ]] || continue
  fname=$(basename "$slide")
  sed \
    -e 's|"\./assets/|"\.\./assets/|g' \
    -e "s|'\\./assets/|'../assets/|g" \
    -e 's|"\.\./\.\./shared/animations/index\.css|"\.\./shared/animations/index\.css|g' \
    -e "s|'../../shared/animations/index.css|'../shared/animations/index.css|g" \
    "$slide" > "$STAGING/$DECK_NAME/slides/$fname"
done

# 3) 에셋 복사 (이미지, 동영상 등)
if [[ -d "$DECK_DIR/assets" ]]; then
  cp -r "$DECK_DIR/assets/"* "$STAGING/$DECK_NAME/assets/" 2>/dev/null || true
fi

# 4) viewer.html → index.html
if [[ -f "$DECK_DIR/viewer.html" ]]; then
  # Shadow DOM 방식 감지: attachShadow 가 있으면 자기 완결적 → 그대로 복사
  if grep -q 'attachShadow' "$DECK_DIR/viewer.html"; then
    cp "$DECK_DIR/viewer.html" "$STAGING/$DECK_NAME/index.html"
  # srcdoc 방식 감지: srcdoc= 가 있으면 에셋 경로만 리라이트
  elif grep -q 'srcdoc=' "$DECK_DIR/viewer.html"; then
    # srcdoc 인라인 방식: slide 참조는 건드리지 않고 shared CSS 경로만 리라이트
    # srcdoc 안에서는 " 가 &quot; 로 이스케이프되어 있으므로 양쪽 패턴 모두 처리
    sed \
      -e 's|"\.\./\.\./shared/animations/index\.css|"\./shared/animations/index\.css|g' \
      -e 's|&quot;\.\./\.\./shared/animations/index\.css|\&quot;\./shared/animations/index\.css|g' \
      "$DECK_DIR/viewer.html" > "$STAGING/$DECK_NAME/index.html"
  else
    # src 방식: slide 참조를 slides/ 하위로 리라이트
    sed \
      -e 's|"\./assets/|"\./assets/|g' \
      -e 's|"slide-|"slides/slide-|g' \
      -e "s|'slide-|'slides/slide-|g" \
      -e 's|"\.\./\.\./shared/animations/index\.css|"\./shared/animations/index\.css|g' \
      "$DECK_DIR/viewer.html" > "$STAGING/$DECK_NAME/index.html"
  fi
else
  # viewer 없으면 간단한 리다이렉트 생성
  SLIDE_COUNT=$(ls "$DECK_DIR"/slide-*.html 2>/dev/null | wc -l | tr -d ' ')
  cat > "$STAGING/$DECK_NAME/index.html" << 'VIEWER_EOF'
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Slide Viewer</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:100%;height:100%;overflow:hidden;background:#111;font-family:system-ui,sans-serif}
.viewer{width:100%;height:100%;display:flex;flex-direction:column}
.nav{height:48px;background:#1a1a1a;border-bottom:1px solid #333;display:flex;align-items:center;justify-content:center;gap:16px;flex-shrink:0}
.nav button{background:#333;color:#fff;border:none;border-radius:6px;padding:6px 16px;font-size:13px;cursor:pointer}
.nav button:hover{background:#555}
.nav button:disabled{opacity:.3;cursor:default}
.counter{color:#aaa;font-size:14px;font-weight:500;min-width:60px;text-align:center;font-variant-numeric:tabular-nums}
.viewport{flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden}
.scaler{width:720pt;height:405pt;transform-origin:center center}
iframe{width:720pt;height:405pt;border:none}
</style>
</head>
<body>
<div class="viewer">
<div class="nav">
<button id="prev">Prev</button>
<span class="counter" id="counter">1 / 1</span>
<button id="next">Next</button>
</div>
<div class="viewport">
<div class="scaler" id="scaler">
<iframe id="frame"></iframe>
</div>
</div>
</div>
<script>
VIEWER_EOF

  # 슬라이드 목록을 JS 배열로 삽입
  echo -n "const slides=[" >> "$STAGING/$DECK_NAME/index.html"
  first=1
  for slide in "$DECK_DIR"/slide-*.html; do
    [[ -f "$slide" ]] || continue
    fname=$(basename "$slide")
    if [[ $first -eq 1 ]]; then first=0; else echo -n "," >> "$STAGING/$DECK_NAME/index.html"; fi
    echo -n "\"slides/$fname\"" >> "$STAGING/$DECK_NAME/index.html"
  done
  echo "];" >> "$STAGING/$DECK_NAME/index.html"

  cat >> "$STAGING/$DECK_NAME/index.html" << 'VIEWER_JS'
let cur=0;
const frame=document.getElementById('frame');
const counter=document.getElementById('counter');
const prev=document.getElementById('prev');
const next=document.getElementById('next');
function show(i){cur=i;frame.src=slides[cur];counter.textContent=(cur+1)+' / '+slides.length;prev.disabled=cur===0;next.disabled=cur===slides.length-1;}
prev.onclick=()=>{if(cur>0)show(cur-1);};
next.onclick=()=>{if(cur<slides.length-1)show(cur+1);};
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click();});
function fit(){const vp=document.querySelector('.viewport');const s=document.getElementById('scaler');const sw=720*4/3;const sh=405*4/3;const scale=Math.min(vp.clientWidth/sw,vp.clientHeight/sh);s.style.transform='scale('+scale+')';}
window.addEventListener('resize',fit);
show(0);fit();
</script>
</body>
</html>
VIEWER_JS
fi

# 5) OG 썸네일 생성 + 메타태그 삽입
echo "🖼️  OG 썸네일 생성 중..."
OG_THUMB="$STAGING/$DECK_NAME/assets/og-thumbnail.png"

# assets에 이미 og-thumbnail.png가 있으면 스킵
if [[ -f "$OG_THUMB" ]]; then
  echo "   기존 썸네일 사용"
else
  # Playwright로 slide-01 스크린샷 (1200x630)
  node -e "
  import { chromium } from 'playwright';
  import { resolve } from 'path';
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1200, height: 630 } });
  const p = await ctx.newPage();
  await p.goto('file://' + resolve('$DECK_DIR', 'slide-01.html'));
  await p.waitForTimeout(2000);
  await p.screenshot({ path: '$OG_THUMB' });
  await b.close();
  " 2>/dev/null && echo "   썸네일 생성 완료" || echo "   썸네일 생성 실패, 스킵"
fi

# deck.json에서 메타데이터 추출
OG_TITLE="$DECK_NAME"
OG_DESC=""
if [[ -f "$DECK_DIR/deck.json" ]]; then
  _title=$(node -e "const d=JSON.parse(require('fs').readFileSync('$DECK_DIR/deck.json','utf8')); console.log(d.name||'')" 2>/dev/null)
  _desc=$(node -e "const d=JSON.parse(require('fs').readFileSync('$DECK_DIR/deck.json','utf8')); console.log(d.description||'')" 2>/dev/null)
  [[ -n "$_title" ]] && OG_TITLE="$_title"
  [[ -n "$_desc" ]] && OG_DESC="$_desc"
fi

# index.html에 OG 메타태그 삽입 (</head> 앞에)
OG_IMAGE_URL="$URL_BASE/assets/og-thumbnail.png"
OG_PAGE_URL="$URL_BASE/index.html"
OG_TAGS="<meta property=\"og:title\" content=\"$OG_TITLE\">"
[[ -n "$OG_DESC" ]] && OG_TAGS="$OG_TAGS\n<meta property=\"og:description\" content=\"$OG_DESC\">"
OG_TAGS="$OG_TAGS\n<meta property=\"og:image\" content=\"$OG_IMAGE_URL\">"
OG_TAGS="$OG_TAGS\n<meta property=\"og:url\" content=\"$OG_PAGE_URL\">"
OG_TAGS="$OG_TAGS\n<meta property=\"og:type\" content=\"website\">"
OG_TAGS="$OG_TAGS\n<meta name=\"twitter:card\" content=\"summary_large_image\">"

# index.html의 첫 번째 </head>에만 OG 메타태그 삽입
{
  OG_FILE="$STAGING/$DECK_NAME/_og_tags.html"
  echo "<meta property=\"og:title\" content=\"$OG_TITLE\">" > "$OG_FILE"
  [[ -n "$OG_DESC" ]] && echo "<meta property=\"og:description\" content=\"$OG_DESC\">" >> "$OG_FILE"
  echo "<meta property=\"og:image\" content=\"$OG_IMAGE_URL\">" >> "$OG_FILE"
  echo "<meta property=\"og:url\" content=\"$OG_PAGE_URL\">" >> "$OG_FILE"
  echo "<meta property=\"og:type\" content=\"website\">" >> "$OG_FILE"
  echo "<meta name=\"twitter:card\" content=\"summary_large_image\">" >> "$OG_FILE"

  awk 'NR==FNR{tags=tags $0 "\n"; next} !done && /<\/head>/ { printf "%s", tags; done=1 } {print}' "$OG_FILE" "$STAGING/$DECK_NAME/index.html" > "$STAGING/$DECK_NAME/index.html.tmp"
  mv "$STAGING/$DECK_NAME/index.html.tmp" "$STAGING/$DECK_NAME/index.html"
  rm -f "$OG_FILE"
}
echo "   OG 메타태그 삽입 완료"

echo "📤 S3 업로드 중..."
aws s3 sync "$STAGING/$DECK_NAME" "$S3_PATH" \
  --profile "$AWS_PROFILE" \
  --region "$AWS_REGION" \
  --delete \
  --no-progress \
  --content-type "text/html" \
  --exclude "*" --include "*.html"

aws s3 sync "$STAGING/$DECK_NAME" "$S3_PATH" \
  --profile "$AWS_PROFILE" \
  --region "$AWS_REGION" \
  --no-progress \
  --exclude "*.html"

# SVG 파일은 Content-Type 명시 (aws cli 자동 감지가 부정확할 수 있음)
for svg in "$STAGING/$DECK_NAME"/assets/*.svg; do
  [[ -f "$svg" ]] || continue
  fname=$(basename "$svg")
  aws s3 cp "$svg" "$S3_PATH/assets/$fname" \
    --profile "$AWS_PROFILE" \
    --region "$AWS_REGION" \
    --content-type "image/svg+xml" \
    --no-progress
done

echo "🔄 CloudFront 캐시 무효화 중..."
# 스테이징에 조립된 실제 파일 경로만 무효화 (와일드카드 금지)
INVALIDATION_PATHS=()
while IFS= read -r file; do
  rel="${file#$STAGING/}"
  if [[ -n "$S3_PREFIX" ]]; then
    INVALIDATION_PATHS+=("/$S3_PREFIX/$rel")
  else
    INVALIDATION_PATHS+=("/$rel")
  fi
done < <(find "$STAGING/$DECK_NAME" -type f)

if [[ ${#INVALIDATION_PATHS[@]} -gt 0 ]]; then
  aws cloudfront create-invalidation \
    --distribution-id "$CF_DIST" \
    --paths "${INVALIDATION_PATHS[@]}" \
    --profile "$AWS_PROFILE" \
    --region "$AWS_REGION" \
    --no-cli-pager > /dev/null
  echo "   ${#INVALIDATION_PATHS[@]}개 경로 무효화 완료"
fi

# 정리
rm -rf "$STAGING"

echo ""
echo "✅ 배포 완료"
echo "   덱: $DECK_NAME"
echo "   URL: $URL_BASE/index.html"

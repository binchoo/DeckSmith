# DeckSmith 브랜드 디자인 가이드

DeckSmith 자체 브랜드 아이덴티티 정의.
상위 법령: `.kiro/steering/brand-design.md`

---

## 1. 색상

### 앵커 색상

DeckSmith는 두 개의 앵커를 가집니다: 차가운 코드(Steel Blue)와 뜨거운 창작(Ember Orange).

```css
:root {
  --ds-steel: #0F141A;       /* 배경 앵커 — 강철의 어둠 */
  --ds-blue: #00A3FF;        /* 주 강조 — 차가운 정밀함 */
  --ds-ember: #FF6B35;       /* 보조 강조 — 대장간의 불꽃 */
  --ds-white: #FFFFFF;
}
```

### 접근성

WCAG 2.1 AA 준수 필수.
- White 텍스트 on Steel `#0F141A` → 18.4:1 (통과)
- Blue `#00A3FF` on Steel `#0F141A` → 6.2:1 (통과)
- Ember `#FF6B35` on Steel `#0F141A` → 5.8:1 (통과)
- Gray `#B4B4BB` on Steel `#0F141A` → 7.5:1 (통과)

### 팔레트 (CSS 변수)

```css
:root {
  /* 블루 계열 (기술, 신뢰) */
  --ds-blue-400: #33B5FF;
  --ds-blue-500: #00A3FF;
  --ds-blue-600: #0080CC;
  --ds-blue-700: #005C99;

  /* 오렌지/엠버 계열 (창작, 열기) */
  --ds-ember-400: #FF8F66;
  --ds-ember-500: #FF6B35;
  --ds-ember-600: #E55A2B;
  --ds-ember-700: #CC4A20;

  /* 그레이스케일 */
  --ds-gray-50: #FCFCFD;
  --ds-gray-100: #F6F6F9;
  --ds-gray-400: #B4B4BB;
  --ds-gray-600: #656871;
  --ds-gray-700: #333843;
  --ds-gray-750: #232B37;
  --ds-gray-800: #1B232D;
  --ds-gray-850: #161D26;
  --ds-gray-950: #0F141A;
}
```

### 색상 조합 원칙
- Split Complementary: Blue(차가움) + Ember(뜨거움) — DeckSmith의 핵심 대비
- Monochromatic Blue: 기술적 콘텐츠에 블루 톤 단독 사용
- Ember는 강조점에만 절제하여 사용 (전체 면적의 10% 이하)

### 색상 분배
- Anvil Dark (기본): Steel `#0F141A` 배경 + Blue 포인트 + Ember 하이라이트
- 배경 그라디언트: `#0F141A` → `#0a1628` → `#1a2a4a` (미묘한 블루 시프트)

### 금지 사항
- Blue와 Ember를 동일 비중으로 사용 금지 (Ember는 항상 보조)
- 팔레트에 없는 색상 사용 금지
- 헤드라인에 여러 색상 혼합 금지 (DeckSmith 로고 타입 제외)
- 본문 텍스트에 Ember 사용 금지

---

## 2. 타이포그래피

### 폰트 패밀리
- 주 서체: Amazon Ember Display (헤드라인, 본문)
- 보조 서체: Amazon Ember Mono (아이브로우, 캡션, 코드)
- 폴백: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

### 타입 계층

| 역할 | 서체 | 굵기 | 케이스 | 크기 (pt) |
|------|------|------|--------|-----------|
| Eyebrow | Mono | Regular | UPPERCASE | 9–10 |
| Headline (H1) | Display | Regular | Sentence | 36–48 |
| Section Title (H2) | Display | Regular | Sentence | 28–36 |
| Subhead (H3) | Display | Regular | Sentence | 18–22 |
| Body | Display | Regular | Sentence | 12–14 |
| Body Small | Display | Regular | Sentence | 10–11 |
| Caption | Mono | Regular | UPPERCASE | 8–9 |

### CSS 매핑

```css
h1 {
  font-family: 'Amazon Ember Display', -apple-system, sans-serif;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.eyebrow {
  font-family: 'Amazon Ember Mono', monospace;
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
```

### 금지 사항
- Bold 헤드라인 금지
- ALL CAPS 헤드라인 금지 (Eyebrow/Caption만 가능)
- 본문에 Mono 사용 금지

---

## 3. 로고

### 로고 타입

DeckSmith는 텍스트 로고 + 이모지 심볼을 사용합니다.

```
🔨 DECKSMITH
```

- 텍스트: Amazon Ember Mono, UPPERCASE, letter-spacing 0.04em
- 심볼: 🔨 (망치 이모지)
- 색상: 텍스트는 `--ds-gray-600` (#656871), 어두운 배경에서

### 로고 타입 변형 (제목용)

```html
<span style="color: #FFFFFF;">Deck</span><span style="color: #FF6B35;">Smith</span>
```

- "Deck"은 White, "Smith"는 Ember Orange
- Amazon Ember Display, Regular, 36pt 이상

### 배치 규칙
- 푸터 좌측 하단: `🔨 DECKSMITH` (Mono, 8pt, Gray 600)
- 표지: 로고 타입 변형 사용

### 금지 사항
- 망치 이모지를 다른 이모지로 대체 금지
- 로고 타입의 색상 배분 변경 금지 (Deck=White, Smith=Ember 고정)
- 로고에 그림자/윤곽선/컨테이너 금지

---

## 4. 데이터 시각화

### 스타일 원칙
- 얇은 선/도형 (정밀하고 깔끔한 느낌)
- 둥근 모서리 (가능한 경우)
- 핵심 인사이트 수치만 크게 강조

### 표현 범위

| 수준 | 용도 | 특징 |
|------|------|------|
| Baseline | 기술 문서, 백서 | 단색, 직각 모서리 |
| Baseline+ | 프레젠테이션 | 둥근 모서리, 미묘한 그라디언트 |
| Expressive | 소셜 미디어, 키노트 | 대담한 시각화, Blue+Ember 대비 |

### 차트 유형 선택 가이드

| 목적 | 차트 |
|------|------|
| 추세 | 선 그래프 |
| 비교 | 막대 그래프 |
| 구성비 | 도넛 |
| 프로세스 | 타임라인, 플로우차트 |

### 차트 색상 규칙

```javascript
const dsChartColors = {
  primary: ['#00A3FF', '#FF6B35', '#33B5FF', '#FF8F66'],
  grayscale: ['#0F141A', '#333843', '#656871', '#B4B4BB'],
};
```

- Blue 계열 우선, Ember는 강조 데이터에만
- 배경은 항상 Steel 또는 Gray 750

---

## 5. 레이아웃

### 슬라이드 규격
- 720pt × 405pt (16:9)
- 패딩: 40pt 48pt (상하 좌우)

### 비대칭 원칙
- 표지: 60:40 (콘텐츠:패턴)
- 콘텐츠: 풀 와이드 또는 50:50 카드 레이아웃
- 여백을 컴포넌트처럼 활용

### 금지 사항
- 여백 없이 빽빽하게 채우기 금지
- 그리드 없이 시작 금지

### 모서리 둥글기 규칙
- 카드, 이미지 컨테이너: `border-radius: 8pt`
- 태그, 배지: `border-radius: 4pt`
- 풀 블리드 이미지: 직각 모서리 (둥글기 없음)

---

## 6. CTA

### HTML 코드 예시

```html
<p style="
  font-weight: 500;
  font-size: 14pt;
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  gap: 6pt;
">Get started
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</p>
```

### 금지 사항
- 밑줄 사용 금지
- 버튼 형태 컨테이너 금지

---

## 7. 일러스트레이션 및 AI 생성 애셋

DeckSmith는 자체 일러스트레이션 라이브러리를 보유하지 않습니다.
상위 법령 `.kiro/steering/brand-design.md`의 "커스텀 브랜드 애셋 생성" 조항에 따라, 멀티모달 LLM 이미지 생성을 적극 활용하여 브랜드 비주얼을 보완합니다.

### 허용 범위

| 용도 | 허용 여부 | 비고 |
|------|----------|------|
| 배경 패턴/텍스처 | ✅ | Steel/Blue/Ember 팔레트 준수. 기존 `pattern-abstract-dark-blue.png` 톤과 일관성 유지 |
| 추상적 그래픽 요소 | ✅ | 기하학적 패턴, 그래디언트 오버레이, 코드 흐름 시각화 등 |
| 아이콘/심볼 | ✅ | 망치, 모루, 불꽃, 코드 브래킷 등 DeckSmith 모티프. 얇은 선, 둥근 모서리 스타일 |
| 일러스트레이션 | ✅ | 평면적·기하학적 스타일. Blue 주조 + Ember 포인트 색상 체계 |
| 로고 생성/변형 | ❌ | 로고는 `🔨 DECKSMITH` 공식 형태만 사용 (상위 법령 동일) |
| 실존 인물/제품 사진 | ❌ | 상위 법령 동일 |

### 생성 스타일 가이드

- 톤: 기술적 정밀함 + 대장간의 따뜻함 (Steel Blue × Ember Orange 대비)
- 형태: 평면적, 기하학적. 3D/광택 효과 지양
- 선: 얇고 깔끔한 선. 둥근 모서리 선호
- 색상: `--ds-blue-500` (#00A3FF) 주조, `--ds-ember-500` (#FF6B35) 강조 (면적 10% 이하)
- 배경: Steel `#0F141A` 또는 Gray 750~950 계열

### 생성 규칙 (상위 법령 준용)

1. DeckSmith 팔레트 색상만 사용 (섹션 1 참조)
2. 생성 이미지는 덱의 `assets/` 디렉토리에 저장 (파일명: `gen-<용도>-<번호>.png`)
3. 해상도: 배경 1920×1080, 아이콘 256×256 이상
4. `slide-outline.md`에 출처를 `[AI 생성]`으로 명시
5. 생성 이미지 위 텍스트 배치 시 접근성 대비 규칙 동일 적용

### 금지 사항
- 로고(`🔨 DECKSMITH`) 재생성/변형 금지
- DeckSmith 톤과 무관한 사실적/포토리얼 스타일 금지
- Ember 색상이 Blue보다 넓은 면적을 차지하는 생성물 금지

---

## 8. 패턴/그래픽 요소

DeckSmith는 AWS 브랜드 패턴 라이브러리의 Dark Blue 변형을 차용합니다.

### 사용 패턴

| 파일 | 용도 |
|------|------|
| `pattern-abstract-dark-blue.png` | 표지 우측 40% 영역, 섹션 디바이더 |
| `pattern-abstract-dark-purple.png` | 대안 배경 (보라 톤 슬라이드) |

- 덱의 `./assets/`에 복사하여 로컬 참조
- `object-fit: cover`로 영역 채움
- `opacity: 0.7` 권장 (텍스트 가독성 확보)

---

## 9. 테마

### Anvil Dark (기본 테마)

| 파일 | 용도 |
|------|------|
| `../themes/dark.css` | Steel 배경 기반 Anvil Dark |

---

## 10. 비주얼 QA 체크리스트 (DeckSmith)

### 브랜딩 준수성

| # | 항목 | 판정 기준 |
|---|------|----------|
| B1 | 배경색 | Steel `#0F141A` 또는 그라디언트 (`#0F141A` → `#1a2a4a`) |
| B2 | 팔레트 준수 | 모든 색상이 DeckSmith 팔레트에 포함 |
| B3 | 폰트 | Amazon Ember Display/Mono |
| B4 | 헤드라인 굵기 | Regular (400) |
| B5 | 로고 배치 | 푸터 좌측 `🔨 DECKSMITH` |
| B6 | eyebrow/caption | Mono + UPPERCASE |
| B7 | 정렬 | 좌측 정렬 기본 |

### 색감 우수성

| # | 항목 | 판정 기준 |
|---|------|----------|
| C1 | Blue/Ember 대비 | Ember는 강조점에만, 전체 면적 10% 이하 |
| C2 | accent 절제 | 슬라이드당 accent 1~2종 |
| C3 | 시각 계층 | 헤드라인 → 서브헤드 → 본문 명확한 명도 차이 |

### 접근성 적정성

| # | 항목 | 판정 기준 |
|---|------|----------|
| A1 | 본문 대비 | White on Steel → 4.5:1 이상 |
| A2 | 보조 텍스트 대비 | Gray 400 on Steel → 3:1 이상 |
| A3 | accent 대비 | Blue/Ember on Steel → 3:1 이상 |

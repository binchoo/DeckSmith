# AWS 브랜드 디자인 가이드

AWS Design Documentation (2024.10 개정) 기반.
원본: `aws_design_documentation.pdf` (같은 디렉토리)

---

## 1. 색상

### 앵커 색상

AWS에는 단일 브랜드 색상이 없습니다. Gray 850이 앵커 역할을 합니다.

```css
:root {
  --aws-gray-850: #161D26;   /* 검정 대체, 주요 텍스트/배경 */
  --aws-white: #FFFFFF;
}
```

### 접근성

WCAG 2.1 AA 준수 필수.
- Gray 850 텍스트 → 색상 50~500 배경에서 4.5:1 이상
- White 텍스트 → 색상 600~1000 배경에서 4.5:1 이상
- 대형 헤드라인: 3:1 이상
- Yellow 계열은 예외 (별도 대비 확인 필요)

### 팔레트 (CSS 변수)

17개 색상 계열 × 13단계(50~1000). 슬라이드에서 자주 쓰이는 핵심 값:

```css
:root {
  /* 블루 (가장 범용) */
  --aws-blue-500: #0099FF;
  --aws-blue-600: #006CE0;
  --aws-blue-700: #004A9E;

  /* 앰버/오렌지 */
  --aws-amber-400: #FF9900;
  --aws-orange-500: #FF4B14;

  /* 그린/틸 */
  --aws-green-500: #2BB534;
  --aws-teal-500: #00ADA2;

  /* 퍼플/바이올렛 */
  --aws-purple-500: #AD5CFF;
  --aws-violet-600: #6842FF;

  /* 그레이스케일 */
  --aws-gray-50: #FCFCFD;
  --aws-gray-100: #F9F9FB;
  --aws-gray-150: #F6F6F9;
  --aws-gray-200: #F3F3F7;
  --aws-gray-250: #EBEBF0;
  --aws-gray-300: #DEDEE3;
  --aws-gray-400: #B4B4BB;
  --aws-gray-500: #8C8C94;
  --aws-gray-600: #656871;
  --aws-gray-650: #424650;
  --aws-gray-700: #333843;
  --aws-gray-750: #232B37;
  --aws-gray-800: #1B232D;
  --aws-gray-850: #161D26;
  --aws-gray-900: #131920;
  --aws-gray-950: #0F141A;
}
```

### 색상 조합 원칙
- Monochromatic: 단일 색상의 다른 톤 (예: Blue 200 + Blue 500 + Blue 800)
- Analogous: 색상환에서 인접한 색상 (예: Blue + Indigo)
- Split Complementary: 보색 인접 색상 (예: Blue + Amber)

### 색상 분배
- Color Forward: 다채로운 배경, 로고/텍스트/CTA는 앵커 색상 → 단독 에셋, 소셜 미디어
- Anchor Forward (Dark): Gray 850 배경 + 색상 포인트 → 프레젠테이션, 장문 콘텐츠
- Anchor Forward (Light): White 배경 + 색상 포인트 → 프레젠테이션, 장문 콘텐츠
- 2025~ 디자인 방향: 그라디언트 색상을 주요 디자인 요소로 적극 활용. 배경에 `assets/patterns/`의 패턴 이미지를 차용하여 브랜드 톤을 강화

### 금지 사항
- 레거시 Squid Ink / Smile Orange 팔레트 사용 금지
- 팔레트에 없는 색상 사용 금지
- 색상의 hue/saturation/lightness 임의 조정 금지
- 헤드라인에 여러 색상 혼합 금지
- 본문 텍스트에 비앵커 색상 사용 금지
- CTA에 색상 적용 금지
- 경쟁사 연상 색상 조합 금지

---

## 2. 타이포그래피

### 폰트 패밀리
- 주 서체: Amazon Ember Display (헤드라인, 본문 모두)
- 보조 서체: Amazon Ember Mono (아이브로우, 캡션, 코드 느낌의 표현적 사용)
- Ember Modern 사용 금지

### DeckSmith 매핑

로컬에 Amazon Ember 폰트가 설치되어 있으므로 Ember를 우선 사용하고, Pretendard를 폴백으로 둡니다.

```css
/* Display (헤드라인, 본문, CTA, 서브헤드, 태그) */
font-family: 'Amazon Ember Display', 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Mono (아이브로우, 캡션) */
font-family: 'Amazon Ember Mono', 'Pretendard', monospace;
```

### 타입 계층

| 역할 | 서체 | 굵기 | 케이스 | 크기 (pt) | 비고 |
|------|------|------|--------|-----------|------|
| Eyebrow | Mono | Regular | UPPERCASE | 9–10 | 섹션 라벨 |
| Headline (H1) | Display | Regular | Sentence | 36–48 | 표지 타이틀 |
| Section Title (H2) | Display | Regular | Sentence | 28–36 | 슬라이드 내 주제목. 시인성 최우선 |
| Subhead (H3) | Display | Regular/Bold | Sentence | 18–22 | 카드/섹션 소제목 |
| Body | Display | Regular | Sentence | 12–14 | 본문 텍스트 |
| Body Small | Display | Regular | Sentence | 10–11 | 보조 설명 |
| CTA | Display | Medium | Sentence | 14–16 | 버튼/링크 |
| Caption | Mono | Regular | UPPERCASE | 8–9 | 푸터, 메타 정보 |
| Tag | Display | Medium | UPPERCASE | 9–10 | 라벨, 배지 |

> Section Title(H2)은 슬라이드에서 가장 먼저 눈에 들어오는 텍스트입니다.
> 최소 28pt 이상을 유지하여 발표 환경(프로젝터, 모니터 공유)에서의 시인성을 확보합니다.
> 현재 22pt로 작성된 슬라이드는 28pt 이상으로 상향 조정이 필요합니다.

### 굵기/케이스/정렬/행간 규칙
- 헤드라인: Bold 금지, ALL CAPS 금지 (Eyebrow/Caption/Tag만 가능)
- 본문: Bold 금지, Mono 금지
- 정렬: 좌측 정렬 기본. 중앙/우측 정렬 금지
- 커닝: optical
- 트래킹: 0 기본 (–25 ~ +100 범위)
- 헤드라인 행간: 110%~120%
- 본문 행간: 120%~140%
- 느낌표 사용 금지
- 마침표: 헤드라인/서브헤드/리스트에서 생략 (복수 문장이면 포함)
- 축약형(contractions) 사용 권장
- Oxford comma 사용

### CSS 매핑 예시

```css
h1 {
  font-family: 'Amazon Ember Display', 'Pretendard', sans-serif;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-transform: none;
  text-align: left;
}

.eyebrow {
  font-family: 'Amazon Ember Mono', 'Pretendard', monospace;
  font-weight: 400;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  font-size: 10pt;
}

p {
  font-family: 'Amazon Ember Display', 'Pretendard', sans-serif;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: 0;
}
```

### 금지 사항
- 비승인 폰트 사용 금지
- 리거처(ligature) 사용 금지
- 자간 너무 좁거나 넓게 금지
- 타입 늘리기/왜곡 금지

---

## 3. 로고

### 애셋

| 파일 | 용도 |
|------|------|
| `../assets/logos/AWS_logo_RGB_1c_Gray850.svg` | 밝은 배경용 (색상 50~500) |
| `../assets/logos/AWS_logo_RGB_1c_White.svg` | 어두운 배경용 (색상 600~1000) |

슬라이드에서 사용 시 덱의 `./assets/`에 복사하여 로컬 애셋으로 참조합니다.

### 크기/클리어 스페이스/배치 규칙
- 위치: 좌측 하단에 항상 배치 (모든 슬라이드에 필수)
- 최소 크기: 50px (1x), 100px (2x)
- 클리어 스페이스: 로고 "a" 문자 1개 너비 이상
- 이름/모니커 옆: "a" 3개 너비 이상

### 금지 사항
- 윤곽선, 회전, 왜곡, 색상 변경, 그림자, 컨테이너, ® 기호, 문장 내 사용 금지
- smile 단독 사용 금지
- 로고 재제작/수정 금지

---

## 4. 데이터 시각화

### 스타일 원칙
- 얇은 선/도형 (정밀하고 깔끔한 느낌)
- 둥근 모서리 (가능한 경우)
- 타이포그래피: 작고 얇게, 차트 보조 역할
- 핵심 인사이트 수치만 크게 강조

### 표현 범위

| 수준 | 용도 | 특징 |
|------|------|------|
| Baseline | 보고서, 백서 | 접근성 우선, 직각 모서리, 단색 |
| Baseline+ | 프레젠테이션, ebook | 둥근 모서리, 미묘한 그라디언트 |
| Expressive | 소셜 미디어, 키노트 | 대담한 시각화, 커스텀 |

### 차트 유형 선택 가이드

| 목적 | 차트 |
|------|------|
| 추세 | 선 그래프 |
| 비교 | 막대 그래프 |
| 구성비 | 파이/도넛 |
| 상관관계 | 산점도 |
| 여정/프로세스 | 플로우차트, 타임라인 |

### 차트 색상 규칙
- 단색 기본, 마케팅용에만 미묘한 그라디언트 허용
- 색상 간 1~2px 배경색 스트로크로 구분선 추가
- 카테고리 데이터: 구별되는 색상 사용
- 연속 데이터: 단일 색상의 그라데이션
- 동일 문서 내 차트 간 색상 일관성 유지

### Chart.js 색상 매핑

```javascript
const awsChartColors = {
  set1: ['#0099FF', '#00ADA2', '#AD5CFF', '#FF9900'],
  set2: ['#006CE0', '#2BB534', '#6842FF', '#FF4B14'],
  grayscale: ['#161D26', '#424650', '#8C8C94', '#B4B4BB'],
};
```

---

## 5. 레이아웃

### 그리드/비대칭/여백/계층 원칙
- 그리드 기반 레이아웃 필수
- 비대칭 선호 (50:50 지양, 40:60 또는 30:70)
- 여백(negative space)을 컴포넌트처럼 활용
- 계층 구조 명확히 (헤드라인 → 서브헤드 → 본문)
- 컴포넌트 과다 사용 금지

### Short-form (슬라이드, 소셜)
- 단일 고임팩트 비주얼 + 짧은 메시지
- 로고로 빠른 브랜드 인식

### Long-form (ebook, 보고서)
- 구조와 콘텐츠 조직이 핵심
- 비대칭, 여백, 일러스트/그라디언트/사진/데이터 시각화로 리듬감
- 풀 쿼트, 타이틀 페이지 등으로 시각적 휴식

### 모서리 둥글기 규칙
- 마진 있는 이미지, 벤토 박스: 둥근 모서리
- 풀 블리드 이미지, 인쇄물: 직각 모서리

### 금지 사항
- 그리드 없이 시작 금지
- 그리드를 너무 문자 그대로 사용 금지
- 여백 없이 빽빽하게 채우기 금지
- 계층 구조 무시 금지
- 반복적 레이아웃 금지
- 풀 블리드 이미지에 둥근 모서리 금지

---

## 6. CTA

### HTML 코드 예시

```html
<!-- 텍스트 + 화살표 (컨테이너/밑줄 없음) -->
<p style="
  font-weight: 500;
  font-size: 14pt;
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  gap: 6pt;
">Learn more
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</p>

<!-- 하이퍼링크 -->
<p style="font-weight: 400; color: #0099FF;">Link text</p>
<!-- dark mode: Blue 500 (#0099FF), light mode: Blue 600 (#006CE0) -->
```

### 스타일 규칙
- 텍스트 + 화살표 아이콘 조합
- 3~4단어 이내

### 금지 사항
- 밑줄 사용 금지
- 컨테이너(버튼 형태) 사용 금지
- CTA 텍스트에 색상 적용 금지

---

## 7. 일러스트레이션

### 스타일 특징
- 평면적, 기하학적 형태 (3D/광택 효과 지양)
- 연필 텍스처 등 인간적 터치
- 부드러운 그라디언트로 깊이감
- 다양한 아티스트 스타일 허용

### 사용/크롭 규칙
- AWS Design Portal 라이브러리 일러스트만 사용
- 레이아웃당 하나의 일러스트
- 초점 크롭: 주제를 중앙 또는 삼분법으로 배치
- 텍스처 크롭: 추상적/텍스처 부분만 잘라 보조 요소로 사용
- 일러스트 위에 텍스트 오버레이 시 가독성 확보

### 금지 사항
- 새 일러스트 제작 금지 (브랜드팀 사전 승인 필요)
- 여러 일러스트 콜라주/합성 금지
- 일러스트 애니메이션 금지
- 과도한 클로즈업으로 추상화 금지

### AI 생성 애셋 (상위 법령 `.kiro/steering/brand-design.md` 준용)

상위 법령의 "커스텀 브랜드 애셋 생성" 조항에 따라 멀티모달 LLM 이미지 생성을 활용할 수 있으나, AWS 공식 브랜드 특성상 아래와 같이 범위를 제한합니다.

| 용도 | 허용 여부 | 비고 |
|------|----------|------|
| 배경 패턴/텍스처 | ✅ | AWS 팔레트 색상만 사용. `assets/patterns/` 스타일(Abstract/Code/Modular)과 톤 일관성 유지 |
| 추상적 그래픽 요소 | ✅ | 기하학적 패턴, 그래디언트 오버레이. AWS 색상 조합 원칙 준수 |
| 아이콘/심볼 | ✅ | AWS 데이터 시각화 스타일(얇은 선, 둥근 모서리)과 일관성 유지 |
| 일러스트레이션 | ❌ | AWS 브랜드 일러스트는 Design Portal 라이브러리만 사용 (하위 법령 우선) |
| 로고 생성/변형 | ❌ | 상위 법령 동일 |
| 실존 인물/제품 사진 | ❌ | 상위 법령 동일 |

> lex specialis(특별법 우선): AWS 일러스트레이션 제작 금지 규칙은 AWS 공식 브랜드 가이드라인에서 유래하므로, 상위 법령의 일반적 허용보다 우선합니다. 배경 패턴·추상 그래픽·아이콘은 일러스트레이션에 해당하지 않으므로 상위 법령대로 허용합니다.

### 생성 규칙 (상위 법령 준용)

상위 법령 `.kiro/steering/brand-design.md`의 생성 규칙 5개 항목을 그대로 적용합니다:

1. AWS 팔레트 색상만 사용 (섹션 1 참조)
2. 생성 이미지는 덱의 `assets/` 디렉토리에 저장 (파일명: `gen-<용도>-<번호>.png`)
3. 해상도: 배경 1920×1080, 아이콘 256×256 이상
4. `slide-outline.md`에 출처를 `[AI 생성]`으로 명시
5. 생성 이미지 위 텍스트 배치 시 접근성 대비 규칙 동일 적용

---

## 8. 패턴/그래픽 요소

`../assets/patterns/` 에 AWS 브랜드 그래픽 요소 패턴 라이브러리가 있습니다.
슬라이드 배경, 섹션 구분, 표지 장식 등에 사용합니다. 디지털용은 `11_rgb/` 하위의 PNG를 사용합니다.

### 스타일 카탈로그

| 스타일 | 설명 | 용도 |
|--------|------|------|
| Abstract | 유기적 곡선, 부드러운 그라디언트 형태 | 표지, 섹션 디바이더, 배경 장식 |
| Code | 코드/데이터 흐름을 연상시키는 기하학적 패턴 | 기술/빌더 청중 대상 슬라이드 |
| Modular | 모듈형 블록/그리드 구성 | 구조적 레이아웃, 인포그래픽 배경 |

### 밝기/색상 변형

파일명 규칙: `AWS_PatternLibrary_RGB_{Style}_{밝기}{색상}.png`

| 밝기 코드 | 밝기 | 배경 적합성 |
|-----------|------|------------|
| 1x | Light | 어두운 텍스트 (Gray 850) |
| 2x | Medium | 어두운 텍스트 (Gray 850) |
| 3x | Dark | 밝은 텍스트 (White) |

| 색상 코드 | 색상 |
|-----------|------|
| A | Green |
| B | Orange / Magenta / Red (스타일별 상이) |
| C | Blue |
| D | Purple |

### 사용 규칙
- 슬라이드에서 사용 시 PNG를 덱의 `./assets/`에 복사하여 로컬 애셋으로 참조
- 배경으로 사용 시 `object-fit: cover`로 슬라이드 전체를 채움
- 패턴 위에 텍스트를 올릴 때는 밝기에 맞는 텍스트 색상 사용 (Light/Medium → Gray 850, Dark → White)
- 한 슬라이드에 하나의 패턴만 사용
- 패턴 색상은 슬라이드 전체 색상 조합과 일관되게 선택

---

## 9. 테마

`../themes/` 디렉토리에 CSS 변수(`:root`) 형식의 테마 파일이 있습니다.

| 파일 | 용도 |
|------|------|
| `../themes/dark.css` | Gray 850 배경 기반 Anchor Dark |
| `../themes/light.css` | White 배경 기반 Anchor Light |

`themes/` 디렉토리에 복사하거나 직접 참조하여 사용합니다.

### 커스텀 변형 (Variant)

공식 테마 외에 덱 수준에서 커스텀 색상 체계를 적용할 수 있습니다.
변형은 브랜드 accent 색상(예: Purple 500)을 핵심으로 유지하면서, 배경/카드/보더를 자유롭게 재정의합니다.

예시: `aws-anchor-bright-purple` 변형
- 배경: `#FFF8F5` (크림/연주황 베이스)
- 그래디언트: 연주황 `#FFE8D6` → 연분홍 `#FFD6E0` → 연보라 `#E8D5FF`
- 카드: `#FFFFFF` + `box-shadow`
- 보더: `#E8DFD8`
- accent: `#7C3AED` / `#A855F7` (Kiro 보라)
- 로고: 다크 변형 (`AWS_logo_RGB_1c_Dark.svg` 또는 `Gray850`)

변형을 사용하는 덱은 `deck.json`의 `theme` 필드에 변형명을 기록합니다.

적용 방식:
- `themes/` 디렉토리에 CSS 파일로 정식 등록 (예: `bright-purple.css`)
- 또는 슬라이드 인라인 스타일로 직접 적용 (CSS 파일 없이도 가능)

변형 불변 규칙 (상위 법령 준수):
- 타이포그래피: Amazon Ember Display/Mono 사용, 헤드라인 Regular(400), eyebrow/caption Mono+UPPERCASE
- 접근성: 텍스트-배경 대비 WCAG 2.1 AA 준수 (본문 4.5:1, 대형 텍스트 3:1)
- 로고: 배경 밝기에 따라 올바른 변형 자동 선택 (밝은 배경 → Gray850, 어두운 배경 → White)

비주얼 QA 시 공식 배경색 규칙(B1) 대신 변형 고유 색상 체계를 기준으로 판정합니다.

---

## 10. 비주얼 QA 체크리스트 (AWS 브랜드)

상위 법령 `.kiro/steering/visual-qa.md`에 따라 스크린샷 기반 검증 시, 아래 AWS 고유 항목을 점검합니다.

### 브랜딩 준수성

| # | 항목 | 판정 기준 |
|---|------|----------|
| B1 | 배경색 | 공식 테마: Gray 850 `#161D26` 또는 White `#FFFFFF`. 커스텀 변형(variant): `deck.json`의 `theme`에 명시된 변형 고유 배경색 허용 |
| B2 | 팔레트 준수 | 모든 색상이 AWS 공식 팔레트에 포함 |
| B3 | 폰트 | Amazon Ember Display/Mono (또는 Pretendard 폴백) |
| B4 | 헤드라인 굵기 | Regular (400) 사용, Bold 금지 |
| B5 | 로고 배치 | 좌측 하단에 올바른 변형(White/Gray850) 사용 |
| B6 | eyebrow/caption | Mono + UPPERCASE |
| B7 | 정렬 | 좌측 정렬 기본 |

### 색감 우수성

| # | 항목 | 판정 기준 |
|---|------|----------|
| C1 | 색상 조합 | Monochromatic / Analogous / Split Complementary 중 하나 |
| C2 | accent 절제 | accent 색상이 슬라이드당 1~2종 이내 |
| C3 | 시각 계층 | 헤드라인 → 서브헤드 → 본문 순으로 명확한 명도 차이 |
| C4 | 패턴 조화 | 패턴 사용 시 텍스트 가독성 확보, 밝기 코드와 텍스트 색상 일치 |

### 접근성 적정성

| # | 항목 | 판정 기준 |
|---|------|----------|
| A1 | 본문 대비 | White 텍스트 on Gray 850 배경 → 4.5:1 이상 |
| A2 | 보조 텍스트 대비 | Gray 400 `#B4B4BB` on Gray 850 → 대형 텍스트 3:1 이상 |
| A3 | accent 대비 | Blue 500 on Gray 850 → 3:1 이상 (대형 텍스트) |
| A4 | 색상 의존 금지 | 정보 전달이 색상에만 의존하지 않음 (아이콘/텍스트 병행) |

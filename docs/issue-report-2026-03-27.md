# 이슈 레포트 — 2026-03-27

덱: `kiro-fcd-korean` / 프레임워크: `slides-grab`

---

## 1. viewer.html 누락

**현상**: `devcraft-running-phase` 덱에는 `viewer.html`이 있으나 `kiro-fcd-korean` 덱에는 없었음. structure.md 정책 문서에도 viewer.html 항목이 빠져 있었음.

**해결**: `build-viewer.js`로 생성. structure.md, product.md, slides-grab-agents.md에 viewer.html 관련 정책 보충.

---

## 2. PPTX 원본 이미지 미반영 (플레이스홀더 잔존)

**현상**: slide-09에 `[ demo of specs ]`, slide-10에 `[ demo of hooks ]` 텍스트 플레이스홀더가 남아 있었음. 원본 PPTX에서 사용된 스크린샷 이미지가 HTML 변환 시 누락됨.

**해결**: PPTX 미디어 파일과 대조하여 image6.png(Specs), image8.png(Hooks)을 식별 후 삽입. 이미지 중심 좌측텍스트+우측이미지 레이아웃으로 재구성. slide-24(Autonomous Agent)에도 동일 패턴으로 image41.jpeg 추가.

---

## 3. viewer.html 슬라이드 전환 시 CSS 애니메이션 미재생

**현상**: viewer.html에서 →키로 슬라이드를 전환하면 등장 애니메이션(`anim-up`, `anim-pop` 등)이 재생되지 않음. 최초 로드 시 한 번만 실행되고 이후 opacity 토글만 발생.

**해결**: `build-viewer.js`의 `goTo` 함수에서 iframe `contentDocument.body`에 `display:none` → reflow → 복원 트릭으로 CSS 애니메이션 리트리거. 무한 애니메이션(`anim-float`)도 중단 없이 유지됨.

---

## 4. viewer.html iframe sandbox에서 링크 차단

**현상**: slide-43의 "Kiro.dev" 텍스트와 CTA 버튼에 `<a href>` 링크를 추가했으나, iframe `sandbox="allow-same-origin"`만 설정되어 있어 새 탭 열기가 차단됨.

**해결**: `build-viewer.js`에서 iframe sandbox 속성에 `allow-popups` 추가.

---

## 5. PPTX→HTML 변환 시 콘텐츠 손실 (속성 기반 테스트)

**현상**: slide-13(속성 기반 테스트)이 원본 PPTX 대비 지나치게 간략함. PPTX에서는 2장(질문 도입 + 속성 정의 다이어그램)이었으나 HTML에서는 질문 한 줄 + 답변 한 줄로 축약됨. 원본의 속성 정의 이미지(image11.png)도 누락.

**해결**: 이미지는 흰 배경이라 다크 테마와 부조화하여 사용하지 않음. 대신 모노 폰트 + 구문 하이라이팅으로 속성 정의 수식을 CSS로 직접 렌더링. 좌측 Q&A 패널 + 우측 코드 블록 레이아웃.

---

## 6. iPhone Safari에서 슬라이드 넘기면 페이지가 새로고침되며 1번으로 돌아감

- 환경: iPhone Safari, CloudFront(prechat) 배포 viewer.html
- 현상: 슬라이드를 좌우로 넘기면 브라우저가 페이지 자체를 새로 로딩하고, 항상 1번 슬라이드로 돌아감
- 원인: viewer.html에 터치 이벤트 핸들링이 없어서 좌우 스와이프가 Safari의 "뒤로/앞으로" 네비게이션 제스처로 인식됨
- 해결: `build-viewer.js`에 터치 스와이프 네비게이션 추가 (`touchstart`/`touchend`), CSS `touch-action: none` + `overscroll-behavior: none` 적용, `touchmove`에서 `preventDefault()`로 Safari 기본 제스처 차단

## 7. 21번 슬라이드 근처에서 iOS Safari가 페이지를 강제 리프레시

- 환경: iPhone Safari, 44장 슬라이드 덱 (kiro-fcd-korean)
- 현상: 20~21번 슬라이드 부근에서 반복적으로 페이지가 리프레시되며 1번으로 돌아감. 이슈 6의 터치 제스처 수정 후에도 발생
- 원인: 44개 iframe이 모두 srcdoc으로 인라인되어 동시에 DOM을 유지 → iOS Safari의 탭당 메모리 한계 초과 → WebKit이 탭을 강제 리로드
- 해결: iframe lazy load/unload 도입 — 초기에는 모든 iframe의 srcdoc을 `data-srcdoc` 속성에만 보관하고, 현재 슬라이드 ±2장만 실제 srcdoc에 로드. 범위 밖 iframe은 `srcdoc = ''`로 언로드하여 메모리 해제. 추가로 `sessionStorage`에 현재 페이지 번호를 저장하여 만약 리프레시가 발생해도 마지막 페이지로 복원

## 8. CloudFront 캐시 무효화가 와일드카드(`/*`)로 수행됨

- 환경: `deploy/awscf/deploy.sh`
- 현상: 배포 시 `/<deck-name>/*` 패턴으로 캐시 무효화 → 해당 덱과 무관한 캐시까지 불필요하게 퍼지될 가능성, CloudFront 와일드카드 무효화 비용 발생
- 해결: 스테이징 디렉토리의 실제 파일 목록을 `find`로 수집하여 개별 경로만 무효화. 상위 법령(`deploy.md`)에 와일드카드 금지 원칙 추가, 하위 시행령(`README.md`, `deploy.sh`)에 구현 반영

## 9. 다크 테마 슬라이드에서 구문 하이라이팅 색상 대비 부족

- 환경: slide-13 (속성 기반 테스트), 다크 배경(`#0F141A`)
- 현상: 모노 폰트 수식의 키워드·변수·구두점 색상이 배경 대비 너무 어두워 가독성 저하. 특히 구두점(`#656871`)과 변수(`#00ADA2`)가 다크 배경에서 거의 안 보임
- 해결: 전체 색상 팔레트를 밝게 조정 — 키워드 `#AD5CFF`→`#C88AFF`, 함수명 `#6842FF`→`#8B6CFF`, 변수 `#00ADA2`→`#33D6C9`, 구두점 `#656871`→`#9999A5`

## 9. viewer.html 드롭다운 슬라이드 네비게이터가 화면 밖으로 렌더링

- 환경: 데스크톱/모바일 브라우저, viewer.html
- 현상: "1 / 44" 카운터 클릭 시 드롭다운이 `bottom: 100%`로 nav-bar 위쪽에 열려 화면 밖으로 나감. 클릭 효과는 있지만 아무것도 보이지 않음
- 원인: nav-bar가 화면 최상단에 위치하므로 `bottom: 100%`는 viewport 밖(음수 y좌표)으로 렌더링됨
- 해결: 드롭다운 방향을 `top: 100%`로 변경하여 nav-bar 아래쪽으로 열리도록 수정. ▾ 캐럿 인디케이터 추가

## 10. devcraft-running-phase slide-07 AWS 브랜드 가이드 위반

- 환경: `decks/devcraft-running-phase/slide-07.html`
- 현상: 다수의 AWS 브랜드 가이드 위반
  - 배경색 `#0f0f0f` (팔레트 외)
  - 폰트 Pretendard only (Amazon Ember Display 미사용)
  - 테이블 헤더 `#ff9900` 배경 (레거시 Smile Orange 스타일)
  - 헤드라인 `font-weight: 700` (Bold 금지)
  - AWS 로고 누락
  - 본문 텍스트에 `#ff9900` 비앵커 색상 사용
  - eyebrow 없음
- 해결: 배경 Gray 950, Ember Display 우선, 테이블 헤더 Gray 750 + Blue 500 텍스트, 헤드라인 weight 400, AWS White 로고 추가, SA 리드 강조를 Blue 500으로 변경, eyebrow 추가

---

## 미해결 / 향후 개선

### F1. 모바일 반응형 viewer (제안)

- 현상: 현재 viewer.html의 슬라이드 iframe은 고정 크기(720pt × 405pt)에 `transform: scale()`로 축소하는 방식. 모바일에서는 작동하지만 최적은 아님
- 제안: viewport width 기반으로 iframe 자체를 100% width로 유지하고, 내부 슬라이드 콘텐츠가 반응형으로 스케일되는 방식 검토. 현재 `rescale()` 함수가 viewport 대비 95% fit을 하고 있어 기본적인 반응형은 동작하지만, 슬라이드 내부 콘텐츠(pt 단위 고정)는 스케일만 될 뿐 리플로우되지 않음
- 고려사항: 슬라이드 HTML이 720pt × 405pt 고정 레이아웃을 전제로 작성되어 있어, 진정한 반응형은 슬라이드 작성 규약 자체를 변경해야 함. 단기적으로는 현재 scale 방식이 가장 안전

## 11. 모바일 반응형 viewer 구현

- 환경: iPhone Safari, 다양한 디바이스 시뮬레이터 (세로/가로 모드)
- 현상: 슬라이드 iframe이 720pt × 405pt 고정 크기에 `transform: scale()`로만 축소되어, 모바일에서 슬라이드가 작게 보이고 왼쪽으로 치우침
- 원인: CSS에서 scaler/iframe 크기가 pt 단위로 하드코딩, `transform-origin: center center`가 absolute 위치 지정 없이 flexbox와 충돌
- 해결:
  - scaler/iframe 크기를 960px × 540px (슬라이드 내부 body 크기)로 통일
  - `rescale()`에서 viewport 대비 scale 계산 후 `marginLeft`/`marginTop`으로 정확한 중앙 정렬
  - `transform-origin: 0 0` + `position: absolute`로 scale 기준점 명확화
  - 모바일(600px 미만)에서는 fit 100%, 데스크톱에서는 95%
  - nav-bar/버튼/드롭다운에 `@media (max-width: 600px)` 반응형 CSS 추가
  - 드롭다운 `touchmove` 스크롤 차단 해제 (`dropdown.contains` 체크)
  - `-webkit-overflow-scrolling: touch` 추가

## 12. 모바일 전체화면 버튼 미동작 (iOS Safari)

- 환경: iPhone Safari
- 현상: ⛶ 전체화면 버튼 클릭 시 아무 반응 없음
- 원인: iOS Safari는 `requestFullscreen()` API를 지원하지 않음 (WebKit 정책)
- 해결: Fullscreen API 실패 시 "프레젠테이션 모드"로 폴백 — nav-bar를 숨기고 슬라이드만 전체 표시, 우상단 ✕ 버튼으로 복귀
- 참고: Galaxy 브라우저(Samsung Internet)는 Fullscreen API 지원하여 네이티브 전체화면 정상 동작

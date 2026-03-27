---
inclusion: fileMatch
fileMatchPattern: "slide-*.html,slide-outline.md,deck.json"
---

# 브랜드 디자인 가이드

특정 브랜드 디자인을 장표에 적용해야 할 경우, `shared/brands/<brand>/` 하위에 디자인 가이드라인과 애셋이 준비되어 있습니다.

## 브랜드 폴더 규약

```
shared/brands/<brand>/
├── README.md              진입점. 브랜드 개요 및 하위 구조 안내
├── guide/                 디자인 가이드 문서
│   ├── brand-design.md    slides-grab 통합 디자인 규칙
│   └── *.pdf              원본 브랜드 문서 (있는 경우)
├── assets/                슬라이드에서 사용할 애셋
│   ├── logos/             로고 (SVG/PNG, 배경별 변형)
│   ├── patterns/          배경 패턴/그래픽 요소 (있는 경우)
│   ├── icons/             아이콘셋 (있는 경우)
│   └── illustrations/     일러스트 라이브러리 (있는 경우)
└── themes/                slides-grab 테마 CSS 파일
    ├── dark.css           어두운 배경 테마
    └── light.css          밝은 배경 테마
```

| 디렉토리 | 역할 |
|----------|------|
| `guide/` | 디자인 규칙 문서. `brand-design.md`가 진입점 |
| `assets/` | 슬라이드 제작 시 덱의 `./assets/`로 복사하여 사용할 이미지 리소스 |
| `themes/` | slides-grab CSS 변수(`:root`) 형식의 테마 파일. 아래 필수 변수를 반드시 정의 |

### 테마 CSS 필수 변수

모든 테마 파일은 `:root`에 아래 변수를 반드시 정의해야 합니다.

| 변수 | 역할 |
|------|------|
| `--bg-primary` | 슬라이드 기본 배경색 |
| `--bg-secondary` | 보조 배경 (카드, 섹션) |
| `--bg-elevated` | 강조 영역 배경 |
| `--text-primary` | 주요 텍스트 색상 |
| `--text-secondary` | 보조 텍스트 색상 |
| `--accent` | 강조색 (CTA, 하이라이트) |
| `--border` | 테두리, 구분선 색상 |

브랜드별 추가 변수는 자유롭게 확장 가능합니다.

## `guide/brand-design.md` 필수 섹션

구현체는 아래 섹션을 순서대로 포함해야 합니다.

| # | 섹션 | 내용 |
|---|------|------|
| 1 | 색상 | 앵커 색상, 팔레트 (CSS 변수), 접근성 대비 규칙, 색상 조합 원칙, 색상 분배 전략, 금지 사항 |
| 2 | 타이포그래피 | 폰트 패밀리 (+ slides-grab 매핑), 타입 계층 테이블, 굵기/케이스/정렬/행간 규칙, CSS 매핑 예시, 금지 사항 |
| 3 | 로고 | `assets/logos/` 내 파일 목록과 용도, 크기/클리어 스페이스/배치 규칙, 금지 사항 |
| 4 | 데이터 시각화 | 스타일 원칙, 표현 범위 (baseline/baseline+/expressive), 차트 유형 선택 가이드, 차트 색상 규칙, Chart.js 색상 매핑 |
| 5 | 레이아웃 | 그리드/비대칭/여백/계층 원칙, short-form vs long-form 가이드, 모서리 둥글기 규칙, 금지 사항 |
| 6 | CTA | HTML 코드 예시, 스타일 규칙, 금지 사항 |
| 7 | 일러스트레이션 (해당 시) | 스타일 특징, 사용/크롭 규칙, 금지 사항 |
| 8 | 패턴/그래픽 요소 (해당 시) | `assets/patterns/` 내 카탈로그, 스타일별 용도, 밝기/색상 변형, 사용 규칙 |
| 9 | 테마 | `themes/` 내 파일 목록과 용도 설명 |
| 10 | 비주얼 QA 체크리스트 (선택) | 상위 법령 `visual-qa.md`의 3개 축에 대한 브랜드 고유 세부 검수 항목 |

슬라이드 제작 시 해당 브랜드의 `guide/brand-design.md`를 읽고 규칙을 따르세요.

# AWS 브랜드

AWS Design Documentation (2024.10 개정) 기반 브랜드 리소스.

## 구조

```
aws/
├── README.md                          ← 이 파일
├── guide/
│   ├── brand-design.md                slides-grab 통합 디자인 규칙
│   └── aws_design_documentation.pdf   원본 브랜드 문서
├── assets/
│   ├── logos/
│   │   ├── AWS_logo_RGB_1c_Gray850.svg   밝은 배경용
│   │   └── AWS_logo_RGB_1c_White.svg     어두운 배경용
│   └── patterns/                          배경 패턴 (Abstract, Code, Modular × Light/Medium/Dark × 4색상)
└── themes/
    ├── dark.css                       Anchor Dark 테마
    └── light.css                      Anchor Light 테마
```

## 사용법

디자인 규칙은 `guide/brand-design.md`를 참조하세요.
슬라이드에서 로고를 사용할 때는 `assets/logos/`의 SVG를 덱의 `./assets/`에 복사합니다.
테마는 `themes/` 하위 CSS를 slides-grab 테마로 복사하거나 직접 참조합니다.

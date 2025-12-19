export const heroDetails = {
  name: '김명희',
  role: '프론트엔드 퍼블리셔 & UI/UX 개발자',
  intro:
    '운영과 유지보수를 중심으로 구성한 구조 설계를 통해 브랜드 사이트와 캠페인을 안정적으로 운영합니다.',
  readyStatus: 'Reserve based collaboration inquiries welcome.',
  location: '(05084) 서울 광진구 자양동',
  email: 'aud******@naver.com',
  phone: '010-****-1823',
  portfolio: 'https://maykim26.github.io/may-portfolio/',
  action: 'View Portfolio',
}

export const heroStats = [
  { label: '경력', value: '총 1년 10개월' },
  { label: '학력', value: '한양사이버대학교 · 응용소프트웨어공학과 재학중' },
  { label: '희망연봉', value: '면접 후 결정' },
]

export const aboutParagraphs = [
  '안녕하세요. 운영 환경을 고려한 구조 설계를 강점으로 가진 프론트엔드 겸 웹 퍼블리셔 김명희입니다.',
  'HTML, CSS(SCSS), JavaScript를 기반으로 브랜드 웹사이트와 캠페인 페이지를 신규 구축부터 운영까지 직접 담당하며, 반복되는 수정과 QA를 최소화할 수 있는 구조를 만드는 것을 목표로 하고 있습니다.',
  '현재 OB맥주 공식 홈페이지와 HANMAC, Stella Artois, Michelob 등 다수 브랜드 사이트를 운영하며 실제 서비스 이슈를 프론트엔드 관점에서 해결하고 있습니다.',
]

export const approachHighlights = [
  '운영 중심 구조 설계: 시맨틱 마크업, CSS 변수, SCSS 믹스인, BEM 스타일을 활용하여 높은 확장성과 유지보수성을 확보했습니다.',
  '문제 해결 중심 대응: 디자인 변경, 일정 지연, 브라우저 이슈에 대해 UI와 구조 관점에서 원인을 분석하고 재발 방지 설계를 함께 제시합니다.',
  '협업과 커뮤니케이션: 디자이너, 백엔드 개발자와 API/데이터 구조, 화면 반영 범위를 조율하며 이슈를 프론트엔드 관점에서 정리해 명확히 전달합니다.',
]

export const skills = [
  'CSS3',
  'JavaScript',
  'jQuery',
  'HTML5',
  'Bootstrap',
  '기획 / 스토리보드',
  '반응형웹',
  'UI/UX 디자인',
  'Figma',
  'Illustrator',
  'PHP',
  'API 연동',
  'Android / iOS 환경 이해',
  '웹디자인 / 퍼블리싱',
  'SEO · 접근성',
]

export const experienceTimeline = [
  {
    id: 'obc',
    title: 'OB맥주 공식 홈페이지',
    company: '미래피엠피 · 디자인팀 · 사원',
    period: '2025.06 ~ 현재',
    role: '웹 퍼블리셔',
    summary:
      '대규모 브랜드 웹사이트(OBC, HANMAC, Stella Artois, Michelob) 신규 구축부터 장기 운영·리뉴얼, QA, 배포까지 전반적인 퍼블리싱을 단독 및 주도적으로 수행했습니다.',
    highlights: [
      'HTML5 시맨틱 마크업과 웹 표준/접근성을 고려한 구조부터 PC · Tablet · Mobile 3단 반응형 레이아웃 설계.',
      'CSS 변수·SCSS 모듈 구조 기반 공통 스타일 규칙과 컴포넌트화를 통해 반복 수정에 대응 가능한 설계 유지.',
      '국·영문 페이지 운영, Meta 관리자 페이지 기반 SEO 업데이트, 이미지 alt/title 속성 정비.',
      '크로스 브라우징 테스트(Chrome, Safari, Edge, Firefox) 및 QA 대응으로 안정적인 배포 확보.',
    ],
  },
  {
    id: 'hanmac',
    title: 'HANMAC 브랜드 사이트 · 캠페인 퍼블리싱',
    company: '미래피엠피 · 디자인팀 · 사원',
    period: '2025.06 ~ 현재',
    role: '퍼블리셔',
    summary:
      '캠페인 및 운영 페이지를 공통 구조 아래 관리하며 반복 수정 요청을 줄이고 운영 대응 속도를 높였습니다.',
    highlights: [
      '스무스마스터 캠페인 페이지 추가, Revamp Phase 2 대응, 지점 추가, 탭 UI 구조 변경, 디스커버리 페이지 PC/Mobile 개별 퍼블리싱.',
      '이미지 SEO 설정, Meta·Schema 적용, QA 완료 후 Git 배포, 캠페인 리스트 모바일 CSS 수정.',
      '프로덕트 페이지 A/B 테스트 퍼블리싱 및 수요한맥회 이벤트 콘텐츠 반영.',
      '운영 이슈를 공통 구조 기준으로 정리하여 반복 수정 요청 감소.',
    ],
  },
  {
    id: 'stella',
    title: 'Stella Artois 사이트 운영',
    company: '미래피엠피 · 디자인팀 · 사원',
    period: '2025.06 ~ 현재',
    role: '퍼블리셔',
    summary:
      '프로덕트, 슬라이드, 캠페인 페이지 등 공통 영역을 정리하고 Map API 기반 퍼블리싱을 진행하여 수정 범위를 최소화했습니다.',
    highlights: [
      'Map 2.0, Perfect Serve 클론, 메인 슬라이드 퍼블리싱 및 이슈 해결.',
      'core/header, footer 리팩토링과 메타/스키마 구조 정리, Drupal 메뉴 구조 수정.',
      '공통 요소 구조 정리로 운영 대응 속도 개선.',
      'Figma 컴포넌트 구조 정비 및 SEO 작업 병행.',
    ],
  },
  {
    id: 'previous',
    title: '사내 솔루션 · 홈페이지 리뉴얼 및 로딩 시스템',
    company: '비디 · 상품개발팀 · 사원',
    period: '2023.11 ~ 2025.01',
    role: '퍼블리셔',
    summary:
      '사내 DBMS 솔루션 UI, 자사 홈페이지 및 기술지원 사이트, SVG 기반 로딩 애니메이션과 아이콘 시스템을 퍼블리싱하며 유지보수 효율을 높였습니다.',
    highlights: [
      'DBMS 솔루션 UI 퍼블리싱 및 반응형 구조 개선으로 접근성 향상.',
      '자사 홈페이지·기술지원 사이트 리뉴얼, CMS/게시판/동영상 콘텐츠 통합.',
      'SVG 로딩 애니메이션과 브랜드 아이콘 세트 제작 · 퍼블리싱.',
      'Figma 컴포넌트화를 통해 디자인 시스템을 정리하고 운영을 고려한 정보 구조 설계.',
    ],
  },
]

export const projectHighlights = [
  {
    title: 'Loading Animation · Icon System',
    details: 'SVG 기반 로딩 애니메이션과 브랜드 아이콘 세트를 직접 퍼블리싱하여 디자인 시스템으로 정리했습니다.',
  },
  {
    title: '기술지원 사이트 · 홈페이지 구축',
    details: 'Wix Studio, Figma, Illustrator를 활용하여 테크니컬 콘텐츠와 CMS를 통합한 정보 구조를 설계했습니다.',
  },
  {
    title: 'UI 퍼블리셔 협업 환경 개선',
    details: 'Git과 SourceTree 기반 협업, QA/배포 경험을 토대로 반복되는 수정 사항을 구조적으로 대응했습니다.',
  },
]

export const contactLinks = [
  {
    label: 'Email',
    value: 'aud******@naver.com',
    action: 'mailto:aud******@naver.com',
  },
  {
    label: 'Phone',
    value: '010-****-1823',
  },
  {
    label: 'Portfolio',
    value: 'maykim26.github.io/may-portfolio',
    action: 'https://maykim26.github.io/may-portfolio/',
  },
]

export const education = [
  {
    institution: '한양사이버대학교(4년제)',
    degree: '응용소프트웨어공학과 · 편입/재학중',
    period: '2025.03 ~',
  },
  {
    institution: '백제예술대학(2·3년제)',
    degree: '실용음악과 · 졸업',
    period: '2016.03 ~ 2018.02',
  },
  {
    institution: '대전도안고등학교',
    degree: '문과계열 · 졸업 · 주간',
    period: '2013.03 ~ 2016.02',
  },
]

export const trainings = [
  {
    title: 'SBS아카데미컴퓨터아트학원',
    period: '2023.01 ~ 2023.09',
    detail: 'HTML, CSS, JavaScript를 이용한 모던 웹 표준과 퍼블리싱 실무 교육, UI/UX 설계 중심 경험.',
  },
  {
    title: '이젠아카데미',
    period: '2022.01 ~ 2022.06',
    detail: '풀스택 자바(JAVA) 웹개발자 교육으로 개발 환경 구축과 프론트엔드 프로그래밍 이해.',
  },
]

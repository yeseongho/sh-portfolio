import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Cpu,
  Gamepad2,
  BookOpen,
  Trophy,
  Users,
  Layers,
  ExternalLink,
  Github,
  Mail,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Award,
  Calendar,
  MapPin,
  Briefcase,
  Code2,
  Database,
  Wrench,
  Menu,
  X,
  Heart,
  GraduationCap,
  Compass,
  Clock,
  UserCheck,
  FileText,
  Search,
  Bot,
  ListTodo,
  Send,
  Moon,
  Sun,
  Utensils,
  Languages,
  Download,
} from "lucide-react";

/**
 * ============================================================================
 * 1. PORTFOLIO DATA CONFIGURATION (데이터 분리 영역)
 * 추후 프로젝트, 수상, 활동, 연구 내용을 손쉽게 수정·확장할 수 있도록 구조화했습니다.
 * ============================================================================
 */

const BASE_PROFILE_DATA = {
  brand: "SH Portfolio",
  heroGreeting: "HELLO, I'M",
  heroName: "YE KI",
  heroSubtitle: "AI로 문제를 해결하고,\n게임처럼 재미있게 개발합니다.",
  tags: ["Computer Engineering", "Game Engineering", "AI"],
  status: {
    school: "대구가톨릭대학교",
    grade: "3학년",
    gpa: "4.35 / 4.50",
    major: "컴퓨터공학",
    doubleMajor: "게임공학",
  },
  about: {
    title: "Beyond the Code",
    paragraphs: [
      "안녕하세요. 대구가톨릭대학교에서 컴퓨터공학과 게임공학을 공부하고 있는 예성호입니다.",
      "AI와 소프트웨어 기술을 활용해 일상 속 문제를 해결하는 데 관심이 있으며, 개발뿐만 아니라 서비스 기획과 사용자 경험, 디자인에도 관심을 가지고 있습니다.",
      "다양한 프로젝트와 공모전, 연구 활동을 통해 새로운 기술을 탐구하고 아이디어를 실제 서비스로 구현하는 경험을 쌓고 있습니다.",
    ],
    interests: [
      {
        title: "Artificial Intelligence",
        desc: "RAG, LLM 에이전트 및 데이터 기반 예측 모델링을 통한 실용적 문제 해결",
        tag: "AI & ML",
      },
      {
        title: "Game Development",
        desc: "인터랙티브 시스템 설계와 몰입감 있는 플레이 경험 구현",
        tag: "Game Eng",
      },
      {
        title: "UI/UX Design",
        desc: "직관적인 정보 구조와 감각적인 시각 디테일이 살아있는 인터페이스 설계",
        tag: "Design",
      },
    ],
  },
  contact: {
    title: "Let's Build Something Together.",
    description:
      "새로운 기술과 아이디어를 함께 탐구하고 성장할 수 있는 기회를 기대합니다.",
    github: "https://github.com/yeseongho",
    blog: "https://blog.naver.com/tkdtkddmsdlfndjwlsek",
    email: "cjsdbtjdgh7@naver.com",
  },
};

// 실제 프로젝트 이미지 URL이 준비되면 imageUrl 필드에 경로만 입력하면 즉시 교체됩니다.
const BASE_PROJECTS_DATA = [
  {
    id: "88-parking",
    number: "PROJECT 01",
    title: "올팍주차: 88 parking",
    category: ["AI / ML", "Web"],
    shortDesc:
      "공공데이터와 AI를 활용하여 올림픽공원의 주차 혼잡도를 예측하고 방문 편의정보를 제공하는 웹 서비스.",
    fullDesc:
      "공공데이터와 AI를 활용하여 올림픽공원의 주차 혼잡도를 예측하고 방문 편의정보를 제공하는 웹 서비스입니다. 공연 일정, 기상 정보, 시간대별 변동 요인을 종합 분석하여 방문객에게 최적의 주차장 구역과 입차 시간대를 안내합니다.",
    techStack: [
      "Python",
      "FastAPI",
      "JavaScript",
      "HTML",
      "CSS",
      "scikit-learn",
      "Public API",
    ],
    period: "2026.11 ~ 2026.11 (추후 상세 일정 수정 가능)",
    role: "기획 · AI 예측 모델링 · 백엔드/프론트엔드 구현",
    awardBadge: "",
    demoUrl: "https://yeseongho.github.io/-88-parking/",
    githubUrl: "",
    notice:
      "※ 안내: 본 서비스의 혼잡도 예측 모델은 가상 학습(시뮬레이션) 데이터를 기반으로 학습되었으며, 공식 실시간 주차 관제 데이터 제공에는 일부 제한이 있습니다.",
    background:
      "대형 공연 및 행사가 빈번한 올림픽공원의 특성상 방문객들이 주차 혼잡도를 사전에 파악하기 어려워 현장 대기 시간이 길어지는 문제를 해결하고자 기획했습니다.",
    features: [
      "주차 혼잡도 예측 (시간대 및 구역별 예상 혼잡 지수 산출)",
      "공연 일정 및 기상정보 공공 API 연동",
      "시간대별 주차 추이 시각화 대시보드",
      "목적지 접근성과 혼잡도를 반영한 맞춤 주차장 추천 정보 제공",
    ],
    troubleshooting:
      "실시간 주차장 점유율 원천 데이터의 접근 제약을 극복하기 위해, 공연 수용 인원·요일·기상 조건을 변수로 반영한 시뮬레이션 학습 파이프라인을 설계하고 사용자에게 예측 한계와 기준을 명확히 고지하는 UX를 적용했습니다.",
    learnings:
      "FastAPI 기반의 경량 예측 API 서버 구축과 공공데이터 전처리 과정을 경험했으며, 데이터 불확실성을 사용자 인터페이스에서 투명하게 전달하는 설계의 중요성을 배웠습니다.",
    images: [
      {
        id: "p1-1",
        caption: "한눈에 보기 — 올림픽공원 주차 현황 및 AI 요약 대시보드",
        variant: "real-parking-main",
        imageUrl: "",
      },
      {
        id: "p1-2",
        caption: "주차장별 예측 — P1~P11 구역별 예상 혼잡 지수 및 추천 후보 비교",
        variant: "real-parking-zones",
        imageUrl: "",
      },
      {
        id: "p1-3",
        caption: "AI 주차 혼잡도 예측 — 날짜·공연 일정 반영 시간대별 혼잡 그래프",
        variant: "real-parking-forecast",
        imageUrl: "",
      },
    ],
  },
  {
    id: "zaemit-website",
    number: "PROJECT 02",
    title: "K리그1 순위 및 승부예측 사이트",
    category: ["AI / ML", "Web"],
    shortDesc:
      "Zaemit의 ChatGPT와 MCP를 연동하여 K리그 축구 리그 순위 및 경기 결과 예측 기능을 제공하는 인터랙티브 웹사이트.",
    fullDesc:
      "ChatGPT와 MCP(Model Context Protocol)를 연동하여 K리그 축구 리그 순위, 팀별 전력 분석 및 남은 일정 기반 최종 순위·승부 예측 기능을 제공하는 웹 서비스입니다.",
    techStack: ["ChatGPT", "MCP", "JavaScript", "Python"],
    period: "추후 수정 가능",
    role: "추후 수정 가능",
    awardBadge: "웹사이트 제작 공모전 특별상 수상",
    demoUrl: "https://wv1789049122147319.zaemit.ai/",
    githubUrl: "",
    notice: "",
    background:
      "단순한 경기 일정 조회를 넘어, 생성형 AI가 최신 리그 흐름과 남은 경기 데이터를 맥락적으로 해석해 팬들에게 직관적인 승부 예측 인사이트를 제공하는 스포츠 데이터 웹 경험을 구현하고자 했습니다.",
    features: [
      "K리그 실시간·예상 순위 테이블 제공 (구단별 승점 및 순위 변동 비교)",
      "남은 일정과 최근 흐름 기반 경기 결과 및 최종 순위 예측",
      "ChatGPT와 MCP 프로토콜 연동을 통한 데이터 기반 AI 질의응답",
    ],
    troubleshooting:
      "LLM이 스포츠 경기 데이터를 일관된 구조로 참조할 수 있도록 MCP 도구 인터페이스를 정형화하고, 웹 프론트엔드에서 순위 예측 지표가 한눈에 들어오도록 시각적 위계를 개선했습니다.",
    learnings:
      "생성형 AI를 단순 챗봇이 아닌 구조화된 웹 서비스의 핵심 엔진으로 결합하는 MCP 아키텍처를 익혔으며, 기획력과 완성도를 인정받아 공모전 특별상을 수상했습니다.",
    images: [
      {
        id: "p2-1",
        caption: "K-RECORD 메인 히어로 — 다음 기록까지, 몇 경기 남았나",
        variant: "real-zaemit-hero",
        imageUrl: "",
      },
      {
        id: "p2-2",
        caption: "K리그 순위 예측 — 구단별 현재 승점 및 AI 최종 예상 순위 비교표",
        variant: "real-zaemit-table",
        imageUrl: "",
      },
    ],
  },
];

// 추후 캡스톤 및 후속 연구가 추가될 때 이 배열에 객체를 추가하면 자동으로 연구 목록과 상세 뷰에 반영됩니다.
const BASE_RESEARCH_LIST_DATA = [
  {
    id: "capstone-rag-agent",
    badge: "CAPSTONE RESEARCH · 2026",
    status: "진행 중 / 캡스톤 디자인 연구",
    title:
      "RAG 기반 사내 문서 질의응답 및 회의록 액션아이템 자동화를 위한 업무지원 AI 에이전트 시스템 설계에 관한 연구",
    summary:
      "기업 내부 문서를 효율적으로 활용하기 위한 RAG 기반 질의응답 기능과 회의록에서 주요 업무 및 액션아이템을 추출하는 기능을 통합한 업무지원 AI 에이전트 시스템 설계 연구.",
    keywords: [
      "RAG",
      "LLM",
      "AI Agent",
      "Natural Language Processing",
      "Intelligent Automation",
    ],
    cards: [
      {
        title: "연구 배경 및 필요성",
        content:
          "기업 내 비정형 문서와 회의록이 방대하게 축적되면서 필요한 정책·업무 정보를 신속히 탐색하고, 회의 후 후속 조치를 누락 없이 추적하는 데 많은 인적 비용이 발생합니다.",
      },
      {
        title: "핵심 아키텍처 설계",
        content:
          "사내 문서 임베딩 및 벡터 검색 기반의 근거 중심 질의응답(RAG) 모듈과, 회의록 발화에서 담당자·기한·과업을 구조화하는 액션아이템 추출 에이전트를 단일 파이프라인으로 통합했습니다.",
      },
      {
        title: "기대 효과 및 활용성",
        content:
          "환각(Hallucination)을 최소화한 출처 기반 답변 제공과 회의 종료 직후 자동 태스크 정리를 통해 조직의 반복적인 커뮤니케이션 비용을 절감합니다.",
      },
    ],
    pipelineSteps: [
      {
        id: "ingest",
        step: "STEP 01",
        title: "사내 문서 & 회의록 수집",
        short: "Document & Transcript",
        detail:
          "PDF, 매뉴얼, 위키 등 사내 지식 문서와 비정형 회의록 텍스트를 전처리하고 의미 단위(Chunk)로 분할합니다.",
        tech: "Text Chunking · Metadata Tagging",
      },
      {
        id: "retrieve",
        step: "STEP 02",
        title: "벡터 인덱싱 & 하이브리드 검색",
        short: "Semantic Retrieval",
        detail:
          "질의 의도와 연관성이 높은 사내 문서 청크를 벡터 유사도 및 키워드 매칭으로 정밀 검색하여 컨텍스트를 구성합니다.",
        tech: "Embedding · Vector DB · Top-K Rerank",
      },
      {
        id: "agent",
        step: "STEP 03",
        title: "AI 에이전트 추론 & 구조화",
        short: "LLM Agent Orchestration",
        detail:
          "질의응답 모드에서는 출처 기반 답변을 생성하고, 회의록 분석 모드에서는 핵심 결정사항과 액션아이템(담당자/일정/과업)을 JSON 형태로 추출합니다.",
        tech: "RAG QA · Action-Item Extraction",
      },
      {
        id: "output",
        step: "STEP 04",
        title: "업무 지원 대시보드 연동",
        short: "Actionable Output",
        detail:
          "검증된 답변과 자동 정리된 할 일 목록을 사용자 인터페이스에 제공하여 즉시 업무에 반영할 수 있도록 지원합니다.",
        tech: "Task Automation · Citation View",
      },
    ],
  },
];

const BASE_AWARDS_DATA = [
  {
    id: "award-1",
    type: "AWARD",
    iconType: "trophy-silver",
    title: "GKL 치비언 공모전 은상",
    issuer: "GKL (그랜드코리아레저)",
    date: "수상일자 추후 입력",
    summary: "창의적인 아이디어와 기획 역량을 인정받아 은상을 수상했습니다.",
    detail:
      "공모전 주제에 맞춘 차별화된 기획안과 사용자 중심 문제 해결 방안을 제시하여 우수작으로 선정되었습니다. (상세 설명 및 날짜는 추후 수정 가능)",
  },
  {
    id: "award-2",
    type: "AWARD",
    iconType: "medal-design",
    title: "제 2회 시나공 컴활 굿즈 디자인 공모전 입선",
    issuer: "길벗 시나공",
    date: "수상일자 추후 입력",
    summary:
      "학습자의 공감을 이끌어내는 콘셉트와 시각 디자인 완성도로 입선에 선정되었습니다.",
    detail:
      "컴퓨터활용능력 수험생의 학습 경험을 반영한 직관적이고 위트 있는 굿즈 디자인을 기획·제작했습니다. (상세 설명 및 날짜는 추후 수정 가능)",
  },
  {
    id: "award-3",
    type: "AWARD",
    iconType: "trophy-special",
    title: "Zaemit 웹사이트 만들기 공모전 특별상",
    issuer: "Zaemit",
    date: "수상일자 추후 입력",
    summary:
      "ChatGPT와 MCP 연동을 활용한 K리그 순위 및 승부 예측 웹사이트로 특별상을 수상했습니다.",
    detail:
      "생성형 AI와 실시간 데이터 흐름을 웹 서비스에 효과적으로 결합한 기획력과 구현 완성도를 높이 평가받았습니다.",
  },
  {
    id: "award-4",
    type: "AWARD",
    iconType: "badge-volunteer",
    title: "DCU 자원 봉사상",
    issuer: "대구가톨릭대학교",
    date: "수상일자 추후 입력",
    summary:
      "꾸준한 지역사회 나눔과 교내외 봉사활동 공로를 인정받아 수상했습니다.",
    detail:
      "학업과 병행하며 지속적인 봉사 정신을 실천한 공로로 수여받은 교내 포상입니다.",
  },
  {
    id: "award-5", type: "AWARD", iconType: "trophy-bronze",
    title: "DCU 창업경진대회 장려상", issuer: "대구가톨릭대학교",
    date: "수상일자 추후 입력",
    summary: "대구가톨릭대학교가 주최한 DCU 창업경진대회에서 장려상을 수상했습니다.",
    detail: "대구가톨릭대학교가 주최한 DCU 창업경진대회에서 장려상을 수상했습니다."
  },
];

const BASE_CERTIFICATIONS_DATA = [
  {
    id: "cert-1",
    type: "CERTIFICATION",
    iconType: "chip",
    title: "AI pot 2급",
    issuer: "AI 활용능력 자격",
    date: "취득일자 추후 입력",
    summary: "생성형 AI 프롬프트 엔지니어링 및 실무 활용 역량 인증 자격입니다.",
    detail:
      "AI 모델의 원리 이해와 프롬프트 설계, 업무 자동화 활용 능력을 검증받았습니다.",
  },
  {
    id: "cert-2",
    type: "CERTIFICATION",
    iconType: "scroll",
    title: "한국사능력검정시험 1급",
    issuer: "국사편찬위원회",
    date: "취득일자 추후 입력",
    summary: "한국사 전반에 대한 심화 이해와 자료 분석 역량을 인증하는 1급 자격을 취득했습니다.",
    detail:
      "체계적인 학습을 통해 한국사능력검정시험 심화 최고 등급인 1급을 취득했습니다.",
  },
  {
    id: "cert-3",
    type: "SW COMPETENCY",
    iconType: "globe",
    title: "TOPCIT 350+",
    issuer: "과학기술정보통신부 · IITP",
    date: "취득일자 추후 입력",
    summary: "소프트웨어 개발, 데이터베이스 구축·운용 및 실무 문제해결 역량을 검증받았습니다.",
    detail:
      "ICT 산업 현장에서 요구하는 기술·비즈니스 통합 역량 평가(TOPCIT)에서 350점 이상의 성적을 보유하고 있습니다.",
  },
];

const BASE_ACTIVITIES_DATA = [
  {
    id: "act-1",
    period: "2025.02 ~ 2026.12",
    status: "ACTIVE",
    title: "대구FC 대학생 마케터 상상필드 7기~8기",
    role: "대학생 스포츠 마케터",
    description:
      "프로축구단 대구FC의 온·오프라인 팬 마케팅 기획, 홈경기 현장 이벤트 운영 및 디지털 콘텐츠 제작을 수행하며 사용자(팬) 경험 중심의 커뮤니케이션 역량을 키웠습니다.",
    tags: ["Sports Marketing", "Content Planning", "Fan Experience"],
  },
  {
    id: "act-2",
    period: "2026.03 ~ 2026.06",
    status: "COMPLETED",
    title: "한국미래일보기자단 10기",
    role: "대학생 기자단",
    description:
      "사회·기술 트렌드 및 주요 이슈를 취재하고 기사 콘텐츠를 작성하며, 복잡한 정보를 독자가 이해하기 쉽게 구조화하여 전달하는 역량을 길렀습니다.",
    tags: ["Journalism", "Trend Research", "Storytelling"],
  },
  {
    id: "act-3",
    period: "2022.07 ~ 2022.08",
    status: "COMPLETED",
    title: "대구스마트시티 홍보단 4기",
    role: "스마트시티 홍보 서포터즈",
    description:
      "대구시의 스마트시티 정책과 도시 혁신 기술을 시민들에게 알리는 홍보 콘텐츠를 기획·제작하며 공공 기술 서비스에 대한 관심을 넓혔습니다.",
    tags: ["Smart City", "Public Tech", "Digital PR"],
  },
];

const BASE_SKILLS_DATA = [
  {
    category: "Programming",
    subtitle: "Core Languages",
    skills: [
      {
        name: "Python",
        relatedProjects: ["올팍주차: 88 parking", "Zaemit 웹사이트 만들기", "RAG 업무지원 AI 에이전트 연구"],
        experience:
          "FastAPI 백엔드 서버 구축, scikit-learn 기반 예측 모델링, 데이터 전처리 및 LLM/RAG 파이프라인 구현에 주력으로 활용합니다.",
      },
      {
        name: "C",
        relatedProjects: ["전공 시스템 프로그래밍 및 자료구조 실습"],
        experience:
          "메모리 구조, 포인터, 자료구조 및 알고리즘의 저수준 동작 원리를 학습하고 구현하는 데 활용했습니다.",
      },
      {
        name: "JAVA",
        relatedProjects: ["객체지향 소프트웨어 설계 프로젝트"],
        experience:
          "객체지향 프로그래밍(OOP) 원칙에 기반한 클래스 설계 및 애플리케이션 구조화에 활용했습니다.",
      },
    ],
  },
  {
    category: "Web Development",
    subtitle: "Frontend & API Server",
    skills: [
      {
        name: "HTML",
        relatedProjects: ["올팍주차: 88 parking", "Zaemit 웹사이트 만들기"],
        experience:
          "시맨틱 마크업과 웹 접근성을 고려한 대시보드 및 정보 서비스 화면 구조 설계에 활용합니다.",
      },
      {
        name: "CSS",
        relatedProjects: ["올팍주차: 88 parking", "SH Portfolio"],
        experience:
          "반응형 그리드 레이아웃, 모던 다크 테마 UI 스타일링 및 인터랙티브 애니메이션 구현에 활용합니다.",
      },
      {
        name: "FastAPI",
        relatedProjects: ["올팍주차: 88 parking"],
        experience:
          "AI 혼잡도 예측 모델과 공공 API 데이터를 프론트엔드와 연결하는 비동기 REST API 서버 구축에 활용했습니다.",
      },
    ],
  },
  {
    category: "AI & Data",
    subtitle: "Intelligence & Storage",
    skills: [
      {
        name: "Machine Learning",
        relatedProjects: ["올팍주차: 88 parking"],
        experience:
          "공연 규모, 시간대, 기상 변수를 반영한 주차 혼잡도 예측 지도학습 모델 학습 및 검증에 활용했습니다.",
      },
      {
        name: "RAG",
        relatedProjects: ["RAG 업무지원 AI 에이전트 연구"],
        experience:
          "사내 문서 청킹, 임베딩 검색, 출처 기반 질의응답 파이프라인 설계 연구에 활용하고 있습니다.",
      },
      {
        name: "MCP",
        relatedProjects: ["Zaemit 웹사이트 만들기"],
        experience:
          "ChatGPT와 외부 리그 데이터·예측 로직을 표준화된 프로토콜로 연결하는 AI 웹 서비스 구현에 활용했습니다.",
      },
      {
        name: "Data Processing",
        relatedProjects: ["올팍주차: 88 parking", "RAG 업무지원 AI 에이전트 연구"],
        experience:
          "공공 API 응답 정제, 시뮬레이션 학습 데이터셋 생성 및 비정형 텍스트 전처리 파이프라인에 활용합니다.",
      },
      {
        name: "scikit-learn",
        relatedProjects: ["올팍주차: 88 parking"],
        experience:
          "회귀·분류 기반 혼잡도 예측 모델 학습, 피처 엔지니어링 및 성능 평가에 활용했습니다.",
      },
      {
        name: "PostgreSQL",
        relatedProjects: ["서비스 데이터 모델링 및 백엔드 실습"],
        experience:
          "관계형 스키마 설계, 인덱스 최적화 및 정형 서비스 데이터 저장·조회에 활용합니다.",
      },
    ],
  },
  {
    category: "Tools & Design",
    subtitle: "Collaboration & Creative",
    skills: [
      {
        name: "GitHub",
        relatedProjects: ["올팍주차: 88 parking", "SH Portfolio"],
        experience:
          "버전 관리, 브랜치 전략 기반 협업 및 GitHub Pages를 통한 정적 웹 서비스 배포에 활용합니다.",
      },
      {
        name: "VS Code",
        relatedProjects: ["전체 개발 프로젝트"],
        experience:
          "Python, 웹 프론트엔드 및 AI 실험 환경의 메인 통합 개발 환경으로 활용합니다.",
      },
      {
        name: "Figma",
        relatedProjects: ["SH Portfolio", "올팍주차: 88 parking"],
        experience:
          "와이어프레임 설계, 벤토 그리드 UI 시안 제작 및 사용자 플로우 프로토타이핑에 활용합니다.",
      },
      {
        name: "Photoshop",
        relatedProjects: ["대구FC 상상필드 콘텐츠", "공모전 디자인 출품작"],
        experience:
          "스포츠 마케팅 그래픽, 굿즈 디자인 시안 및 시각 에셋 편집에 활용합니다.",
      },
      {
        name: "Procreate",
        relatedProjects: ["굿즈 디자인 공모전", "오리지널 그래픽 에셋"],
        experience:
          "아이디어 스케치, 일러스트레이션 및 개성 있는 그래픽 요소 드로잉에 활용합니다.",
      },
    ],
  },
];

/**
 * ============================================================================
 * 2. CUSTOM RETRO PIXEL SVG GRAPHICS (시안 스타일 픽셀 그래픽)
 * ============================================================================
 */

const ENGLISH = {
  "AI로 문제를 해결하고,\n게임처럼 재미있게 개발합니다.": "I solve problems with AI,\nand make development as fun as games.",
  "대구가톨릭대학교": "Daegu Catholic University",
  "3학년": "Junior (Year 3)",
  "컴퓨터공학": "Computer Engineering",
  "게임공학": "Game Engineering",
  "안녕하세요. 대구가톨릭대학교에서 컴퓨터공학과 게임공학을 공부하고 있는 예성호입니다.": "Hello, I am Ye Seongho, studying Computer Engineering and Game Engineering at Daegu Catholic University.",
  "AI와 소프트웨어 기술을 활용해 일상 속 문제를 해결하는 데 관심이 있으며, 개발뿐만 아니라 서비스 기획과 사용자 경험, 디자인에도 관심을 가지고 있습니다.": "I am interested in solving everyday problems through AI and software, as well as service planning, user experience and design.",
  "다양한 프로젝트와 공모전, 연구 활동을 통해 새로운 기술을 탐구하고 아이디어를 실제 서비스로 구현하는 경험을 쌓고 있습니다.": "Through projects, competitions and research, I explore new technologies and turn ideas into real services.",
  "RAG, LLM 에이전트 및 데이터 기반 예측 모델링을 통한 실용적 문제 해결": "Practical problem solving through RAG, LLM agents and data-driven prediction models",
  "인터랙티브 시스템 설계와 몰입감 있는 플레이 경험 구현": "Interactive system design and immersive gameplay experiences",
  "직관적인 정보 구조와 감각적인 시각 디테일이 살아있는 인터페이스 설계": "Interface design with intuitive information architecture and refined visual details",
  "새로운 기술과 아이디어를 함께 탐구하고 성장할 수 있는 기회를 기대합니다.": "I look forward to exploring new technologies and ideas and growing together.",
  "올팍주차: 88 parking": "Olympic Park: 88 parking",
  "공공데이터와 AI를 활용하여 올림픽공원의 주차 혼잡도를 예측하고 방문 편의정보를 제공하는 웹 서비스.": "A web service using public data and AI to forecast parking congestion at Olympic Park and provide visitor information.",
  "공공데이터와 AI를 활용하여 올림픽공원의 주차 혼잡도를 예측하고 방문 편의정보를 제공하는 웹 서비스입니다. 공연 일정, 기상 정보, 시간대별 변동 요인을 종합 분석하여 방문객에게 최적의 주차장 구역과 입차 시간대를 안내합니다.": "A web service that forecasts Olympic Park parking congestion using public data and AI. It analyzes event schedules, weather and time-dependent factors to recommend parking zones and arrival times.",
  "2026.11 ~ 2026.11 (추후 상세 일정 수정 가능)": "Nov 2026 – Nov 2026 (dates subject to update)",
  "기획 · AI 예측 모델링 · 백엔드/프론트엔드 구현": "Planning · AI predictive modeling · Backend/frontend implementation",
  "※ 안내: 본 서비스의 혼잡도 예측 모델은 가상 학습(시뮬레이션) 데이터를 기반으로 학습되었으며, 공식 실시간 주차 관제 데이터 제공에는 일부 제한이 있습니다.": "Note: The congestion model is trained on simulated data; official real-time parking data availability is limited.",
  "대형 공연 및 행사가 빈번한 올림픽공원의 특성상 방문객들이 주차 혼잡도를 사전에 파악하기 어려워 현장 대기 시간이 길어지는 문제를 해결하고자 기획했습니다.": "Designed to address long waits caused by visitors being unable to anticipate parking congestion at Olympic Park during major events.",
  "주차 혼잡도 예측 (시간대 및 구역별 예상 혼잡 지수 산출)": "Parking congestion forecasting by time and zone",
  "공연 일정 및 기상정보 공공 API 연동": "Public API integration for event schedules and weather",
  "시간대별 주차 추이 시각화 대시보드": "Dashboard visualizing parking trends over time",
  "목적지 접근성과 혼잡도를 반영한 맞춤 주차장 추천 정보 제공": "Personalized parking recommendations based on accessibility and congestion",
  "실시간 주차장 점유율 원천 데이터의 접근 제약을 극복하기 위해, 공연 수용 인원·요일·기상 조건을 변수로 반영한 시뮬레이션 학습 파이프라인을 설계하고 사용자에게 예측 한계와 기준을 명확히 고지하는 UX를 적용했습니다.": "To address limited access to real-time occupancy data, I designed a simulation training pipeline using event capacity, weekdays and weather, and clearly disclosed prediction limitations in the UX.",
  "FastAPI 기반의 경량 예측 API 서버 구축과 공공데이터 전처리 과정을 경험했으며, 데이터 불확실성을 사용자 인터페이스에서 투명하게 전달하는 설계의 중요성을 배웠습니다.": "I gained experience building lightweight FastAPI prediction servers and preprocessing public data, and learned the importance of communicating data uncertainty transparently.",
  "한눈에 보기 — 올림픽공원 주차 현황 및 AI 요약 대시보드": "Overview — Olympic Park parking status and AI summary dashboard",
  "주차장별 예측 — P1~P11 구역별 예상 혼잡 지수 및 추천 후보 비교": "Zone forecasts — estimated congestion and recommended zones P1–P11",
  "AI 주차 혼잡도 예측 — 날짜·공연 일정 반영 시간대별 혼잡 그래프": "AI parking forecast — hourly congestion based on dates and event schedules",
  "K리그1 순위 및 승부예측 사이트": "K League 1 Standings and Match Prediction Website",
  "Zaemit의 ChatGPT와 MCP를 연동하여 K리그 축구 리그 순위 및 경기 결과 예측 기능을 제공하는 인터랙티브 웹사이트.": "An interactive website integrating ChatGPT and MCP on Zaemit to predict K League standings and match results.",
  "ChatGPT와 MCP(Model Context Protocol)를 연동하여 K리그 축구 리그 순위, 팀별 전력 분석 및 남은 일정 기반 최종 순위·승부 예측 기능을 제공하는 웹 서비스입니다.": "A web service integrating ChatGPT and MCP (Model Context Protocol) to analyze K League teams and predict match outcomes and final standings from remaining fixtures.",
  "추후 수정 가능": "To be updated",
  "웹사이트 제작 공모전 특별상 수상": "Special Prize in Website Creation Competition",
  "단순한 경기 일정 조회를 넘어, 생성형 AI가 최신 리그 흐름과 남은 경기 데이터를 맥락적으로 해석해 팬들에게 직관적인 승부 예측 인사이트를 제공하는 스포츠 데이터 웹 경험을 구현하고자 했습니다.": "Designed to go beyond fixture listings by using generative AI to interpret league trends and remaining matches and deliver intuitive prediction insights to fans.",
  "K리그 실시간·예상 순위 테이블 제공 (구단별 승점 및 순위 변동 비교)": "Current and predicted K League standings, with points and ranking comparisons",
  "남은 일정과 최근 흐름 기반 경기 결과 및 최종 순위 예측": "Match and final standings predictions based on fixtures and recent form",
  "ChatGPT와 MCP 프로토콜 연동을 통한 데이터 기반 AI 질의응답": "Data-driven AI Q&A through ChatGPT and MCP",
  "LLM이 스포츠 경기 데이터를 일관된 구조로 참조할 수 있도록 MCP 도구 인터페이스를 정형화하고, 웹 프론트엔드에서 순위 예측 지표가 한눈에 들어오도록 시각적 위계를 개선했습니다.": "I standardized MCP tool interfaces for consistent sports data access by the LLM and improved the visual hierarchy of prediction metrics.",
  "생성형 AI를 단순 챗봇이 아닌 구조화된 웹 서비스의 핵심 엔진으로 결합하는 MCP 아키텍처를 익혔으며, 기획력과 완성도를 인정받아 공모전 특별상을 수상했습니다.": "I learned to integrate generative AI as the core engine of a structured web service using MCP, and received a Special Prize for planning and implementation.",
  "K-RECORD 메인 히어로 — 다음 기록까지, 몇 경기 남았나": "K-RECORD hero — How many matches until the next record?",
  "K리그 순위 예측 — 구단별 현재 승점 및 AI 최종 예상 순위 비교표": "K League forecasts — current points and predicted final standings",
  "진행 중 / 캡스톤 디자인 연구": "In progress / Capstone Design Research",
  "RAG 기반 사내 문서 질의응답 및 회의록 액션아이템 자동화를 위한 업무지원 AI 에이전트 시스템 설계에 관한 연구": "Design of a Work Support AI Agent System for RAG-Based Internal Document Q&A and Automated Meeting Action Items",
  "기업 내부 문서를 효율적으로 활용하기 위한 RAG 기반 질의응답 기능과 회의록에서 주요 업무 및 액션아이템을 추출하는 기능을 통합한 업무지원 AI 에이전트 시스템 설계 연구.": "Research on a work support AI agent integrating RAG-based internal document Q&A with extraction of key tasks and action items from meeting minutes.",
  "연구 배경 및 필요성": "Research Background and Motivation",
  "기업 내 비정형 문서와 회의록이 방대하게 축적되면서 필요한 정책·업무 정보를 신속히 탐색하고, 회의 후 후속 조치를 누락 없이 추적하는 데 많은 인적 비용이 발생합니다.": "Growing volumes of unstructured corporate documents and meeting minutes make finding policies and tracking follow-up tasks labor-intensive.",
  "핵심 아키텍처 설계": "Core Architecture Design",
  "사내 문서 임베딩 및 벡터 검색 기반의 근거 중심 질의응답(RAG) 모듈과, 회의록 발화에서 담당자·기한·과업을 구조화하는 액션아이템 추출 에이전트를 단일 파이프라인으로 통합했습니다.": "A single pipeline integrates evidence-based RAG Q&A using document embeddings and vector search with an agent extracting owners, deadlines and tasks from meeting transcripts.",
  "기대 효과 및 활용성": "Expected Benefits and Applications",
  "환각(Hallucination)을 최소화한 출처 기반 답변 제공과 회의 종료 직후 자동 태스크 정리를 통해 조직의 반복적인 커뮤니케이션 비용을 절감합니다.": "Source-grounded answers reduce hallucinations, while automatic task summaries after meetings reduce repetitive communication costs.",
  "사내 문서 & 회의록 수집": "Collect Internal Documents & Meeting Minutes",
  "PDF, 매뉴얼, 위키 등 사내 지식 문서와 비정형 회의록 텍스트를 전처리하고 의미 단위(Chunk)로 분할합니다.": "Preprocess PDFs, manuals, wikis and unstructured meeting transcripts into meaningful chunks.",
  "벡터 인덱싱 & 하이브리드 검색": "Vector Indexing & Hybrid Retrieval",
  "질의 의도와 연관성이 높은 사내 문서 청크를 벡터 유사도 및 키워드 매칭으로 정밀 검색하여 컨텍스트를 구성합니다.": "Retrieve relevant document chunks using vector similarity and keyword matching to build context.",
  "AI 에이전트 추론 & 구조화": "AI Agent Reasoning & Structuring",
  "질의응답 모드에서는 출처 기반 답변을 생성하고, 회의록 분석 모드에서는 핵심 결정사항과 액션아이템(담당자/일정/과업)을 JSON 형태로 추출합니다.": "Generate source-grounded answers in Q&A mode and extract key decisions and action items (owner, deadline, task) as JSON in meeting analysis mode.",
  "업무 지원 대시보드 연동": "Work Support Dashboard Integration",
  "검증된 답변과 자동 정리된 할 일 목록을 사용자 인터페이스에 제공하여 즉시 업무에 반영할 수 있도록 지원합니다.": "Present verified answers and automatically organized tasks in the UI for immediate use.",
  "GKL 치비언 공모전 은상": "GKL Chivian Competition — Silver Prize",
  "GKL (그랜드코리아레저)": "GKL (Grand Korea Leisure)",
  "수상일자 추후 입력": "Award date to be added",
  "창의적인 아이디어와 기획 역량을 인정받아 은상을 수상했습니다.": "Received the Silver Prize in recognition of creative ideas and planning skills.",
  "공모전 주제에 맞춘 차별화된 기획안과 사용자 중심 문제 해결 방안을 제시하여 우수작으로 선정되었습니다. (상세 설명 및 날짜는 추후 수정 가능)": "Selected for a distinctive proposal and user-centered solution aligned with the competition theme. (Details and date to be updated.)",
  "제 2회 시나공 컴활 굿즈 디자인 공모전 입선": "2nd Sinagong Computer Literacy Merchandise Design Competition — Selected Entry",
  "길벗 시나공": "Gilbut Sinagong",
  "학습자의 공감을 이끌어내는 콘셉트와 시각 디자인 완성도로 입선에 선정되었습니다.": "Selected for a concept that resonates with learners and its visual design quality.",
  "컴퓨터활용능력 수험생의 학습 경험을 반영한 직관적이고 위트 있는 굿즈 디자인을 기획·제작했습니다. (상세 설명 및 날짜는 추후 수정 가능)": "Planned and designed intuitive, playful merchandise reflecting the learning experience of computer literacy exam candidates. (Details and date to be updated.)",
  "Zaemit 웹사이트 만들기 공모전 특별상": "Zaemit Website Creation Competition — Special Prize",
  "ChatGPT와 MCP 연동을 활용한 K리그 순위 및 승부 예측 웹사이트로 특별상을 수상했습니다.": "Received the Special Prize for a K League standings and match prediction website integrating ChatGPT and MCP.",
  "생성형 AI와 실시간 데이터 흐름을 웹 서비스에 효과적으로 결합한 기획력과 구현 완성도를 높이 평가받았습니다.": "Recognized for planning and implementation that effectively integrated generative AI and real-time data flows into a web service.",
  "DCU 자원 봉사상": "DCU Volunteer Service Award",
  "꾸준한 지역사회 나눔과 교내외 봉사활동 공로를 인정받아 수상했습니다.": "Recognized for continued community service and volunteer contributions on and off campus.",
  "학업과 병행하며 지속적인 봉사 정신을 실천한 공로로 수여받은 교내 포상입니다.": "A university award recognizing sustained volunteer service alongside academic studies.",
  "AI pot 2급": "AI pot Level 2",
  "AI 활용능력 자격": "AI Proficiency Certification",
  "취득일자 추후 입력": "Certification date to be added",
  "생성형 AI 프롬프트 엔지니어링 및 실무 활용 역량 인증 자격입니다.": "Certification of generative AI prompt engineering and practical application skills.",
  "AI 모델의 원리 이해와 프롬프트 설계, 업무 자동화 활용 능력을 검증받았습니다.": "Validated understanding of AI models, prompt design and workflow automation.",
  "한국사능력검정시험 1급": "Korean History Proficiency Test — Level 1",
  "국사편찬위원회": "National Institute of Korean History",
  "한국사 전반에 대한 심화 이해와 자료 분석 역량을 인증하는 1급 자격을 취득했습니다.": "Earned Level 1, demonstrating advanced Korean history knowledge and analytical skills.",
  "체계적인 학습을 통해 한국사능력검정시험 심화 최고 등급인 1급을 취득했습니다.": "Earned the highest advanced-level Korean History Proficiency Test grade through systematic study.",
  "과학기술정보통신부 · IITP": "Ministry of Science and ICT · IITP",
  "소프트웨어 개발, 데이터베이스 구축·운용 및 실무 문제해결 역량을 검증받았습니다.": "Validated software development, database operations and practical problem-solving skills.",
  "ICT 산업 현장에서 요구하는 기술·비즈니스 통합 역량 평가(TOPCIT)에서 350점 이상의 성적을 보유하고 있습니다.": "Scored over 350 on TOPCIT, an assessment of integrated ICT technical and business competencies.",
  "대구FC 대학생 마케터 상상필드 7기~8기": "Daegu FC Student Marketers — Sangsang Field, 7th–8th cohorts",
  "대학생 스포츠 마케터": "Student Sports Marketer",
  "프로축구단 대구FC의 온·오프라인 팬 마케팅 기획, 홈경기 현장 이벤트 운영 및 디지털 콘텐츠 제작을 수행하며 사용자(팬) 경험 중심의 커뮤니케이션 역량을 키웠습니다.": "Developed fan-centered communication skills through online/offline fan marketing, home match events and digital content production for Daegu FC.",
  "한국미래일보기자단 10기": "Korea Future Daily Student Reporters — 10th cohort",
  "대학생 기자단": "Student Reporter",
  "사회·기술 트렌드 및 주요 이슈를 취재하고 기사 콘텐츠를 작성하며, 복잡한 정보를 독자가 이해하기 쉽게 구조화하여 전달하는 역량을 길렀습니다.": "Covered social and technology trends and wrote articles, learning to structure complex information for readers.",
  "대구스마트시티 홍보단 4기": "Daegu Smart City Promotion Team — 4th cohort",
  "스마트시티 홍보 서포터즈": "Smart City Student Ambassador",
  "대구시의 스마트시티 정책과 도시 혁신 기술을 시민들에게 알리는 홍보 콘텐츠를 기획·제작하며 공공 기술 서비스에 대한 관심을 넓혔습니다.": "Planned and created content explaining Daegu smart city policies and urban innovation technologies to citizens.",
  "Zaemit 웹사이트 만들기": "Zaemit Website Creation",
  "RAG 업무지원 AI 에이전트 연구": "RAG Work Support AI Agent Research",
  "FastAPI 백엔드 서버 구축, scikit-learn 기반 예측 모델링, 데이터 전처리 및 LLM/RAG 파이프라인 구현에 주력으로 활용합니다.": "Primarily used for FastAPI backend servers, scikit-learn prediction models, data preprocessing and LLM/RAG pipelines.",
  "전공 시스템 프로그래밍 및 자료구조 실습": "Systems Programming and Data Structures Coursework",
  "메모리 구조, 포인터, 자료구조 및 알고리즘의 저수준 동작 원리를 학습하고 구현하는 데 활용했습니다.": "Used to study and implement memory structures, pointers, data structures and low-level algorithms.",
  "객체지향 소프트웨어 설계 프로젝트": "Object-Oriented Software Design Project",
  "객체지향 프로그래밍(OOP) 원칙에 기반한 클래스 설계 및 애플리케이션 구조화에 활용했습니다.": "Used for class design and application architecture based on OOP principles.",
  "시맨틱 마크업과 웹 접근성을 고려한 대시보드 및 정보 서비스 화면 구조 설계에 활용합니다.": "Used to structure accessible dashboards and information services with semantic markup.",
  "반응형 그리드 레이아웃, 모던 다크 테마 UI 스타일링 및 인터랙티브 애니메이션 구현에 활용합니다.": "Used for responsive grids, modern dark-theme styling and interactive animations.",
  "AI 혼잡도 예측 모델과 공공 API 데이터를 프론트엔드와 연결하는 비동기 REST API 서버 구축에 활용했습니다.": "Used to build asynchronous REST APIs connecting AI congestion models and public data to the frontend.",
  "공연 규모, 시간대, 기상 변수를 반영한 주차 혼잡도 예측 지도학습 모델 학습 및 검증에 활용했습니다.": "Used to train and validate supervised parking prediction models using event scale, time and weather.",
  "사내 문서 청킹, 임베딩 검색, 출처 기반 질의응답 파이프라인 설계 연구에 활용하고 있습니다.": "Used to research document chunking, embedding retrieval and source-grounded Q&A pipelines.",
  "ChatGPT와 외부 리그 데이터·예측 로직을 표준화된 프로토콜로 연결하는 AI 웹 서비스 구현에 활용했습니다.": "Used to connect ChatGPT with external league data and prediction logic through a standardized protocol.",
  "공공 API 응답 정제, 시뮬레이션 학습 데이터셋 생성 및 비정형 텍스트 전처리 파이프라인에 활용합니다.": "Used for public API response cleaning, simulated training datasets and unstructured text preprocessing.",
  "회귀·분류 기반 혼잡도 예측 모델 학습, 피처 엔지니어링 및 성능 평가에 활용했습니다.": "Used for regression and classification models, feature engineering and performance evaluation.",
  "서비스 데이터 모델링 및 백엔드 실습": "Service Data Modeling and Backend Coursework",
  "관계형 스키마 설계, 인덱스 최적화 및 정형 서비스 데이터 저장·조회에 활용합니다.": "Used for relational schema design, index optimization and structured data storage and queries.",
  "버전 관리, 브랜치 전략 기반 협업 및 GitHub Pages를 통한 정적 웹 서비스 배포에 활용합니다.": "Used for version control, branch-based collaboration and static web deployment via GitHub Pages.",
  "전체 개발 프로젝트": "All Development Projects",
  "Python, 웹 프론트엔드 및 AI 실험 환경의 메인 통합 개발 환경으로 활용합니다.": "Main development environment for Python, web frontend and AI experiments.",
  "와이어프레임 설계, 벤토 그리드 UI 시안 제작 및 사용자 플로우 프로토타이핑에 활용합니다.": "Used for wireframes, bento grid UI designs and user-flow prototyping.",
  "대구FC 상상필드 콘텐츠": "Daegu FC Sangsang Field Content",
  "공모전 디자인 출품작": "Competition Design Entries",
  "스포츠 마케팅 그래픽, 굿즈 디자인 시안 및 시각 에셋 편집에 활용합니다.": "Used for sports marketing graphics, merchandise concepts and visual asset editing.",
  "굿즈 디자인 공모전": "Merchandise Design Competitions",
  "오리지널 그래픽 에셋": "Original Graphic Assets",
  "아이디어 스케치, 일러스트레이션 및 개성 있는 그래픽 요소 드로잉에 활용합니다.": "Used for idea sketches, illustrations and original graphic elements.",
  "안녕하세요 잘부탁드립니다": "Hello! Nice to meet you!",
  "자는 중..": "Sleeping..",
  "밥먹는 중 !": "Eating!",
  "나를 소개합니다": "About me",
  "개발 프로젝트": "Development projects",
  "연구 및 논문": "Research and papers",
  "수상 및 성과": "Awards and achievements",
  "대외활동 및 경험": "Activities and experience",
  "기술 스택": "Tech stack",
  "학교": "University",
  "학년": "Year",
  "학점": "GPA",
  "주전공": "Major",
  "복수전공": "Double major",
  "업적 상세 보기": "View achievements",
  "전체 프로젝트 보기": "View all projects",
  "상세 내용 보기 →": "View details →",
  "사이트 바로가기": "Visit website",
  "소속 대학": "University",
  "재학 학년": "Year of study",
  "평점 (GPA)": "GPA",
  "전공": " Major",
  "소프트웨어 공학, 데이터 처리, AI 시스템 및 백엔드 아키텍처 설계": "Software engineering, data processing, AI systems and backend architecture",
  "인터랙티브 콘텐츠 구현, 게임 시스템 로직 및 사용자 몰입 경험 연구": "Interactive content, game system logic and immersive user experiences",
  "기술 스택 트리 보러가기": "Explore skills",
  "지금까지 진행한 주요 프로젝트입니다.": "Explore my key projects to date.",
  "해당 카테고리에 등록된 프로젝트가 준비 중입니다.": "Projects in this category are coming soon.",
  "Research 탭에서 진행 중인 캡스톤 연구 내용을 확인하실 수 있습니다.": "See the Research tab for ongoing capstone research.",
  "프로젝트 상세 보기 →": "Project details →",
  "바로 접속하기": "Visit website",
  "프로젝트 목록으로": "Back to projects",
  "개발 기간": "Period",
  "역할": "Role",
  "서비스 체험하기": "Try the service",
  "배포 링크 추후 등록 예정": "Deployment link coming soon",
  "GitHub 보기": "View GitHub",
  "GitHub 주소 추후 연결": "GitHub link coming soon",
  "01. 개발 배경 및 목적": "01. Background & Purpose",
  "02. 핵심 기능": "02. Key Features",
  "03. 문제 해결 과정": "03. Troubleshooting",
  "04. 프로젝트를 통해 배운 점": "04. Lessons Learned",
  "각 파이프라인 단계를 클릭하면 시스템 내부 동작 방식을 확인할 수 있습니다.": "Select a pipeline step to explore how the system works.",
  "수상 내역 (클릭하여 상세 확인)": "Awards (select to view details)",
  "자격 및 SW 역량 평가 (클릭하여 상세 확인)": "Certifications & SW competency (select to view details)",
  "기술 노드를 선택하면 활용 경험과 관련 프로젝트를 확인할 수 있습니다.": "Select a skill to see experience and related projects.",
  "연관 프로젝트 / 경험:": "Related projects / experience:",
  "복사됨!": "Copied!",
  "복사": "Copy",
  "23:00~08:00 수면 모드 · 클릭해 전환": "23:00–08:00 Sleep mode · Click to switch",
  "12~13시·17~18시 식사 모드 · 클릭해 전환": "12–13 / 17–18 Meal mode · Click to switch",
  "개발 집중 모드 · 클릭해 전환": "Coding mode · Click to switch",
  "예성호 일러스트 캐릭터 (클릭 시 인사, 5번 클릭 시 폭죽)": "Character (click to greet, five clicks for fireworks)",
  "12:00~13:00, 17:00~18:00 식사 / 23:00~08:00 수면 자동 전환 · 클릭하여 모션 미리보기 전환": "Automatic meal and sleep modes · Click to preview",
  "포트폴리오 로딩 중": "Loading portfolio",
  "주 메뉴": "Main menu",
  "모바일 메뉴 열기": "Toggle mobile menu",
  "체력 하트 3개": "Three health hearts",
  "주요 메뉴 바로가기": "Main shortcuts",
  "수상 및 자격 성과 요약": "Awards and certifications summary",
  "대표 프로젝트": "Featured projects",
  "프로젝트 카테고리 필터": "Project category filter",
  "이전 이미지": "Previous image",
  "다음 이미지": "Next image",
  "PROJECTS_DATA의 githubUrl 항목에서 주소를 입력할 수 있습니다.": "Add a URL in the githubUrl field of PROJECTS_DATA.",
  "DCU 창업경진대회 장려상": "DCU Startup Competition — Encouragement Award",
  "대구가톨릭대학교가 주최한 DCU 창업경진대회에서 장려상을 수상했습니다.": "Received an Encouragement Award at the DCU Startup Competition hosted by Daegu Catholic University.",
  "창업 아이디어 및 수상일자는 추후 입력 예정입니다.": "Startup idea and award date to be added."
};
const PortfolioContext = React.createContext({lang: "ko", t: value => value});
const localize = (value, lang) => {
  if (lang !== "en" || value == null) return value;
  if (typeof value === "string") return ENGLISH[value] ?? value;
  if (Array.isArray(value)) return value.map(item => localize(item, lang));
  if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, lang)]));
  return value;
};
const readPreference = (key, fallback, allowed) => {
  try { const value = localStorage.getItem(key); return allowed.includes(value) ? value : fallback; } catch { return fallback; }
};

const PixelCloud = ({ className = "", variant = "blue" }) => (
  <svg
    viewBox="0 0 64 28"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    shapeRendering="crispEdges"
  >
    {variant === "blue" ? (
      <>
        <rect x="20" y="2" width="20" height="4" fill="#6E8BFF" />
        <rect x="14" y="6" width="32" height="4" fill="#5D7CF6" />
        <rect x="8" y="10" width="44" height="4" fill="#4D7CFE" />
        <rect x="4" y="14" width="54" height="4" fill="#3B63D6" />
        <rect x="2" y="18" width="60" height="4" fill="#2A469E" />
        <rect x="8" y="22" width="48" height="4" fill="#1D3173" />
      </>
    ) : (
      <>
        <rect x="22" y="4" width="16" height="4" fill="#374B8A" />
        <rect x="14" y="8" width="32" height="4" fill="#2B3C73" />
        <rect x="6" y="12" width="48" height="4" fill="#212F5E" />
        <rect x="10" y="16" width="40" height="4" fill="#182349" />
      </>
    )}
  </svg>
);

const PixelHeart = ({ filled = true }) => (
  <svg
    viewBox="0 0 16 14"
    className="w-4 h-4"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    shapeRendering="crispEdges"
  >
    <rect x="2" y="0" width="4" height="2" fill={filled ? "#FF8FAB" : "#334155"} />
    <rect x="10" y="0" width="4" height="2" fill={filled ? "#FF8FAB" : "#334155"} />
    <rect x="0" y="2" width="7" height="2" fill={filled ? "#FF6B95" : "#334155"} />
    <rect x="9" y="2" width="7" height="2" fill={filled ? "#FF6B95" : "#334155"} />
    <rect x="2" y="2" width="2" height="2" fill="#FFD6E0" />
    <rect x="0" y="4" width="16" height="4" fill={filled ? "#F45B84" : "#334155"} />
    <rect x="2" y="8" width="12" height="2" fill={filled ? "#E04872" : "#334155"} />
    <rect x="4" y="10" width="8" height="2" fill={filled ? "#C93B63" : "#334155"} />
    <rect x="6" y="12" width="4" height="2" fill={filled ? "#B03054" : "#334155"} />
  </svg>
);

const PixelAvatarMini = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-8 h-8 rounded-full border border-[#4D7CFE]/60 bg-[#131C35] p-0.5"
    shapeRendering="crispEdges"
  >
    <rect x="6" y="3" width="12" height="4" fill="#0F172A" />
    <rect x="4" y="5" width="16" height="6" fill="#1E293B" />
    <rect x="7" y="5" width="4" height="2" fill="#60A5FA" />
    <rect x="6" y="10" width="12" height="8" fill="#FDE6D8" />
    <rect x="8" y="12" width="2" height="3" fill="#0F172A" />
    <rect x="14" y="12" width="2" height="3" fill="#0F172A" />
    <rect x="7" y="15" width="2" height="1" fill="#FDA4AF" />
    <rect x="15" y="15" width="2" height="1" fill="#FDA4AF" />
    <rect x="6" y="18" width="12" height="5" fill="#3B82F6" />
    <rect x="9" y="18" width="6" height="5" fill="#F8FAFC" />
  </svg>
);

// 시간대 판별 헬퍼 (12:00~13:00, 17:00~18:00 식사 / 23:00~08:00 수면 / 그 외 코딩)
const getTimeMode = () => {
  const h = new Date().getHours();
  if ((h >= 12 && h < 13) || (h >= 17 && h < 18)) return "eating";
  if (h >= 23 || h < 8) return "sleeping";
  return "coding";
};

// 메인 히어로 캐릭터 (치비 일러스트 스타일 + 클릭 인사 말풍선 + 12~13/17~18시 식사 모션 + 23:00~08:00 수면 모션)
const HeroPixelCharacter = ({ onCharacterClick }) => {
  const { lang, t } = React.useContext(PortfolioContext);

  const [clickCount, setClickCount] = useState(0);
  const [showGreeting, setShowGreeting] = useState(false);
  const [timeMode, setTimeMode] = useState(() => getTimeMode());
  const [manualOverride, setManualOverride] = useState(null); // null | 'coding' | 'eating' | 'sleeping'
  const greetingTimerRef = useRef(null);

  useEffect(() => {
    const checkTime = () => {
      setTimeMode(getTimeMode());
    };
    const interval = setInterval(checkTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (greetingTimerRef.current) clearTimeout(greetingTimerRef.current);
    };
  }, []);

  const currentMode = manualOverride !== null ? manualOverride : timeMode;
  const isSleeping = currentMode === "sleeping";
  const isEating = currentMode === "eating";

  const handleCycleMode = () => {
    const order = ["coding", "eating", "sleeping"];
    const nextIdx = (order.indexOf(currentMode) + 1) % order.length;
    setManualOverride(order[nextIdx]);
  };

  const handleClick = () => {
    setShowGreeting(true);
    if (greetingTimerRef.current) clearTimeout(greetingTimerRef.current);
    greetingTimerRef.current = setTimeout(() => {
      setShowGreeting(false);
    }, 3200);

    const next = clickCount + 1;
    if (next >= 5) {
      setClickCount(0);
      onCharacterClick(true);
    } else {
      setClickCount(next);
      onCharacterClick(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none group">
      {/* 클릭 시 나타나는 인사 말풍선 */}
      {showGreeting && (
        <div
          key={clickCount}
          className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap animate-bounce"
        >
          <div className="hero-greeting relative bg-white text-[#0F172A] px-4 py-2 rounded-2xl border-2 border-[#4D7CFE] shadow-[0_8px_24px_rgba(77,124,254,0.45)] text-xs sm:text-sm font-bold tracking-tight">
            {t("안녕하세요 잘부탁드립니다")}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r-2 border-b-2 border-[#4D7CFE] rotate-45" />
          </div>
        </div>
      )}

      {/* 배경 발광 */}
      <div className="hero-character-glow absolute w-72 h-72 rounded-full bg-[#4D7CFE]/15 blur-3xl pointer-events-none" />

      <button
        type="button"
        onClick={handleClick}
        aria-label={t("예성호 일러스트 캐릭터 (클릭 시 인사, 5번 클릭 시 폭죽)")}
        className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#81D4FF] rounded-3xl p-1 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
      >
        <svg
          viewBox="0 0 260 225"
          className="hero-character-art w-[260px] h-[225px] sm:w-[300px] sm:h-[260px] drop-shadow-[0_14px_28px_rgba(5,10,28,0.85)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hairGrad" x1="80" y1="30" x2="170" y2="125" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E294B" />
              <stop offset="60%" stopColor="#11182F" />
              <stop offset="100%" stopColor="#090D1C" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="95" y1="80" x2="155" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE9D6" />
              <stop offset="100%" stopColor="#F5C9AC" />
            </linearGradient>
            <linearGradient id="hoodieBlue" x1="115" y1="125" x2="185" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4D8BFF" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="laptopLid" x1="35" y1="138" x2="112" y2="186" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B4D7A" />
              <stop offset="50%" stopColor="#1E294B" />
              <stop offset="100%" stopColor="#11182E" />
            </linearGradient>
            <linearGradient id="headsetCup" x1="145" y1="80" x2="178" y2="118" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="riceBowlGrad" x1="78" y1="142" x2="118" y2="164" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#4D7CFE" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 주변 십자 별 반짝임 */}
          <g className="animate-pulse">
            <circle cx="64" cy="34" r="10" fill="url(#starGlow)" />
            <path d="M64 25V43M55 34H73" stroke="#93C5FD" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M138 18V28M133 23H143" stroke="#BFDBFE" strokeWidth="2" strokeLinecap="round" />
            <path d="M26 112V124M20 118H32" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
            <circle cx="222" cy="144" r="11" fill="url(#starGlow)" />
            <path d="M222 134V154M212 144H232" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* 좌측 작은 풀잎 */}
          <g transform="translate(8, 196)">
            <path d="M4 12C4 7 7 5 9 12" fill="#22C55E" />
            <path d="M10 12C10 4 14 2 16 12" fill="#4ADE80" />
            <path d="M16 12C17 7 20 6 21 12" fill="#16A34A" />
          </g>

          {/* 상태 말풍선: 수면('자는 중..') / 식사('밥먹는 중 !') / 개발(하트 말풍선) */}
          {isSleeping ? (
            <g className="animate-hero-float">
              <rect
                x="156"
                y="24"
                width="84"
                height="34"
                rx="12"
                fill="#131C35"
                stroke="#81D4FF"
                strokeWidth="2.2"
              />
              <path
                d="M174 58L168 67L184 58"
                fill="#131C35"
                stroke="#81D4FF"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path d="M172 57.5H185" stroke="#131C35" strokeWidth="2.8" />
              <text
                x="198"
                y="45"
                textAnchor="middle"
                fill="#E0F2FE"
                fontSize="12"
                fontWeight="700"
                fontFamily="Pretendard, sans-serif"
              >
                {t("자는 중..")}
              </text>
              <text
                x="138"
                y="54"
                fill="#81D4FF"
                fontSize="13"
                fontWeight="800"
                fontFamily="Space Grotesk, sans-serif"
              >
                Z
              </text>
              <text
                x="148"
                y="42"
                fill="#A78BFA"
                fontSize="10"
                fontWeight="800"
                fontFamily="Space Grotesk, sans-serif"
              >
                z
              </text>
            </g>
          ) : isEating ? (
            <g className="animate-hero-float">
              <rect
                x="152"
                y="24"
                width="92"
                height="34"
                rx="12"
                fill="#131C35"
                stroke="#FBBF24"
                strokeWidth="2.2"
              />
              <path
                d="M174 58L168 67L184 58"
                fill="#131C35"
                stroke="#FBBF24"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path d="M172 57.5H185" stroke="#131C35" strokeWidth="2.8" />
              <text
                x="198"
                y="45"
                textAnchor="middle"
                fill="#FEF3C7"
                fontSize="12"
                fontWeight="700"
                fontFamily="Pretendard, sans-serif"
              >
                {t("밥먹는 중 !")}
              </text>
            </g>
          ) : (
            <g className="animate-hero-float">
              <rect
                x="174"
                y="34"
                width="48"
                height="42"
                rx="12"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2.5"
              />
              <path
                d="M188 76L185 86L197 76"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M186.5 75.5H198" stroke="#FFFFFF" strokeWidth="3" />
              <path
                d="M198 64.5C198 64.5 186 56.5 186 49.5C186 45.8 188.9 43 192.5 43C195 43 197 44.4 198 46.5C199 44.4 201 43 203.5 43C207.1 43 210 45.8 210 49.5C210 56.5 198 64.5 198 64.5Z"
                fill="#F43F5E"
                stroke="#0F172A"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* 바닥 그림자 */}
          <ellipse className="hero-ground-shadow" cx="132" cy="208" rx="108" ry="6" fill="#050917" opacity="0.85" />

          {/* 캐릭터 본체: 새 일러스트만 교체 (개발/식사/수면 2프레임) */}
          <g key={currentMode} className={isSleeping ? "" : "animate-hero-breathe"}>
            <style>{`
              .hero-new-character-a { opacity: 1; animation: heroNewCharacterA steps(1, end) infinite; }
              .hero-new-character-b { opacity: 0; animation: heroNewCharacterB steps(1, end) infinite; }
              @keyframes heroNewCharacterA { 0% { opacity: 1; } 50%, 100% { opacity: 0; } }
              @keyframes heroNewCharacterB { 0% { opacity: 0; } 50%, 100% { opacity: 1; } }
              @media (prefers-reduced-motion: reduce) {
                .hero-new-character-a { animation: none !important; opacity: 1; }
                .hero-new-character-b { animation: none !important; opacity: 0; }
              }
            `}</style>
            <image
              x="14" y="37" width="160" height="171"
              preserveAspectRatio="xMidYMax meet"
              href={isSleeping ? "data:image/webp;base64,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" : isEating ? "data:image/webp;base64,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" : "data:image/webp;base64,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"}
              className="hero-new-character-a"
              style={{ animationDuration: isSleeping ? "3.6s" : isEating ? "1.6s" : "0.8s" }}
            />
            <image
              x="14" y="37" width="160" height="171"
              preserveAspectRatio="xMidYMax meet"
              href={isSleeping ? "data:image/webp;base64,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" : isEating ? "data:image/webp;base64,UklGRohVAABXRUJQVlA4WAoAAAAQAAAA3wAAUwEAQUxQSIgiAAABHAVt2zAOf9g7GCJiAuhEMrp6tPnoacsPtu2Ftu3/l5m5HutlZduoXNu2zcq2rcpmpcpvZdu2ec5k31JMJslxTM5XVURMgDfsnxTZbf/vXdVzjo5kgUlGGRWZKR8zg2yZmZlkZpSD5sTMqKD5EzPzJ2Zmdj5mJlkynXOmu6u7Huzs0M7ZPI2ICQj/V0qt/50Qm8QwoZXYGCb6L4KMIWSTSRJCtjH03wEbAJhtmV1OuuKWh595+fXXnrnn6vMPW38BA4ANdXtkCJh1sz8/8N7PWvSbJ87beh4Ahrs6A2D1Sz9UVRWb2lbnnLWp9aqqn92691iAuGtjoGer+72qs855yRtCCOJSq6ofnb8qwNz9EBtjmFrZGGOYQAa824uq3vrQ2ibkFPHWqbq71wdMV0NsCNnEaG+AFR5WdVZCteKC6nXjwdStkDEAMGrpTQ8/69p7H/6/B+66ceppB268RB94Sr9aJxKqd06/3hugroQMgGHLHXXbuz9rwZ/emHqXSioSaimp6t9HoMcwdRlkgGETz3ryB1UVO5im1tq01bqoqtZLXULwqd4/Cq2GuwcywHzHv6qqklrnveT3zloRkVBbSfXhg3ZcdX4GyFB3YICFzvtKVZyXCkOdvarKN4+f+GsAhoc+Ysz2u69VrQ/ZEjLbhU501omq/vLQgeMAQ0OcAfZ4T2PqQ/GM0KkSxFlR/ezsCYAZyshg7mtVB51ICZ0v3qZRvz1jLhAPWQxs/L6m1ksjBRHv0qAf7wGYIYox7HTRVDKbScT7VPX2RcE0FDEWfVS9leYKkumsfj8Z4KHHYPFPNfUioeEliFW9cjjMUMOY4w1NwxApVh+ZG2ZoIRr1b01lqAgh1TcWgRlKyPD1OihDiKT60XIwQ4jBadrvhxRJ9dPFwUMGY3dNnQwlQcTqu3OChgjGsj+IEwklx9hIIQSrD/QyDQmUmHvVioRyY2tDBasXwQwFlGCT6ERCuTG7ocTqjjDNZ4DNPhEvobQQQowxNpOTL8YRN53BbJcE9VJatl+S6lSYZiPCWm+qtVJRt6OIt+uAm4wIv7dqRUTCEOX0ueFEzUUGl6s4GbIkIk63h2kugz9p6sMQLiKp3gNqrATHqZUwxHn5eXFwQyXYI1gfhnYRsXoCTDMZbDLgXBj6nD7C1EiMFb6PLgz5Ij5+Nx+4gYjmfEdd6AJFfFwXpoEMrlIbukKxOrmJDCaJk+4gWD2Gm4d42AtquwWnpyBpHMZh6iR0ieK/Xw+mYZgWnSa+awhev14G3DC4VlPpHiTV12djahKDlVIn3YSkeiW4SRjX6aBI6B5FrGwEbg7Gsv3edxVBnL48gqlBLtVUJHSVYvUImKZgjJ8WfNfhwqezE9WDqjP4rdrQdYrVY2HqQlQR9TynrvsILrw7hqg6IoAAqoSx1ECU7kPE6m4w1YFAlRkcqDZ0Jw8YqgFARIRKGX/rUrz/ZVlwdUREqJYw/DV1XUgQSfUUmMqIUBlj2f7ouxOnL/WBKkP1Btupk+5Ewi9Lgauqo8GxarsVpzvCNMF53UuqpzUB4+ruxeqN4M4j3KFWpAsJIk6f6QV1HMwj6rqTIF7fm6XzCD2PdzNfjes8gB7sWoLX7xZsAMZ1arsU8fr1uAYwOKWb+Wi2Rtite3H6Sl8DMJb8OXiRbiQ4vQ+Eqgc7UM/T6rqWK2Eq82jwO007ib4d0wiE8T8E3wnAquuiGzcCGOep60pEv5sP1ASG9upSnN5LjEbAMWpD/TkK+8E0xIkdof758PkcoGoGP6ep6wD6Z/VMMCoa3Jyotn70T+JH8xA1xZFqRYrFGOMRE3F6EAya0WAXdSXJDf0REat7UVMw1vBSLK69QIdCyxFoCsK8X6kvRbYFZLsTxOqxzUE9T6srQ76wA3wFq8c1BhJcEW0huZArsp7E6lFNsqdakSL2BcrhC1wc0ByEBadFXzdQoQc2N3DhdIvmgMG1morUCmfsIg4sDW6QNa3ztaJCAmTJWoVkzby+PwbUGGC+XVORDrJuhJXT+8BoToNVBlwtICdQ/06FaRAwLte0Du7J1ZKVuYQNGobn+EBt0wA00UrmXt8fBWoSGKz9k/q+kG3iUqxeAINmNVh3msSeUNgEKxEZWK5x0IPL9NAnaAFYiFj9FxhNy7xpWGKMvWBXQbxMgmkcojHvMHcDKyFbF1/qIzRvginpn72gUv6d7ouEmod41m9w8ABYUe3P6SsjmdHABjddZgesTWjpzoeNYdDIJrw+zf8GOL0BjGbm4YzvE820B3xJmLYkNRRReMZfY59w5fRKEDUScfL6FKMc9i7Ij6f2gJvI4Nz0j0X/BoSgt84Cbh6Dw/VfMXqhb35Qn1sA3DSMta0sak52QwAVADnKlUX+JdXXZmdqGOIH1MqKHNkisluSctqvyKBeAm4WxjIDInasWKu8PyF43780uFEMjlBbC9aq7lGwemnDMG6tRjZUqBM+fDMvqEEIc36mvhGUWe8tWN0fpkEMNlcvwUFWrcgU7s7FO8CNcrza+lBDq92LfjIW1ByM89WGqltAmbprV4Jpkn+qKwMoyWeAEm3gDLByunWTEG6pjdgsIK8seMLs4Ga5vXaqkhW7+E2z3FoC2QZSBm0DclgHIGOrJzYJ49piWKnURyX5o2JwrtrasNaOKbRyemyTJDikbnSHbJE9moSxdigKko6NKkXWaRLCnJ+p5MujPUAHYgyiXy8Aag4Q3a2ujLY5DLQbbcdWry/0okkNjiotxgJs90YSkBEznU4FNwljyf4opcQiFG+Q3YNaxDxe94RpEjA9oFZqRjNrL0F/GA9uFIMd1YmUULhMWUqdaEMGIcTg4wNEaFTivqfV1klNcKJGZFsyve4D0yxgrJc6XxtpV8pQQY2Pb48mahgYXKyp1ETrHLV7Ybud053BaFrise9HV6c19Tuhzun9zGhexkbOSb3olUj/smgiGJygqUg1kkrYCxaxRaweD4PaUx3IYKoOehGpRhZyyaYMrF7LCdeOQDUA0bBbdND56uiBmijT6k19xKh/gloS+v6qPq1KfqAFebX3qf49AaHujFVfWA5cAzBwnNNUKsMHQAllai7W6+UERu0Nfqs3sqkDyGDiaxqcVCLUijKyBXmMXKqDx4MI9SdcL4MbwdQBMBhzyoAG6ySPSIFtJMmKGuWgRZxn1afXABPqTxjzpgsvjDQJUw1ggGWvT1WDs85775zzqhJLyZZRJCPYiMucjSmll/cdhoTRgQmvMjDYr2cAgKHqQAZY4ayXU835yXcamoccafOn771TH2DQgWSA3+mg8+7GI1ZMUE9moGepA668/7nXXn5o6tGbzLqp8x2i+qqof97nHk978Qsed8/rXzAEGEIHMjDh8h+sExHV/sd+PwFUA4ANWrk3QeZUdaVJKoEK2SBpTq8J2+NE6EQCH/2FeudFxA70q06GqQVAbAwBIJMYQwvPEN8BKoQmIP3pMuMpJ9N0Mk1D2CfRus+r67deRMR5fWF1EOpMRGg1mKK2AqlADUFQI60k5vSaMIV9Mw76IqgGKyJep58xKwgdSabnPnXuEKUbEkgSSIr6/aWGsYipfgBGbnbh09+rExdeWxow6FDGfJ/q3AiJNlQW5JGkOd0vjGE95ADqAAKQ/OoqtVaPRi+hYw0m2TjHWEel3LCa0/PCFNZDGDNLzgKqH8gYQt+z6gaWZ0YHG+w6z0uMNVSXUKlyWB3Se4ZxyIQxDGEK+/a/uAi4fq092CgNzw8HZRAzU/1g8LB0WGxUhImEmNMXLzgMIYQwhgd/+nZhnMLvgt5uqDPAfIueCwOADCHTUN2QhCelealRkcpRmeqZ0zcvGcaQe2v63ZXCSZjnEzu4GrhDsPyXGyAhGACzTVh6sTkAmLphCk9McfYiq0P69mXDFLJTePTMo8MpI+5XPQamMwDM1wsQYdZ9b377y+nfffDwcfOCqBZkjKGMMIUHx/SvWCZtydUhfe+KYQobw30XXhJOTnCd6nmdQwAIOOx9VY0hquoXRxK4BoRWyhimcMtfpMMSyyRV0bBmWdLHLhWmsBWeq/S0cDLhdtVzwZ0CBnHPP1Wd815EvFO9fTZQZYw5jzj7kFnALSFM4dIfSHGOsaKSliqO8ZDSy84IU9gcxjO/8E/uHE4JI14PegRMxwCMM9X60F5SfWgEU0U9mPCOqj43FzgjTCE8+u9p0W5EfKrf7gIw2ic4Lvz85XxIaI00HVy7kwyt452EvDKgp4ErAm7TgXRAHx9FlDGcchKu9nktvlQW9eElYAjtCbv1T9cLYBJcpf4/M4M6hQzjLnUhv/c/LQmuguigxwe9iAzq1TAIYZxCCJd/1FeJFlKFykXkx9OHwSAn8ZH2J31tburB6oP9ehIMOpQBrD49SIFg9U8wFTCOU3XSmupvkExTCBe+45t/mVKUsUX45WggMdSOMUFVn5uABPO+5eLHY4k6hDH2qEd/DBKK+viIMVQaYY6P/IDP8M5thhCu/uLvp8Qc5XFD1X7GrWsBMJQFGnHuA1NGI6FFX7Bx+jpgdKbBJh+oqoTCou+PA7gsxhLTvBMJrT7OWP8Gb/9bSssc1ZR1mXJUBVV3/07DAZOVzQanqr62AhidydjGqvUSShT//jE94JKIZnpBrYRsr/2HxBzVfIWL4ET11X37wJTFZAiERa85bRYYdCbT0t8HF0r2qvfPCyopwQ7q2gUf4iFKEtBMLdRSnFN9bj3AZORmdAqu0sFQtrhBfWVuonJML85S1y5I1BoDeQkizqq/Ym4Q5yFmQocS5vo0OClNpF+ngksxwKrXeJ+jbbOWKzUX6/XjfQCTo5MZ6zlbiQ9fzgsqwWDhKwfUSUMFkVT1jkXA1AAG++qgLy0EER82gSlEjN2/UW+lBIFKsZCAdiGIszptD4Cb4MBqgjg9oATGSapWRELVwG5CEKt6YS+4AXbStJJQisGZ6nwoF6rYTxBv9d5ZYDqN8T+/OFeJj1sWMjhGUwlDgMigPr8QTIcR9T0bbRVevh0HysdYI3U+lEyNhOphQx5kUN9bBqazYLCfDoiUJoN6LgxyE8/0krpQMg1aAluyFhFJ9aOFwZ1F3HefDpbmB/WpWZjyMf6oNpTuRJ5FUn1hDFFHgTHfqzroRUSKiLNRb58dhNyMRaaLL2+HgE0QSfVGNtRRYCz4nEZrnffeSQ4R1c+PNSDk76HfaRqaBZsgkuqJ6DGtzNQZYIw551vNDr6NSPrPvecHCPkN8ER0Q0oQb8P2aM+GqQPAwPhDrn/+/Y9ev/tH8RkiTlYHDPITY56rxEuTuBQXv/3dEYcdtM9Wqy86AgAM1w+UABgxx5wz41i1XjKtnsE9yG+AHT5UL2GoER80U2a8c/ORK/UCxLUDOGEAMDhVg83w8Y3RTLkM5vy7qg1DsVjrrHMSVXXwxXPWAphqB4BaGQf8rIPWe/FWD4HJY7DuB+p8qBj61F68c0FV7lsFMB2QbbDm86o2tc66z34Fbpdgi180DVXTu1bxTnTw/FlgOgUGo49+xalqtPrvPqIsg+36ow1VcxRanehbq8J0Cgwwcv0/PfHpd19/c2sfshJsm4oP1R+NIKn+uDlMpxAnAMzYhRZeoAfZCTbr9zY0IfRC0tA/EdwpRGQMchusOT3Y0IR0RKx+NR7cGdlEzEQZjMW/UheahP21Wr3HdFRe4mFPqg1NAnQhWN0BphEM9lYXOhCgc06fSKgJiGZ6I3aKGmYkgA6Ic2vDNIDBbupDY7KW1IlUz2oCoplejN2K08cMqOMMdlcXGibfh0/nbACie9UWijHG+gAFlPsCYjERH35eFNxpjPHfi+80yFEufzGW4AdW6DyDfXRQOom1SjfkPRdLSFetDRGzyWQmysWYWlKolTq4L2LDKEpsmLLAT2jaYDgLxeTnJatjg9ZZF1xqlfU33WLzzTdec4m5+tBqCABhzo/UFYiZtQHZghM2i8VvxoEqYmDMSgdc+uiH0/qDZv/y2Wv3Tz12jQRggLHojOgbzBpgRWG+IE7fnbkqxvgL3x7Q1uC9c855H7VVnt6rFwTG8lZ8KCHURz2gMBR7MqmIsNXXqj5NrfMiIiGEIN47m6Ze9bEJIMYqwUuBUC/nULO9EQqL1X+BUSVjqRk6YL0XCXkl09sBfXomMljRS6HGJttGAkKJYvXPMJUYnKYDkpkrZIj3g2ESEiz+Q/RDA5uNGovVyRUxroypF5FQXETE27gNEsz+oTYdO/Jh3YoMztJUQski4t06MMSPqZXOAA+09CPi47Tx4IpOUFtaEB9+XhbG4GxNO4L1PvCkb40AVbSfulCBfjk/TIJNohta5MjqbSBUtHX0FTh9d2YwY8y70XWIXDaQYYyxSKqnwVTDWN1KJU8nxJTgN9pkWUexgNPtq/vVDJUQYklWb4chMM32rvoOkCsVgYRBzOVlYDlwNYRZ/18lxBhjSRfDAGBsKk46QK5UBm704zlA1QD8iPryUj0BCQAYnKVpVSJlOC9TFsycPkKEihk3qCtLJNXdssj0PahpabHFaawZDsCB1StgqjI4R10oWbz1E2FawJjt32p9WTF40Y+/jw0QtMNAOaH6jJjvwDocWYHz05dsA8aoazRaKSV4p/rX1b7VWCfWbpSRcSGxK4Gr21l9efGjucAtlCS9CR82TaPzUsQ7UX19J6wmoRk0ooq1PIT24uObI1C5wfpRytOX+sAEZmRPuPpn1eCs8yIi3jtrvWp4bK+ZQPupa8B2C6EOpno6TGWEJX6IUlJweieY2ADjtp5yypQtFgEWOf3Fn1U1ivfeq6qGty5eLwH66Ay1znro9cO5iGsw+8damtW/mN4EmHj1J1FV9dsnTlsYvasfdv3LX/b7kE576+Gr/rDhrAAnbHDT0CPhveXBqGHPS+pLEqsnAhh9cdRoU2udqk47ZyEgmXWxNTffbrPlZ0Z2khgyT6jbHc7E6h+QoIaEO9SVFFy8+Xd/ueE1danzXkS8s0E/P2UsspOFNz/w6EN3WHUOAGaOD9UbyAuuRFL9I5s6GFxSnoi2pl6yg4gfFH3u4JOu+O3kM29+8gurqpp+eM1u47DYoIhqQZJAblmX4OD3qMnvygvBW2udtA0hiIhLNae3qbVeVb8+58/qQykUeM5QYN3ym5rwXurLC0Hah2wR8dY575xzku2dVdWQm+1drJ1YPbYOZBKsEEQqCCErtAv5RSSEEMQ7n4v94eWwGhgAS53lJTTxSoXgQa6k5cDKmNCz4/0/qYg0USFIdGpyVQbY+llVb5uN7Q453bMaJix+o2pqvUgoHmNzaAtPKmU/CfiY79U6EZGQO7ZtIkqAJrTJ10nGbhUQY/H7NVgRkVCwWWhGtobiFjTauTwG9vlOB72ISGg4irdoghltdijNYOarNaReRCSUFJrTDe6CiFjdtiyDCc9q6qQ1lBOatRdq4XSzkhg7fKapZIahcBeUqFloWbccgymqLjRkjDHWQpXk5QIkCVAbWaMUg13U+dCQMbM0muGCisbivV0RXIww9tPgwpAiVIsaUq08RtK/dBkGR2kqDRNjSa4pVaVRmLFIGYSHo+1m5Fi8fjkOVIgw9nP1jRJCEwBIcuf0/dlKYPw6DRK6zpwE+HpzphIM1lQJZcYY41BWCDiy+mJPKeuUF7oDORarjxOhhLVL6sbF6v3gMtZQ/9/DzWUwVgki/zX8o5xlB+J/C6leAFOMMPun6rs4kXYiqZ5SBhh3qZVuLbpY4FgkJRhsGK2X7mxGp9sgeSbDlADGGepSL11YVHfmriI5rG5XDjGfYlWDeCfVOO+9l0zvRUR8azxi8tMtq2ED9W2CeNmgHBBh1b/95xdV1Uqi5owiUdsfKxGrfwZ4G3UibWRwJXApAAOzLLPhrns9E31pEqcdteeu222x6aabb77ZpIkTJ2282RZbbbvjve75dpajJC1H0kjspjZH+Gmx0sCM1v9VV5rX91HuGV9IR2wvDMehebx+NTeoLIDYJMnDlbzRZxJTuHd4dpp1rLysjz6ckO+d0VUAhOEvqy/N6eMgQlHChX5CPFZef1oCfTgtj9Onk6pmf0+lglvAKMq95h5p1pEWp++O5j6+VK2EdveBUM18X1Xy1yJkCMD70uFYBavXAsBN6kJbqzcRV8JY7KdQxQUwecgAmLDtWX9WPFpOT52wxJLLvqQ+z6XorWg1L1X8OZcB5tzvge9UFXW85afvv5/+sw85XbxzDJJqNlYfSrf6hzyMWU/8WDU6G3XMo0aNIbfom2vAVGCwo7oqjkLShrHRf1RT68MQL+JF8gWn01cCV7G/2vKc7g2Txdgg1UEnErpQq6+OJqrgt1V43aYN0eh3NRWR0JVa3ROmggurkLBhG4OD1UroVl38X3BpjKuqCG5NcAYlj0Qbulavrw0DlUW4TV1pEgdXyCLM92WU7kX0k1nKAz1SyS9LZDFWHJCu5vPZSyP0vqq+PP1xwXarD/ruZmwFY96r5Ks5QFmrDXQ3n85awQJfqZTm9d1R7Vbuly7G62t9pTGW+TFU8UJPu2V+CF2Mi/8Co2SD1ZxU8W/KIsz5gfruxerhMOVtrLY8p3eCkEn8YHRdiw/fjgOVt30114GzDA7VtFvxVg8Co7x9q5kKk0U05nUdlG7EW9WTYVDBcZpWcW47MJb7SOMQJyJSguone4JRxZnVnJgDjAWv/NFLiHHIEhHvvRSQ+MoRc4JRyd+qOSoPGDhG7dDlrLVeVIs43RowqJJxSzX75sIwPlTTUHPvnPPSDNrqf5jmC+1qelAp0YNqy/O6U74enFQ70czOiAVEnv3ryZMnrTh++W9VCkyGqYQw7JlqtsiX4Ny6+Xjfn/5591PTY2fEAnFdZJpX1RV4lNnoN9SVJ7p+PoO/1M3ppQD4VnWd53Ub02uMSeghtQWeZDb3F+pC2RLiauA8jBvUSs2e6kl68I8OkFDY6R4wABlcrVbKnmu20PToy4t2uXyEe+rm9eOxSOhitfUS52Is4dAWGJxT6BVGjOV+kQr0x0XyAU/WTLwM/Bq9OKNuqto/WMLv2pxU6A1mGwQvFXw7DpSDMOoddXUSEavbYhh+r2mdJPz/9Yev+Jr6QmdnJDhe0wLvC6OJwY7qqvh89gJzf9YBUzAMR2sqNXK6M4D71RX6Bzhjv0IfCYPRAWrL8/rh6FyM8d+pr1No+St6MVltfUScbsmj+Cq1UuTOFkqwjbpcS/rkEAabP1bz1rACS/4U6hXE6uPGYDt19QnehY0xHBeW8BhRxgbRF/jCaTaMS9WGCl7gAis68aHeXj8fC0yKvj7ibZiE4ThJrUgury8NA4EMVrFS4DvnWl1XhdNHkZsxUZ3UTEL/0sAqVuq1IYbj8BLeHJO1xM8xV0w/u7AN4U51VdwHymOwbQf4sCGw8A+xPsFb3QLDsUch0ffnbGHM9aUW+M1FrB6p5lZwvslq66ebwAx/Jbr6iNVd0YetSvhqQRBAGPGm+rI/XSaMBoRhL6uv4toiU4qIr0H8fgH04iD1Vmp0APqwrroi8ZelwC14TF0R/7iy0dgPq7B6OUy+i9WG3KrOOi9ShdOLYYiT86NqjQ5HH1b23ucLIqu3gHGr2iLN1zMa/61KFWcXuTmfxP88r6pBRCo5AQkRsPY13wSpzfHow9I/hSJet4QBYDBV01igqJuEyYCx7C+xkt/lI35YXR6nt8y08z9en+ElVCjx07mIAQaOUVeb32MYFv5Gizjdu81JRdJNjVbxoUKrR+Qi9D2Xz+o1AIbtKL6K4PQUGAA9fHltUj0FwzDnhyUc3eYgtUVLuoPRRPWV7Fdg1Jvq811Aw3qxk7pKJHw5NxFAuK9GZ6IXo95UVyDV09vsUmBO9zMx2KISp7sUmO3DXGL1D0gSnKa2kmD1KBgQj3xHfT2C1fPQQ/xsCZe22VhdxWON9lBXyeYFFp6uku8g9HLyjPpqfHxlBJBgKy+h/FjkQvQwHlZbwOrVYACMVZyveIbRMVWI13XAORgr2JDL6U7Ui8vUh4olTMQwLPZJlFhBzOX0UiQGt5ZwOyhjkelhKXuF0WmViPt1gUnqQ3sRp5sA56gLVTs9nZI5X1MXYiwrFrqs5a+FnD5uAIAw92da8cYwmlyutjwfBxbNZbBtAR9XGXaZOqnBQxh2v9pQQYgxxlxTkSQ4R9NCb88EahnzTpH3mjBuVlfF9AVBuXZXlyv0H/2YOgkhxnwxM4/of+a5QV0IIYbyY2sbq3+DSfCHQl6/HpfV85LOJUv6oAnhoUr0i3kKHKw2l6RBXQghxFBNiL+8oT5UnUes/hOmB4cXCz8tDQZAeKjIR8PQjpA8pU5KEvH6wWwFTswVggTvQomxhBDVhTo5vRYmwWQdLCCSrpbBuKrIZ07CYDD8pSqcvjFTgUsLlF1CjEFCnYLTG1q2V1vExUkwAAzOzBfT9y5oMurtKqw+w8jLuL4WoVDMrtfNLetb5wtY3a7NsUV+c6kwGsz5hfoqHgTlu7MeoUBsX6u7Wlb5JUeMLalOzkiwbwH+ejUDxqI/xkpuA+chPKiuFiGGnLF9qDzGGLO8PsqcYKkffEsMIbY7BgkRJdg6n+K/rmOykg0SyhWRNE6F6Yj8bUINY4wxw+kzCSdYeHpoCe1CqqcgQcu6ssSCqL9c0WRilFCqtA7qPvkYf422ghibQpw+ymwwzzda7DIkABjzfBG8SJbY+HIfUWkG26gvRUS869c3ZibKY7Clpr52IYQYQy1z2HgVDGPWD9u1tXorDAAwztEBJ9luUPeBQQW7qyvBWZumqejHK4CRm5L/VZdaX1Ln5xjUvZAwhr+krtDjxC1Eszyqwaaptdap/p2YqjigDM0MX131KzAK0Mi/WlXVRopt/IC+NQsxkXmkkNNX+kAAQJj14k80+9OTeohQxTHFvN671YFHHHPIxgsCjKIErHLyPa/+HEuKMXZSCCEGcaL68UowAON2tQW8vjsmCwTMs+VRJ5568uEbzQkQKvlDMadnIJsZxYkADHtAfWmxs0JQlQ8umh8MwOAaTQt9MlcbkEF7JlRzchm/N73GGEMolxPufa6s0EmxxesbO649FmBkXFzCV/O1A8i0JoZRrcFvYgkHw6BKwpg3m8rpDQCYkPVHTaXIB2Pz1NVge/W5RETCRHBFo8oLMXSUWJ1iegnZBtsXsvExQ6g7YZ5pweWz8T+jQBUlz6grq3Njhkv/BwZtCXN9FJzkGtDjkdQOjCNVUi9Z4lKve8KgWoNL1ErjxBAG9EZi5DTYW50VkRBERFyqr81KVD8wjh9UVfHee4mq6QlgVMxYO1gXQqyF9zUJQZzTt+ZHLjBOUNXgnfMSVfWp8SB0ImGlK9/u18z+d/+6ChiVM/1VvZXqxDuv6nwNxDlR1dvnAyE/YdLtX1hV1dj/0b37DwehMw0wcvH1ttp2m80nLj4TwKieaMS5qap33ouEECR3i4h3zgVV1fdfVrXWSy5pzRLxzjpRVf38pi0BRlEGxv560lZbbbL2ErMAYHQqM3Iyo44ErDx1mrZ6Z22a2zrng7a6T5/+225jh0/5SFWDtzZN09S2ppnWegnaGj655ah1xwJEKM6E9mQIHUxsMplQU2Jggb0v+7+3v/Napv329bsu2HvlORO0zrnXDe/0a8n2qxfvOH/y6nMAABuUS2xamTDUMgPAqAlrb3fAlJPOOPeiy6f+5YqLzzxxymF7brfRCvOOQCYbIgNg1DIb7/2bMy+4+PJ/XH/jjf+6/pq/XX7RmVMm77DRyvP2opUME7pPNoZQPhvDRGglw6iSjTGE7pWITU5mk81EhPzEppVbiYiNSUwmE7pkykbbYtmEbMrfWFZQOCDaMgAAcKsAnQEq4ABUAT6BOJZIJSMiISn03KigEAliJwLhTECrEnCAchHbZH9m/vfOa5F7pvj34Dzh9z3V3mGvsf6b1Lf1n/Vewz/cuhn5jf2+/dD3h/+l+5fvK/unqAf3DqV/75/5fYg/lX+59Zb/4+z7/ef/Z6aXqAf/PgA/Rvm08i/2vhv5RPXft17GGXfsz1QfmX4E/e/5H20/3P/I8Hflr/jfmX8Av5R/QP9J+Z3BoAA/Pv6l/w/7v/jP1s+Jj6nzM+0vsA/0b+vf8Dyu/Cn+9/8f2A/5r/eP/Z/jPeG/xv/t/r/Rh9V/+v/X/Ad/L/7F/3f8P7dPsb/dH//+6R+yaNUKRtL/2/uhMTemvUE1a7ObuBTXXQ1qjqmDY6XJ1d1a4vQ7QxotSf7R4jPt+FQTQNENJmCTaJXZv9BVazS3TTxrOwA136Of8MgkYMV3iyJLR1HuN8VXH5hzekTv2Uy8lIirq3hArxSXYYpMBV8fThnYmDrRqVioxZ0zJiwQa4thgO3SLw6WcYqWBdAMS47aJjvUNBbJz2+tsZISBnk9tKUnZ0DbXIcLWRg0ZGCzK0ILanVFOd0/Ork3H/OY90d968ozijb90C33sqWpLm/VdjavYDg31bTwuEspFG+olNlTu1R2V1hTLaPWjpuXG9hEUI3QgQa51NMQJX8/nJ7/gCqTfg/C/TZEzL7+gGmPU5n8xQbEBx5J+WhBaJBwkFFMHIDBOXskPCe+ah/m9YpdNf/vp2V9xvjaIB6HB1EbwFMsWLC/Abg0GVfCYXA1vFbrjzbw161hv6G7jXPztCRrJcqT9NUIk8iRYxnS5IKK8v1RLewCHxEhmHt/1QMeWZJwCA4Hhv5zyJANbum74sstLCEmU9vlicfCJ75I7qlgkFu4GcOVKgywJo3wXGJTIMuevdy1YSDOCgYMd5fzDxeH9Fan1k13xvUIue8T/X//oH6bvD/HCDOIKDpKkkQzFARORM+UBN85pcY596UbeGBRGcOHUPlfVPSTSjxIS8RjZyOTxgTgHnqUNfQXY2HXtC0vKn+ER5MFqREmbkDxTnb2hq4/C8tRGJGkfrZIXQsbj9GTHZDCbN+eCW0Rs71VnuzTwItG/IInIUpSZsaXrkRINviccDXoY1sFhaw5f5r6SOndmrxuGYbdhAFJCzIkIUpt6zE1M0ZoejL/5LY4KIkAW8938HDRoFzGZBaygmBlC7fPbQmo9MawqGDmCQxNs3kYBfBWLYioTv/8rHvF/T5ucgY16XT+v2MnPk/Cg4604NfzSJyxenXhGDn439Yc9W+v/qSX75Vp4rXUN9765eUmgabKlKTJzM3DUDBWBL9LYOJeu+qo5aYGGY//Z00alVQ1Zgv1s72k2xoNutir60Y7V1UFghnlS8t2vpkDXDRhhdguUMVLBn6qXDuiVYwDkHDNl1+Ss0RqWnFwxFRN0xT2OkfELuvDXXW46HMeX225zvltkDRR3hEkUsqeU7wmk+CTIgZgoNwBzmTwIU0bmqhL18PCD650fhehEeufI8IojruB12HLs87a/nGTEpwezAG/VHrFKT5NJDViUZHVwnQ8c5sIktnFsKU+67I7dIVXgQsvrxIVRxREcnhMzH8HDK848/Zb3CfRVgLLlVvz2FSFz+twyYOpEaMSgqfPgb2ggV8h2jxLJgs4JcYVFFkgo+X1m7dJh0Q9Tcj/EUZc3Tpr4gCM9EJGkraSDjkbTu0yDxUubH1yjSD8bODCc+lvxHddgUFGWOnLA8ceUtk0a/hUgczLw/z5U8nGz+1f2fn/SsBz4aSqt+y0JBLT7XLmzpYColJad79vu/FjxlbN0IRgOEWarVmAAP78rRAElTtxNGELRytnTnmKnxv3JJv844VZ1bBNgjBKAXsUm2sIp8pAV2lkPklWLpyF2QNc99TOIcxCF8Mlv+SYbCCJVGNNWDBVJJFaxq6cTEsHNheYx1tIEVYvkEP4jlzwYEKHBNX24fTL4kN4Ccgk9MmVhm8xbaivucqgFa7COd6auABHLb3PjvrzOA2fJwnZ+ZRK6R+KbhOAg+B8JlCFcXSgUO0s/N2YOEIKG+azHMBDVDSH+MDa9ZbFp/RL1/QZYPnj4U2LPyBlPgBMK58ksqUgJA/pniPmtf+xgZb+sBzchwXqgD0p4FC8vNFx2S7n/QUFAKGCjnFBB/IRcC9G4dmDX+/pE3sdPz2WEsaUoCayK2qOh4seI3SNDpD1wHVjsQAMiEl66Em0rjurdlEDD8jwYW2N/SrmwHObgQtvzJxXRlT4q01wOMfLNP7hJsfygprYgWm5ukO+yGmxevHyt0Y/Gr6pS3GjmPNWU9wEDZPfq+CAnHAnbS25REuxZ5Oa/os5d7nrQNZNATmlC1oZpoKodHo/oHWVVC/HUS8ueh4FEvA/qsJKVcH4cb7MBI3YvGOsBy7RUiBawELq/6Afa5QHZQs9MvZuQhce/B1xDegGHYLI2kWRD517jZm0TQt2Knvesqsbe1pf6BqQp8Lv1RgS40A0HoiKqcVcvDGQaFsX03T2hoetqd8PW1PLdqka/Bg21WupOs2muu+UmVuM14S7GBl1ulIkchY7by4ZIWqOxde1vRNWI4jZ5PaX9DAj+aO/L3dCyQoILZqqKbtakK/z2YexawkVBFOVZKdOVlR7N/3n+2nS+Dd5MwY+SfXMSFdzUrKH0qGzJWhrHGtU+3KxLMBM6ubW8YxUX995vEZVVTDB9U1Z5akz1GdMIW9gLp+T7umaIgIeyev4qdwlEvtZLZ8MpnLqQSiDOYucRQjLnoHqsX4Q5E/hJzf/xbl3au0kt1kV13NhLE6ubZW94qTeIga8sjiCtnLGMpJKwukcOe6NSpPflOwkRW3+7KwSYP2VLviI/YMzi04l+4NIpDR8Xy0JRMltioXeVvlDjfnZb5w0CQEdbvlOJEDc4ia3o/xCFybr4S4IXxk/c96n/F/BMTI6FYF5+58f5BWsvAnAHdH/UppQg0KRi0B8YCP6C/ENhXRF+Zu73YOnhu46xGzd974Vi8Wne5ileeV7Q+KbKf0NmLX5R4FkLfy589oEqIzEvMekxsxySrdCMH/yXOxSeY4lnLj+vxwMtS7TDJyQqLBCFJzMEZx582a6z71tbimefD27i1EK1E+YmGnuECBUlsQuOujqjJ7HUJUF2GLRS5FkaFoikdFj7Wq41sUZ4qmCPH9Ba/mHP8cFrw9Z8X0aRSXx7hBkowp2ysAaV3Ppgw3361/G9i9PNBMaBn/ZOeFGDbz/wi4RuFXqzXirFAB86gQY38gnW9c1QPlDPuQClB1VDWx5pbyrRw97YXCSIDdUEZdVT6rMJMXi3GFyFjOJP3aVMFX/hqNkCahcUf2s7DJAXT6WpDx/h4mPIx1ybIsuAnHWX0kSdIQIrRgo4DNxOK4mwIEWyO9NxG2ZsqKXxWVRkZT/rP87GdWeZ+FpcfmiGjYkbOwM4ClYMt+XyNkcUIor5aOTiQ3O6RE2BhsKrPd4sWPsL/d2E2132m/mIRkKH0IF1Q7Z5n/IwWU0hKN60+NQFQRdqd+IqfUKUOFIo9qDmkJvrOH0ZLEoHibJW6wj4kguCzIDjQhgfxnjywOYGXt5dYJGUplN9h51qCDgLg84ZGwreILM0XTOTsRoIlv3Zg3921LlGjKx0DTWp+RtFac4YxplWzwRJGCrtD5VEmR8zaWxk3Rfvr7YJon1X/gHDwKxDKIU5eSJxpj2AouIjvI09G2pjRzht7nygu3Eab/H0mJuTtZ0jh43e3Z5YFTjwT5IhuaiXYT3ajenFUFTMkX5LoGsix5TKWnCfD7mS8NjXBXvithUzZWfUTX2Ix2DyKI1bL3mA0GaMmfd6/ebJB+uYZD9yKxBJDCHPS78RQPIzqgWMuBj2y+PvBBra8OJrbT0H108jXRFuRXU6oVlgLJQaJKk8KfHuaxtDBbrzWmgsoRhBL/mJ01h0ElyUe/5L/flzz422nnPSCtRDMyMz+7PzuP0cQngmTcp3tpA4/PLfYH6UNvNPBCdcFkW6//mP44RtxMAzEKf10RdB830+Ymz2PobFsr6TJi97qN+C7EXl7at1AtsrkEgcMVMJmWd0ozCAXzK4A6RKWAKqUYIeoXAwqS7KbN5zjjldye+tMVLtyBFHiVsLDqCWUKe1b7P4Xjjafs29w2207AO2Tsnrfsw0HPP4h/p+C6qWPPBWsm+XOmDUDXKatBY3sm1EzxQs3D3kyG8WleKsOcaOo8HFyuE75K6l4iTsXPUxMVjgmPP/S6ia8Mlgq+NQ1DRUtfeBDOkSA2HVaGNyGt7+d1FVGEpQ7OBI5DfXLsegMFK8SjWKbAALH5A9gMteiGHcdoKEp8DLTnGyXM6WBADccnCNswyHKUY9CPOQtjAtZdL/7vMHkocuUT80l2VMErwnzZGvjIBlXUYjIWb+czCz8KfVsnWVVgBg7XKKovJ2WbUSE9bbcrCrDoCfQpWlHM7MlPIDGr0AQ0f2OukgvjbwEMQjiFCWE8jXqI09ZrphAS5pK2WmAJ3Oi84TocYeZH+fEN+4E8uiJYAAfzOdvePFEAUK1MrjkEvf0hdmZqiDL2b3oUPJj7+X+Eqc80ETB1bNHU85Zty88As2uGOusryngYKSRObJDqPdmZxY69/8p0QqBRYVeARur+xHYJAECTes86VwbV432MbOuHiCe5Gqmd3bOj9fjLSpuh4FrvEOnUDvoptlyflh1znVJ9WD/2xjxa45MDSvbyg5WNkiLAY8tMv27PEj1qx7etcEZgbAMDnD9/cDW+TiwjskrpBvGOr4DR+AXDL7zju2uBxFieDxt+QpyreKHnvErouLzGS7Qb5/PHn4F+lfLhztA8Lb1hRiMuyHbo0aYMsu62ZMAnUMsy8lqtXz1i/p/c4cup9E1oGtxoYljfyM1Vy/9XkgETXtF2no/287eMnM3P2gmNBORsPXP0DcExH+MpoDEOLpwmpypHNpdWHVvBHSyynhjLF++Bo2Qek9tD4TOCxgUbX3/DTbNjTQI67MdG5g2i23s+v1j7iT7424EILvdgn+SknYz+Jq17FbP3iCPnrJbW8uKXLURel+WwWxJ7TWBhQCq354KcoRAVaPEUhIbvvxYG3zk2fjBP6MzSJgdw+HR+Y6YPRscBXwndHaQT5IpENWfXk/vv56NWE1VEmyU/i7TAd3vAKcrbWasUbN7Co3DEZufhP8HTfAI2dVTq/8nHl0q5naKNpjuQY+WG2Tw7VwJ7KM8fqVerhmc5Oq7W+FFQBhTU3ngBH0QzKw9HgGXx50wU/X+sqhZEIGkhuWIvlGXA3fu0n+941dpHzUcYQwnFTID6hJ5jVF3MwKhigCl/LG+cAlqhi15M0pnapaasfvN9uSFhx7ag2WD5YQZRmp6LvtXaMwk2BIb2mHAQqvyqajPNoJEdIn3UL2Moul+9a/d8FTgDvGDWm2rRWfn8g/zNXuOfmE9yT70vtdXqONa8hCsIg83yFZX2vFy1/Z0kikxco7YUjo6yEEVVOf1eRRN1b3JWpZIzt5+1pJ96Jw7vH6DjPY7lvTDMS3GeV9JvHBWekWyCl1gT+lXib9nRT5bN4bx7jD9azLt9NegCDMjKRH6qBmOG60UeCDwjPgP4CAXRvulJcvyy4cv4/5hgrcIDfL3O07AI7uWuF6+JP9S7A3Z4dj/x94OjVywqHl5gEYIvo/Mg1Fpk1GQgiuaXnZ8fnZwmxUJHvU91iD1cqVrVwKTlNaXi+wK38YeQhlKldrXvlSDSpBSvf+e4/lr4PLncUbm/2fLiXgw61YzZ2Ie8ZS05PNy9mMWSUVN5zayTYprIaRR8Oxz32B5u1htNbcAj1CW/Ae2RO8yrekMpO5WVtqu7IAmPNScnrw9qXR6shHCYZdTAd3fONuoDVpFqE3ZHyVZjdsJs5LNwsfvStbc7S7qqo8MC54ryWZujuUs3hsky/b6tLUmsRLokjmK5U1Evmv7HWdy9Ps/SVWS+gyjXPsNUwlgbYebU0WjtFPmB99sIYDLwvWIcGViYRW2y41SdXhk2uQKlr7ZMpnPhCZaIar96ls1bAoYa95+vrg6h7WxfkRDrNCyqMqkYNXTkBWUk4kCgJqQcUNx3mgPgfUPK90mhTKJR/u0OCnIjd8g331/vD+J8fosN9N3ZrOR3PQY9fiygk7boZJbolqSK/kDkmC6NJryaFbZha0akEbigf/0VfD0ipBvoQnqggwQOqcPH9wT+nuZgm8g1vfx9MHcSVK8s9ThEf0xM06OsQXip+ebjGe3z86cjYkGiJMXAkgz+qSz69dDxGl/+OsRr4XR/PRD+lTFfd1118BOX9liNuRUv+rSMmwt3Gxf/Q050apQxfyIX0mnsLRzlCcm7uQJvJ9AqgqhCApv5BMmHdI9cyTimmm/OTMHc99u5PMFyQtxayOid5UCDoprrtzImFnnY8IVjPcX7hgzMIEf22EmkrO1n/+ox3Kh/NqHMZAeHJE+r7JbOydwUdEvdRs7wDwdNtr6+oJuFlUf5QS1tgk/7rKBJVQnGGAPSi32xiAwH0vZ13oIX3rnmVDJIcn/5O3m0h4rN356YoM9s/8HTjpb0Ptz0hu7O5sSoQuH+rO5jtnDrbeTirPG118a7gparIwINljdF1YX4MzmRp97dWbBDqRjZqTmG6XuewcC1q79obVrM567ibWPb+TN1i2AiifFiaIlfqhSq770Yr+crAAQgw1Bg4EMMADNK9VF+kT3x9zIQ73kDjoJezyHtARJfc5NmVr9H5LDC6RQxGvQmUUzuldOxxD37bW10JMzLMm8GQ2dpdMtDX/IWrFyctpsuNAdwtmYSklnUxcqxen/9rs1mTzT8IMIgHd0Yuu7xtCHRvW61WqaAOCjjKh5nYrtv2kFawxyq6R6F5r0HpHR8RtspOkQJmJLtBB/wHH6nULqAYpKuJhtuiksI3sMXWH1jwgDLQyCOrkjgwx3YBbepLNvoD69cD/ydDgPi5pK5b7sj5C2xUKyJ46dCNbj5Uc/4AMNMRyGYjHOHqO/XJ22LLLozzFFFfmXbgx2h/e4FGj0RlylIpA4UpzEPNx10U7NpprLtoBJbBzqEmqgQqLPslPlLfN3+hhC38hit4ptkGxywxwvoO4rO1PHxcmtyQ4HzAtwEmmhKJ7McOc5OTBP0nZHOYmph6NCO16hCKunsBMncnhzAAKURXCOXGz8D+sSDrbEsdBh0PwgXNGK2sxZoZTGrZSmjoU9H3330D02eSi5J5GMTDWfAQw2GWSTuBwgP3IF52rsEJNywuPAP/UCiJCQO4MsyCEh9x2QGIVVs3OJV/tLgUk018OWqHXS/k7WGuzMjfHaI6f9NaYjlUPJGtyOnSn8xV4GNLsTNIFWJ2oH5Z7DaIkTZwsVQaZfsA7SMwHLkQiHvO8MjIRnWvD7KdnHhEijP+rQR+Zmr/JB7qQof3DlxO3ocl7wDNoBJEmdiazuLR2MFDkpDdSFc7YU1ff9ANDhosFRlgQOaPLTlPYGMCJY0nthCDocNv6XSNorOPfEKsg806zBcSMvsxid+T2CfQ1Zov58ue+Ya5+z8Qx2pQFMeSBIDhMLHqYlA/moIFfjIN6vjAjHgRKCLURtt1wlk7c1QLqCpakcvopYdrfJJiYqkYFg3KQIpBoE3NvUIJm1Cdzj1EjZ19BOVMHf7MyRQZl6hHGq0sSvZgA/EzJJTXpKBovafcfyhVU6Q/DcPtzMZc8kCQ1Xk4MELP99VwqjiXfgTtccLp+DusRtT2MYFYyTv4Bb96mkCBhrL5M/D64XY/N4qrnQNJ1P6kARRu1EJyTnoO0eytFB5oVqgWSQCiv+XPIolJAzdvkjWFuTe/rlXgrGKMZwnQf1wiX7bm4XcpO0pdS0zyxnPc105Iatx52DluN6CGC11x3UtaLJHKEzt5sn85S7MQ+uiZaeAFGCxubxpjIJR11XIrtCzKAOj+pbI+CHhSXOFienJ4iKy+5FX3CSVQIe1d5MDEto8CzVkTWHGXk7nrY6BBa/yNaD+PMDaaYKrX0k3vEbxOOTKamfnXlLtIrBTc4EBQtouu6a+9PvBbaSzyRnQzrMgpMrLmqkc8bJBoBXCc+pU6cVhKp1vGU74osUbyW5VF6NFIZ97Vsp4K3DxxCPN1SujSSfn+JUh9HmtQcEkaeOtlsnfJhmZIcgiGihvh2veVqkTZ6N+640++YuG5T215AiSm/B1hJEYdYPdc/k/1AlI7UHuS9BwFEbKAE9CQ4+4mbB6+sW18infB/q5FNdFfS6UNKiqLt+1mAL95zXz/Vw81hSa0gWPB2H0A7aGl2I++AAsSJd5hScklDD650QugmvPMfnr8vMbVYOBsEbOQy0LXqIetM/x+iRzchlnrvvkn0FjXYGAoRQgoSlVqHDF6yX8SpD4M44u8CH7xVymEl9juD73u2hnp6IjUv6squIPU5vFsn7RWUpd4Pvt2wU0p5sWXDcFkQX3vO3wIXQImKQVSZAIOKx0JTdb3dN73vg7z8NWGCwbnOzbU1h2trYIHItXu43R1t1PiBLNlPIHNqFreK4MSbd9HR1t4t7jZltPhyi7G7AJ1ZaWtZDxD2Ti/pbUqAtRRRt+KVcQZcuxBiF8wThKDo0NUhbFzSJR/2FcgvS38q7X6PtFgmiGCm7us23nb0HKUjSbLeQma6Kh4byH65mZpLAT420MXAqgyUL2JC6Ounz/L0MSM8n5bQYOcf6mZaQEtLO7YCQXdlHPLuB8U/GffaM3ZHZ7J4rPnfwC/1Vyx1NRawUDLPc5TxoJBcGQx7ujlFFJ3btduuj0s4ixk+OaDybhih4IK9onWvzrDHDGgUVaXlkalTBdJ9izYgolDGC62JO1ufeVWhJ1s2l8OFZF3WyAzDXkP8MzMllq7zaKTzQoWcsM93HCs8+pOwMae0/f6tlMl6bcGg2NyeS06zKX1a+GgSpwLzv272zc6HtAWmtJ+Baj2Fd8/Z1zAGeqirFrCSBTtI6fc6CiDKmOKlRuU8ZEn/jU6TSXfhCKyibuzGUXJsD/L0QMRN7opyf5uNOT/9PkwczT7IrnOo6mEKooHILIjTcXbx20CnSDHYzBCS+s1U26WFMUsFvorga34yGCM/Gon+MxPWqO6+36zLuA4vCW7NBFM7y/Vjr/fb397a0/9Z1hWvYq3KFEH7gekoZerS1VSR5sroDxUPCp0P4qtuqgwkpZlRmVfLZLdRML+pg1gvvBZ2X6sZkeVnGKObSiK2DYrDphjYAMWX8VwS3BqnXy2+AVuy9qLeooRbpRXDJ4Nrted1BWcm4wRV1cpxlJbgOGFV6tkuS/byoKhYBUw5uVTY81Jo7XmQ9P2syg6LDmNcO3jnnDCihhJtIVbkwOCqfwR//Qn4HwFVCZ/nipiYExmiknhzGf5TRRtDTixIHiKMXwZTXQS784Dy7M0xGE207QhhzYeRkFNd1S1ja8G3qhTHZQxC9dJ95SVsbm9dF0g35C6y5QywH8IeghN0RhNq6Fg3GUJKaXXe/NeA9Fzznj19LLYPcHTQiiwi/TFisTUywzEEBIrA3DsZ12x5MbIxStifF3ihbzyABYp+Z3sm2tSy9p9AzNcTIEOHUzCOduHbsyPJ29Yrvu9NK4ChiciXY0xApV89j0W2cxFIJ/V/aEdBpco63iYAy535Dn3DrCJnd9au8shVQxLioxGhT3IGBB/UUhVhQw3nQ1zQtKCuYJ6Zi5QimvDaYZ2dHZtXevy9uUjf/YbukdNRInEqkPL3uTdk40FZ/rlRU3AkjdZNPdU70c+yRldACNf+m/D5e4+ccnFeUO1WEeb7MvFa2HLkvvWsSReCPvK/Tgcdl+aGv7yTsRvjDYoZCfZj3aGhR0rGIJ5OFUXNvh5ST2SFohNd0OBbZAu+zfNWy4gNBmZMjDH2+O1rhlNNm58yc5yCkQiBrYguyHzzoFTJaYabNkKf+uAW6YWl5qcB/W5JR1w//NlAkY8g1cRxJGinYZH6IqQi3BCvpePfDW4FaNo80+tACIvTTkTTE4RsQX4lCCuqTkHAtfi5uoRwTNi7PRCM+OVu1+FQ5AheF8fy5npnquwDqFfXgRMsxMwKeoB7ROZkKQmfg+EB8Wxn5rGw5tkZu5Z66tVT4V41yYmQbDxlImEgmWMq0AZIXvuro2xtD28qrTXqwxcEp9L4HkQrDtD10wUAHaw7O15wbaEV15u+U1IknB4P4rC8TbmzXTuTT69fx9GxZfHORzIQ5vQW4wTIVO+0OPr05S6d3o+Hc5YECQTLlsHieRlYOhp+ODvD3AWOPOq/aMNIUhQvBtmKEc+8vq07YAAe1g1lYCBkOKJ/ECPxur0MTDF/HuBd6XU/EYrVrqhd561dM6jtieF+RC1jPTkdHxEct3tzjuuHysBLgbFU7jGOjTkGAuJhIo57R0JsibffB5OFGX6WLi4y1UXocrfj+mDrzRcnzvebqoT7XrhSouJu1X+oxapdDuQ0T7Sr8Oa9xwyjnN/CprOWY7NxnU8EVliGMU6IHSIPffbJfHgk2rMtWmPBOpFAhdbE1fvkGeFyAY1Z8+dlodjSxXjwu1f9J+dzAiBRiqo0HRPs8jjCOmigplUamxhtEjgIBQsPvE7RZmcG4E9wqJBJEt5nsp561sOlZlfofzZDCGEF2TIdGFvPC1pcqbhmAx5UbEHye8nlH4sEYF3t+YkV+tPQaQ0L9zhXGmEWnfH24s2CsxSb3LeKznF6FfF6KS5z9clbGR/pENlJUlyUsVpNXikYz/1krcHafwVz+q9Vbj0Ia03S3nX4m2+7oOH3NSCQpf0ypK8AGwDLn5SefEIaM2ajFJ2o21bSpC9l+EybHjIAMg3SUp9J6JAN9qhynVEkntjG6v7LMDZx+wpJNWokTMR8UwKK8c9E6mbbcb7NHVbr4XO3Gc1q2mqR+jzXs2RTbeni6I+ORrrZkoSUBaurTSYgjLbnvgllnpaf7t+DmSzS3fL8V8GHwiYHZP9csv8JT1pGNyymKqa7DAyYCGATb+oKh/DrkNV0xZKPExHC16H5ZbUaWbU6+vejOlqf5e+g40ZEMXSy3VYNCzh+SbW+21j7Lcvh/Hf6u2gGhKAw7QgP11VfivdVhDFLHo9xnbiFRNumpBkpzVUpaRatre4La1LzuUKsp7Dnpth1Ac+q34Q2pnCBoVozi6PEJNYpGmSvecOhKoR/7rQv7uDgOOQo0JFOvvptm/xK5eh7xemKaRWGYvnqmh9M09GHFHJmX3vRAfWaqnyNjtuFgTS7HeDWlFhg8BEWM+ikuoeL4NPTu2gSAYXllSEH+UqQUwryMUOv/IkWVISvwbC9YI2huLgXhdjBiJsf2k9RwNZXStmnjQMK0QXyhp60N8BGDTgbGkF/Iiy7LXvxSwV0U6aJ6aHYZjaYMZOvsv8QpA7MIEnbpsvseSjls+2/qVi4y5/LAvtdeIm9x42GfRJFI7OLQhQnFmXsxKe6z0hrTgDdH/jSQ21UmB3W+iU4OboBq0v8kfZDzpmaSPIi4hRCu4e4FEzT+4zXaX1yfKEi1awFho6Tv0xH/YVtQLx3bRpJjL9eqmaLI8tDMMvk16UHiuaNOKXpKPkKMYnkT2GUfWwBDmyqWVW/Z7NlRHo58l7JUkAoAyuxUmKBx3S7PJoskbhiZ0Q+J4/KDg14gtuhic9QefFbWzxU27k0IOnZrzrlY9WMx6nb0Ie6zKjNQxk8AB0NjymjtiTxT3PKzcDITsnMlCINVn4h1Fw9QW3QzD6hLihwTEICZ4Bk7Jzp1sr0JhVD3f499H3MZ7Iks6WIQjxyLZw2D1kEaM6sb5hpFhEFKuSVsynu8Q2J1KfcYlqfgBiXKMw4UVrKir7OhhyE62aJNn5eFMxi2x1GF/8rJ7tOhqD5+/jgM5wCZ5yn6Wwo1jvaEAErQRr1CTBeXX4tr0dQ6Rme7SqvKnNDiY1rjBp7Ul08Ct26yzvpXB5GIq1rvr4J7EMGgalNUSDYo4mzesKbcrSP0pCT2NS8dPCH54qjA0FDbD+cNV8bosWuW4Quhe2FiEsu4iymEqYFKeS0nMcT6v/IVOpz/F0Ag3GZYPk/E5NSu21nM0IEGyKXpJUvxMTUnQvWvNLTMOZm5kHwfie9dXscRKM/XpRO5oPk1NrsTZsy0VvWqoQtJ715Pnn6xsuh8zAHEtXV0hQ4aYqzl2/dB+TZNzJlBzcVzDXeqQZEFb1Sw75tTAmi8pbsZ3eoHX/DdoaILjUm3nkPThPopzJvUx5qJ2mhIxtWWO+mqsu5xPP8n9c2v+xOYNkLUcnY8zIyTogahks0ocuU108R47uY3eul6nuH52vcDrkx+Fx6ha0wCOt+c0gfq64GPavnLZi9MsPYzHLUEhh43MREHTV8wWXoFgONPuLTwWibUWz2PnHNCFEuQyRhx+ZevQVKQ5LNVNgIRQQUbpzx93MlYy2ViyHQsbmznbUSwhs9xRKoGodrQHXnb/JMZz65+NxbpwRa+/+91BiFXzBF9XnCW490rAdH1KiHQx8k24y/4kxwW5Esnw9++VbrKJXLxnwxUNX7g/+BTbmeKN9YeHsFec/6yV78Ey00SGflZ6gxGWTHXNgxnA9kORGjFZvtcUBHLnV6TTY1VAO8kJj1xyUFwMIYoCULjgVGBVWrLUysRzVQzUOBIVfZN0k518Kpf62asYnFtym79iCkvMBanBYgSelY1O8mvZryloN/zSASyvF7h0SYqzt4yPC/ZfTOr3dk74ersOesrPMqdKMy5M2rRqNqXaoyRSWGkyxRtMcbiy8wA9iDVxNQKKaicUjo85MaNVm0A+Jg9bjSBfIFPWBiY+UrOvOhP+QbWry/YYHeA3NPcwNGqWCX6ipGd2O7R9LKWV8eoHlSh6J2GygPqEAS0gcwUeNB+bkxPi3YXLSlemKb/BznttLuAZJ5hQMEF85rlz8jcFrIQgpJ3dOBG9ckHH01JVL8V21lym+/M1fpJHorMPOeu3JfwaLZj8L1qW8CmnAspU/gS9iR80VurC7wMp5QlM37/JulAAC8YLpfgZh7plYqTgtROp9kDjuGHfoqjSTDDFrJwVwAHHXx+QW361KCuNXv7h8OAtzQmqokTA9B0QrjAuuzqWI0Oy1ig15AtTlzs1oJqh4MAvA58LkNrCdDfsTSlbYRgza7nvke2PxnaYWLDGrkcNJshSu3SfCyNmM5nuADYYLZDmwxQtWA+1Y2Q3eMndjZ/YLFk2ot57DwIBUcSCKOO0uuAXe6Oulvxk8fDC4n8NhVSmKFPDwYHCRNMxmEGEZig5jHOfJuQGKHhC7n/PrlaQpQK74sp2ZsI4xqIRkKtkmtMmab3qwskKZInZvyLympexPk3yXC6S0mApVd/UaagoFlEH+LMvVIt6rpLtG7+W1NpDJiq0usSQHbo7gHAAdty/5V9Xfj7qDXjhnAxiSfk3oJTSgyacR6VLY7VWmP1jb6mZWM78PKcRikMTcUOCoQfEjkKh1r6jrYpC7U41v3Srcb5HdlgXkfSFU1IKuX65mCNCH6XRwdxqnVhAsn/8fT57y6DvzUOk29I+sHSfm2pGCEumcrrtpbf0vFzNakjb7dUCG0b0RjEDEKAv5igbHp8cyOabUU08XBuLqPYedJxVM9W+mAJEtjICzgCUNESewK2LF/6sava6oQE9EGUW7gBVvSnolDvs4q3CW9T8SAl2T2Oyq0N2fakKhTI+Fjkm3gs+OZf8kUBxlqwrAkMGDvYz4/K/bz7Jal/FjUJ6cOktYlpUVEcigxwepY3pS1SmSF4aONROf6A6Cw926fpVe3dDYcKxQKOQZBRW7XbJxhccayGOqjUGV0DDROOXAqV68BGEJjNk2HzZP3+moVnxmTq4BMJ+ApESW+0oftRA7vCU0cOWS330X/bn1mH/QUgYjjnOY0qJAGSzu6OK2hGvIqbXQ6IC1PfDGZoLE8XfyYpNDJ65a72fH4p6QTTTKBBKXhVtRpSEE1QAKloqucDS4ASo8VOaF3pPFfGRGPt7+Cl5AkAZb029oGfpNc/bIgQkEoV8xIa8/Xzw5q6fjd2jHRWX2yR4jfa/vvJ9HFGknQwbwFD0JW6rDooQxIFcQjnJdUxrQd6Hqc0XAOWxNRTXfcXDhiC6skM11yxW6XFa09T+NGAmKEZ9jKCuU4bf8r7s8ID0XZP12LPbxR/Lio3Eq1k33RS1+zcRcsO9nye3HByLUk4Nz5VuePmyUlXYXoeF5XuqLITZFUyxuZqygRitnZfLr5DATtYgbzxaVmIKIVE/5j0JWsnLdW7Qi4DjV79AazvDGBR8N0meHwBgck3dkVPAl5WXQUESCCu5MY6D/LZYrH8/hlnuESCBWeXzT82UE+F1NiSQKgepocO17n+aZyevMMDv5inkTvGT/i+yDvPwCAJMn/BCkWDp9J3FPv749l5nlphxRxWIoCzBF2Fm9z7UxUIjcIMxrP1a/lOECB/DMWAycU1JMORRqWVjWsla9K1pMSbBxJnhViUKW4eVLNF4OxygT8SCQ9pB9IBoyJ0s1BSOyvdj33MYa+4nH9Tddn60x19VDMEtGKeHjqH3j0yItpfHJvzjComW/TxJuKrcYqb6vDXf1SIcIjWtMkGdcX/vUue+Q8siTnRPiz/dPPiLa6mu3PHVb3jLe3N4s0v4yXxwUa5Rts+KYEiSQKgl0Y7bnNdHblPtxqNKez4a7LanVdX9+GVVTZSMNvnPoKGpHbCTTA5xCNIZTRgjPllELtVwdtQ4iFBES5bnUbS/ukf2Pzj+MXbkW4ysQViV8fi93EIbW8JknUaRDhh+KGDqEJn3yVNeIm+EqKl/DmsxXxUvWNLoVASGyEg7448Qz+/ipMTZalgxUrpesrphzh1gkqxVqAaMTACELDp0dbX+WobhG7/RuA9mXGX933Sfwiu4wTh0c+H6MnKNLU57rzI+8jNiL58NhGEDkful3kDN8y97JZqbl16B+9bSRnq3CuD0MeYwoUBbXFJS+OenLlWaxv6MdpMHU5pkpt1PKoFnl13G+5Br4LEnRqaiRxQ+kGy5GytK20lspan/5U4HJliQgTbrbQuE2zzcstRb8Hix5hY6zV9+ezd8HU7QiBYpTwQgVLWzEdwdA5GvHoGzKoVhWZpmGmpHQaM2/iQw2ELkkejhkwenWpJIkz225/m7H464tGQPnFoBLDm4QHdzby6NZL9wBpotJZfUcBb9NRFOAL+CalatBVNmFJTLu1UZ1RDKC7ROXF2sLvrzvznhcVU/jjxi4iAjsWtqxN8Yu2N246Z/tuQQbRPsCg4ieZnmzunD97E3ZoyK2u9wspN+bqlNs9zuGblKmvYJ6SpcZ0z4HOxSt4mlIDLe4UavFzzrVt4xUmHMI51V10x68amZChqFk9IyDKtsuPArgQXxa+jMdaSH0If+fLrPDz69EhIP9wTBnm4koHsBS1GSYJTXuPNsq5ZJpmsAl5O7NkSJwdA0FYl/Z09QoClDdrVRoFudmFetdVu5Os4YhqoidJvcP/IJ+HlfkDmz6YlxTRpjl05tsHFFNfj9dECrRL3/rI1B+/sKHj1x13wKvOZDchy7kb3Z5WFcMEDVRfJoEqAtB5ol/ylCgTh68snlMf55VebiIqeTamR1OjRUW9nfPDx9WlbMcFuiTZ+R+mV8/tAPqNaRBryts/7vYgUQqHpkE9we316DkFQhNNTAY9uDILA7AY1oOceP45hEEYd6ESKeFOnPn0RsxvOBfSz+s66dNMHCa0fCRlM0pk3q21XtE8rDVQ2OmWSN71REZE/6f3tzf2sn8e/6d1SLva9MgkY+cX6UtRa15BGH/NI+M8Bdxumms4zkVZ7Xdqx00hvjmQ2KCPpOUHO/fFHVfPKV93z2VJllQtjjOmCbyxU7eQgcgeoLudKt9ta1G+cktwLU3nW7fnt/xmtkfTH+in4hqZiPZ1+SyBoontuBBcCrtTcOS0Pu55X/ehQ3a2pFnO+HYRy/ibfM/0XGcGfZ/6Wvsoj/Pkkb5nMnL8cfEussfyJ8sxKsVLqbzExirD7VrR6d6M9KmArtKQQ+uUgac52bz+76cMsuaqgfCNkfPaltErbbMk7R5CcNka1dLzCMrq0sC7fxbdak5/d1I7EHeUWfiTlNinLxzRTGusg3CIKMwOYo/ChV3FhTH5YwKOjEfNrjSPlfZfXZ2kfZzgql315rcZC8TJJmSPJiNrZrftxGAXBf31abdf61bGpAYUilBETiBVgA8C30GP8pcVbxDN7eHA9hEeTOhGvAvHBuXJ0TTbsIRGzy5RxyOw6yhVbdS617M/QixGfbKf/UdIiXpJTzZ1VQU2NG2R8Z2DrdWcPEeKu3ME2kaJsTZIQdeqHeo/K10C1H199PQmqevfRdN9vsj9nJauFpszQUPdFBnZ2QaDNlCQh5/hR03Emt2+xZX9eUoMS9Q+vSfbeqU84Z4eIQofl85OOIB9Mavdbja6peD2rnxHKO25csJYXmC11SjawPapt3zkkDy89tqlSucPbCyz9q9pT3ufnVNLU9bKLXyZLTf1+ud/opR6UKLlwOf3qFiEijLpZ9bYVx0xtJ6QHE9AnIpEO39CIu500yKXxppLe3B/WBj9qAQ5g38naQHeb1FIpIVB00d3NMUoosOYoURVf6kcQIOQQl0og9MaOD6yCDFmaNC9FXEDjZXG9JbStlrO97geYBTfsIWwRQHLbiXmsTzl7WMObOnxywgMWJdHVN4GpgEV7rCCeK6pjwKaqOMHeyaL4nLHVvvXaE+vlDz12cnnKLBbyS8EBcv2k5004t3D/ocMycEoCaW1R0jsgD599x8KgGXqtRdN71itajeWM+DjaJysfu2YeZiS7xC1zrasqX7TqIuSAuixqxJTVfBkO8Cv/pghhrsa5OGESIz9oBhBiIp/wmCN2kewoT7xkN+WO4Vrk1ax2EQiaMzdgxp+ZsM8eFyM23RY3TKCB1YR3edRR8zH7AOHxHLoaHkIJqSoF6s9+3jv7bj78Z7dI+5q8OMAGdc48iq/7Vz7suLmSp70glz6jouLVPE1JdesWMlKlH7eet6R3W2u4WPrX+coTskuF+uChTmFbTNOdPNjWAt9t6U3QPpgLHidDS9v2uVo+QivjPh6qmRh2h9WcSIGolgoS53TBlgtbcL+B5BVoAgexiEBhSTgCmOi5KN20M5BlX8bsPbA98T7q2pA+D2+QwLXrXAe/oj259yBw03lZ72phlG3quvmIMU7mJedYVFT3J8CnmvvvyY9XawlE+MXzgMyiWM7G4q3a9XdfsK3RrTF5ATTU4csFDg9+KuICKQHYA30sPN3K8vqJMTRgDATYF6idG5+39GUbHBKtrVqYEZqf435QyfXqS+Y4FDGU+S9Z6OQB38dRT+D3hZ4OEV/l86PY6hg7e6I4MAAAAAAA==" : "data:image/webp;base64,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"}
              className="hero-new-character-b"
              style={{ animationDuration: isSleeping ? "3.6s" : isEating ? "1.6s" : "0.8s" }}
            />
          </g>

          {/* 우측 엎드린 흰 고양이 */}
          <g transform="translate(174, 166)">
            <ellipse cx="32" cy="39" rx="28" ry="4" fill="#050917" opacity="0.7" />
            <path
              d="M52 33C60 33 65 29 64 24C63 20 58 21 56 25"
              stroke="#F8FAFC"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M52 33C60 33 65 29 64 24C63 20 58 21 56 25"
              stroke="#0F172A"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M14 22C14 14 24 11 36 12C48 13 55 20 55 29C55 35 49 38 38 38H14C8 38 5 34 6 29C7 24 11 22 14 22Z"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2.2"
            />
            <path
              d="M8 16L6 4L16 10M28 16L32 4L22 10"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M9 13L8 7L14 11" fill="#FBCFE8" />
            <path d="M27 13L29 7L23 11" fill="#FBCFE8" />
            <ellipse
              cx="19"
              cy="20"
              rx="14"
              ry="11"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2.2"
            />
            <path
              d="M11 20C12.5 21.5 14.5 21.5 16 20M22 20C23.5 21.5 25.5 21.5 27 20"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse cx="10" cy="23" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.7" />
            <ellipse cx="28" cy="23" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.7" />
            <path
              d="M17 23.5L19 25L21 23.5"
              stroke="#0F172A"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse
              cx="10"
              cy="35"
              rx="6"
              ry="3.5"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2"
            />
            <ellipse
              cx="24"
              cy="35"
              rx="6"
              ry="3.5"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2"
            />
          </g>
        </svg>
      </button>

      {/* 현재 시간대 모드 표시 및 미리보기 토글 */}
      <div className="mt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={handleCycleMode}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#131C35]/90 border border-[#3B5BDB]/40 text-[11px] text-[#94A3B8] hover:text-white hover:border-[#81D4FF]/60 transition-colors"
          title={t("12:00~13:00, 17:00~18:00 식사 / 23:00~08:00 수면 자동 전환 · 클릭하여 모션 미리보기 전환")}
        >
          {isSleeping ? (
            <>
              <Moon className="w-3 h-3 text-[#81D4FF]" />
              <span>{t("23:00~08:00 수면 모드 · 클릭해 전환")}</span>
            </>
          ) : isEating ? (
            <>
              <Utensils className="w-3 h-3 text-amber-300" />
              <span>{t("12~13시·17~18시 식사 모드 · 클릭해 전환")}</span>
            </>
          ) : (
            <>
              <Sun className="w-3 h-3 text-amber-300" />
              <span>{t("개발 집중 모드 · 클릭해 전환")}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

// 캐릭터 5회 클릭 시 화면 전체에 터지는 레트로 픽셀 폭죽 효과
const FireworksEffect = ({ onComplete }) => {
  const { lang, t } = React.useContext(PortfolioContext);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const bursts = [
    { id: 1, left: "22%", top: "24%", delay: "0s", colors: ["#4D7CFE", "#81D4FF", "#FFFFFF", "#A78BFA"] },
    { id: 2, left: "74%", top: "20%", delay: "0.25s", colors: ["#F43F5E", "#FBBF24", "#FDE68A", "#FFFFFF"] },
    { id: 3, left: "52%", top: "32%", delay: "0.5s", colors: ["#34D399", "#81D4FF", "#A78BFA", "#FFFFFF"] },
    { id: 4, left: "34%", top: "45%", delay: "0.85s", colors: ["#FBBF24", "#FB7185", "#60A5FA", "#FFFFFF"] },
    { id: 5, left: "78%", top: "44%", delay: "1.1s", colors: ["#A78BFA", "#81D4FF", "#F472B6", "#FFFFFF"] },
    { id: 6, left: "48%", top: "22%", delay: "1.45s", colors: ["#60A5FA", "#FDE047", "#34D399", "#FFFFFF"] },
  ];

  const angles = Array.from({ length: 16 }, (_, idx) => (idx * 360) / 16);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="absolute"
          style={{ left: burst.left, top: burst.top }}
        >
          {/* 중심 섬광 */}
          <div
            className="w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white animate-firework-flash"
            style={{ animationDelay: burst.delay }}
          />
          {/* 16방향 픽셀 파티클 */}
          {angles.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const dist = idx % 2 === 0 ? 96 : 64;
            const tx = Math.round(Math.cos(rad) * dist);
            const ty = Math.round(Math.sin(rad) * dist);
            const color = burst.colors[idx % burst.colors.length];
            return (
              <span
                key={deg}
                className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 animate-firework-particle"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 8px ${color}`,
                  "--tx": `${tx}px`,
                  "--ty": `${ty}px`,
                  animationDelay: burst.delay,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

// Bento Grid 6개 메뉴 전용 레트로 픽셀 아이콘 (첨부 시안 스타일)
const BentoMenuIcon = ({ type }) => {
  switch (type) {
    case "about":
      return (
        <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges">
          <rect x="2" y="2" width="32" height="24" rx="2" fill="#38BDF8" />
          <rect x="4" y="4" width="28" height="20" fill="#7DD3FC" />
          <rect x="6" y="7" width="9" height="11" fill="#0284C7" />
          <rect x="9" y="9" width="3" height="3" fill="#FDE6D8" />
          <rect x="7" y="13" width="7" height="4" fill="#1E3A8A" />
          <rect x="18" y="8" width="11" height="2" fill="#0369A1" />
          <rect x="18" y="12" width="9" height="2" fill="#0369A1" />
          <rect x="18" y="16" width="11" height="2" fill="#0369A1" />
        </svg>
      );
    case "projects":
      return (
        <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges">
          <rect x="2" y="2" width="32" height="24" fill="#4F46E5" />
          <rect x="4" y="4" width="28" height="4" fill="#60A5FA" />
          <rect x="4" y="8" width="28" height="16" fill="#1E293B" />
          <rect x="10" y="14" width="2" height="2" fill="#38BDF8" />
          <rect x="8" y="16" width="2" height="2" fill="#38BDF8" />
          <rect x="10" y="18" width="2" height="2" fill="#38BDF8" />
          <rect x="17" y="13" width="2" height="8" fill="#A78BFA" />
          <rect x="24" y="14" width="2" height="2" fill="#38BDF8" />
          <rect x="26" y="16" width="2" height="2" fill="#38BDF8" />
          <rect x="24" y="18" width="2" height="2" fill="#38BDF8" />
        </svg>
      );
    case "research":
      return (
        <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges">
          <rect x="3" y="5" width="30" height="20" fill="#4338CA" />
          <rect x="5" y="4" width="12" height="18" fill="#E0E7FF" />
          <rect x="19" y="4" width="12" height="18" fill="#C7D2FE" />
          <rect x="17" y="5" width="2" height="18" fill="#6366F1" />
          <rect x="7" y="8" width="8" height="2" fill="#818CF8" />
          <rect x="7" y="12" width="8" height="2" fill="#818CF8" />
          <rect x="7" y="16" width="6" height="2" fill="#818CF8" />
          <rect x="21" y="8" width="8" height="2" fill="#6366F1" />
          <rect x="21" y="12" width="8" height="2" fill="#6366F1" />
          <rect x="21" y="16" width="6" height="2" fill="#6366F1" />
        </svg>
      );
    case "awards":
      return (
        <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges">
          <rect x="11" y="3" width="14" height="11" fill="#FACC15" />
          <rect x="7" y="5" width="4" height="6" fill="#EAB308" />
          <rect x="25" y="5" width="4" height="6" fill="#EAB308" />
          <rect x="13" y="5" width="3" height="7" fill="#FEF08A" />
          <rect x="13" y="14" width="10" height="3" fill="#CA8A04" />
          <rect x="16" y="17" width="4" height="4" fill="#FACC15" />
          <rect x="11" y="21" width="14" height="4" fill="#B45309" />
          <rect x="12" y="22" width="12" height="2" fill="#F59E0B" />
        </svg>
      );
    case "activities":
      return (
        <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges">
          <rect x="15" y="4" width="6" height="6" fill="#7DD3FC" />
          <rect x="12" y="11" width="12" height="9" fill="#38BDF8" />
          <rect x="6" y="7" width="5" height="5" fill="#60A5FA" />
          <rect x="4" y="13" width="8" height="8" fill="#2563EB" />
          <rect x="25" y="7" width="5" height="5" fill="#60A5FA" />
          <rect x="24" y="13" width="8" height="8" fill="#2563EB" />
          <rect x="10" y="20" width="16" height="4" fill="#1D4ED8" />
        </svg>
      );
    case "skills":
    default:
      return (
        <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges">
          <polygon points="18,3 31,9 18,15 5,9" fill="#67E8F9" />
          <polygon points="18,10 31,15 18,20 5,15" fill="#38BDF8" />
          <polygon points="18,16 31,21 18,26 5,21" fill="#6366F1" />
        </svg>
      );
  }
};

// 프로젝트 썸네일 및 상세 갤러리 일러스트 (첨부해주신 실제 서비스 스크린샷 정밀 재현 + 실제 이미지 URL 교체 지원)
const ProjectPixelArtworkOriginal = ({ variant, imageUrl, alt }) => {
  const { lang, t } = React.useContext(PortfolioContext);

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-cover object-top"
      />
    );
  }

  switch (variant) {
    // ① 올팍주차: 88 parking - 한눈에 보기 (첫 번째 첨부 이미지)
    case "real-parking-main":
      return (
        <div className="w-full h-full flex bg-[#F4F6FA] text-[#1E293B] select-none overflow-hidden text-left font-sans">
          <div className="w-[26%] bg-[#2B3A55] text-white p-2.5 sm:p-3.5 flex flex-col justify-between shrink-0">
            <div>
              <div className="font-extrabold text-[11px] sm:text-sm tracking-tight leading-none">
                올팍주차:<span className="text-[#E2B857]">88</span>
              </div>
              <div className="text-[8px] sm:text-[10px] text-slate-300 font-semibold mt-0.5">
                parking
              </div>
              <div className="text-[6px] sm:text-[7px] text-slate-400 tracking-wider mt-1">
                PARKING · SINCE 1988
              </div>

              <div className="flex items-center -space-x-1 my-2">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-[#3B82F6]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-[#EAB308]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-[#94A3B8]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-[#22C55E]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-[#EF4444]" />
              </div>

              <div className="space-y-1 mt-2">
                <div className="bg-white text-[#1E293B] font-bold text-[8px] sm:text-[10px] px-2 py-1 rounded shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-xs bg-[#2B3A55]" />
                  한눈에 보기
                </div>
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5">
                  AI 혼잡도 예측
                </div>
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5">
                  주차장별 예측
                </div>
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5">
                  주차 안내
                </div>
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5 hidden sm:block">
                  공연 일정
                </div>
              </div>
            </div>
            <div className="text-[6px] text-slate-400 border-t border-white/10 pt-1.5 leading-tight hidden sm:block">
              올팍주차:88 parking
              <br />
              OLYMPIC PARK · SEOUL
            </div>
          </div>

          <div className="flex-1 p-3 sm:p-5 flex flex-col justify-between bg-[#F6F7FB]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[7px] sm:text-[8px] font-bold tracking-widest text-[#B48A3E]">
                  OLYMPIC PARK · PARKING GUIDE
                </div>
                <div className="text-xs sm:text-lg font-extrabold text-[#1E293B] leading-tight mt-0.5">
                  올림픽공원 주차,
                  <br />
                  출발 전에 확인하세요.
                </div>
              </div>
              <div className="hidden sm:block bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-[9px] font-bold text-slate-600 shadow-xs">
                NOV 09, 2026
              </div>
            </div>

            <div className="mt-2 rounded-xl overflow-hidden flex flex-1 min-h-[100px] shadow-sm border border-slate-200/80">
              <div className="w-[62%] bg-[#344666] text-white p-2.5 sm:p-4 flex flex-col justify-between">
                <div>
                  <span className="inline-block bg-[#C9A34E] text-[#1E293B] font-extrabold text-[6px] sm:text-[7px] px-1.5 py-0.5 rounded">
                    PARKING GUIDE · 88
                  </span>
                  <div className="text-[10px] sm:text-sm font-extrabold leading-snug mt-1.5">
                    주차 걱정은 줄이고,
                    <br />
                    올림픽공원은 더 즐겁게.
                  </div>
                </div>
                <div className="bg-white/10 border border-white/15 rounded-md px-2 py-1 text-[7px] sm:text-[8px] flex items-center gap-1.5 mt-1.5">
                  <span className="bg-[#D4B46A] text-[#1E293B] font-bold px-1 rounded text-[6px]">
                    주차 현황
                  </span>
                  <span className="truncate text-slate-100">
                    공식 API 1,502대 · 비율 68.3%
                  </span>
                </div>
              </div>

              <div className="w-[38%] bg-[#D4BC82] relative overflow-hidden flex items-center justify-center">
                <div className="absolute -bottom-6 -left-6 w-20 h-20 sm:w-28 sm:h-28 rounded-full border-[8px] sm:border-[12px] border-[#2B3A55]" />
                <div className="absolute -top-6 -right-4 w-16 h-16 sm:w-24 sm:h-24 rounded-full border-[7px] sm:border-[10px] border-[#F5EEDB]/70" />
                <span className="absolute top-2 right-2.5 text-[#2B3A55] font-black text-xs sm:text-lg">
                  88
                </span>
                <div className="relative z-10 w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-[#F8F3E6] border-2 border-[#2B3A55] -rotate-12 flex items-center justify-center shadow">
                  <span className="text-[#2B3A55] font-black text-sm sm:text-lg">P</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // ② 올팍주차: 88 parking - 주차장별 혼잡도 비교하기 (두 번째 첨부 이미지)
    case "real-parking-zones":
      return (
        <div className="w-full h-full bg-[#F6F8FC] text-[#1E293B] p-3 sm:p-4 flex flex-col justify-between select-none overflow-hidden text-left font-sans">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block bg-[#2B3A55] text-white font-bold text-[9px] sm:text-xs px-2.5 py-1 rounded-md shadow-xs">
                주차장별 혼잡도 비교하기
              </span>
              <span className="text-[7px] sm:text-[9px] text-slate-500 font-medium">
                2026-11-09 18:00 · 추천 구역 P5, P4
              </span>
            </div>
            <div className="mt-1.5 bg-[#EEF4FF] border border-[#D8E5FF] rounded px-2 py-1 text-[7px] sm:text-[8px] text-slate-600 truncate">
              목적지 접근성과 추정 혼잡 지수를 함께 고려한 추천 구역 P5, P4 (빈자리 보장 아님)
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 my-1.5 flex-1">
            <div className="bg-white border border-slate-200 rounded-lg p-2 sm:p-2.5 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="font-extrabold text-[9px] sm:text-[11px] text-[#1E293B]">
                  P1 · K-아트홀 인근
                </div>
                <div className="text-[7px] sm:text-[8px] text-slate-400">
                  공식 주차 규모 562대 · K-아트홀
                </div>
              </div>
              <div>
                <div className="text-[7px] sm:text-[9px] font-bold text-slate-700 mb-1">
                  여유 · 구역별 예상 혼잡 지수 42.5/100
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-[42.5%] h-full bg-[#9BB1D0] rounded-full" />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-2 sm:p-2.5 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="font-extrabold text-[9px] sm:text-[11px] text-[#1E293B]">
                  P2 · 올림픽홀·지하 주차장
                </div>
                <div className="text-[7px] sm:text-[8px] text-slate-400">
                  공식 주차 규모 320대 · 올림픽홀
                </div>
              </div>
              <div>
                <div className="text-[7px] sm:text-[9px] font-bold text-slate-700 mb-1">
                  여유 · 구역별 예상 혼잡 지수 45.6/100
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-[45.6%] h-full bg-[#9BB1D0] rounded-full" />
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-[#C9A34E] rounded-lg p-2 sm:p-2.5 flex flex-col justify-between shadow-xs">
              <div className="flex items-start justify-between gap-1">
                <div>
                  <div className="font-extrabold text-[9px] sm:text-[11px] text-[#1E293B]">
                    P4 · 올림픽수영장 인근
                  </div>
                  <div className="text-[7px] sm:text-[8px] text-slate-400">
                    규모 117대 · 올림픽수영장
                  </div>
                </div>
                <span className="bg-[#2B3A55] text-white text-[6px] sm:text-[8px] font-bold px-1.5 py-0.5 rounded shrink-0">
                  ★ 추천 후보
                </span>
              </div>
              <div>
                <div className="text-[7px] sm:text-[9px] font-bold text-slate-700 mb-1">
                  다소혼잡 · 예상 혼잡 지수 51.7/100
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-[51.7%] h-full bg-[#7C9A6D] rounded-full" />
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-[#C9A34E] rounded-lg p-2 sm:p-2.5 flex flex-col justify-between shadow-xs">
              <div className="flex items-start justify-between gap-1">
                <div>
                  <div className="font-extrabold text-[9px] sm:text-[11px] text-[#1E293B]">
                    P5 · KSPO DOME 인근
                  </div>
                  <div className="text-[7px] sm:text-[8px] text-slate-400">
                    규모 176대 · KSPO DOME
                  </div>
                </div>
                <span className="bg-[#2B3A55] text-white text-[6px] sm:text-[8px] font-bold px-1.5 py-0.5 rounded shrink-0">
                  ★ 추천 후보
                </span>
              </div>
              <div>
                <div className="text-[7px] sm:text-[9px] font-bold text-slate-700 mb-1">
                  여유 · 예상 혼잡 지수 44.1/100
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-[44.1%] h-full bg-[#9BB1D0] rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[7px] sm:text-[8px] text-slate-500">
            <div className="bg-white border border-slate-200 rounded px-2 py-1 truncate">
              <strong className="text-slate-700">P6 · 티켓링크 라이브 아레나</strong> · 45.4/100
            </div>
            <div className="bg-white border border-slate-200 rounded px-2 py-1 truncate">
              <strong className="text-slate-700">P7 · 우리금융아트홀 인근</strong> · 49.9/100
            </div>
          </div>
        </div>
      );

    // ③ 올팍주차: 88 parking - AI 주차 혼잡도 예측 (세 번째 첨부 이미지)
    case "real-parking-forecast": {
      const hours = [
        { h: "09", top: "24%", height: "42%" },
        { h: "10", top: "22%", height: "45%" },
        { h: "11", top: "24%", height: "43%" },
        { h: "12", top: "32%", height: "28%" },
        { h: "13", top: "34%", height: "25%" },
        { h: "14", top: "34%", height: "25%" },
        { h: "15", top: "33%", height: "27%" },
        { h: "16", top: "32%", height: "28%" },
        { h: "17", top: "18%", height: "54%" },
        { h: "18", top: "18%", height: "54%" },
        { h: "19", top: "18%", height: "54%" },
        { h: "20", top: "18%", height: "54%" },
      ];
      return (
        <div className="w-full h-full flex bg-[#F4F6FA] text-[#1E293B] select-none overflow-hidden text-left font-sans">
          <div className="w-[24%] bg-[#2B3A55] text-white p-2.5 sm:p-3.5 flex flex-col justify-between shrink-0">
            <div>
              <div className="font-extrabold text-[11px] sm:text-sm tracking-tight leading-none">
                올팍주차:<span className="text-[#E2B857]">88</span>
              </div>
              <div className="text-[8px] sm:text-[10px] text-slate-300 font-semibold mt-0.5">
                parking
              </div>
              <div className="space-y-1 mt-3">
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5">
                  한눈에 보기
                </div>
                <div className="bg-white text-[#1E293B] font-bold text-[8px] sm:text-[10px] px-2 py-1 rounded shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-xs bg-[#2B3A55]" />
                  AI 혼잡도 예측
                </div>
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5">
                  주차장별 예측
                </div>
                <div className="text-slate-300 text-[7px] sm:text-[9px] px-2 py-0.5">
                  주차 안내
                </div>
              </div>
            </div>
            <div className="text-[6px] text-slate-400 border-t border-white/10 pt-1.5 hidden sm:block">
              OLYMPIC PARK · SEOUL
            </div>
          </div>

          <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between bg-[#F8FAFC]">
            <div>
              <div className="text-[6px] sm:text-[8px] font-bold text-[#B48A3E]">
                올팍주차:88 parking / EXPLORE
              </div>
              <div className="text-xs sm:text-base font-extrabold text-[#1E293B]">
                AI 주차 혼잡도 예측
              </div>
              <div className="text-[7px] sm:text-[9px] text-slate-500 truncate">
                시뮬레이션 데이터로 학습한 모델을 통해 시간대별 혼잡 등급을 확인할 수 있습니다.
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 flex-1 mt-1.5 flex flex-col justify-between shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] sm:text-xs font-extrabold text-[#1E293B]">
                    날짜별 혼잡도 예측
                  </div>
                  <div className="text-[6px] sm:text-[8px] text-slate-400">
                    공연 일정과 날씨를 반영해 09~20시 주차 혼잡을 예상합니다.
                  </div>
                </div>
                <span className="border border-slate-200 rounded px-2 py-0.5 text-[7px] sm:text-[9px] font-bold text-slate-700 bg-slate-50">
                  2026-11-09
                </span>
              </div>

              <div className="grid grid-cols-12 gap-1 sm:gap-2 items-end h-20 sm:h-28 pt-2 border-b border-slate-100">
                {hours.map((item) => (
                  <div key={item.h} className="h-full relative flex flex-col items-center">
                    <div
                      className="w-full max-w-[16px] bg-[#B8C7DC] rounded-xs absolute"
                      style={{ top: item.top, height: item.height }}
                    />
                    <span className="text-[6px] sm:text-[8px] text-slate-400 font-mono mt-auto pb-0.5">
                      {item.h}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 text-[6px] sm:text-[8px] text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <i className="w-1.5 h-1.5 rounded-xs bg-[#B8C7DC] inline-block" />
                  여유 &lt;50%
                </span>
                <span className="flex items-center gap-1">
                  <i className="w-1.5 h-1.5 rounded-xs bg-[#65A30D] inline-block" />
                  다소혼잡 50~69%
                </span>
                <span className="flex items-center gap-1">
                  <i className="w-1.5 h-1.5 rounded-xs bg-[#D97706] inline-block" />
                  혼잡 70~89%
                </span>
                <span className="flex items-center gap-1 hidden sm:flex">
                  <i className="w-1.5 h-1.5 rounded-xs bg-[#DC2626] inline-block" />
                  만차 ≥90%
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // ④ Zaemit 웹사이트 만들기 (K-RECORD) - 첫 번째 첨부 이미지 (메인 히어로)
    case "real-zaemit-hero":
      return (
        <div className="w-full h-full flex flex-col bg-[#0F172A] text-white select-none overflow-hidden text-left font-sans">
          <div className="bg-white text-[#0F172A] px-3 sm:px-5 py-1.5 sm:py-2 flex items-center gap-4 sm:gap-6 border-b border-slate-200 shrink-0">
            <span className="font-black text-[10px] sm:text-xs tracking-tight text-[#0F172A]">
              K-RECORD
            </span>
            <div className="flex items-center gap-2.5 sm:gap-4 text-[7px] sm:text-[9px] font-semibold text-slate-600">
              <span className="text-[#0F172A] font-bold">홈</span>
              <span>순위 예측</span>
              <span>팀별 분석</span>
              <span>예측방식</span>
              <span>승부예측</span>
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-[#1B3B36] via-[#1A2F42] to-[#0E1E2B] p-4 sm:p-7 flex flex-col justify-center">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 28px, transparent 28px, transparent 56px)",
              }}
            />
            <div className="absolute right-4 sm:right-10 bottom-0 top-2 w-36 sm:w-52 pointer-events-none opacity-85">
              <svg viewBox="0 0 180 160" className="w-full h-full" fill="none">
                <circle cx="110" cy="120" r="68" fill="#10B981" opacity="0.16" />
                <path
                  d="M72 74C82 60 106 58 122 72L144 96L128 110L114 96V134H76V96L54 78L64 66L72 74Z"
                  fill="#0D6E5B"
                  stroke="#34D399"
                  strokeWidth="1.5"
                />
                <circle cx="96" cy="46" r="13" fill="#E2B49A" />
                <path d="M84 42C86 32 104 31 108 42C102 38 90 38 84 42Z" fill="#0F172A" />
                <circle cx="76" cy="144" r="11" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
                <polygon points="76,138 81,142 79,148 73,148 71,142" fill="#0F172A" />
              </svg>
            </div>

            <div className="relative z-10 max-w-[78%]">
              <div className="text-[7px] sm:text-[9px] font-bold tracking-widest text-[#60A5FA] uppercase">
                K LEAGUE · K-RECORD
              </div>
              <div className="text-sm sm:text-2xl font-black text-white leading-tight mt-1 tracking-tight">
                다음 기록까지,
                <br />몇 경기 남았나
              </div>
              <p className="text-[7px] sm:text-[10px] text-slate-200/90 mt-1.5 leading-relaxed line-clamp-2">
                현재 순위와 남은 일정, 최근 경기 흐름을 바탕으로 K리그 최종 순위 가능성을 데이터로 확인합니다.
              </p>
              <div className="flex items-center gap-2 mt-2.5 sm:mt-4">
                <span className="bg-white text-[#0F172A] font-bold text-[7px] sm:text-[9px] px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full shadow">
                  순위 예측 바로 보기
                </span>
                <span className="bg-white/15 border border-white/40 text-white font-semibold text-[7px] sm:text-[9px] px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full">
                  승부 예측 보기
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    // ⑤ Zaemit 웹사이트 만들기 (K-RECORD) - 두 번째 첨부 이미지 (K리그 순위 & 예상 순위 테이블)
    case "real-zaemit-table":
    default: {
      const standings = [
        { rank: "1위", team: "FC서울", color: "#DC2626", pts: "67점", pred: "1위" },
        { rank: "2위", team: "울산 HD FC", color: "#2563EB", pts: "57점", pred: "2위" },
        { rank: "3위", team: "대전하나시티즌", color: "#7C3AED", pts: "53점", pred: "3위" },
        { rank: "4위", team: "강원FC", color: "#EA580C", pts: "51점", pred: "4위" },
        { rank: "5위", team: "전북현대모터스", color: "#16A34A", pts: "49점", pred: "7위" },
        { rank: "6위", team: "인천유나이티드", color: "#1D4ED8", pts: "49점", pred: "5위" },
        { rank: "7위", team: "제주SK FC", color: "#F97316", pts: "48점", pred: "7위" },
        { rank: "8위", team: "FC안양", color: "#6D28D9", pts: "46점", pred: "8위" },
        { rank: "9위", team: "포항스틸러스", color: "#B91C1C", pts: "44점", pred: "9위" },
        { rank: "10위", team: "김천상무", color: "#991B1B", pts: "38점", pred: "10위" },
        { rank: "11위", team: "부천FC1995", color: "#E11D48", pts: "33점", pred: "11위" },
        { rank: "12위", team: "광주FC", color: "#CA8A04", pts: "23점", pred: "12위" },
      ];
      return (
        <div className="w-full h-full flex flex-col bg-[#0B1736] text-white select-none overflow-hidden text-left font-sans">
          <div className="bg-white text-[#0F172A] px-3 sm:px-5 py-1 sm:py-1.5 flex items-center gap-4 border-b border-slate-200 shrink-0">
            <span className="font-black text-[9px] sm:text-xs tracking-tight">K-RECORD</span>
            <div className="flex items-center gap-2.5 text-[7px] sm:text-[8px] font-semibold text-slate-600">
              <span>홈</span>
              <span className="text-[#0F172A] font-bold">순위 예측</span>
              <span>팀별 분석</span>
              <span>예측방식</span>
              <span>승부예측</span>
            </div>
          </div>

          <div className="flex-1 p-2 sm:p-3.5 flex flex-col justify-center">
            <div className="rounded-lg border border-white/15 bg-[#112047] overflow-hidden flex-1 flex flex-col">
              <div className="grid grid-cols-12 px-2.5 py-1 bg-[#182B59] text-[6px] sm:text-[8px] font-bold text-slate-300 border-b border-white/10">
                <span className="col-span-2">순위</span>
                <span className="col-span-6">구단</span>
                <span className="col-span-2 text-right">승점</span>
                <span className="col-span-2 text-right">예상 순위</span>
              </div>

              <div className="divide-y divide-white/5 flex-1 flex flex-col justify-between">
                {standings.map((row) => (
                  <div
                    key={row.rank}
                    className="grid grid-cols-12 items-center px-2.5 py-[1.5px] sm:py-[2px] text-[6.5px] sm:text-[8.5px]"
                  >
                    <span className="col-span-2 text-slate-300 font-semibold">{row.rank}</span>
                    <span className="col-span-6 font-bold text-white flex items-center gap-1.5 truncate">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: row.color }}
                      />
                      <span className="truncate">{row.team}</span>
                    </span>
                    <span className="col-span-2 text-right text-slate-200 font-medium">
                      {row.pts}
                    </span>
                    <span className="col-span-2 text-right font-bold text-[#93C5FD]">
                      {row.pred}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }
  }
};

// Awards & Certifications 픽셀 아이콘
const ProjectPixelArtwork = props => <div className="project-artwork w-full h-full"><ProjectPixelArtworkOriginal {...props} /></div>;

const AwardPixelIcon = ({ type }) => {
  switch (type) {
    case "trophy-bronze":
      return <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
        <rect x="6" y="3" width="12" height="9" fill="#D99A65" />
        <rect x="3" y="5" width="3" height="5" fill="#B87333" />
        <rect x="18" y="5" width="3" height="5" fill="#B87333" />
        <rect x="8" y="5" width="4" height="4" fill="#F7D6B5" />
        <rect x="10" y="12" width="4" height="5" fill="#C68642" />
        <rect x="7" y="17" width="10" height="4" fill="#8B4513" />
      </svg>;
    case "trophy-silver":
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="6" y="3" width="12" height="9" fill="#E2E8F0" />
          <rect x="3" y="5" width="3" height="5" fill="#94A3B8" />
          <rect x="18" y="5" width="3" height="5" fill="#94A3B8" />
          <rect x="8" y="5" width="3" height="6" fill="#FFFFFF" />
          <rect x="10" y="12" width="4" height="5" fill="#CBD5E1" />
          <rect x="7" y="17" width="10" height="4" fill="#475569" />
        </svg>
      );
    case "trophy-special":
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="6" y="3" width="12" height="9" fill="#FACC15" />
          <rect x="3" y="5" width="3" height="5" fill="#EAB308" />
          <rect x="18" y="5" width="3" height="5" fill="#EAB308" />
          <rect x="8" y="5" width="3" height="6" fill="#FEF08A" />
          <rect x="10" y="12" width="4" height="5" fill="#F59E0B" />
          <rect x="7" y="17" width="10" height="4" fill="#92400E" />
        </svg>
      );
    case "medal-design":
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="7" y="2" width="4" height="7" fill="#4D7CFE" />
          <rect x="13" y="2" width="4" height="7" fill="#A78BFA" />
          <rect x="6" y="9" width="12" height="12" fill="#38BDF8" />
          <rect x="8" y="11" width="8" height="8" fill="#E0F2FE" />
          <rect x="11" y="13" width="2" height="4" fill="#0284C7" />
        </svg>
      );
    case "badge-volunteer":
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="5" y="4" width="14" height="14" fill="#F43F5E" />
          <rect x="7" y="6" width="10" height="10" fill="#FDA4AF" />
          <rect x="9" y="9" width="2" height="2" fill="#BE123C" />
          <rect x="13" y="9" width="2" height="2" fill="#BE123C" />
          <rect x="9" y="11" width="6" height="2" fill="#BE123C" />
          <rect x="11" y="13" width="2" height="2" fill="#BE123C" />
          <rect x="8" y="18" width="3" height="4" fill="#E11D48" />
          <rect x="13" y="18" width="3" height="4" fill="#E11D48" />
        </svg>
      );
    case "chip":
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="6" y="6" width="12" height="12" fill="#4D7CFE" />
          <rect x="8" y="8" width="8" height="8" fill="#1E293B" />
          <rect x="10" y="10" width="4" height="4" fill="#81D4FF" />
          <rect x="4" y="8" width="2" height="2" fill="#94A3B8" />
          <rect x="4" y="14" width="2" height="2" fill="#94A3B8" />
          <rect x="18" y="8" width="2" height="2" fill="#94A3B8" />
          <rect x="18" y="14" width="2" height="2" fill="#94A3B8" />
        </svg>
      );
    case "scroll":
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="5" y="4" width="14" height="16" fill="#FDE68A" />
          <rect x="4" y="4" width="16" height="3" fill="#D97706" />
          <rect x="4" y="17" width="16" height="3" fill="#D97706" />
          <rect x="8" y="9" width="8" height="2" fill="#92400E" />
          <rect x="8" y="13" width="6" height="2" fill="#92400E" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-9 h-9" shapeRendering="crispEdges">
          <rect x="6" y="4" width="12" height="16" fill="#38BDF8" />
          <rect x="8" y="6" width="8" height="12" fill="#0F172A" />
          <rect x="9" y="8" width="3" height="4" fill="#34D399" />
          <rect x="12" y="11" width="3" height="4" fill="#34D399" />
        </svg>
      );
  }
};

/**
 * ============================================================================
 * 3. INITIAL RETRO LOADING SCREEN (최초 2초 웨이브 로딩 화면)
 * ============================================================================
 */
const LoadingScreen = ({ onComplete }) => {
  const { lang, t } = React.useContext(PortfolioContext);

  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  const letters = ["L", "O", "A", "D", "I", "N", "G", ".", ".", "."];
  const totalSegments = 10;

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(timer);
        setFadingOut(true);
        setTimeout(() => {
          onComplete();
        }, 450);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  const filledSegments = Math.round((progress / 100) * totalSegments);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#080D1E] retro-grid-bg overflow-hidden transition-opacity duration-500 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-label={t("포트폴리오 로딩 중")}
    >
      {/* 상단 별과 픽셀 구름 */}
      <div className="relative w-full h-1/3 pointer-events-none">
        <span className="absolute top-12 left-[14%] w-1 h-1 bg-white/80 animate-pulse" />
        <span className="absolute top-20 left-[38%] w-1.5 h-1.5 bg-[#81D4FF] animate-pulse" />
        <span className="absolute top-10 right-[25%] w-1 h-1 bg-white/70" />
        <span className="absolute top-28 right-[14%] w-1.5 h-1.5 bg-[#A78BFA] animate-pulse" />
        <PixelCloud className="absolute top-14 -left-4 w-32 sm:w-44 opacity-90" variant="blue" />
        <PixelCloud className="absolute top-8 right-6 w-28 sm:w-36 opacity-80" variant="dark" />
        <PixelCloud className="absolute top-36 left-[12%] w-24 opacity-70" variant="dark" />
      </div>

      {/* 중앙 LOADING... 웨이브 애니메이션 & 픽셀 분할 진행 바 */}
      <div className="relative z-10 flex flex-col items-center px-4">
        <div className="flex items-center justify-center mb-3">
          <span className="w-1 h-3 bg-[#81D4FF] rotate-[-25deg] mx-1.5 opacity-80" />
          <span className="w-1 h-4 bg-[#81D4FF] mx-1.5 opacity-90" />
          <span className="w-1 h-3 bg-[#81D4FF] rotate-[25deg] mx-1.5 opacity-80" />
        </div>

        <h1
          className="font-pixel text-2xl sm:text-4xl md:text-5xl tracking-wider text-white flex items-center select-none drop-shadow-[0_4px_0_#1D4ED8]"
          aria-label="LOADING..."
        >
          {letters.map((char, idx) => (
            <span
              key={idx}
              className="inline-block animate-pixel-wave"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {char}
            </span>
          ))}
        </h1>

        <div className="mt-8 p-1.5 rounded-lg border-2 border-[#E2E8F0] bg-[#0B1228] shadow-[0_0_20px_rgba(77,124,254,0.35)]">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSegments }).map((_, idx) => {
              const active = idx < filledSegments;
              return (
                <div
                  key={idx}
                  className={`w-4 sm:w-6 h-3.5 sm:h-4 rounded-[2px] transition-colors duration-150 ${
                    active
                      ? "bg-gradient-to-b from-[#7DD3FC] to-[#3B82F6] shadow-[0_0_8px_#60A5FA]"
                      : "bg-[#172242]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <p className="mt-4 font-display text-xs sm:text-sm tracking-[0.28em] text-[#CBD5E1] uppercase">
          INITIALIZING PORTFOLIO...
        </p>
      </div>

      {/* 하단 도시 실루엣 & 걸어가는 픽셀 캐릭터와 고양이 */}
      <div className="relative w-full h-40 sm:h-48 flex items-end overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          className="w-full h-full"
          shapeRendering="crispEdges"
        >
          <rect x="0" y="95" width="75" height="75" fill="#131C38" />
          <rect x="18" y="110" width="8" height="10" fill="#3B82F6" opacity="0.6" />
          <rect x="42" y="110" width="8" height="10" fill="#60A5FA" opacity="0.5" />
          <rect x="18" y="130" width="8" height="10" fill="#3B82F6" opacity="0.4" />
          <rect x="85" y="115" width="95" height="55" fill="#0F172E" />
          <rect x="190" y="80" width="70" height="90" fill="#162142" />
          <rect x="208" y="98" width="10" height="10" fill="#60A5FA" opacity="0.5" />
          <rect x="232" y="98" width="10" height="10" fill="#60A5FA" opacity="0.5" />
          <rect x="275" y="122" width="160" height="48" fill="#111933" />
          <rect x="740" y="110" width="130" height="60" fill="#121B36" />
          <rect x="890" y="85" width="85" height="85" fill="#172347" />
          <rect x="908" y="102" width="10" height="10" fill="#93C5FD" opacity="0.6" />
          <rect x="935" y="102" width="10" height="10" fill="#93C5FD" opacity="0.6" />
          <rect x="1032" y="14" width="4" height="32" fill="#64748B" />
          <rect x="1022" y="46" width="24" height="10" fill="#475569" />
          <rect x="1016" y="56" width="36" height="12" fill="#334155" />
          <rect x="1020" y="59" width="28" height="4" fill="#81D4FF" />
          <rect x="1026" y="68" width="16" height="102" fill="#1E293B" />
          <rect x="1085" y="92" width="115" height="78" fill="#131C38" />
          <rect x="1105" y="108" width="10" height="10" fill="#60A5FA" opacity="0.5" />
          <rect x="1135" y="108" width="10" height="10" fill="#60A5FA" opacity="0.5" />

          <rect x="0" y="164" width="1200" height="6" fill="#22C55E" />
          <rect x="0" y="170" width="1200" height="10" fill="#15803D" />
        </svg>

        <div className="absolute bottom-3 left-0 animate-walk-across flex items-end gap-3">
          <svg viewBox="0 0 24 20" className="w-9 h-8 animate-bounce" shapeRendering="crispEdges">
            <rect x="2" y="6" width="3" height="6" fill="#F8FAFC" />
            <rect x="5" y="10" width="12" height="6" fill="#FFFFFF" />
            <rect x="13" y="4" width="8" height="7" fill="#FFFFFF" />
            <rect x="13" y="2" width="2" height="2" fill="#FFFFFF" />
            <rect x="19" y="2" width="2" height="2" fill="#FFFFFF" />
            <rect x="18" y="6" width="2" height="2" fill="#0F172A" />
            <rect x="6" y="16" width="2" height="3" fill="#CBD5E1" />
            <rect x="14" y="16" width="2" height="3" fill="#CBD5E1" />
          </svg>

          <svg viewBox="0 0 32 36" className="w-12 h-14 animate-walk-bob" shapeRendering="crispEdges">
            <rect x="6" y="15" width="5" height="11" fill="#2563EB" />
            <rect x="10" y="3" width="13" height="5" fill="#0F172A" />
            <rect x="8" y="6" width="17" height="7" fill="#1E293B" />
            <rect x="11" y="12" width="12" height="8" fill="#FDE6D8" />
            <rect x="19" y="14" width="2" height="3" fill="#0F172A" />
            <rect x="11" y="20" width="12" height="9" fill="#FFFFFF" />
            <rect x="11" y="20" width="12" height="3" fill="#3B82F6" />
            <rect x="12" y="29" width="4" height="5" fill="#1E293B" />
            <rect x="18" y="29" width="4" height="5" fill="#0F172A" />
          </svg>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 4. NAVIGATION BAR (상단 내비게이션)
 * ============================================================================
 */
const Navbar = ({ activePage, onNavigate, theme, setTheme, setLang }) => {
  const { lang, t } = React.useContext(PortfolioContext);
  const PROFILE_DATA = localize(BASE_PROFILE_DATA, lang);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "research", label: "Research" },
    { id: "awards", label: "Awards" },
    { id: "activities", label: "Activities" },
    { id: "contact", label: "Contact" },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090E20]/85 backdrop-blur-md border-b border-[#1E2B4D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <PixelAvatarMini />
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white group-hover:text-[#81D4FF] transition-colors">
            {PROFILE_DATA.brand}
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-1" aria-label={t("주 메뉴")}>
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (activePage === "project-detail" && item.id === "projects") ||
              (activePage === "skills" && item.id === "about");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`px-2.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#132247] text-[#81D4FF] border border-[#4D7CFE] shadow-[0_0_15px_rgba(77,124,254,0.45)]"
                    : "text-[#94A3B8] hover:text-white hover:bg-[#131C35]/70 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={lang === "en" ? "Toggle color theme" : "화면 테마 변경"} aria-pressed={theme === "light"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="p-2 rounded-lg bg-[#131C35] border border-[#283863] text-[#81D4FF] hover:border-[#4D7CFE] focus-visible:ring-2 focus-visible:ring-[#4D7CFE]">
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button type="button" onClick={() => setLang(lang === "ko" ? "en" : "ko")}
            aria-label={lang === "ko" ? "Switch to English" : "한국어로 전환"} title={lang === "ko" ? "English" : "한국어"}
            className="flex items-center gap-1 p-2 rounded-lg bg-[#131C35] border border-[#283863] text-[#81D4FF] hover:border-[#4D7CFE] focus-visible:ring-2 focus-visible:ring-[#4D7CFE]">
            <Languages className="w-5 h-5" /><span className="text-xs font-bold">{lang === "ko" ? "EN" : "KO"}</span>
          </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={t("모바일 메뉴 열기")}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden p-2 rounded-lg bg-[#131C35] border border-[#283863] text-[#F1F5F9] hover:border-[#4D7CFE]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D142B] border-b border-[#24335C] px-4 py-3 space-y-1.5">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#16264F] text-[#81D4FF] border border-[#4D7CFE]"
                    : "text-[#94A3B8] hover:text-white hover:bg-[#131C35]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

/**
 * ============================================================================
 * 5. PAGE VIEWS (각 메뉴별 페이지 컴포넌트)
 * ============================================================================
 */

// 5-1. HOME VIEW (메인 히어로 + STATUS 카드 + Bento Grid 6종 + 수상 하이라이트 + Featured Project)

// 실제 이력서가 준비되면 URL을 입력하세요. 비어 있으면 내장 초안 PDF를 다운로드합니다.
const RESUME_URLS = { ko: "", en: "" };
const RESUME_DRAFT_BASE64 = {"ko": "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YW51bUdvdGhpYyAvSXRhbGljQW5nbGUgMCAvTWlzc2luZ1dpZHRoIDk0MCAvU3RlbVYgODcgL1R5cGUgL0ZvbnREZXNjcmlwdG9yCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9CYXNlRm9udCAvQUFBQUFBK05hbnVtR290aGljIC9GaXJzdENoYXIgMCAvRm9udERlc2NyaXB0b3IgNiAwIFIgL0xhc3RDaGFyIDIxNCAvTmFtZSAvRjIrMCAvU3VidHlwZSAvVHJ1ZVR5cGUgCiAgL1RvVW5pY29kZSA0IDAgUiAvVHlwZSAvRm9udCAvV2lkdGhzIFsgMjgwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgCiAgOTQwIDg2NCAyODAgNDI0IDQzMCA2MDYgNjA2IDEwOTAgNzI3IDMwMyAKICAzNjMgMzYzIDYwNiA2NTQgMzAzIDM2MyAzMDMgMzc1IDYwNiA2MDYgCiAgNjA2IDYwNiA2MDYgNjA2IDYwNiA2MDYgNjA2IDYwNiAzMDMgMzAzIAogIDU0NyA2NTQgNTQ3IDU0NSA4NzIgNzI3IDYwNiA2NzIgNzI3IDU3NiAKICA1MDMgNzk3IDcyNyAyNDIgMzYzIDY0MSA0ODQgOTY5IDcyNyA3ODcgCiAgNTc3IDc4NyA2MjIgNTQ1IDU0NSA3MjcgNjY2IDEwMjkgNjY2IDY2NiAKICA1NDUgMzYzIDk2NiAzNjMgNjU0IDU0NSAyNDIgNTQ1IDYwNiA0ODQgCiAgNjA2IDU0NSAzNjMgNjA2IDYwNiAyNDIgMjY5IDUyMCAyNDIgOTA4IAogIDYwNiA2MDYgNjA2IDYwNiAzNjMgNDI0IDM2MyA2MDYgNDg0IDg0OCAKICA1MTAgNDY0IDQ4NCAzMDMgMjQyIDMwMyA2NTQgOTQwIDk0MCA5NDAgCiAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgCiAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgCiAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgMjkwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIF0KPj4KZW5kb2JqCjggMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25lIC9QYWdlcyAxMCAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjA3MDM0ODExKzAwJzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjA3MDM0ODExKzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKFllIFNlb25naG8gfCBSZXN1bWUgZHJhZnQpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0NvdW50IDEgL0tpZHMgWyAzIDAgUiBdIC9UeXBlIC9QYWdlcwo+PgplbmRvYmoKMTEgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTM0NQo+PgpzdHJlYW0KR2F0PStiQXU/LCZBNzxaayVIZ2Jab2JUKStLJFduOVxHX0FgYWZRTm5OdD4vOFFkPEQsY202MnI6MCJQNWFpMnUuQTlpTy9mJ0E5N2VjTytAKi4+Plg1aEhga2A1YjheOU00OiMuSixLaWIzOiIoUEBwaUFCJjU0JnQ/MCFPVi5zUVJRdWYkYVcuY1pDUWdVIjtZJDVPMztQbUAkblpNMkk8Qy5sbkFAWXFEND5MKS47JGdWSyxJI0gwOEErbjplbTNSSz4mMEBBJ2wsZmtRaCctNjJjXyZJcypKMF44L1JjJTozJj07UDBocjA/SiM1K1QsbGdgOlQxKl89J2R1O0VeYU02NUFuUy9ZLGVTXDFSXyIhVllqVytob1xFY0xRODYuW2kwKmQ3Yjo3WCZxPCliS25mJWg8NDtScl1WRGVqR1cpciE7QV42YG1cdSFtOTM6XV5aV2VRUiNgVzYtMzM/XzZBJ11DbG9jWDxWRzgwVTJsKD0tXm06XWVZIV9mTU1vWVsuUCNPUFZHWTEqIUdiSW89OD8/VUg6cDJsKG4iaicxNGEnVkw3QCttaEtUMl0tOEJtT0Jea0lGLSEqMkBDNlhwUURFa2xdTyMwO20jUltzVWs6IlBTJWAnWmhXR2RDLHNkaWMxYV46IzFmS1haS00ic0ZrTyhtbkVJNVRxNypcajQsXUV1bzVZXD0xbD03aVJLUS1zMF5TOCx1M0EzSTctOT9kSTlURjdmKUIrIXNjS047L2kwJCw5PytkYXVuK2JCLG9QOEo1YFtLbmFDUFJSTF9kcjZPanIlU2ROVS9ZTCZ1IXJLSnRqPGhuJ3BNczBVNDdtLWwvQy9XXDQxKVlnSVtRTTpoV0xYO0wyLipoLkJXW1hucmcsT2lKVDBTZmxFWDxDX2EjJE5uPEA9J0F1Oz9dUE41cVlZM2dgKTQ3cU5fKzcldWlpcyxNKitWZFcyMTxRXiRCZHMpcFxBPyFHJ2cxW29cbUg8bFVXMDdnQlFbTWdHQks5JjBiMUFOSFBITCpLW2oicyxRWydbKylXJ1BnSWRaY1kwa0tWPk8xYC4zRS5gYkRvXUg1QFBxcmBfLFsnUHMxYV1mMUZOVldxS2whWTQ6M0hOPVAjMW5FU2VkRFdkS2RWOzEjVk84N1g1OFxsSGlaPCYmI2kqRDZsRS8yLFw8QWIxTUhcO2tfT2E4RyppTiRGZUgtKFY7bWZsUGZUJj05LiJnIUg5VF1oJDNCOCpSKldpKWliPl5FS0VtXGVWSnAiYUFsaGJcZWNwKzVuNFRVaVtfWUVYVD9IUiJ1ai85MC9bO1I3TTpeKmZLZmZCZVgqL1JWUHEzbz9rTWg5VUtcWzg4KiNaRGQ/ND1RUF41PyNVKC9lY3FXYVtgI2E+QkU/c0BGQ0dyPldzZDAxOypRUiYpYSZuXnJVcCFETkx1PHMhOG5lcVhbNCZiIWlmKGtcWScuWjcldT4vSEVMLVBbTy84ZkQ0KSprVU9CVUZVKDU7T04kPj4jaEQhKXVsb0BPdF9bM3MvYy1KS0REWSxYSmQsajMnZWBoQG9eVGtXTE1JZWVTalNjaXI9cFcjOWJCLTdgZiVucjZtXjBZKUZxIyMzbkkyQEJQRzBVb1BOIisoTXJKPzJPMzJoYE4mNy8xY0ldIy1vLVNoRkNCSDYoQ0UtSVxfbFElcWAvOywscy90KDdgVlBRJzZuL0FKX2otLTc6SC5VbixeUEhYKC8jVypEXSpIK25gI144JHVgZURlSE1fYkAwOFdfciIicXEuK1x+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDEyCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTA0IDAwMDAwIG4gCjAwMDAwMDAyMTEgMDAwMDAgbiAKMDAwMDAwMDQxNiAwMDAwMCBuIAowMDAwMDAxNjk2IDAwMDAwIG4gCjAwMDAwNDMwNzAgMDAwMDAgbiAKMDAwMDA0MzI4NiAwMDAwMCBuIAowMDAwMDQ0Mzg2IDAwMDAwIG4gCjAwMDAwNDQ0NTUgMDAwMDAgbiAKMDAwMDA0NDczMyAwMDAwMCBuIAowMDAwMDQ0NzkzIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDRiMWUyYjQ1MGI0NzllYTc3NTg5ZjkzODY4NTA1Yzc2Pjw0YjFlMmI0NTBiNDc5ZWE3NzU4OWY5Mzg2ODUwNWM3Nj5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gOSAwIFIKL1Jvb3QgOCAwIFIKL1NpemUgMTIKPj4Kc3RhcnR4cmVmCjQ2MjMwCiUlRU9GCg==", "en": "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kyAbN4xfwOisG3P4Ar5/+IKwtH540bBu6yI+uRgZp+fi2JZF/uQi2rhl68RpjO+d/PA996CewPBiYHxi8aHA5PDiHVBAgdNu1DNZV4fq1A+GAtZq73sB3/P/BF172NNlbmRzdHJlYW0KZW5kb2JqCjYgMCBvYmoKPDwKL0FzY2VudCA4MDAgL0NhcEhlaWdodCA3MDAgL0Rlc2NlbnQgLTIwMCAvRmxhZ3MgNCAvRm9udEJCb3ggWyAwIC0yMDAgMTAwNSA4MDEgXSAvRm9udEZpbGUyIDUgMCBSIAogIC9Gb250TmFtZSAvQUFBQUFBK05hbnVtR290aGljIC9JdGFsaWNBbmdsZSAwIC9NaXNzaW5nV2lkdGggOTQwIC9TdGVtViA4NyAvVHlwZSAvRm9udERlc2NyaXB0b3IKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0Jhc2VGb250IC9BQUFBQUErTmFudW1Hb3RoaWMgL0ZpcnN0Q2hhciAwIC9Gb250RGVzY3JpcHRvciA2IDAgUiAvTGFzdENoYXIgMTI3IC9OYW1lIC9GMiswIC9TdWJ0eXBlIC9UcnVlVHlwZSAKICAvVG9Vbmljb2RlIDQgMCBSIC9UeXBlIC9Gb250IC9XaWR0aHMgWyAyODAgODY0IDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgCiAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIAogIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAKICAyODAgMjgwIDI4MCA0MjQgNDMwIDYwNiA2MDYgMTA5MCA3MjcgMzAzIAogIDM2MyAzNjMgNjA2IDY1NCAzMDMgMzYzIDMwMyAzNzUgNjA2IDYwNiAKICA2MDYgNjA2IDYwNiA2MDYgNjA2IDYwNiA2MDYgNjA2IDMwMyAzMDMgCiAgNTQ3IDY1NCA1NDcgNTQ1IDg3MiA3MjcgNjA2IDY3MiA3MjcgNTc2IAogIDUwMyA3OTcgNzI3IDI0MiAzNjMgNjQxIDQ4NCA5NjkgNzI3IDc4NyAKICA1NzcgNzg3IDYyMiA1NDUgNTQ1IDcyNyA2NjYgMTAyOSA2NjYgNjY2IAogIDU0NSAzNjMgOTY2IDM2MyA2NTQgNTQ1IDI0MiA1NDUgNjA2IDQ4NCAKICA2MDYgNTQ1IDM2MyA2MDYgNjA2IDI0MiAyNjkgNTIwIDI0MiA5MDggCiAgNjA2IDYwNiA2MDYgNjA2IDM2MyA0MjQgMzYzIDYwNiA0ODQgODQ4IAogIDUxMCA0NjQgNDg0IDMwMyAyNDIgMzAzIDY1NCA5NDAgXQo+PgplbmRvYmoKOCAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDEwIDAgUiAvVHlwZSAvQ2F0YWxvZwo+PgplbmRvYmoKOSAwIG9iago8PAovQXV0aG9yIChhbm9ueW1vdXMpIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEyMDcwMzQ4MTErMDAnMDAnKSAvQ3JlYXRvciAoYW5vbnltb3VzKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEyMDcwMzQ4MTErMDAnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIFwob3BlbnNvdXJjZVwpKSAKICAvU3ViamVjdCAodW5zcGVjaWZpZWQpIC9UaXRsZSAoWWUgU2VvbmdobyB8IFJlc3VtZSBkcmFmdCkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iagoxMCAwIG9iago8PAovQ291bnQgMSAvS2lkcyBbIDMgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxMzAwCj4+CnN0cmVhbQpHYXRVMz8jU0ZmJ1JlPDJcNTAwNDktJk1BNUVxTEclNCxfJTZTWzhvWDFTalEwVSNyVlJNZiRJb3VITy8raW8mUC46LS9vcDBjMzBGM18+ak5cKXNUWWM/UysiOEkzRTJdaldVQ21gR19FWGBnMzZnLj1LJG85YEJjaV8vbUQyXDBzMzFmSCoqbSF0J2EmZF00MTRnVldKOnRrRklII2g+UWxtOWpoZD4+WUdpNDM2XCRaVixnPklhdT0hZWY+Wy9WdSFHMD9QJT9qKCZmbGdLN1hxaT4oZ0dFOzMjbmNHJEwnb21lSSFCdDFNUUIpPUAqLiJKKFM9LzRZOCgxWztbM2ZALWViJVtFXDpJYytvaFVIKUhZZ3JtQFs0MydbdTA9OmEzaSpcUlUqbSk/SVdlaz9ZOFE+cyF0IV8tQjFEOWZ0Uk1iWHIjJ2FdWTJ1UGBDLTpNNmxnZz49cjgxQkcnb2JqMEtfUj1TTVApLkpVN2dgNWYyaTltaltOc21OOTNuQkQ4bVkwYG0tXytZRkVFbE9YPEAhdS8vNWVHJEQ4QWpEMFllVEYqYktYY1tPUlBsIms9aSpMaVYrOGgpbyw/bFg7M2h0Lzs4IU42VCJuOk1PV3FkOyJyWzlfVyEhPlkjLDxmXEwtbmNwZi0nMyE4XF4ldDRsTj8iK3FpUy9jcUhiajpPMTZRakVaWCEidUtpX1RpVUdcP0YpXGZuYC1OcjFsM2p0YHNiX15Hb2FMYioicHQiWmlnRTJXO0tNVW5TRlgwTi03LGRIQmZyKDcxTGlpQWohJUZKJExMTy1KKEBnL0pLRS4jdT5bbFVDQjcwbiVfR25GRV9pYSFMPC1yPl5va003clddUTlNPjlANU8nIXVjXGEjIzBuI0VlYEZiYmhqYHEvWzdRISdXSjg3KDUhdDYmQSRbMEdtZzZjYDZNXF04JjdUYSRWRiMzcmlDUjMqTT9sTFpBPG8rdXNSY1pEMlozIS1VN1dsITo7LnFMPUZkMEIpMDRjJFEmP2YzUWtuOlIwJlNGUVBUOUhhMzU0NkppbVBxZWledXNkO2NVZihKXT9OTV1HNl40LT90WixdMj9LNlI9bTcyUUE3WypOVTIxQTBvb0pPLDpXQE1ALWJAaEhGajxyKj9iK0ZZTzZCMk1PZVw/YUtjc2pEJ01pZjpYVTg/cEpqKlByVlg2T11DRixBNiMwaGFCXk5JVDE5P05GcGcnTVA4bURnaUJiQU9dXmkqaEVaYFJnWEImLiclQmwidW0uSSM2WmhDWjc2ZVFtW2pCX289ZzouOThYYkdEZFVPMDU3X0NKSWpWaylpNzFZNlYpJTgmcmszJWs/O2IsSjklKlxdP0IpTV00dUMoXTpSTWg2OHVOXyhIb1QhQFRkKldzJD02ZmByNXNqYDBzOyhYPUUnXW4jRFZRKD4tcUg7K09DNS5RUGZ0cHE5QD9TLmdiajFFaDRXKnRCc0ciUiI9Tls3bzU2Pyc1TGhaUiZ0akBhb3MpRkE0aTkydSxTS007bCVyLXE/Vmc8M2w7YllfPi4zUnRcMUlbXj4oPDRRLSg9UW0pZy1BcigzLyY2YyNkPVEtKGpNLkJSLUNfPDJuTFA4QzBXLysqam5CPW9QR0NZI1tAME9SKEk1KDo9U1NRbS9uOF9TU1VuNlYkO050QiNOVFJfUy8uP3A/SkxTTFpOV2xoWEBiUiYoXU8hXFlsOURbYjFbYn4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgMTIKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDQgMDAwMDAgbiAKMDAwMDAwMDIxMSAwMDAwMCBuIAowMDAwMDAwNDE2IDAwMDAwIG4gCjAwMDAwMDExNjkgMDAwMDAgbiAKMDAwMDAxNTQxMiAwMDAwMCBuIAowMDAwMDE1NjI4IDAwMDAwIG4gCjAwMDAwMTYzNTMgMDAwMDAgbiAKMDAwMDAxNjQyMiAwMDAwMCBuIAowMDAwMDE2NzAwIDAwMDAwIG4gCjAwMDAwMTY3NjAgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8ZWY3ZGRmMjhlNGFkMmUxYjliY2UxODQwZTUxMmFjZjc+PGVmN2RkZjI4ZTRhZDJlMWI5YmNlMTg0MGU1MTJhY2Y3Pl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA5IDAgUgovUm9vdCA4IDAgUgovU2l6ZSAxMgo+PgpzdGFydHhyZWYKMTgxNTIKJSVFT0YK"};
// 실제 수상 증빙이 준비되면 아래 객체에 날짜/이미지/작품 URL/기여도를 추가하세요.
// 예: "award-1": { date: "2026.00.00", certificateUrl: "https://...", workUrl: "https://...", contribution: {ko: "...", en: "..."} }
const AWARD_EVIDENCE = {};
const AWARD_TIERS = {
  "award-1": ["은상", "Silver", "silver"],
  "award-2": ["입선", "Selected entry", "blue"],
  "award-3": ["특별상", "Special award", "gold"],
  "award-4": ["봉사상", "Volunteer award", "green"],
  "award-5": ["장려상", "Encouragement award", "bronze"],
};
const ResumeButton = () => {
  const {lang} = React.useContext(PortfolioContext);
  const [error, setError] = useState(false);
  const download = async () => {
    setError(false);
    let url;
    try {
      let blob;
      if (RESUME_URLS[lang]) {
        const res = await fetch(RESUME_URLS[lang]);
        if (!res.ok) throw new Error("PDF unavailable");
        blob = await res.blob();
        if (await blob.slice(0,5).text() !== "%PDF-") throw new Error("Not a PDF");
      } else {
        const bytes = Uint8Array.from(atob(RESUME_DRAFT_BASE64[lang]), ch => ch.charCodeAt(0));
        blob = new Blob([bytes], {type:"application/pdf"});
      }
      url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href=url;
      a.download=`Ye_Seongho_Resume_${lang.toUpperCase()}${RESUME_URLS[lang] ? "" : "_Draft"}.pdf`;
      document.body.appendChild(a); a.click(); a.remove();
    } catch { setError(true); }
    finally { if(url) setTimeout(() => URL.revokeObjectURL(url), 30000); }
  };
  return <div className="inline-flex flex-col items-start gap-1">
    <button type="button" onClick={download} className="resume-download inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
      <Download className="w-4 h-4" /> {lang === "en" ? "Download resume PDF" : "이력서 PDF 다운로드"}
    </button>
    {!RESUME_URLS[lang] && <span className="text-xs text-[#94A3B8]">{lang === "en" ? "Portfolio-based draft" : "포트폴리오 기반 초안"}</span>}
    {error && <span role="alert" className="text-xs text-[#CBD5E1]">{lang === "en" ? "Download failed. Please try again." : "다운로드에 실패했습니다. 다시 시도해 주세요."}</span>}
  </div>;
};

const HomeView = ({ onNavigate, onSelectProject, onTriggerFireworks }) => {
  const { lang, t } = React.useContext(PortfolioContext);
  const PROFILE_DATA = localize(BASE_PROFILE_DATA, lang);
  const PROJECTS_DATA = localize(BASE_PROJECTS_DATA, lang);
  const AWARDS_DATA = localize(BASE_AWARDS_DATA, lang);
  const CERTIFICATIONS_DATA = localize(BASE_CERTIFICATIONS_DATA, lang);

  const bentoItems = [
    {
      id: "about",
      title: "About Me",
      subtitle: t("나를 소개합니다"),
      icon: "about",
    },
    {
      id: "projects",
      title: "Projects",
      subtitle: t("개발 프로젝트"),
      icon: "projects",
    },
    {
      id: "research",
      title: "Research",
      subtitle: t("연구 및 논문"),
      icon: "research",
    },
    {
      id: "awards",
      title: "Awards",
      subtitle: t("수상 및 성과"),
      icon: "awards",
    },
    {
      id: "activities",
      title: "Activities",
      subtitle: t("대외활동 및 경험"),
      icon: "activities",
    },
    {
      id: "skills",
      title: "Skills",
      subtitle: t("기술 스택"),
      icon: "skills",
    },
  ];

  const featuredProjects = PROJECTS_DATA.slice(0, 2);

  return (
    <div className="space-y-10 pb-12">
      {/* 상단 히어로 & STATUS 섹션 */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <p className="font-display font-bold text-lg sm:text-xl text-[#E2E8F0] tracking-tight">
              {PROFILE_DATA.heroGreeting}
            </p>
            <h1 className="font-pixel text-3xl sm:text-4xl xl:text-[42px] leading-tight text-white drop-shadow-[0_3px_0_#2563EB]">
              {PROFILE_DATA.heroName}
            </h1>
          </div>

          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed whitespace-pre-line">
            {PROFILE_DATA.heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {PROFILE_DATA.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#131C35]/90 text-[#CBD5E1] border border-[#3B5BDB]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#81D4FF] hover:text-white transition-colors"
              >
                # {tag}
              </span>
            ))}
          </div>
          <ResumeButton />
        </div>

        {/* 중앙 오리지널 치비 일러스트 캐릭터 */}
        <div className="lg:col-span-4 flex justify-center">
          <HeroPixelCharacter
            onCharacterClick={(unlocked) => {
              if (unlocked) onTriggerFireworks();
            }}
          />
        </div>

        {/* 우측 STATUS 카드 */}
        <div className="lg:col-span-3">
          <div className="bento-card p-5 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#2A3C6E]">
              <span className="font-display font-bold text-xs tracking-widest text-[#E2E8F0] uppercase">
                STATUS
              </span>
              <div className="flex items-center gap-1" aria-label={t("체력 하트 3개")}>
                <PixelHeart filled />
                <PixelHeart filled />
                <PixelHeart filled />
              </div>
            </div>

            <dl className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#94A3B8]">{t("학교")}</dt>
                <dd className="font-semibold text-[#F1F5F9]">{PROFILE_DATA.status.school}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#94A3B8]">{t("학년")}</dt>
                <dd className="font-semibold text-[#F1F5F9]">{PROFILE_DATA.status.grade}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#94A3B8]">{t("학점")}</dt>
                <dd className="font-semibold text-[#81D4FF]">{PROFILE_DATA.status.gpa}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#94A3B8]">{t("주전공")}</dt>
                <dd className="font-semibold text-[#F1F5F9]">{PROFILE_DATA.status.major}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#94A3B8]">{t("복수전공")}</dt>
                <dd className="font-semibold text-[#A78BFA]">{PROFILE_DATA.status.doubleMajor}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 중단 Bento Grid 6개 메뉴 카드 */}
      <section aria-label={t("주요 메뉴 바로가기")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {bentoItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="bento-card bento-card-interactive group p-5 sm:p-6 flex items-center gap-4 text-left"
            >
              <div className="shrink-0 w-14 h-14 rounded-xl bg-[#0D152C] border border-[#283B6E] flex items-center justify-center group-hover:border-[#60A5FA] transition-colors">
                <BentoMenuIcon type={item.icon} />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-display font-bold text-lg text-white group-hover:text-[#81D4FF] transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5 truncate">
                  {item.subtitle}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#4D7CFE] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}
        </div>
      </section>

      {/* 수상 및 자격 성과 하이라이트 섹션 (첫 화면에서 수상 실적이 바로 드러나도록 구성) */}
      <section aria-label={t("수상 및 자격 성과 요약")} className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              HONORS &amp; AWARDS
            </h2>
            <span className="hidden sm:inline-block text-xs px-2.5 py-0.5 rounded-full bg-[#162347] text-[#81D4FF] border border-[#3B5BDB]/50">
              {lang === "en" ? `${AWARDS_DATA.length} awards · ${CERTIFICATIONS_DATA.length} credentials` : `수상 ${AWARDS_DATA.length}건 · 자격/역량 ${CERTIFICATIONS_DATA.length}건`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("awards")}
            className="text-xs sm:text-sm font-medium text-[#81D4FF] hover:text-white flex items-center gap-1 transition-colors"
          >
            {t("업적 상세 보기")} <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {AWARDS_DATA.map((award) => (
            <button
              key={award.id}
              type="button"
              onClick={() => onNavigate("awards")}
              className="bento-card bento-card-interactive p-4 text-left flex flex-col justify-between gap-3 group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="w-10 h-10 rounded-lg bg-[#0D152C] border border-[#2B3E75] flex items-center justify-center shrink-0">
                  <AwardPixelIcon type={award.iconType} />
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-display font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                  AWARD
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-[#81D4FF] transition-colors leading-snug">
                  {award.title}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">{award.issuer}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="bento-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-display font-semibold text-[#81D4FF]">
            <Award className="w-4 h-4" />
            <span>CERTIFICATIONS &amp; SW COMPETENCY</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {CERTIFICATIONS_DATA.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onNavigate("awards")}
                className="px-3 py-1 rounded-full text-xs font-medium bg-[#0D152C] text-[#E2E8F0] border border-[#3B5BDB]/50 hover:border-[#81D4FF] hover:text-[#81D4FF] transition-colors"
              >
                {cert.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 하단 Featured Project 영역 (바로가기 사이트 링크 포함) */}
      <section aria-label={t("대표 프로젝트")} className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#81D4FF]" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              FEATURED PROJECTS
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="text-xs sm:text-sm font-medium text-[#81D4FF] hover:text-white flex items-center gap-1 transition-colors"
          >
            {t("전체 프로젝트 보기")} <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="bento-card bento-card-interactive overflow-hidden flex flex-col justify-between group"
            >
              <div
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onSelectProject(project);
                }}
                className="cursor-pointer"
              >
                <div className="h-48 sm:h-52 w-full bg-[#0B1226] border-b border-[#253663] overflow-hidden">
                  <ProjectPixelArtwork
                    variant={project.images[0].variant}
                    imageUrl={project.images[0].imageUrl}
                    alt={project.title}
                  />
                </div>

                <div className="p-5 pb-3 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.category.map((cat) => (
                        <span
                          key={cat}
                          className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#1D3166] text-[#81D4FF] border border-[#4D7CFE]/40"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    {project.awardBadge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/40">
                        {project.awardBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-[#81D4FF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] line-clamp-2 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-xs font-semibold text-[#81D4FF] hover:text-white transition-colors"
                >
                  {t("상세 내용 보기 →")}
                </button>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#4D7CFE]/20 text-[#81D4FF] border border-[#4D7CFE]/50 hover:bg-[#4D7CFE] hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t("사이트 바로가기")}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// 5-2. ABOUT ME VIEW
const AboutView = ({ onNavigate }) => {
  const { lang, t } = React.useContext(PortfolioContext);
  const PROFILE_DATA = localize(BASE_PROFILE_DATA, lang);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-3">
        <BentoMenuIcon type="about" />
        <div>
          <span className="font-display text-xs tracking-widest text-[#81D4FF] uppercase">
            ABOUT ME
          </span>
          <h1 className="font-pixel text-2xl sm:text-3xl text-white mt-1">
            {PROFILE_DATA.about.title}
          </h1>
        </div>
      </div>

      <div className="bento-card p-6 sm:p-8 space-y-4">
        {PROFILE_DATA.about.paragraphs.map((text, index) => (
          <p
            key={index}
            className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed"
          >
            {text}
          </p>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bento-card p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#81D4FF]">
            <GraduationCap className="w-5 h-5" />
            <h2 className="font-display font-bold text-lg text-white">
              Education &amp; Academic Status
            </h2>
          </div>
          <div className="space-y-3 text-sm">
            <div className="p-3.5 rounded-xl bg-[#0D152C] border border-[#23335E] flex justify-between items-center">
              <span className="text-[#94A3B8]">{t("소속 대학")}</span>
              <span className="font-semibold text-white">{PROFILE_DATA.status.school}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D152C] border border-[#23335E] flex justify-between items-center">
              <span className="text-[#94A3B8]">{t("재학 학년")}</span>
              <span className="font-semibold text-white">{PROFILE_DATA.status.grade}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D152C] border border-[#23335E] flex justify-between items-center">
              <span className="text-[#94A3B8]">{t("평점 (GPA)")}</span>
              <span className="font-semibold text-[#81D4FF]">{PROFILE_DATA.status.gpa}</span>
            </div>
          </div>
        </div>

        <div className="bento-card p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#A78BFA]">
            <Layers className="w-5 h-5" />
            <h2 className="font-display font-bold text-lg text-white">
              Double Major Track
            </h2>
          </div>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-[#0D152C] border border-[#2A3D73]">
              <span className="text-xs font-display text-[#81D4FF]">PRIMARY MAJOR</span>
              <p className="font-bold text-base text-white mt-0.5">
                {PROFILE_DATA.status.major}{t("전공")}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">
                {t("소프트웨어 공학, 데이터 처리, AI 시스템 및 백엔드 아키텍처 설계")}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0D152C] border border-[#3B2E73]">
              <span className="text-xs font-display text-[#A78BFA]">DOUBLE MAJOR</span>
              <p className="font-bold text-base text-white mt-0.5">
                {PROFILE_DATA.status.doubleMajor}{t("전공")}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">
                {t("인터랙티브 콘텐츠 구현, 게임 시스템 로직 및 사용자 몰입 경험 연구")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Compass className="w-5 h-5 text-[#81D4FF]" />
          <h2 className="font-display font-bold text-lg text-white">Interests</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROFILE_DATA.about.interests.map((interest) => (
            <div key={interest.title} className="bento-card p-5 space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#1A2B59] text-[#81D4FF] border border-[#4D7CFE]/40">
                {interest.tag}
              </span>
              <h3 className="font-display font-bold text-base text-white">
                {interest.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {interest.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate("skills")}
          className="px-5 py-2.5 rounded-xl bg-[#16254D] hover:bg-[#1E3266] text-[#81D4FF] border border-[#4D7CFE]/60 text-sm font-medium flex items-center gap-2 transition-colors"
        >
          {t("기술 스택 트리 보러가기")} <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// 5-3. PROJECTS LIST VIEW
const ProjectsView = ({ onSelectProject }) => {
  const { lang, t } = React.useContext(PortfolioContext);
  const PROJECTS_DATA = localize(BASE_PROJECTS_DATA, lang);

  const [selectedFilter, setSelectedFilter] = useState("All");
  const filters = ["All", "AI / ML", "Web", "Research", "Game / Design"];

  const filteredProjects =
    selectedFilter === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category.includes(selectedFilter));

  return (
    <div className="space-y-7 pb-12">
      <div className="flex items-center gap-3.5">
        <svg viewBox="0 0 40 28" className="w-12 h-9" shapeRendering="crispEdges">
          <rect x="6" y="4" width="28" height="16" fill="#93C5FD" />
          <rect x="3" y="8" width="34" height="14" fill="#60A5FA" />
          <rect x="3" y="20" width="8" height="5" fill="#3B82F6" />
          <rect x="29" y="20" width="8" height="5" fill="#3B82F6" />
          <rect x="9" y="11" width="2" height="6" fill="#1E293B" />
          <rect x="7" y="13" width="6" height="2" fill="#1E293B" />
          <rect x="27" y="11" width="2" height="2" fill="#1E293B" />
          <rect x="30" y="13" width="2" height="2" fill="#1E293B" />
          <rect x="24" y="13" width="2" height="2" fill="#1E293B" />
          <rect x="27" y="15" width="2" height="2" fill="#1E293B" />
        </svg>
        <div>
          <h1 className="font-pixel text-2xl sm:text-3xl text-white">Projects</h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {t("지금까지 진행한 주요 프로젝트입니다.")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label={t("프로젝트 카테고리 필터")}>
        {filters.map((filter) => {
          const active = selectedFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                active
                  ? "bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] text-white shadow-[0_0_16px_rgba(77,124,254,0.55)] border border-[#93C5FD]"
                  : "bg-[#131C35] text-[#CBD5E1] border border-[#2D3F73] hover:border-[#4D7CFE]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="bento-card p-10 text-center space-y-2">
          <p className="text-base font-medium text-[#E2E8F0]">
            {t("해당 카테고리에 등록된 프로젝트가 준비 중입니다.")}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {t("Research 탭에서 진행 중인 캡스톤 연구 내용을 확인하실 수 있습니다.")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bento-card bento-card-interactive overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") onSelectProject(project);
                  }}
                  className="h-52 sm:h-56 w-full bg-[#0A1022] border-b border-[#253663] overflow-hidden cursor-pointer"
                >
                  <ProjectPixelArtwork
                    variant={project.images[0].variant}
                    imageUrl={project.images[0].imageUrl}
                    alt={project.title}
                  />
                </div>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xs font-semibold text-[#81D4FF]">
                      {project.number}
                    </span>
                    {project.awardBadge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/40">
                        {project.awardBadge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.category.map((cat) => (
                      <span
                        key={cat}
                        className="px-3 py-0.5 rounded-full text-xs font-medium bg-[#1C2F63] text-[#81D4FF] border border-[#4D7CFE]/40"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h2
                    onClick={() => onSelectProject(project)}
                    className="font-display font-bold text-xl text-white group-hover:text-[#81D4FF] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-2 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] bg-[#0D152C] text-[#CBD5E1] border border-[#23335E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#1E2C52] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-xs sm:text-sm font-semibold text-[#81D4FF] hover:text-white transition-colors"
                  >
                    {t("프로젝트 상세 보기 →")}
                  </button>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#4D7CFE] hover:bg-[#3B6AF5] text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {t("바로 접속하기")}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

// 5-4. PROJECT DETAIL VIEW (시안 우측 하단 화면 구조 재현 + 이미지 갤러리 슬라이더)
const ProjectDetailView = ({ project, onBack }) => {
  const { lang, t } = React.useContext(PortfolioContext);
  project = localize(project, lang);

  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  if (!project) return null;

  const images = project.images || [];
  const activeImage = images[currentImgIndex] || images[0];

  const handlePrev = () => {
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-8 pb-14">
      <div className="border-b border-[#1E2B4D] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-[#CBD5E1] hover:text-[#81D4FF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("프로젝트 목록으로")}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="bento-card p-2 sm:p-3 overflow-hidden">
            <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0A1022] border border-[#2B3E75]">
              <ProjectPixelArtwork
                variant={activeImage.variant}
                imageUrl={activeImage.imageUrl}
                alt={activeImage.caption}
              />
            </div>
            <p className="text-center text-xs text-[#94A3B8] mt-2.5 pb-1">
              {activeImage.caption}
            </p>
          </div>

          {images.length > 1 && (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t("이전 이미지")}
                className="w-9 h-9 rounded-full bg-[#131C35] border border-[#344982] flex items-center justify-center text-[#CBD5E1] hover:text-white hover:border-[#81D4FF] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 overflow-x-auto py-1">
                {images.map((img, idx) => {
                  const isSelected = idx === currentImgIndex;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setCurrentImgIndex(idx)}
                      aria-label={lang === "en" ? `Select image ${idx + 1}` : `이미지 ${idx + 1} 선택`}
                      className={`w-24 sm:w-28 h-14 sm:h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                        isSelected
                          ? "border-[#81D4FF] shadow-[0_0_12px_rgba(129,212,255,0.5)] scale-105"
                          : "border-[#253663] opacity-65 hover:opacity-100"
                      }`}
                    >
                      <ProjectPixelArtwork
                        variant={img.variant}
                        imageUrl={img.imageUrl}
                        alt={img.caption}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t("다음 이미지")}
                className="w-9 h-9 rounded-full bg-[#131C35] border border-[#344982] flex items-center justify-center text-[#CBD5E1] hover:text-white hover:border-[#81D4FF] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-3">
            <span className="font-display text-xs font-bold tracking-wider text-[#81D4FF]">
              {project.number}
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
              {project.title}
            </h1>

            <div className="flex flex-wrap gap-2">
              {project.category.map((cat) => (
                <span
                  key={cat}
                  className="px-3.5 py-1 rounded-full text-xs font-medium bg-[#182956] text-[#81D4FF] border border-[#4D7CFE]/50"
                >
                  {cat}
                </span>
              ))}
              {project.awardBadge && (
                <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-400/40">
                  {project.awardBadge}
                </span>
              )}
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed pt-1">
              {project.fullDesc}
            </p>
          </div>

          <div className="bento-card p-5 space-y-3.5 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#81D4FF] shrink-0 mt-0.5" />
              <span className="text-[#94A3B8] w-20 shrink-0">{t("개발 기간")}</span>
              <span className="text-[#F1F5F9] font-medium">{project.period}</span>
            </div>
            <div className="flex items-start gap-3">
              <UserCheck className="w-4 h-4 text-[#81D4FF] shrink-0 mt-0.5" />
              <span className="text-[#94A3B8] w-20 shrink-0">{t("역할")}</span>
              <span className="text-[#F1F5F9] font-medium">{project.role}</span>
            </div>
            <div className="flex items-start gap-3">
              <Wrench className="w-4 h-4 text-[#81D4FF] shrink-0 mt-0.5" />
              <span className="text-[#94A3B8] w-20 shrink-0">{t("기술 스택")}</span>
              <span className="text-[#F1F5F9] font-medium leading-relaxed">
                {project.techStack.join(", ")}
              </span>
            </div>
          </div>

          {project.notice && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 leading-relaxed">
              {project.notice}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] hover:brightness-110 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(77,124,254,0.45)] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                {t("서비스 체험하기")}
              </a>
            ) : (
              <div className="px-4 py-3 rounded-xl bg-[#131C35] border border-[#2B3E75] text-[#94A3B8] text-xs flex items-center justify-center">
                {t("배포 링크 추후 등록 예정")}
              </div>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-[#131C35] hover:bg-[#1B284B] text-white border border-[#3B5BDB]/60 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                {t("GitHub 보기")}
              </a>
            ) : (
              <div
                className="px-4 py-3 rounded-xl bg-[#131C35]/70 border border-[#2A3B6B] text-[#94A3B8] text-xs flex items-center justify-center gap-2"
                title={t("PROJECTS_DATA의 githubUrl 항목에서 주소를 입력할 수 있습니다.")}
              >
                <Github className="w-4 h-4" />
                {t("GitHub 주소 추후 연결")}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        <div className="bento-card p-6 space-y-2.5">
          <h2 className="font-display font-bold text-base text-[#81D4FF]">
            {t("01. 개발 배경 및 목적")}
          </h2>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">{project.background}</p>
        </div>

        <div className="bento-card p-6 space-y-2.5">
          <h2 className="font-display font-bold text-base text-[#81D4FF]">
            {t("02. 핵심 기능")}
          </h2>
          <ul className="space-y-1.5 text-sm text-[#CBD5E1]">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bento-card p-6 space-y-2.5">
          <h2 className="font-display font-bold text-base text-[#A78BFA]">
            {t("03. 문제 해결 과정")}
          </h2>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            {project.troubleshooting}
          </p>
        </div>

        <div className="bento-card p-6 space-y-2.5">
          <h2 className="font-display font-bold text-base text-[#A78BFA]">
            {t("04. 프로젝트를 통해 배운 점")}
          </h2>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">{project.learnings}</p>
        </div>
      </div>
    </div>
  );
};

// 5-5. RESEARCH VIEW (캡스톤 연구 표기 + 다중 연구 확장 가능 구조 + 인터랙티브 시스템 다이어그램)
const ResearchView = () => {
  const { lang, t } = React.useContext(PortfolioContext);
  const RESEARCH_LIST_DATA = localize(BASE_RESEARCH_LIST_DATA, lang);

  const [selectedResearchId, setSelectedResearchId] = useState(RESEARCH_LIST_DATA[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const currentResearch =
    RESEARCH_LIST_DATA.find((item) => item.id === selectedResearchId) ||
    RESEARCH_LIST_DATA[0];

  const handleSelectResearch = (id) => {
    setSelectedResearchId(id);
    setActiveStepIndex(0);
  };

  const stepIcons = [FileText, Search, Bot, ListTodo];
  const currentStep =
    currentResearch.pipelineSteps[activeStepIndex] || currentResearch.pipelineSteps[0];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BentoMenuIcon type="research" />
          <div>
            <span className="font-display text-xs tracking-widest text-[#81D4FF] uppercase">
              CAPSTONE &amp; ACADEMIC RESEARCH
            </span>
            <h1 className="font-pixel text-2xl sm:text-3xl text-white mt-1">
              Research
            </h1>
          </div>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-display font-semibold bg-[#131C35] text-[#81D4FF] border border-[#3B5BDB]/50">
          {lang === "en" ? `${RESEARCH_LIST_DATA.length} research entries` : `총 ${RESEARCH_LIST_DATA.length}건의 연구 아카이브`}
        </span>
      </div>

      {/* 연구가 여러 개로 늘어날 때 선택할 수 있는 연구 스위처 탭 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {RESEARCH_LIST_DATA.map((item, idx) => {
          const isSelected = item.id === currentResearch.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectResearch(item.id)}
              className={`bento-card p-4 text-left transition-all ${
                isSelected
                  ? "border-[#81D4FF] bg-[#162347] shadow-[0_0_18px_rgba(77,124,254,0.3)]"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-display font-bold text-[#81D4FF]">
                  RESEARCH 0{idx + 1} · {item.badge}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#0D152C] text-[#A78BFA] border border-[#A78BFA]/30">
                  {item.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* 선택된 연구 논문/캡스톤 상세 헤더 카드 */}
      <div className="bento-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-display font-semibold bg-[#1B2D63] text-[#81D4FF] border border-[#4D7CFE]/50">
            {currentResearch.badge}
          </span>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#1E1B4B] text-[#C4B5FD] border border-[#8B5CF6]/40">
            {currentResearch.status}
          </span>
        </div>

        <h2 className="font-bold text-xl sm:text-2xl text-white leading-snug">
          {currentResearch.title}
        </h2>

        <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          {currentResearch.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {currentResearch.keywords.map((kw) => (
            <span
              key={kw}
              className="px-3 py-1 rounded-full text-xs font-medium bg-[#0D152C] text-[#A78BFA] border border-[#A78BFA]/40"
            >
              # {kw}
            </span>
          ))}
        </div>
      </div>

      {/* 연구 핵심 내용 3단 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {currentResearch.cards.map((card) => (
          <div key={card.title} className="bento-card p-6 space-y-2.5">
            <h3 className="font-display font-bold text-base text-[#81D4FF]">
              {card.title}
            </h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">{card.content}</p>
          </div>
        ))}
      </div>

      {/* 인터랙티브 시스템 작동 구조 다이어그램 */}
      <div className="bento-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-lg text-white">
              Interactive System Architecture Diagram
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              {t("각 파이프라인 단계를 클릭하면 시스템 내부 동작 방식을 확인할 수 있습니다.")}
            </p>
          </div>
          <span className="text-xs font-display text-[#81D4FF]">
            CLICK STEP TO INSPECT
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {currentResearch.pipelineSteps.map((node, idx) => {
            const IconComp = stepIcons[idx % stepIcons.length];
            const active = activeStepIndex === idx;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 rounded-xl text-left transition-all border ${
                  active
                    ? "bg-[#1A2D63] border-[#81D4FF] shadow-[0_0_20px_rgba(77,124,254,0.4)]"
                    : "bg-[#0D152C] border-[#263766] hover:border-[#4D7CFE]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display text-[11px] font-bold text-[#81D4FF]">
                    {node.step}
                  </span>
                  <IconComp
                    className={`w-4 h-4 ${active ? "text-[#81D4FF]" : "text-[#94A3B8]"}`}
                  />
                </div>
                <p className="font-bold text-sm text-white">{node.title}</p>
                <p className="text-xs text-[#94A3B8] mt-1">{node.short}</p>
              </button>
            );
          })}
        </div>

        <div className="p-5 rounded-xl bg-[#0B1226] border border-[#2C4078] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display font-bold text-sm text-[#81D4FF]">
              {currentStep.step} — {currentStep.title}
            </span>
            <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-[#131C35] text-[#A78BFA] border border-[#3B2E73]">
              {currentStep.tech}
            </span>
          </div>
          <p className="text-sm text-[#E2E8F0] leading-relaxed">
            {currentStep.detail}
          </p>
        </div>
      </div>
    </div>
  );
};

// 5-6. AWARDS VIEW (레트로 업적 시스템 재해석 + 클릭 시 상세 모달/패널)
const AwardsView = () => {
  const {lang} = React.useContext(PortfolioContext);
  const en = lang === "en";
  const awards = localize(BASE_AWARDS_DATA, lang);
  const certs = localize(BASE_CERTIFICATIONS_DATA, lang);
  const all = [...awards, ...certs];
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(all[0].id);
  const [imageError, setImageError] = useState(false);
  const items = filter === "awards" ? awards : filter === "certs" ? certs : all;
  const selected = items.find(i => i.id === selectedId) || items[0];
  const evidence = AWARD_EVIDENCE[selected.id] || {};
  const tier = item => AWARD_TIERS[item.id] || ["인증", "Credential", "blue"];
  const date = item => AWARD_EVIDENCE[item.id]?.date || (/추후|to be|TBD|later|pending|added/i.test(item.date || "") ? "" : item.date);
  useEffect(() => setImageError(false), [selected.id]);
  const select = id => { setSelectedId(id); setImageError(false); };
  return <div className="space-y-7 pb-12 achievement-page">
    <div className="flex items-center gap-3"><BentoMenuIcon type="awards"/><div><span className="font-display text-xs tracking-widest text-[#81D4FF]">ACHIEVEMENT COLLECTION</span><h1 className="font-pixel text-2xl sm:text-3xl text-white mt-2">Awards</h1></div></div>
    <section className="bento-card p-5 sm:p-7 space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap"><div><p className="font-display text-xs tracking-widest text-[#81D4FF]">PLAYER RECORD</p><h2 className="text-xl font-bold text-white mt-1">{en ? "Achievement collection" : "업적 컬렉션"}</h2></div><span className="achievement-unlocked"><CheckCircle2 className="w-4 h-4"/> UNLOCKED {String(all.length).padStart(2,"0")}</span></div>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">{[[all.length,en?"Total":"전체 업적"],[awards.length,en?"Awards":"수상"],[certs.length,en?"Credentials":"자격·역량"]].map(([n,label]) => <div key={label} className="achievement-stat"><span className="font-pixel text-lg sm:text-2xl">{String(n).padStart(2,"0")}</span><span className="text-xs text-[#94A3B8] mt-2">{label}</span></div>)}</div>
      <div className="flex gap-1.5" aria-hidden="true">{all.map(i=><span key={i.id} className="achievement-slot" style={{background: i.type === "AWARD" ? "#527cfa" : "#7b65d6"}}/>)}</div>
      <p className="text-xs text-[#94A3B8]">{en ? "Collected awards and credentials · select a badge to explore its details." : "획득한 수상 및 자격 업적 · 배지를 선택해 상세 기록을 확인하세요."}</p>
    </section>
    <div className="flex flex-wrap gap-2" aria-label={en?"Filter achievements":"업적 분류"}>{[["all",en?"All":"전체",all.length],["awards",en?"Awards":"수상",awards.length],["certs",en?"Credentials":"자격·역량",certs.length]].map(([id,label,count])=><button type="button" key={id} aria-pressed={filter===id} onClick={()=>{setFilter(id);select((id==="awards"?awards:id==="certs"?certs:all)[0].id);}} className="achievement-filter">{label} <span>{count}</span></button>)}</div>
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
      <section className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3" aria-label={en?"Achievement badges":"업적 배지 목록"}>
        {items.map(item=><button type="button" key={item.id} onClick={()=>select(item.id)} aria-pressed={selected.id===item.id} className="bento-card achievement-card p-4 text-left space-y-3">
          <div className="flex items-center justify-between gap-2"><div className={`achievement-icon tier-${tier(item)[2]}`}><AwardPixelIcon type={item.iconType}/></div><div className="text-right"><span className="text-[10px] font-display text-[#81D4FF]">UNLOCKED</span><div className={`achievement-rank tier-${tier(item)[2]}`}>{tier(item)[en?1:0]}</div></div></div>
          <div><h3 className="text-sm sm:text-base font-bold text-white leading-relaxed">{item.title}</h3><p className="text-xs text-[#94A3B8] mt-1">{item.issuer}</p></div>
          <div className="flex items-center justify-between text-xs text-[#94A3B8]"> <span>{date(item) || (en?"View record":"기록 보기")}</span><ChevronRight className="w-4 h-4"/></div>
        </button>)}
      </section>
      <section className="lg:col-span-2 bento-card p-5 sm:p-6 space-y-4 lg:sticky lg:top-24" aria-label={en?"Selected achievement":"선택한 업적 상세"} aria-live="polite">
        <div className="flex items-center gap-3"><div className={`achievement-icon achievement-icon-large tier-${tier(selected)[2]}`}><AwardPixelIcon type={selected.iconType}/></div><div><span className="font-display text-xs text-[#81D4FF]">ACHIEVEMENT UNLOCKED</span><div className={`achievement-rank tier-${tier(selected)[2]}`}>{tier(selected)[en?1:0]}</div></div></div>
        <h2 className="text-xl font-bold text-white">{selected.title}</h2>
        <dl className="space-y-2 text-sm"><div className="flex gap-3 justify-between"><dt className="text-[#94A3B8]">{en?"Issuer":"주최·발급기관"}</dt><dd className="text-right text-white">{selected.issuer}</dd></div>{date(selected)&&<div className="flex justify-between gap-3"><dt className="text-[#94A3B8]">{en?"Date":"일자"}</dt><dd>{date(selected)}</dd></div>}</dl>
        <p className="text-sm text-[#CBD5E1] leading-relaxed">{selected.detail.replace(/\s*\(상세 설명 및 날짜는 추후 수정 가능\)|\s*\(Details and date[^)]*\)/gi, "")}</p>
        {evidence.contribution?.[lang] && <div><h3 className="font-bold text-sm text-white">{en?"My contribution":"나의 기여도"}</h3><p className="text-sm text-[#CBD5E1] mt-1">{evidence.contribution[lang]}</p></div>}
        <div className="achievement-evidence p-4 space-y-3"><h3 className="flex gap-2 items-center text-sm font-bold text-white"><FileText className="w-4 h-4"/>{en?"Evidence archive":"증빙 자료"}</h3>
          {evidence.certificateUrl && !imageError ? <a href={evidence.certificateUrl} target="_blank" rel="noopener noreferrer"><img src={evidence.certificateUrl} alt={en?"Award certificate":"상장 이미지"} onError={()=>setImageError(true)} className="w-full max-h-56 object-contain rounded-lg"/></a> : <p className="text-xs text-[#94A3B8]">{en?"Certificate image not yet available.":"등록된 상장 이미지가 없습니다."}</p>}
          {(evidence.workUrl || (selected.id === "award-3" ? BASE_PROJECTS_DATA.find(p=>p.id==="zaemit-website")?.demoUrl : "")) && <a href={evidence.workUrl || BASE_PROJECTS_DATA.find(p=>p.id==="zaemit-website")?.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#81D4FF] font-semibold">{en?"View submitted work":"출품작 보기"}<ExternalLink className="w-4 h-4"/></a>}
        </div>
      </section>
    </div>
  </div>;
};

// 5-7. ACTIVITIES VIEW (스크롤 기반 순차 타임라인)
const ActivitiesView = () => {
  const { lang, t } = React.useContext(PortfolioContext);
  const ACTIVITIES_DATA = localize(BASE_ACTIVITIES_DATA, lang);

  const [visibleIds, setVisibleIds] = useState({});
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-id");
            if (id) {
              setVisibleIds((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-3">
        <BentoMenuIcon type="activities" />
        <div>
          <span className="font-display text-xs tracking-widest text-[#81D4FF] uppercase">
            EXPERIENCE TIMELINE
          </span>
          <h1 className="font-pixel text-2xl sm:text-3xl text-white mt-1">
            Activities
          </h1>
        </div>
      </div>

      <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#4D7CFE] before:via-[#81D4FF] before:to-[#A78BFA]">
        {ACTIVITIES_DATA.map((act, idx) => {
          const isVisible = visibleIds[act.id] ?? true;
          return (
            <div
              key={act.id}
              ref={(el) => (itemRefs.current[idx] = el)}
              data-id={act.id}
              style={{ transitionDelay: `${idx * 120}ms` }}
              className={`relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span
                className={`absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-sm border-2 ${
                  act.status === "ACTIVE"
                    ? "bg-[#81D4FF] border-white shadow-[0_0_12px_#81D4FF]"
                    : "bg-[#131C35] border-[#4D7CFE]"
                }`}
              />

              <div className="bento-card p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-display font-semibold text-[#81D4FF]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{act.period}</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-display font-semibold ${
                      act.status === "ACTIVE"
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/40"
                        : "bg-[#1A274D] text-[#94A3B8] border border-[#2E427A]"
                    }`}
                  >
                    {act.status}
                  </span>
                </div>

                <div>
                  <h2 className="font-bold text-lg sm:text-xl text-white">
                    {act.title}
                  </h2>
                  <p className="text-xs font-medium text-[#A78BFA] mt-0.5">
                    {act.role}
                  </p>
                </div>

                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {act.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {act.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs bg-[#0D152C] text-[#94A3B8] border border-[#243461]"
                    >
                      # {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 5-8. SKILLS VIEW (게임 스킬트리 구조 + 클릭/호버 시 연관 프로젝트 및 활용 경험 표시)
const SkillsView = () => {
  const { lang, t } = React.useContext(PortfolioContext);
  const SKILLS_DATA = localize(BASE_SKILLS_DATA, lang);

  const [selectedSkill, setSelectedSkill] = useState(
    SKILLS_DATA[0].skills[0]
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-3">
        <BentoMenuIcon type="skills" />
        <div>
          <span className="font-display text-xs tracking-widest text-[#81D4FF] uppercase">
            TECH SKILL TREE
          </span>
          <h1 className="font-pixel text-2xl sm:text-3xl text-white mt-1">
            Skills
          </h1>
        </div>
      </div>

      {selectedSkill && (
        <div className="bento-card p-6 border-[#4D7CFE]/70 bg-gradient-to-r from-[#131C35] to-[#17254B] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-[#4D7CFE]/20 border border-[#4D7CFE]/50 font-display font-bold text-sm text-[#81D4FF]">
                {selectedSkill.name}
              </span>
              <span className="text-xs text-[#94A3B8]">
                {t("기술 노드를 선택하면 활용 경험과 관련 프로젝트를 확인할 수 있습니다.")}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#E2E8F0] leading-relaxed">
            {selectedSkill.experience}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-[#A78BFA]">
              {t("연관 프로젝트 / 경험:")}
            </span>
            {selectedSkill.relatedProjects.map((proj) => (
              <span
                key={proj}
                className="px-3 py-1 rounded-full text-xs bg-[#0D152C] text-[#CBD5E1] border border-[#2C4078]"
              >
                {proj}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILLS_DATA.map((group, gIdx) => (
          <div key={group.category} className="bento-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#22325E] pb-3">
              <div>
                <span className="font-display text-[11px] text-[#81D4FF] uppercase">
                  BRANCH 0{gIdx + 1} · {group.subtitle}
                </span>
                <h2 className="font-display font-bold text-lg text-white">
                  {group.category}
                </h2>
              </div>
              <Code2 className="w-5 h-5 text-[#4D7CFE]" />
            </div>

            <div className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                      isSelected
                        ? "bg-[#1D3570] text-white border border-[#81D4FF] shadow-[0_0_14px_rgba(129,212,255,0.4)] -translate-y-0.5"
                        : "bg-[#0D152C] text-[#CBD5E1] border border-[#283A6E] hover:border-[#4D7CFE]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-xs ${
                        isSelected ? "bg-[#81D4FF]" : "bg-[#4D7CFE]"
                      }`}
                    />
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 5-9. CONTACT VIEW (GitHub, Naver Blog, Email 연동)
const ContactView = () => {
  const { lang, t } = React.useContext(PortfolioContext);
  const PROFILE_DATA = localize(BASE_PROFILE_DATA, lang);

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="bento-card p-8 sm:p-12 text-center space-y-5 relative overflow-hidden">
        <PixelCloud className="absolute top-6 left-6 w-28 opacity-40 pointer-events-none" variant="blue" />
        <PixelCloud className="absolute bottom-6 right-6 w-28 opacity-40 pointer-events-none" variant="dark" />

        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-display font-semibold bg-[#182956] text-[#81D4FF] border border-[#4D7CFE]/50">
          GET IN TOUCH
        </span>

        <h1 className="font-pixel text-xl sm:text-3xl text-white leading-relaxed">
          {PROFILE_DATA.contact.title}
        </h1>

        <p className="max-w-xl mx-auto text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          {PROFILE_DATA.contact.description}
        </p>

        <div className="flex justify-center"><ResumeButton /></div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-4 text-left">
          {/* GitHub */}
          <a
            href={PROFILE_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card bento-card-interactive p-5 flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#0D152C] border border-[#2D4075] flex items-center justify-center group-hover:border-[#81D4FF] shrink-0">
              <Github className="w-6 h-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-display text-[#81D4FF]">GITHUB</span>
              <p className="font-bold text-sm text-white truncate mt-0.5">
                github.com/yeseongho
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#94A3B8] group-hover:text-white shrink-0" />
          </a>

          {/* Naver Blog */}
          <a
            href={PROFILE_DATA.contact.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card bento-card-interactive p-5 flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#0D152C] border border-[#2D4075] flex items-center justify-center group-hover:border-[#34D399] shrink-0">
              <BookOpen className="w-6 h-6 text-[#34D399]" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-display text-[#34D399]">NAVER BLOG</span>
              <p className="font-bold text-sm text-white truncate mt-0.5">
                blog.naver.com/tkdtkddmsdlfndjwlsek
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#94A3B8] group-hover:text-white shrink-0" />
          </a>

          {/* Email */}
          <div className="bento-card p-5 flex items-center justify-between gap-3">
            <a
              href={`mailto:${PROFILE_DATA.contact.email}`}
              className="flex items-center gap-4 min-w-0 flex-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0D152C] border border-[#2D4075] flex items-center justify-center group-hover:border-[#81D4FF] shrink-0">
                <Mail className="w-6 h-6 text-[#81D4FF]" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-display text-[#A78BFA]">EMAIL</span>
                <p className="font-bold text-sm text-white truncate mt-0.5">
                  {PROFILE_DATA.contact.email}
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#182956] hover:bg-[#223975] text-[#81D4FF] border border-[#4D7CFE]/40 shrink-0 transition-colors"
            >
              {copied ? t("복사됨!") : t("복사")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * 6. MAIN APP COMPONENT (전체 상태 및 레이아웃 통합)
 * ============================================================================
 */
export default function App() {
  const [theme, setTheme] = useState(() => readPreference("sh_theme", "dark", ["dark", "light"]));
  const [lang, setLang] = useState(() => readPreference("sh_lang", "ko", ["ko", "en"]));
  const t = value => localize(value, lang);
  useEffect(() => {
    try { localStorage.setItem("sh_theme", theme); localStorage.setItem("sh_lang", lang); } catch {}
    document.documentElement.lang = lang;
    document.documentElement.dataset.shTheme = theme;
    return () => { delete document.documentElement.dataset.shTheme; };
  }, [theme, lang]);
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return !sessionStorage.getItem("sh_portfolio_loaded");
    } catch {
      return true;
    }
  });

  const [activePage, setActivePage] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [showFireworks, setShowFireworks] = useState(false);

  const handleLoadingComplete = () => {
    try {
      sessionStorage.setItem("sh_portfolio_loaded", "true");
    } catch {
      // sessionStorage 접근 제한 환경 무시
    }
    setIsLoading(false);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    if (page !== "project-detail") {
      setSelectedProject(null);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProject = (project) => {
    setSelectedProject(BASE_PROJECTS_DATA.find(item => item.id === project.id) || project);
    setActivePage("project-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <PortfolioContext.Provider value={{lang, t}}>
    <div data-portfolio-theme={theme} className="min-h-screen bg-[#090E20] text-[#F1F5F9] retro-grid-bg flex flex-col selection:bg-[#4D7CFE] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Grotesk:wght@500;600;700&display=swap');
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        .resume-download { background:#315bc9; color:#fff; border:1px solid #7197ff; transition:transform .2s, background .2s; }
        .resume-download:hover { background:#2448ad; transform:translateY(-2px); }
        .achievement-stat { display:flex; flex-direction:column; align-items:center; padding:16px 6px; border:1px solid #314578; background:#101a34; border-radius:14px; color:#81d4ff; }
        .achievement-slot { flex:1; height:7px; border-radius:2px; }
        .achievement-unlocked { display:inline-flex; align-items:center; gap:6px; font-size:11px; font-weight:700; color:#86efac; border:1px solid #26734d; border-radius:999px; padding:7px 12px; }
        .achievement-filter { border:1px solid #314578; border-radius:10px; padding:8px 13px; font-size:13px; color:#cbd5e1; background:#131c35; }
        .achievement-filter[aria-pressed=true] { border-color:#81d4ff; background:#213c77; color:#fff; }
        .achievement-card { transition:transform .18s,border-color .18s; }
        .achievement-card:hover { transform:translateY(-2px); border-color:#81d4ff; }
        .achievement-card[aria-pressed=true] { border-color:#81d4ff; box-shadow:0 0 0 1px #4d7cfe; }
        .achievement-icon { width:48px;height:48px;display:flex;align-items:center;justify-content:center;border:1px solid currentColor;border-radius:12px; background:#101a34; }
        .achievement-icon-large { width:66px;height:66px;flex-shrink:0; }
        .achievement-rank { font-size:11px;font-weight:700;margin-top:3px; }
        .tier-silver { color:#cbd5e1; } .tier-gold { color:#fbbf24; } .tier-bronze { color:#e6a06c; } .tier-green {color:#86efac;} .tier-blue {color:#93c5fd;}
        .achievement-evidence { border:1px dashed #314578; border-radius:12px; }
        [data-portfolio-theme=light] .achievement-stat {background:#edf2fc;border-color:#c3d0ed;color:#315bc9;}
        [data-portfolio-theme=light] .achievement-icon {background:#f1f5ff;}
        [data-portfolio-theme=light] .achievement-filter {background:#edf2fc;border-color:#c3d0ed;color:#475569;}
        [data-portfolio-theme=light] .achievement-filter[aria-pressed=true] {background:#dbe8ff;color:#2349a8;border-color:#527cfa;}
        [data-portfolio-theme=light] .achievement-unlocked {color:#166534;border-color:#86b99a;}
        [data-portfolio-theme=light] .achievement-evidence {border-color:#b7c7e8;}
        [data-portfolio-theme=light] .tier-silver {color:#475569;} [data-portfolio-theme=light] .tier-gold {color:#946300;} [data-portfolio-theme=light] .tier-bronze {color:#a65b2b;} [data-portfolio-theme=light] .tier-green {color:#166534;} [data-portfolio-theme=light] .tier-blue {color:#315bc9;}


        body {
          font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
          background-color: #090E20;
          color: #F1F5F9;
          overflow-x: hidden;
        }

        .font-pixel {
          font-family: 'Press Start 2P', monospace;
        }

        .font-display {
          font-family: 'Space Grotesk', 'Pretendard', sans-serif;
        }

        .retro-grid-bg {
          background-image:
            linear-gradient(to right, rgba(77, 124, 254, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(77, 124, 254, 0.055) 1px, transparent 1px);
          background-size: 22px 22px;
        }

        .bento-card {
          background: linear-gradient(155deg, rgba(22, 33, 64, 0.92) 0%, rgba(15, 23, 46, 0.96) 100%);
          border: 1.5px solid rgba(77, 124, 254, 0.42);
          border-radius: 18px;
          box-shadow:
            inset 0 0 0 1px rgba(167, 139, 250, 0.14),
            0 10px 28px -8px rgba(4, 8, 22, 0.75);
          backdrop-filter: blur(8px);
        }

        .bento-card-interactive {
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.24s ease;
        }

        .bento-card-interactive:hover {
          transform: translateY(-4px);
          border-color: rgba(129, 212, 255, 0.85);
          box-shadow:
            inset 0 0 0 1px rgba(129, 212, 255, 0.3),
            0 14px 32px -6px rgba(77, 124, 254, 0.32);
        }


        html[data-sh-theme="light"] body { background: #ffffff; color: #172554; }
        [data-portfolio-theme="light"] { background-color: #fff; color: #172554; }

        /* Light-mode character: soft blue halo and subtle contact shadow. */
        [data-portfolio-theme="light"] .hero-character-glow {
          background: radial-gradient(ellipse at center, rgba(147,197,253,.18) 0%, rgba(191,219,254,.09) 42%, transparent 72%);
          filter: blur(18px);
        }
        [data-portfolio-theme="light"] .hero-character-art {
          filter: drop-shadow(0 3px 5px rgba(45,67,110,.10));
        }
        [data-portfolio-theme="light"] .hero-ground-shadow {
          fill: #64748b;
          opacity: .20;
          rx: 88px;
          ry: 4px;
        }
        [data-portfolio-theme="light"] .hero-greeting {
          box-shadow: 0 4px 12px rgba(77,124,254,.15);
        }

        [data-portfolio-theme="light"] .bento-card { background: linear-gradient(155deg,#fff,#f1f5ff); border-color:#c3d0ed; box-shadow:0 6px 20px rgba(38,63,116,.10); }
        [data-portfolio-theme="light"] .bento-card-interactive:hover { border-color:#5379d9; box-shadow:0 10px 24px rgba(38,63,116,.16); }
        [data-portfolio-theme="light"] [class*="bg-[#0B1736]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#0D142B]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#172242]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#0B1226]"]:not(.project-artwork):not(.project-artwork *) { background-color: #ffffff; }
        [data-portfolio-theme="light"] [class*="bg-[#16254D]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1B284B]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#2B3A55]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#182956]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#0F172A]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#0B1228]"]:not(.project-artwork):not(.project-artwork *) { background-color: #ffffff; }
        [data-portfolio-theme="light"] [class*="bg-[#162347]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#132247]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1D3166]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#090E20]"]:not(.project-artwork):not(.project-artwork *) { background-color: #ffffff; }
        [data-portfolio-theme="light"] [class*="bg-[#16264F]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1E1B4B]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#0D152C]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#080D1E]"]:not(.project-artwork):not(.project-artwork *) { background-color: #ffffff; }
        [data-portfolio-theme="light"] [class*="bg-[#112047]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#131C35]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1E3266]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1D3570]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#070B1A]"]:not(.project-artwork):not(.project-artwork *) { background-color: #ffffff; }
        [data-portfolio-theme="light"] [class*="bg-[#1B2D63]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#182B59]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1A2D63]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#0A1022]"]:not(.project-artwork):not(.project-artwork *) { background-color: #ffffff; }
        [data-portfolio-theme="light"] [class*="bg-[#223975]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1C2F63]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#18254A]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1A2B59]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="bg-[#1A274D]"]:not(.project-artwork):not(.project-artwork *) { background-color: #edf2fc; }
        [data-portfolio-theme="light"] [class*="text-[#E2E8F0]"]:not(.project-artwork):not(.project-artwork *) { color: #475569; }
        [data-portfolio-theme="light"] [class*="text-[#94A3B8]"]:not(.project-artwork):not(.project-artwork *) { color: #475569; }
        [data-portfolio-theme="light"] [class*="text-[#81D4FF]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#34D399]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#E2B857]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#93C5FD]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#60A5FA]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#CBD5E1]"]:not(.project-artwork):not(.project-artwork *) { color: #475569; }
        [data-portfolio-theme="light"] [class*="text-[#B48A3E]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#4D7CFE]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="text-[#C4B5FD]"]:not(.project-artwork):not(.project-artwork *) { color: #4338a6; }
        [data-portfolio-theme="light"] [class*="text-[#F1F5F9]"]:not(.project-artwork):not(.project-artwork *) { color: #475569; }
        [data-portfolio-theme="light"] [class*="text-[#A78BFA]"]:not(.project-artwork):not(.project-artwork *) { color: #2456b5; }
        [data-portfolio-theme="light"] [class*="border-[#283A6E]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2C4078]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#243461]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#3B2E73]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2B3A55]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#283863]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2A3C6E]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#283B6E]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2D3F73]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#182342]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#344982]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#1E2C52]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2B3E75]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2E427A]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#263766]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2A3B6B]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#23335E]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#22325E]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#253663]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2D4075]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#24335C]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#1E2B4D]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="border-[#2A3D73]"]:not(.project-artwork):not(.project-artwork *) { border-color: #c3d0ed; }
        [data-portfolio-theme="light"] [class*="from-[#1B3B36]"]:not(.project-artwork):not(.project-artwork *) { --tw-gradient-from: #edf2fc; }
        [data-portfolio-theme="light"] [class*="from-[#131C35]"]:not(.project-artwork):not(.project-artwork *) { --tw-gradient-from: #edf2fc; }
        [data-portfolio-theme="light"] [class*="to-[#17254B]"]:not(.project-artwork):not(.project-artwork *) { --tw-gradient-to: #edf2fc; }
        [data-portfolio-theme="light"] [class*="to-[#18264D]"]:not(.project-artwork):not(.project-artwork *) { --tw-gradient-to: #edf2fc; }
        [data-portfolio-theme="light"] [class*="to-[#0E1E2B]"]:not(.project-artwork):not(.project-artwork *) { --tw-gradient-to: #edf2fc; }
        [data-portfolio-theme="light"] [class*="via-[#1A2F42]"]:not(.project-artwork):not(.project-artwork *) { --tw-gradient-via: #edf2fc; }
        [data-portfolio-theme="light"] [class~="text-white"]:not(.project-artwork):not(.project-artwork *):not([class*="bg-[#4D7CFE]"]):not([class*="bg-blue-"]):not([class*="bg-[#3B82F6]"]) { color:#172554; }
        [data-portfolio-theme="light"] [class~="text-amber-300"]:not(.project-artwork):not(.project-artwork *) { color:#92400e; }
        [data-portfolio-theme="light"] [class~="text-emerald-300"]:not(.project-artwork):not(.project-artwork *) { color:#047857; }
        [data-portfolio-theme="light"] [class*="hover:text-white"]:not(.project-artwork):not(.project-artwork *):hover { color:#172554; }

        @keyframes pixelWave {
          0%, 100% {
            transform: translateY(0px);
          }
          30% {
            transform: translateY(-14px);
          }
          60% {
            transform: translateY(0px);
          }
        }

        .animate-pixel-wave {
          animation: pixelWave 1.4s ease-in-out infinite;
        }

        @keyframes walkAcross {
          0% {
            transform: translateX(12vw);
          }
          100% {
            transform: translateX(52vw);
          }
        }

        .animate-walk-across {
          animation: walkAcross 2.4s linear forwards;
        }

        @keyframes walkBob {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        .animate-walk-bob {
          animation: walkBob 0.35s ease-in-out infinite;
        }

        @keyframes heroFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        .animate-hero-float {
          animation: heroFloat 2.8s ease-in-out infinite;
        }

        @keyframes heroBreathe {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-1.5px);
          }
        }

        .animate-hero-breathe {
          animation: heroBreathe 3.2s ease-in-out infinite;
        }

        @keyframes heroBlink {
          0%, 92%, 100% {
            transform: scaleY(1);
          }
          96% {
            transform: scaleY(0.1);
          }
        }

        .animate-hero-blink {
          animation: heroBlink 4.2s infinite;
        }

        @keyframes eatChopsticks {
          0%, 100% {
            transform: rotate(0deg) translate(0px, 0px);
          }
          50% {
            transform: rotate(-14deg) translate(-5px, -10px);
          }
        }

        .animate-eat-chopsticks {
          transform-origin: 140px 140px;
          animation: eatChopsticks 1.35s ease-in-out infinite;
        }

        @keyframes pageFadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-page-fade {
          animation: pageFadeIn 0.28s ease-out forwards;
        }

        @keyframes fireworkParticle {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.4);
          }
          65% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.15);
          }
        }

        .animate-firework-particle {
          opacity: 0;
          animation: fireworkParticle 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fireworkFlash {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.2);
          }
          20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(2.4);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.1);
          }
        }

        .animate-firework-flash {
          opacity: 0;
          animation: fireworkFlash 0.6s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-pixel-wave,
          .animate-walk-across,
          .animate-walk-bob,
          .animate-hero-float,
          .animate-hero-breathe,
          .animate-hero-blink,
          .animate-eat-chopsticks,
          .animate-page-fade,
          .animate-firework-particle,
          .animate-firework-flash {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* 최초 접속 웨이브 로딩 화면 */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* 상단 내비게이션 */}
      <Navbar activePage={activePage} onNavigate={handleNavigate} theme={theme} setTheme={setTheme} setLang={setLang} />

      {/* 장식용 배경 픽셀 구름 */}
      <div className="relative flex-1 overflow-x-clip">
        <PixelCloud
          className="hidden xl:block absolute top-28 -left-6 w-36 opacity-50 pointer-events-none"
          variant="dark"
        />
        <PixelCloud
          className="hidden lg:block absolute top-72 -right-4 w-40 opacity-85 pointer-events-none"
          variant="blue"
        />

        {/* 메인 컨테이너 */}
        <main
          key={lang + activePage + (selectedProject?.id || "")}
          className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 sm:pt-9 animate-page-fade"
        >
          {activePage === "home" && (
            <HomeView
              onNavigate={handleNavigate}
              onSelectProject={handleSelectProject}
              onTriggerFireworks={() => setShowFireworks(true)}
            />
          )}
          {activePage === "about" && <AboutView onNavigate={handleNavigate} />}
          {activePage === "projects" && (
            <ProjectsView onSelectProject={handleSelectProject} />
          )}
          {activePage === "project-detail" && (
            <ProjectDetailView
              project={selectedProject}
              onBack={() => handleNavigate("projects")}
            />
          )}
          {activePage === "research" && <ResearchView />}
          {activePage === "awards" && <AwardsView />}
          {activePage === "activities" && <ActivitiesView />}
          {activePage === "skills" && <SkillsView />}
          {activePage === "contact" && <ContactView />}
        </main>
      </div>

      {/* 하단 푸터 */}
      <footer className="border-t border-[#182342] bg-[#070B1A]/90 py-6 px-4 sm:px-6 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white">SH Portfolio</span>
            <span>·</span>
            <span>Modern Bento Grid &amp; Retro Pixel Art</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={BASE_PROFILE_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#81D4FF] transition-colors"
            >
              GitHub
            </a>
            <a
              href={BASE_PROFILE_DATA.contact.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#34D399] transition-colors"
            >
              Blog
            </a>
            <button
              type="button"
              onClick={() => handleNavigate("contact")}
              className="hover:text-[#81D4FF] transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      {/* 캐릭터 5회 클릭 폭죽 효과 */}
      {showFireworks && (
        <FireworksEffect onComplete={() => setShowFireworks(false)} />
      )}
    </div>
    </PortfolioContext.Provider>
  );
}
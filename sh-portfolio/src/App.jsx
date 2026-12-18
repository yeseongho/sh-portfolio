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
    status: "COMPLETED",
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

const BASE_CAREER_DATA = [
  {
    id: "career-fpt-is",
    period: "2027.01 (1개월)",
    status: "COMPLETED",
    title: "FPT IS 글로벌 인턴십",
    role: "글로벌 IT 인턴",
    location: "베트남 다낭",
    description: "베트남 다낭 FPT IS에서 한 달간 글로벌 IT 인턴십에 참여했습니다.",
    tags: ["Global Internship", "IT", "Vietnam"],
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
  "인턴 및 직장 경력": "Internships & Work Experience",
  "대외활동": "Extracurricular Activities",
  "2027.01 (1개월)": "Jan 2027 (1 month)",
  "FPT IS 글로벌 인턴십": "FPT IS Global Internship",
  "글로벌 IT 인턴": "Global IT Intern",
  "베트남 다낭": "Da Nang, Vietnam",
  "베트남 다낭 FPT IS에서 한 달간 글로벌 IT 인턴십에 참여했습니다.": "Participated in a one-month global IT internship at FPT IS in Da Nang, Vietnam.",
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

// 자체 제작 레트로 치비 캐릭터 이미지 (WebP, 투명 배경, 외부 이미지 서버 불필요)
const SH_MASCOT_FRAMES = {
  "coding": [
    "data:image/webp;base64,UklGRrLUAABXRUJQVlA4WAoAAAAQAAAA3QEAVwIAQUxQSMhjAAAB/yckSPD/eGtEpO5JCtq2YZLwZ72DISImABVAyxdD8a5MtVrWjhsqtLYpkp7n6e7dKGZGxwweHTMzM8dzXOKimDkq8cycKGZm2IGumhKzdM4/1VNzYiL6PwHe8P9XbSv9v9eItU9z6AMcukEaAQNQBAFbsFtRQcFGxVYEFbEVu7ALFFAECRWUEKSV7q7Dyb3mHGO848Zaa84x55prn4+3PhH9nwDftW05kiTbVkGWioTiovgoOosDDDeG4eY2RgEVWbJkyVL1+Izo/wRQGgWZbeuMC/z/FjMtZ1yAM67FnWHpbGtmaAatGdoplj5jXa/nvbMWI43zvZ631nRD0bfOOQzvzV241jrrrrfuOmutMddjqPXOmf/dWO8AYME2ez/3LR/98qlnnP+Py6/895WXX3zu70/94gded/CeGxkAcN6a/8EY5wCzxlPf953zb3qo1Jz9+/992omv2XEeAOvt/1aM8wC2fNHXL39EBzmGcjBUTaKqWt530Rdeul0PcN7878Q5YOHzv/afUlViCDERcX1KKYZIqppu/8WRmwHwtiu0bDkHt+OH/7FKNRZlTNwopVQWQZVv/MYzFgLO/e/DOWD/HzykGvtlTImoGWZiSqFfii49/+jNAW/HT0q28cAeP1iiXJQxpUTUHBMRcQoFqf7no5sA3oxb0fbANic/oKkf0lAi4uZpeCxL1f++Z0PAm/9RGIf5R9+ssR8oDaV28DBiCoXIpW+YD+f+J+EM9voT86oyJaraBh5Fqexr+cfnenjzf33GWOuGW2MAmB7mf/BhLcoUq3E7B5iJiFJR6Iof7wZj/8/OWOe8s6hqrHPeY9dzVPqRElVvycgBikXS+985Be+sNf/nZpy3GHQL1t90m5123XWXHbZYf64BgJffoyHQcM4uFUQkAzNRIkqF6E8XA4Bx3lvzf2bGegeYtfd/08e+cuoZf7viv3fcc+/dt9/wj7N+8pVPvfWkVRqEhnN2GRyQ4RmYBiUGvehFe2+7wAGA9c7+X5jrGaC32eHfu/xR1qEizKyjOfBQIs4uGTOMpFL7D916yWknvm6fxbMBOG//j8s7wO3y5p/dOq3KsSzLUIYQQwihLIqyKGMkbj7HYB6mSElUNSy57lfHHrAOAOfM/105B2x+9Gn3qGosQiRmYaaKTJS4YWFmaRelGMuyDKSqSy/58vMWAcZXFinngT2+fAsrl/0yEREzM1UabECazzUyhbJMqiuv+fwz5oO6Kk/WATt++SHVoh8TERFXrMT5pY3NMAtT2S9Vl539ti2hrsqSdcCWn7xTY79MNLwKj+BGx4yHEnMq+1H1vWu3hrouSA7Y+AM3SZoOlEZwy6VlIiJDeAiPJiJOoUzpg6u2g9pCZB3mH3mVpukyJRrJnSZVmIl4NDEREdOgN0of3bAl1FUJcsBB57P2A43mMWyHjJAaWUMc9Ebp40s3wbr4GIdFX1yhZWRKw3gs2yQjGxkf9lN6/bR5asuOsXja5RrLRMN5XFskrYlxOEijZ/fAquQYi5c9rP3Eg8Rj3BJhlqrNjeJwkL49G6py42COXCl9YhoY69ZIq2KMoZ9Gd6xNU2osFnyxjCUTj39bRvKQ4Q3FOBykJzelLjMWi8/UfiDiCcPMXEFEmolhIb2wE3WJcdj5Ul0ZiDuxRTy6ymADMS6kjw+gLi7GY5+bZVWME4trSAMh9NLXh9JYWBz2vlVWxZiIZgYi2WIIC+nHw6gtKg5PuVWmU0o0sSRrtjCIvx1HbUFxePJt2k9DeAYU+uHvM2ksJhbb3KgFDeWxFhEZE8mdJ8YYwiD0LqWykFis83ctmZiJmxdpQprgwSzSkOSKcTQM6XJqi4hx5ltacjtleC4ZD2FpNF+Mw9A7nKaIWLyUS26XSBYZl4abiG36YnssIBZb3s6xdSJjwd0S2/TofG3xMGbqd1pQW3h8pBIzC3dBGMbTqYuHxZGyKjG1hdvCGYSZpQJ3QmxHn+yIhcNgm7vLkqg9zCNERklLqg5hHsY8RnGQHmgqi4ax9lRdldrFdUREKnFzPKri+IS2v3AcdckwHk9dUYZxkQEZyjKZQj+8s6lVubDAzhdrmRIRj0VlZhnZnLRLpJEY2oV0C8XCWCz8wEMaiIg4q7BIHs5SdYg0yh0Sw3Dw54HUZcIA+16sEpizyMhxaJ5ztmG06GqEfnppg6qyQBiLtz6hZWLirDOntpcuZ65AWINPJC45+wxltLIYwiB+tHlVOVmcAgzwSQ2JG+MO4vEajVYhDNI5zFEYrel9VkLi5mRm9Px8Y1mwsF/SMnGDMtOQqswsUi3RkqcYP16CgFODNb0vST9yg1K1Y8iuNbwSFfoJjBmiY04H1vS+IqtiyieVuVPYuEX3lXrBAmPGSpCx6dAY82VdVaZ8UpknBXtkaSimZfvAjhWgTIvGmhN1OqREAzIWnso5WUcxE1OpR5nxknGnA2PxMS4DEQ/IYA2pmceWOIiZg34CfqymSePwQQmRiYhHySipz7UdwxHsTkEhiWsmvm5n+P8TMA7HpJiIRw5rsJpRrncgZHHtqFdvA/d/AQ7PXU6ReBy8I7I4Awe9dDHs6p/FZjdJSRVkXLQjMkzLWupZa1jbRdqljJ31Gy14LFzleXCpXzXOdBFd2uEY6ieqII1zPm3I5BTOnMp0FGz3KOJidh6HXe5PZRWpyUNHcU1b3GTlXBTDI0+F6xyEpTqvtfP+pNMpG4/MRHt2QH29YiO4DpKu7HCcroyJiHhQanJlEeEJY2nOTjSt37LOdIyiHclhv8dCMcCNcQafEZXhtfAdg9CRrF3rIp1OiUZIIxl7cAelpAGO9MDu8B3TmY3DJ7VPiYiHyiRyB6WEJQ8zS9BL1jFmtcxhz0dSJOKRk8k2RopIHeZSv2Lcapmd9WvtUwVpmTdAKRmQ0TUoFc+GWw2zeN7KmCpIbZ4B0AQHPW+BMatdxi44V0si4vGw0a5EKnCiI2BXuzzeQmXiEZKTO4LrMUCdjFw16pVrwXSZXcSaja6Tkoh4IgDHwClcPdLrYbuskzp8RAsiHi5tkxYTTXMbHQQ9f64xq1UWm/1HylEyGeAUjuCalFY9G261yuMoKYmJmpAGpMWUMKTag9TgUr9ljVmNMmbNf2pJRDwW0mKK6MxhR4nv2wqrUx6H9WMiHtmUDI4DiRsc2RcHfSfs6pOx9mdaMFNDddtHrcxuol48z5jJZW4sdrmPIxG3SirwZNBeKK08GG5yZdfhPVoyccukZTwMLvWrsGY1ydj5Z2nJVTPxJIAtniW1olyzAexqksPuD3OkhpgzSKuowLUDZuYsIlKNyviC1SaP90hJ3AgPryUyRJonfYIS3OLIfB4tVXm0cN2+fnl1yZjZZ2nBVaU+jx4Lts5oRqpyg0H+vRBmtchhl7sojI9k5DriwAJW4iYpxWVPhVtNOjIUqUOI0I97R0hLqOCj4VeLbO8H2qcq0i6ZKNuHSXv0+7CrQw6bXcklj0neG5MBqcoNlXrxPNjVogOXxdgSaSXTNK9tiVTjpoLctdNqkcd7pCBmliaZWVhaGiLRYFfVG0tx+hC41R9jp36gfW5KhKW1ER4O9fXIyWRmLNa6REtqrsUzdnkD0lihJ8BOHiWzDlveKaFD2FyBRrgF3zPGrAbt/3gK3Bk0QCMijZ0xB5MHBHPi8YrpEAe4E+yANoY2Uuola00gJbMO76YiEXWGm6AEdCJNBL158WrRidpPPLwDyNJi0IhkogF+YBvYiZNfh1O1T0SrYZEe23n1x2D2udpPxCOFeSyYiaR6vS+RfGnp7nCrOxbrXqRlIholY8Y+JnQAFJFMKable6wObfZvLakKjwW3CqVmAQqJ1KHBFNOy3VeHtr9BQjVpP4/OchwoKzOAFEsNzfDErqtDT7qRx4yb9hhmpHE9gwZTivToTjMvMxbSZQYP8Mo8gcNSSiXds92My2AMdvhvNZ5BgOqMjvi/m8POmMwwYwDTsm1v0BrcNh4ji7FkA3LpIpgZ06DBGDpseqWWNQZbxI0HvLhewMA1pgzPKfTchbCTSNeYsbRm4V+7DWaZyG6V1n7csxMps878RvsZuDXczg37E4jABKpwrb5+DM6s9nh8WftpbHjMVMBDaKAIr1s9OobLlLptmKZayTnxIlyDUoyP7geLyamLaG4cnvl4LKl1PIZZwzQTrMJci+sOUKnXbDBRFhdQl6EZWHS19hNRq3gst5jhPIuw61yP6w/09VfGmAkksoRZMHbqZzqdElENboLHtZTRmIWYG2IiKuRoOEwiQRFEZPJ7HEn9RC3iLnLFW4h87/awk8ZFRBYVyaDDdrdTwRNOT4IFHl6Js1Kpl6wBM1FEFFHBRRBc00xjcOZz2qf28BhvshbrEa7YDFGQmzecHKLioigCoqhrXgsdNrtGytbwWG/yLJiHcPURnCs9tAPspEBxHHRMRBUlgxZf1skANEHdISJZUiyW7wc3KUQZWxoFRcWJZ8zs32poC49/DSL0IDkoFcVhE0RQZQwcB1SRiW+x2dUSiWu3SGTcoIr1pImU+umICYLLRxQRFCeew1PuocnBQXYzze+cHIAiKKIsqqKSgZdOh8STwkQchwg4M1yHuRn9wOQQQRBQcTFQMujxXi0pA2fg3CIsOVokGCKggKuVhmaivn5ociwuK3U8D5/VIgvX4twy2JprdEgp9fXYSbOKIhk0znxX+3kaFRkllTSk2sT6kh5Bqc/vmAHk0Bg7+1da8LiZ5R04HhBmaU1K/XDEhBMxB9YsPFNLaltFqRtwfojFGMjQ1lAqp182uQREyaLFen+RojMsBWS5O4MDUiyXP3tyjUsurdngwgHqCJfYwDDC3GJcYGlfenjXiSaYC2zwVy6IuJvYxwBkbiZ7ptIyKuWGRbCrRWbRBTOB6D6aKPSs2TCrQ8asc7YURDQm3AyZOSymSIRd0pq+ftFYTHLJpDFmwWnaQZRyH5W4rVTQGzHRBLNgjLW9U8eKmfOxySx300WKS54y2bJpjPH4ivbHa7TKXNBdrglup41SrtpgdamH46Sbktdc4S6o0O/BmNUfA2M8XrmyTJ1ATCuII0f72SltC/G18FgNNsY4PPO+lIg7hhJhHLGHXAdSsSVRblkMuxpkADhsdrVEpg6QgsaJDAEEkQyyBTA8SpoJ+jVYrCYbO/VbLYkn5AIZ8QXTEodJM5SmnwK3ugSPD8nEMAo3FvQ3U8asRu2/lCNNGKZ7iJGeULEBStOHwGG12WLR5Rp4vG2Krgr9tTNm9QnOfX6sZGQRLoQD5EbMcmu2RA/uDIvVKRy6gmhsZCRFrQYxe6BSj4bF6rTBGudpGBfpPJhMVzyh0F/Otma1Cg7HUKRxEJaRlFVZnLD3GJEsQW/cBA6rW1veJqF9UvmhcM6UVjwDDqvb1p6sBVPLZDw4g0Yo9o+Gx2q3w/a3c+CJsF4EJqxvklpEQS+Za5xZ7YLDO1KZiMaGcy0DSvYOrktEhf7YWrs6Zuf/XgsmpvZIZb6FnWWIUirLN8AZrIY7POkWLYnGg7vAoygU0r3bwsKshsHjhctTYKJ2SFUeb+MHQS6pRYX+dsoYrJYbj3dRCjzJPIm5Hakvr4ODWS2DseZdSzkSEzUnI3nsTTyoaj5OJf9nQ1isrhuL5z9IgYjbwuNvagfMuYj6+gk4s9oG08Px2iciakqGckfZWUy3b2osVuO92eUhikREk8G74VI/AovVeWPdd3WaiYhWRxLftJlbvYPDXo/E2BLuLO2D60b9Mlxv9Q4OX9Z+G1h4RsOZKD3wiTnwq3tb35pCSkSNdOfdcBL94w7ordbB4hgtEq0WcH2Khd5xKHqrdcau8Sftp8lgfgMsIpyDqK9LXgK/OgePvR/WssO0AKU1KTcRFbT02fCrc8bjfUsDcVer9lKcmLiUe3aGW42Dm1rnDxrqSFUWkTGyZmPMRNzXv61t7eqbdVMnrohUTXJ2m50xM/X1eKzG9fD2pIkrS94x8QzbSemRXeBW1xyesYQiV5YJ5MxgJ0yFfhvWrJ45LL5GA1eVBjM5vAk9JtIje8KtlhlvvqoFzxgMLzg+hanUz8Ca1TGH/ZfFNG5QiWuGuwwewkGuXh+rY8bO/YP2eaxA+7AAx8ZwCOyYuGhX8zi8KIjGDAGzOMmIDZR6wlgY570FAOu8NzMwa+adI31undS6Cp5ld0H/Og+mbc4ZALPWWm+9tecAgHUzLoeXFf1IrZEhMpjJDBOxbgrnRr5/Z7h2eQvM2fOVHz71/EsuueAXJ739wPUAb2ZWxsz+g06nFlVOuCZYnH0cTGV8LXybrIfd9eN/fkB09LIrT94VsDMqh/2eCKGOtHiBiyuensBeGWyA+/p5WNMeB+z13QdUJZZlGIyRVR/45JpwM6sTdDol4qrS6u44QvJRob+0aI3xmP+xR1TKMibikSmWomdvBTdzMljzEi1ojOyNYjI6X6kXrtkej41OV+kHImaiEcwUC/331nAzJofdHk4hUTVul2s2ZQFpjoNcuwlsSyw2Pl/7gQa5JhV66WK4mZLHW2ORiDhnBmYeA/rxIIp057ZtsWbNP2o/ETNzLeZCT5vt7Izp61oQceY6PNgKjQEtGD2HKKb7dmiJcf4r2idm4qxU6rFwMyNj3BlaMlELOJ8ZHgQxZ65uk2whPrBjSyxe3C8ScXURkWGc+N6tjJkRWax/uQaaQSyfwnmpTRZr/kMKaoCDfgpuRuSw3c0aiTh7O8xQQxykYmqKtILu3q4dDq+L01RHho5IcsMia2dGez0gjXCV4c2YZsen8I2btcKYOX/SaSLOIcMoloej552ZAR24jBI3UT+PmqG25ppU5Qb0ikUwLXB4+rIyNsNBv77ebADezHheWAaiDkjuzYtUkIrcIBV6/oKWfEKnU2om8eOXnnHyQXNg7czG4/AUUwXpGB3YPDNL9Sa40F/bNhgz9zztU61B4YokqrrsnBdY+BmNw8so1JBu0RuQFlGhX4JtgcXiW7VMlKM6xVBG7X9rPbiZzWGhiogId403ULsJLuRoeDTvsdNDKTTHLJyKUv+2BdyM5oAlFEdIG2QcHwTRsmfBtcDhKY/H2AZmotTXyxfDzmT2uI/DCG5MZsr5ot6yCWwrnr4kRiJuBdEq/c2UNTMWi+1ulkBEQ5hFJJvMgJl5iIhkCvp7b0xzZsru+XAKxC2kodP6TtgZzPqXaVmF88kMibmh98GicWeBre+TQNQC5oGY7t3a2BmL8Wdof3WJ+vs2Zy3c7h86Z1WKxO0kIurrpzFjgccp1URE8siMSSoyy/BRSS9fC6YhB+x76oOqKVGbSr5uQ9iZy9Fc1BGW1QuRYaV+AbYhh/W/uFSpKJmIWxTL8EK4mUoP+z+RYjXOOzNqcoBS8QI4NGk89vyXpjIRt5qI+vpZ2JmKw8Y3aRglg10HVIFmgl65NmwjDs+6S0sSbjkRlfqH2TAzFGNn/UYLHiJDWbLwasGn4NCkxVPu00KEZXQWEZE6TBT0b2vPXDzeoQVVkq5zDxDolZn4oZ1gm3Bm0aXaF2bmUZJBhme4dL0ZCxz2fJjigDTD3cFdBf2StaYRnKDTxDVEckk1pqD/XHfmYszUb7Woxtk7gnES156YI9+xHRwadNjp3lQOSM1cIlLjL/NnLvB4fShSJcnGnUDwboIeC28aMR/TfsohubgylXqqncFYLLqSy0rc6JgRz2B8GDML12FmDnrhAmvRoMVaf9c+tUgqcakfgMPM1eFYLarwpKAnzpV4yT7wpgmHbe/mslVSJaVVB89orNn8Ro7SEh4rlhviIVyDmTlFfid6thGPA5aFmLJIC0q9Yl3YGQycOU5LZuGO4waEMzAzU6nfdM4aNPOqohzG4/BhOMxosPgaTTKMJwhJdsA8ipmZov5yHiya9XhzKFogeYJet4GxMxo4vD1FFmbhFo4PqStePJqrDvBQKvUXa8Ch4R7eVJYpD1eVmiMo9g+Hw8zWmnUu0SjcShlbSih2wkOp0F8ugEXTHi+eLhNl4Op5qNBvwJoZDhxelRK3UsaWKqdX42EU9E/rwKIFuz3IMY1DoRetZyxmusbO/aMGEWlCxpv8toSFhwY9d304NG+x5oVaUCXOmSNFvWY7WIylcXaCwGHvRyk1wzyjGklB/7YhLNro8XHtD2MWEW5FiqLnbgePsTQATEaMw5s5USMi3Em0wMM4Y0p60SZwaKXDbvdTIKaB7JVYOEXRJZ9YAIuxNNj4xU+zmA0Yj89oyc2MeWOcn6LqzzaERTuNxUnaJ+J2EBGL6vTp+wIWY2mw8/WxOGG+ygecn/UDLSifjH8adEVR9K5jZsGjrdZsdJmuImqEhzGrqsbbvnughTMYS2PsN3W5PL4TdT7g7fw/aKAJBB1RYp3+0ZPQc6Y1sHjaPVoSNccsF37r88c+dzFgHcbUYtf7qCj4TOYyAm/WO01DbIDHTU2DXihFUu2fdSgw5YwxrYHDs+/RMlETPJDk1k0x6L3BuBpzshZU6LNNkxPTw7wviQTKU1t4eKXFNQ7ikTQ0pRhZVR/+8TNnwTljjEGLLfb8h3JIRES5WJijvg9T3jlrMLYO29zJkSL/sg91TowzeMtDGhIzUVOjj7EPri46mO48693bAMYbA2PQaou1P3mfKsUUY4yJcjAHPXe+MRhvi09qySnFdDtNRgBYi6f8U0Okoa2AU7QZkhjKVU/cf925P3j/c7Y2gHUG4+iAHT9yyWOlDmXKkfjeHeEw3hab38aRiEL6cEuqrMD0sP4PE5UzrSSPv3SPvXbZZqOFswDAeoNxNR5YY683fPGMv19+1X+WEdVLUV4HjzF3+KAWREQptMfQ5AXwmHrPYxoDDTYQI4scZitBv4GR1jlrMM7WAYCZs3DdHa7SWIuiHg+HMbdm0bVcDtAg3d1UuYE12PecpCEQJcpDnKJqIn4OSe7Z2UxZa40x6EBjnTWwOHA6Ug2iUr/vrBkz43GcTqchw9FPu1jlBsZh9usvTioxphyUQlQ9/yJNw+AYW/kceuhY4/x3teSaMepP5xuL8TY97P1QCDS8TTcylx0Yb7Hmq37/gCrHmCpRiiGI8qVvWWOrWzU64hj1PB6MctPm1pmO8XjK45SIRhAzB9ZT5huLsTaYwhZXaD+NGn2+o1V+jO0Z+J3ff8GjqkoxxhSHk6o+/qc3rY1ZeG6fPiccZA9J34UeOtba3q+0YCKmkSno0vc6YzHWxnpsfZn206gwTHcxZ36Msd4Cc5/6/rPvS1oxPX79L9+7zzyYKT8LJ+jrPeEgO4j6z7Wt6Rjj8PrpMhExDY8l68XPhHUYY+McgEOv1VUp0lAOsW37F1A1mYEZah2AOdsddPTnfvj7c/7y59O/8+GX7rGhB2zPWuP8nLP/9ppxnCclnj4UHh1r8dTbY0mjYyl6/0cXwhtjxsY6A8w9+JcruJ9SGsKDbfj3ipqmyguGANZ5DDXeO4NB4521xhjjsNmv/vZtxk0xMwX9AnqmYxy2/ndcGSMlohRDEH3wazsCzmBcjQXgd33P31dpLNMIHt6G9PT+UNfmpKox1lqDQWOttQajPX7267+93hOOUcBzmUv92zrWoWMtPlg+VpQhpVCWrHrPF3YCnMHYGoOpXd5z5gOqsUw0yFVDO0x/3bUz2JijkcYgY+8HP/83XjPOOZuj3rM7HLrW4ejpJcunyzKK6qN/ecdmgLUYW2Ose8EZ97FqjDSyUgxhMEq/3LnPPFT5ymt++oNf/P/r896I+q+AR+das94P7n1k2coVj1z7s3fvPQcwDuNrjMdT7tGyX0YayfWHg5j+fPr0jbBT4Ic//cEv//b6fI+4pahfQM90D4D5z3rZy1/+nN3WtwCswVibHo7Ux/oxpRFcO4QQhv2Q2tcPoOoUMM5+XeMo5grMEyLqhetYiy42GO2swZgbh91u0FBEaoIplcW0/tSamQWsnf0zLakaCw+dCKQP7gKPbjZ2qDEYe2NgsNXn7tZUJM43GJbrGc6YmQUs1vyVBqrAwiPbw+PAgyKU0pvRw0zYAjt99WGNgYgz0NBQkq56LRxmmh5rnKohDaveBh7ZMq5IUU/23syIYB2wz09XaRkpAzOnslR98BeHwJgZBxzmfU/LOIEo6A971mKGbJyDfeFlmgLXIkpl0nTtB3c0sJiJOjP3q5oi0WTg0VTobxdYhxmTsd5h/ROXa2CqRlSKLv/9K9cCjDdmJgJr3QlKBVEN5hrcBI9FCvqrhXCYQRsYDzz/Zg1EFYhj0rs+/3QPOGcxU3UWRy/VIlENqcqD3ZJK/cl8eMyoDYzz2PFqDUwjiAKv+vwWAJwFYGYqsA4HXq4hNMTMmaTVPEiSgn53rvEwM6pB47HnPRRpdOQHXwUYazDDNQ6LvrIylUwVZDRX7wYOKXzCwWFG3sO7uZ/SkBTSkhfDGcyEPfC6B7TgWizcPVTIE2+EcTAzMms2uIrLmFJKFEv5GJzBzNg4HHCblrWkiwp98PlwFjN1h09IPw0t9a8LrcXM2NjeHOxxpaY6XLsLCr35qfAWzRtjvfODzlozo9jzoTIOxLTiUHjMgI3z3mLwKZdKHMED3Apmbg9LKvSy7eHQuPE9h8rGOzNTMGbeuVKkFGOpv/QeM17jvQUwZ5O9Xvu5P1/9EFOLZBwC6a8Xw6Np5wD4tbfc44DnHf6yw5+77w4beMA4OzOAxQdlOsVU0sN7oTfTcT0D+N1ec8Ifrn2CVVV5tLSK20KFLjtuNhyaNd4Ci5//gR+ef+uSldMhxv6K+//5g6P3mQ14NyNweOqjIcTY1y/YKTOTMdb3gIX7ff68e4KqxhBSog5jiVEvexaMRaPGGfR2/8zlS1VVUijLEGNiUb7v7HduDngzA7BYcJ4WMfBt2xs/k3FTFtjlPRc+oSqhLMqYiCu3QirwEGbmYVxfOEVd9cX14CyatD1g3sHfvVs1Fv1+UYZQxhBCWfaLpHzTCdvD+MkHi0/LqlCk96OHmYvpGaxx2E/uVqUQYiImHimVW8Qs3CwFlb8dCjiDBo0H1n7D2Ss0FWWMaSglGppiGURvefd89MykMz28dHrlKrp6A2PNjKXnse6RF5eqKURiJiIeLnXrSO1qmWlkmfSmoxbCWjRpHRYfcwUph5CI0oiqKRbMf30GjJtw8Njp0VVL9T3wZqZiepj92ktVKSbiypKxKRFphiillIjKoCu+vBiwaNQCR1ynSiFRXR5NKZT6xMfmw080Y6z1nynoVwudxQzVeexyFmuMxHW7hohSjKFfaDz/IMAbNGrN7K+KxkjMXIkrE1HsR/3tBvCTzVj0nv/KhbAwZkbSgzviPk0lcf0cUknyNpRCMV1ocfERa8I6NOsw/6eaAvFwIuKcRJTKaT17feMmlxkOwGBmaqaw9imsZeKMkreCtI449VcFfeysN6wDeDTsMOfHWhI3PUBxWn+3hjGTzjuDmantYb9LNJacdTwkDw2kohC+/ZvPXAD0HBr2WPd3WhA3T4NpWk+y1kw0zFytxVGPaZG4RS3MwimWQTT++yM7WZieM6Yhhw3P1n5iao6ZmCiU/efBTgoz3A71zrpBO2NxZu5JRP1E1CUitSiFKKqPnveGDQHbs8YYNOuw3l90mqgdzERU6MVrGds2U9MOukHvve/1fPWe73nvfc977521A6hre97ORDzW/oWGIhFxt0gNSqx6z58/tO8agPPWDDZjzTpnaT8lIm4pEff5LXB5jLHO+aG9nu953xvqhzvnnbXWGoP22t7suQvWXHvdRYs33WLb7bbfYccnPWmHbTeyAJybcTis8wftByLivDJOIiKjktz38cOesjbgprwZ2Yi1/mfaTykRt4dK/ecasPWsc84gv7HO96Zmz549Z87cuQvWXGvd9TfadMttdth17/0Oes4LDnvJS1/xyle99g1veutR73j3e99/3Ec++olPn/Tlb3z31N+c+ac/n/fXv190yRVXXX/TLbfeetutt95842W//cIrFwO9GYbHpudrPxFx9jEaOop46Tf3ANac3/N2BJq0zp2s04mIWhVD/8VwNYyzAMxam+/85L2f+rSn7/eMZ7/ola97wxFHHv2uYz/44Y9/8vgTTvryKT/4ya9+f8YfzvzT2edcdOU11//3pltuve3Ou+976LElS5ctX75ixcpV/TKRiGgby5tO3AbezCQstrhUy0QNyJjy4IDIMGbRFafsjKk5bgSaNB4fkiISEXGbqK+nwJpK1gKLDn3/98+74YEnli1fsXLVqn4ZU0rEIto4CxNTGhlDiCGEMhRlWRRlGUIZRscYhpZlVL39zR5m5uCw6J9aMnFlGT5ExjYLlaR3H7ceZrsBNOvwmhAit4uJKOgl66KK9fD7feWq5VpRmIkoDY+DKcUYYwghxhBiDDGGEEOMMSUiojSUiCglqsq5KcWg+rV51swUjJ17hgauKq3nXFxJRnEqRS/YC1PWGDRrsfsDHJi43USU+JHd4EY5iz1/9LgqhTLGmEZTTR4u3F4ibjhG/TScmSE4nKQlV5VOGwxB730leq4hY+f8UUtuPRFRDIdWsJj1nvuUi5C4jW1qYeQn9jBuZuDxkjJRFenOGlKFqS+r3gnvmrE4gkoaj1JeO8pi7R+IFIGIqCkREe7UoCfCzwgcdr5HI1eUrpGqFZhDjMfB2yaM2fgmjTyORIUeNcJiwc+0jEzExM3KyC6JcuE8MxMwbv75WnI3SS2pQBRK+qhxpgGL47XkMSn1DcOMc1/UIhI1JhU7Re9aDDMDcPi4FkQVZPyZmbPJKGYORfoQnM3msM2dHMeDKaYXDPN4TQyJeaBJqdkdpEu2gp00ZsAMt9Yaa3p46pIUKkgXNiMViELBx6JnclmcpCWPaeIHdhnisOPtGrgpqd0dSZZOEGOd871B77x31gAGg9YuuFCLNEq6RlgyjmCiGIq3oGfyWGx1O8dxKfXPc40BjPPf1pKzyyCz5OwMfXTzSWCsdd4ZVDeuNzU1NWv27Nmz57jjtCQibgt3CDFxDE+8ED2T6QQtOas0RUxUyjFwADye9UgKlEmGs3RY1OvWgek2Y53F0NnrLt5q5/2f99I3vfMjJ37lu6f++o9/Pufc8y644PwLzvvjEk7EI6U7uAkZxszEJd+/H6ZyeOx0X4yUQQabkr5euf6AcbN/owVlkuEsnUXMQb/nLDrcOG8B2EV7vPDok379t2vueHT5qiKy1hfi0dKRzckoJg56y65wNYwxxuKrOk2cSxrhVOqKF8LBwONZj8dInFNGMzPnEGYRFhGW8WFKSV4D313WGWBq8aGfPO1f9xU6nFMMg2XNxCOlM2twM8xS6D8XGVfBmIHZZuf7U2xARLJRZH3odXAGxrje93U6tYBzVB0foqD/3czYrrIesDu/5Zc3L1NVCUVRhhgjETcqE0SqMBf6GTgzCjDGTTl8UPvEo2VwQKrmSrr0p0+GszCmh90fSAU1wy0YHAsiKvUb8Ohm64CFh516N6umsgwxEXELpUtblviRfWArGOOBzd51G8U0SjLniXLTcw28NWbgg9KPqQtkPBL3D+ko64At3vX3vnIoYqLhE6YqM3MWqcRBfzqriu1h3Q/coBKJRkiLJOjxmNUzg9bMvUCnUx4ZziJtkbEIesUaxnSRAzb5yM2ioUjMNJxnHlKJaMUz4UYYj53+ItoPaSw4phfanhnqceDSGBM1ISIsLZExSFE/CY/uNQ7zj7pOuSgSMzGPaGU38dDGuNRfT1kzzGPv63W6SFRBqjMzD+OhwrFSkH+vb9ywHr6g/dQC6QIZWifysn3guscC+1/I0i+JiLjlncQjG0tx2SFwQxx2+q+uSikR5eC8SsRMRMQUSj0C3tgBZzb8txa5uMpgK4ayZJHKlYKePc+aznHGv3+pFoEGeWYjIhW41J/3hli78BydppSIiEc2le5RDoGIUiyTnjLlnB3Sw/PKEBIR5x0l0qqhLfoweuhaj7mnaCpo5AyCOc/gMEqPHwAHwOMD3E+Jho7gRoL+c5cflKoUIqku++w8681wb7+h/Ui5hMdosIrUHpXkkT3gusZj4c+0SDyCJx9X4lwiAxz0l7OdtVPY8z4uaShXbCLy4wdgzmE/ubVQpTt//kwYa4Y7s9F/pUhEnLtCVm6RZKOgf4BFx3osOksL4kHiMew4Zs4mA5RWPQdze2bWL7XknCOkDsUU3gZvgO2e/8Y3v3gnwFsMQw9vCDFQA5yPmZvjNhC9Bb5jLBadqyXx2Er3cTYRZi717DXg13v7UkpZuBYRUUpB+OPGwTiHod4BwBDr5pypJY0Dt0KakGFB79oMtluMm/dbneYx7iSpIc2kOP3Gg7/3r6WRmFkao0QpFoUseReMAQDrez1vMdIY47HvEo4TrNTveWe6xeN47VNzkk8mHUW65zFVSsIsw/MRpZRSGejig+AM8hqPT2lJRMQTRwYSpVegh071OHB5CkQzC24VReUiJOIK0kgsw8MnLIK3yGyx3pUyHtwSGSHZgl672LhOsXatf2pJxOPbQVy/AR5gCoGIqkk+iiE88nLYWRa5PV5QpETERG2TDpAhX4JHp3p8UEtKRDMGzpmPh4xuR4qFnjHleyafww+0ICJuUDiXtEQaSrJ0X7hOcdj+Ti6JZg7cPm6JjEh9/S561hqTyWLzmyQwEVED499I1D9PWXSqx2e0oJkdMxPx0AoySmrFQs+dZ5wxyOzxypgSEzfZDVKbRYSZKcnb4DvFmi1vkzgmIu1jEeZmmMdldAbJEMrHnolePue/r4GIM8vgCO4aFmbmpHdsD9cpHh+WMg1w22UsmZmlUW6Ma0kTki2Fvn4KLpvDtndKzCXDB7jyOGTk0VG/23OmS6xZdLkGIibuGkhRYVfyBKAcZ0ilnj0LFpl7OFIScfLkGgOO49HE4VXw6FKP14SYiKhzmI9QJh7EcMEVawS6ZROYTMbO+ZNGzuycxNO4YtTrNzSmS4yd+oWWRMRjuImoIoBVC4BEhjk8uhoTpRjj4zvDZvJ4+iOSMhlN4BiuHfX7cOhSi01u1kA8lnWCVdzhZBizEBOlFJc/OZfp4XhNVEvBeB9cmzi9FL5THA7uc+Lu4SgzTIGQCpjEGdKyPfIYWLP2XzVydXMTaCLqrZvBdsz7NM043OACC4LxKlyHYnpse7gspocDH+c00b7jHDrV49saaBzcSX4AdrlkkfUqzCLCFZLcszGsyQDTc5+RwNUtAwdwfeLy5eh1i8OZGrj9bmTvBOUaggUVB66uwB6pVJk46MXzjEV9Y6xZ80Itq1kJyonUSnrtRsZ2ijHzL9HYJRSZzxgvZBeTTMylfh3OmAzw2PO+GCdY1K+hh0612PB6Te3zGC7EB4SbEclCFNOr0UNtY4zx+HAsqJL3kmTFIfBds81tGicIsqyyWA0O4Kj/2RDO5LBmnQupkjt7CnrxQmO6Ztf7NLWPSopGim6xAaKoH4YzyNHDi5aWYaJINYr6Pnh0q8PeD3ea405Yd3uOKFdtagwyGuvtt7SfRrlHARusFuXuJxnXOU95ZBL4LIJ+HBZZrdniRina02S1oKcYj87Zu9M8hR0ueUKpp8CaLB5vSDHSCG+yCvGKQ9E5Fns8uBr2555BTmPdb7VMI7zNCkEvmW9M9+xw11jwCCxajyjov9aCyWGx7T0SiHhCUZKPo4fu2fTmGYTggAqWzRH15s3y9HAMxzRxeHSSZfvAd47B2teMB2nmUNThDaRI9+wIm8HYuadrQaltAGfJqKB/X9uY7rG9v2noEsAhiM+EIj2waxaHPR7gQNQmgju4MR5JQT+GHrrX43SNNA5sE6eUvRF+YCe4DB5vkxBTmyjBzG1J8sR+8B3k8K1xIQXAZap5sTOmKHdtDlPPmNlnapmIuDXUEJZmuWLQs2Y5dHAPH9WYOk18GkH/tTCHxe4PSaAK7LNIk1ydKLwBvos83sLUFYzX1CzngIVHnlTq76xFfY9PS0xEXHEbZTgL16agN20M20UOh4X2aAmLePJxqdQTkMGYRddpZO4ebkupXzYe3bTvCmkPeyhlNpQQLMwZKaQXwdXzeFmZIhFPqMirDkCvkyy2fVhja4xRySVzGZaonSPyA9vB1jLOfU9LIh4Tzyv1woXWdNSi/7YHDfmMJEPQs2YbU8ti8zslcs1tBtycR+pQyR9CD51ssOBcDa1ZXPM4W+KMFOQYeNT2eI2k1DLKZK8W+f6dYLsJ1v+wMxSwBjnU4XpO4vu2h61nza80UneAzK0q9bfeoqM9PqWRxsDkNGpYjDpSJ+ovjUFti53vk8S1y7hKULgRqUIpvQK+q3p4k6b2Wf44YkxriLCIVCJKL4Kt18Mxkqge7CC6gRuSClFu3gy2qzwO6kuimQBX+xmsFPXKBTC1jOv9ViPRpJFRQb/pnOkqi93u08jULo8zFdC0xRnUkQoU5Cg41HbY4U5NnLUW5XgkUf8weHTXJte0zuPcUDNg5VFRrl3f2Hoer09MHQAoYWlJ0qsXGdtZxs76k4Z22TMYhC3MrT4k6UfhUN+5n2gcOzKlWa4Y9Jvw6O4evq0lzQQoQnQP5yGSezY3pp7FZrdr4rHxuETTzzPd9iGJxC22Lee4NeJOYM7CUU+GQX2P1weisdNjol6/CLbDPF5RUJpRCCXcnEOYkzywo7H1jDOnauShUsd8UhQNSbNcMejXnEOHO+z1sLTJtvtj5qCfgkN9hx1v41HSFpOGM2kJEZfPRa/LLNb7r4YOAS4AxcrOLM7CzFGvXd+aDB7v4oKGSB03j0yT1gS9eC1juwx21jlatogK8wfBg4n6L4RDfWPWuEBLHhQWruz2LAfSNFeRj8Oj0509RWN38Eh4kIKeZHomg8O+S0IYJt1gCRkV+cHd4bqth/doohaxg9WnwMNLvXAN5/OcKGUaxtUtmFZzBBV65pQ13TaFQwJXkrFh/QkwCw8v9ebt4Q3qG6x9uQQaJm0Tj+VRkY9ED93usMsjGkeIyOoC1yz1vv3RMzkcXrQixhFccx+cw6Oj3LUdXMdZLL5ilAwROYJbIBgDWOPqEvSRQ+CR1ZqvaTki4x6uh3DVUr/nvek4Y+ecpqGSTDxII2iY8QLXLPX+Q+GQ1WDjq7mkYVIP8hgfwZWJ+i+FR9f38BUNTMws40Sid8OGUu95FjzyOrywjIk4f3dRL1sHtvOm8G6NVIWbzvIOSGIblXrfM+CR7StaElHrOIdrBv0SPDrf47A+Jx4cK7vgmmUOOVSlqLfsD28yGbPmtRqIeGJwzSRL90Ov+xz2vE9jeyzjfkhhegSkEPHfdoVHbodD+px4pEycUv+2hrGm8wwWXaOBBtpoFfdzTSCeYAAYsZuS/nIj9Ew2j69qpElFHPRYTJnug7N/0pJosnAXHPVEzDHZLNa/SkMOYdx9CteMcv/u6AGm8zy+2iliQaZLlKLMX9Z0+bx5fpGonrTIo4hL/eWUM5Ogh7dzTJ1hzSyWB5BWNOr1m/dmTfV63veq+uGzzNc1ENeVdg48LMXydegZYzABDloVI9HEI/XCDivctRgNLr5BYi1pE+W4RqnXLDIOBp1vHDa/XcpERG0IJhQfGWfnhoIkK0564+tf/apXvvKVr3zVq1/9mte+7nWvf9Nbj373sR/66Ke/+LVzIxNXlRZfrF+NuNDPGQ8DY7oO1sz/k/YHqE08JCZWVZWRWluIq8pE4ZSW7YceJmMPJ2iREhHRBKMrphBiSinF0SHEGEIIZQiBq49gFqaC9blmqWfOt2ZivLSMYQhNLPqqTJSImIizj+IW6AFcN+g74CeFw653SjmJCHAPzETcaLsOrBP5zp3hJoWxs8/S/mpR05NESv2NtQaTYgofoGIiMWD/zBtBeuMUXgePiemx270U2sbcHMC2qgGbIzTchVTi6hL1xo1hJ4d1Uz/Ron3M3AK6MWRDqGziegTXDfpN68zEMMbjkKUxjgPzxLG59SxGIsckeRU8JqexbvbPtKQ0DtxlXtfECTjyPogqwypcN8pt28BOEMBhj3uppEQ041BcHnltjw3xA0r9sXUGxkwOeLw9lZGGNyIidbgGDx8oQJIVLEmHXjdcd6lIjCUWrkuxeB08AJjJYbz7spZhGDUggy3yATk+yCEQAAIsnDXorVu4Wc5Za60xZjLA2gU/1lAMo2wyfAajNkTEDFRCDIdwZkpp+l3oOeutc847750f2qvqvffOdAucWfB11qJMqQXSJo/xBMcT7YNAqsr0wlRYOHvQfz55200XrTlvyqJZ42ynwMIfcaNqt2zcZ9WA4YFqRDwKBpRqkhIvuf0///rHeWed/uuf/+RHP/jud075+te+dNKnP3bcsce+593vesfRbz/yrW9+/SuetckU4GyXwDls+ZGrylZIFanO9RBac0ZIUZS58zxulkQzizATUYoxhv6SW858+w6A6xBjbA9Y5/caUpukIcYHeDqyOvEhMKUYBstisD/dn+4XQ8syhBBDiDGSKt/7pe1gTWfAGOPn4lNaUAtEhkkmxwTvZ9WAa/dP9VPilIiIQlmy3vZ6WNMZMAY98zYuU2ukIcI3BzLgmdZhJh4d+pLeA98dADwO7sf2sMxISH00VJ0rExEVoXwlXJc47H4/xZZIVmYZzWIxj+aBj+D6RESBHtkFtjuMxRZXS8gmFXlkvcq3xEOVxpiJsxOVeprvEBiz8Cwtm+OqrZlW4QgerIiwNNRoov6z4DrEmW9pkUtGc/VcpDeAEEORZyuDzDImHPTkLoHHh7VsihvgUTTHAOURy3Ae2yh/nQfTJa+PMZPk4grMMpLj2DKU5yyjx4b0nk1hu8PhwEcotYurcHeQxwMfP1m5Y7fsfLvGPMycq/oQtpaBEUH5ohPHPbtlw+s0ZGNm4Ya75Lshke7TJQazL9SyicaFhRse8F2V9Gmd4uypGsaohQO/pxDpfl0Cj09roO7y+wt3z5ti6j6/r+zbMc9Yzqn79LsJEe/dKQ7b3asxhzCNgeMvjTegK3fpFItF/9KQY5oStc49fg1Uu0t666adYsy80zRIraQXfV8pJmqVwaThAX65opw1BdMlzn5bA9eOev32X1yhGhJRa6yh5VD9WunxcOhSjxNzJH1sJxz4y8dUiahjLAfoY/AGiKefCd8pPbxLYwZevq+B2/tT/6Y0I/CuvAYcNyYsHPVPU9Z0zKukHiUuX4C5HjhkJaXJh+oNGe6JMogQpQNh0akOBy7jRLUivxWz/RxzwHJOTJ0nbrEn95nfBRETUS2K+hXj0K0WO9+lietQ1BMwx0/hWcspEbfOem5x3I16d0zDq1HS0+Y7a7pm3Us11mEK+rMhBy0nGgd9Oir70+iSajOlpPqjNeHQscba32uoF/WCqSk/hWcvo0REY2AeWZplsJeStkaUYowxxRhjiCHGUEZRvfOYHhxMx8DjG1rW4qjXrG9744DCxX0GnO7yZtzYADGRqmhNevT8d20MY9G9HsdqZKJad++IXg8HLm2NQ5CJSSQaTXDx65Bo5V2333rTDddccenFfz3/T6f/8kffOP41e80GrEEnvaKMieskWXoApno44InUtuuAfYLLXySO+p+nbb3NZos3WG/ttRauMX/OlMOgM+hkj/2XUAbiV2KWw/6Pt8yL4womrvh1eWBXVDWw1ntn0NEO29yrkYmoEkV9N6Y89n6EYksYKQYziJoI+BzmA5qhxNPPM1PWGmPNSBh0tsN612hJtYKeNLDzw9y6MLBAfImxMZ5AcECPlCK9ClMwBhPRmLlnajFANX7e8x5b3C8xjZNTUhcYu8KTaJQolfpOzDIGE8Lar2uZ46K1jcN6t2mgllDOnPUYX0aiUj+LqYmBHt47gqrdviksepdoQUQ0JtFCfoGIqNBTfW9yeLyMYy1OsmIneIOfaD91k/X4SpT6lzWtnSAH9CnVIz4U3uJD2qdEPDmWvyQ8cO1i4zApHXZ9QGItTvqegcOoSNQOi7me5Fcl6oPbw5tJYbHpNZoh6LfgDXZ+JMXJYA4Z+iXglU9DD5PSYP7ZGpiIq0f9A6zBmv/UIo0SllFSdeAQoIapOQQI+PiYKcVXTBBYfFtLrp3078Yai1O0TyNkkIVZ6gIOyXPFQkz4YkQ9FlOTw+G4PDesDePwJi7SMBklGQxBL1ellg8o6BfQmySvSokyPLA9rMUuD8RYgZlZMrJqbsz0vLAxhwlPOOivrDcT5IDHOdUiXXYAnEHvHC2GjZ5sZPjEov59lpskW96qsZ6kV8PD4Wjtc7sscD0n7KO7YUPjJobF/H9qqMVJ3wsPg63vT6kGN2MZ4KG83+/3LdyzKyYHnPuFlkx1on7dzva9qamfaNGqbHLv7P1+v5feb97BCnoUyRMHw08M43C8FpThLx6DhyxLVIPbx86Y9/HmzRve8Bl9DT9e18/Pz8/3cIcGiJkyNpPCa9CbGPB4TQj1SB750FHvfv9HPvKVR6QWcz7rEXNBG3u/vn37+Ph4vT4+Xh8fr9fHt9fH5fPzdf34+HgNP1/zj88VZkIxxZhSGsLEQymlJjjp+yfLU5elSFSDWXQ4EefMY/oekow29H6/338byuvb9P/+5z/+9S9/+uMf/vCHP/75X/79v//3/779///97//+37fPv83fCVeAy36/mF65YvmyZU88/vhjjz/++ONLlq/ss1ADUb88SRy2uksDEdXhNDwTV+BO4iqSj4fxOAT62Zve9LpXveywFz7v0IOf/eyDDzn04IMO2Pcpe+2522677b7Hnns9bb8DDnz2Qc864FnPOug5z3vR4S95yUsOe/HFGqsJiwgLC+mVz9h7n7323H23XXfZ+Uk77jC4/Y477/nk32hs5OfGm4lhsN6lWnIGJmYmJp7J8DgwFfoLtP9XGqqxDGWJ+h1kfrNSPol63kJrJ4ed8zstKUfDHcQ128AiPJbEqaRXY3av572zQ52zztmqzjrnnHXOO+ecdz277mUaa7AIMw+83065kbbilDlgqaZsHPW6zTFJzFc7jRsXEc7ahnElolIuX9t6a4zBaGNQ0cDAAGYojIHF4pul1nBJ/AI4mOGoaLHVjU0kfXgPuIkBhw9pQUTUMhbh6jI2TXYXFXoUZllj0FaHJz2cUh7i5bvD5jBm7gUa8xGnZ6M3OTzeMg7Mwp3H3cREqZBL17G+RRZPXxFy6T2bVUBlhx9opGwc9U2YmiQvLGIag9o5mDuAO5iIKJXTL8aUQYueXwTKE/WqtWAA1PP4uEbOH/QT8JNk7wc4jB/X4yE8I6G+fgk9Y1r05lAQZTp71gjUcHhTStTED52dHA5bXKsdxTOWQi9YEwZtNRYf436mUn8Mg6wez11BjZw3D5PTmjl/0aIDuBp3oXRZ5Nt2gG2LgcE3tcj2Jdg8Drs+pKmJ69aGnRjG41TtdwF3g9TsJCbiFPrPgGuNMb0/Zwt6HFyuDW/TmC/pPVtMkikcr0UncAXOKiNbxV0oIlKNabDQl8K3xBiHtW7QMg9FfV0ugzWv0NCALHky3CR5ST+mTmAexlml4mSRDDxQ6nvhWgLjsdldHIizcP+QfLNPb4T6L4CfFMb0cEwsqSOarCKTQUSa4FJPMsa0w8DjyQ+nmEkffnIueHNyM3QU3MSwzvxK+zMTaUjG61s9tMV4PHdlyJT05o1hM/XwFo35KOon4CcFnFn7Yi07Tup2hjQlzfxoTltgPN5AZcoT9Z9TMNkOKpiycdRTJgm2/W+3ScaOkGZERFiYmYVrExGV+qPZrYHDR7RPRDlK/R1sLoed79bUxG/gOsRY57z3ztk8Hvvcw6HDpKukIZZBlixMxKV+q2faYixOaeCrcMhsseFlGpu4cLYxHWGctxhtvTM5nvkwdZdk5RZJE9yKoVko6GeMRVtgfqlFpqjvz2fcrNOauXYj2E4w3gK9RU9+8RuOeO0hT1rLA9abevs9RCFNEG5UWiTjVeoxcO2Z/5cBrk+c+CX54PGFJpLeswtcFziLWbu/97Rr7p0mjkvuuPxnb999Cs7V2v1OLinNCKRN3JBUzhL5Re2x2OQ6DVmYeHov2AaOkciUb9VBneAw+2WnPaaqSpRIVJUf/s1hHq6aw1bXa5m6SapyK6VdLNygVOYckR/Zq01PXkKJsya9b1OYBp63nBPnJtJXozd+Dot/zqqhDJEGYyyjaPnLzeEqWcy7UPspEc20Gm2GiKNeswVsWxyer4HzRr18fgMOu94jkSlX0ndgauwctrxEKSSunsqgV+4AV8U4/FD7MYN0gFTlySKNlXr2PGPa4vFGLTMF/W0P+S02vE5DysVBPw0/bhbr/VVLEq4rqa//2gy2AjyOSv2URSaCSAVpA8VETC2THIV+E9a254NaShYq9Ssw+YyZ8zctm/i+dWNm7JxfaEmcdVpPX2BtBYedHkgl1WMZ7DoZPkTy1mKlMiSidkm9VMo74dFWiy9oyPZe2Hzw7ldaENEwqRP1j/ONGS+H92tBnJVoWj4Eb0YZO+t3Op1SHRneFdwRJKvuKFQ1lpGpCWmOVjy3PcbaH2vJlCMFfRlcE/iSBiIeKrWSXr4exsthp/tTyBaK+54MNwoOL+iXKRFNNMldI+nVexz2pQvuTSqRG20s6j07tshM/VEDcRZacUBDH6gmtW7fFHacjMVXdZoyMaWV8gNvzShjZ/9Kp1MiyiFjxaO4sSZrBL3Away5w5t+84gmakAaC3rVQtjWYMHlGplyRL17F9gGenh1jETEzDK0zqPbw42TxdZ3p9BAUTy8D/woeOx0JxdERB3FY8S1fuNm9Qwwtd+fJLZIahV6urWmPRvcoSnXNZvBNLLPck7ZSKefBj9ODu/lfspHcaV+zngzCg4vXZEKTlVkJI/5EO6OUr8GC+unpnCslvkkZ51SPweHtjps+whHzkhU6vkLGrHY+l4NxMySg4kOHy9r/qxFPqbU18vXha1gPI6Y5n5imtlE/RC8MTDOn6rFGAV5c6v2Xc4pB1OpP4Rtwph1LtaSsyU9ZqwMtryVQwOJyvj4M+AqwDi86iENkVK3yCB3B8V4BHoGsJj1Fw3ZJHelGA5q1atDpFwfhUcTzv9IS2rgc2PlcMjy0ASl2Kc3o1cFxuFpF6imEBNRFa5JWZtpZasSLX8BPAY2vUFjLmlwBCd+aEfY1ngcq4FzUorxtXBNwOOTTUT9BdwYebyOi9hI6utx8JWAHtZ4z1WlKhNRJiKiRCkNpAqDY8VtivrIPkMcDlzGND5BL10HpjUWJ2uZKS09oKEe3qixifPNOPXMUTrA2Sj19fhacAYbveLHVz1WJqIRXJViWZZFWZRFUZRlWZRlCGUIMaaUmNpDGbhV920HB8Di7Rp5fEr9hTOtscb+PBMnuXd72EYcDp6mmC3pVWsYMy7GzcIRTVFfTzK1YD3g1n7GZRo5B2tWESZKiRoTTnFoSGN228YjPq9BxukTsGgN5p6XiaJesxZMIxY736VN3LEV7HgYB2Dtj2toJhX6ccxydQDb62HNyyVIjunfnvKdU772jVO+88Of/+7Mc/9++TU33nrnvQ889NjSFasK4maFRXSkUAZuT6lXrwMDGDPvrGzS7DAK6WXwLdrwSo1UjwbOc7apxVdpZMr2yFPhxsIC677oi1csSykRN0ClfG4+4EwdA2eeviwmHhThiklv2dx4a53zU7PmzFuwcK11F224eJMtt915z2cc/LYHlJoRSWd+6Ysnf/HLX/rmQ5LqSX6uXeo5c40BLLa6TSNnlKZ5eOQH94JrjcNOt0vkLEF/BItGjZ19vpbEmYmnXww/Dg6zjvhHUqVE1ExMSy88dlPA1gAcXp36RAPVo549x/e8d845a42xqLzdnZqaYX1oVwxdeKXGWpKfc3zfOQM4PH0VUy3JzMxcq9SrN4A17dn/McoU9dNwzcDjZ1rkIz0avTFwWPwz0qJfJiJukIgoJdUbj/Sw9Y6Xac7yBXiMNoPWuqGz7NMeaYr0+kVuyvkpu/1t9SQ75yz1E/AAengjBW4D56W+nm6NaY3Hi6djokxHNtbDZ7XMxlFPwFT7LHb+m/aLRIONxaIv8r01YKsZa0/TIkei16BXoabDwauUmkl6vjcALHZ7iMcp6FvQA+DMV7RshWQ7Ed6gPW/hQFk40nNhGzHweEsKqYEfGd86i71v0OmYiIibpsFU9PWXa1hbyWP96zVQvSSP7QaXq4eXCzfDSb9tPACHfZcnqiGtinQYPGDN7HPawbnL8Go4tOjjWnCWxEt3gWsE6OHQ5Sk28Of51rTMYtv/6KpERMQtpME0rV80vorx2PfxFHPovxfA5jtaUzOU9J3oDTmkDDWkVUTFMwccNrpRA7VAJAslWrJ7i4z139WSMxJFvW0j2IY8tr9PAuW7ZlPYdhk753SdTgOcVwZZqlEqy1fCVYDH0VymLD+CR26PEzVxM9w/EH7IYVyMUZKHdoUDenjmEkqt4DxBr18ftj1Y408acl20AKYhh3Wu1CLle2jXtlm8gcuUiHNK9WHMTERU6JUbGjPKWJyifSKuHfV9cLmM8z/W2EzSe7Ya8Xrtj5P+Z3NYwOPtUiauK5lzcKm/7sG0aMMrNOYp9dfWoGFj5/xW+0SZEpf7w7fKYMHlGogqiIiwMLPUHsXMREV6JXwFzDlbyxzEhzZgFp7fVNR/rG3skLeNVdSL1jFDvqwlt0TynAiDFm19u2T7Mlxj3ny+AYp6OHqtcnhuEVMFabRaX3/k3SiLLW/SQER1kj6wFWwui43+21TQHzoPABYfHKugp/WsgbHudxrawhmp1FfBtcdij8eI8gR9F3xT6OGdUmbjqO+Bb9lXtUhEPFTaU+jla8BU2G9FTBmiXrQAJpfDNvdraibqBzA1YPCFOtK2b8MZWGzwrxycSTIkWrIHbHscDuxHohwphhe3YAovSSE1cFK7LBZcqCW1gytTqTdtCDfC4fVaUIagP7YWuT32erwhInktPABj3E9aJFKv1BPhAIfdH5DYIqkT9cpF7Xo5BeIckR7fvwUeT13KgfP92Ll2bX2XxFGSnetTkNu2GGUsPp+For4PPZPv0JXSTNIl+w7DnLO1GKOo74QHPJ4bIjXH2Uv9mYVp0zu1lDx6106wjTlsc5M28efZxrTqKdNxlLRKb9msgpl1RpZEq54Hj3yvj9TUtRvBDlnjMi1bJHUohZcP9PBmLbkpbrDQD8GhvRafzffvRXCNWbPOBVpKvqsWoE0Oh0hI41DqDevDDrNY9F8N9Sjq3TvCZXP4kCZqJOifvDNDFt3KoUVcN9GSZ8LBeHOylkT1mHkUN0lp+oXw7THW/FALzkgU9GxvTWPG+p9pybmT3rUYtlXP5XE5f54Z4bDLYxTrcdS/zTamgW9pbOrr6A047PBoSmMkd+80YNb4s5acewg3muT2HeBahKk/apmDKeh34ZqDx+cbIFmyN1yrDuzHFkiGQj9vPIZ7vCaWiYhrUNDvwSO3MbP+qIGbJEpvgYcBPJ6+LI6PRP3PRnCw2OQ/GihXC4NetAZseyzWvEJDrk/Cow3vaoL6h7fsKY+n2D5KYdWh6I1w+Kr2iYhrUpR3wWWz2OJqjY0kffRp8AYwHs9bGcaHg162BqzpYeeHeYxK/ZGxpj0OW96RK+o74EwbXroqUrYk74Jv1XZ3cCTipqQOF/rnhdYMM5g6R0smrpuov38DDvs9oKmRqFcvMt4YYzxeX5YptYVrS9CzZxlre3juiph4jN4Fhzbt/TBHykLyklY4PPUezcZRP9sqg7X+oSURMbM0WyOF+Ep4DHfY6iaNXJuS3r0YJlsPrwlEDf10lrfD3puKRK3gjKJRf+icMT28mwuqISLtCekQ2BZ5PGd5Spy3eCpsCyy2+K+majI4LOiP0WuTxXfGodDfzbamwjNXppQh6nmzGzlOYyOU9D3omWGf1n5KlbgONyJRPwNvrDff1oKokrSJ+NEdWuXwhhTykD68DSzaMP8SDZWkxnnOtggOrwqRiJuTSqXe/iQ4VHiTlpwh6CnGIrfxOEVDI0mmD8XUEIevaT9RtaEDPHIIZ+FEb0XPONv7ixbEVWV4S4JevAZMqz6oBVGOpNeuA9MCY3unV5ORQ6JetT5sIYNFN0siYmYe4BZQqUufA4/RFsdrSVneCp/PzTu9Kb17F/gB6/BT7XOO2rmI+89GDx6Lr9dyfEr9vjFtsviSlsQ5o541G7YF8PbrlaQaRb1lu1bB4iQtho1siELSO18Ib0cZ9H6hJddPtHK/JrD4Ug1EDUS9eD1jhxh3tvapBZmFZPmT4eHx9EcoVpJ2FXocHNprYH+uRZ6gpxhrTBtwnKQMPDTKA3vDlTJb3sOh2tBMxKQ6fdqu8AamwnpXaqB6Uf+7KWw2hx3v4kYk6pmzvBl0mPPXMeKkD+wAB4/XckhEo6RdFMvntWzeOVpmoaDvgzdoxWvKRMOk4hCKtPxg+EpwOFaKDJyHiR7+wfNmYcoag5EWOzzIMUPQM7w12Tz2XRFjAyJR/zzX2WFrXKrF+ES9diNYeHxUCyLOIK1I/PhTWrbBFRqypMCHw6ONPey7jFOuFPnV6JWybu7vtcjAeYL+bRamvLGAGeFwaD9QlhPQQ/YeXh1DaoA56RUbGQcMbPBvLccn6DlrGGus++E4UUzPa5XFdndKzBJpyd5wrXDY7h6NuSjo++FbZSw2vVhLolpDa3EIr7azrTHGoML7pMhAPP0iuHweH5YycRNR79kZ3gDGYbMbNIzTWXOttVjvIi15fEp9ScueuiylPHrrVrCtsNjoslGc48tw7YLDZudoiszEzMTMNEqEa+mFC7231mC0wQ+04Ax65xYw+az9rpZE3GDSlfuiZwA4POl2ieN0zWJYh53vk1CJuV2BXtwqhxdxyEJBL1kP1rTBmHm/rcA1mIL+drYxbQJgsfAbQUOiqswx8mANosDHYJYxFSzm/1NL4tpJz7EG+c3sCzQQN0kUD0UPACwOeiKNEdGyveF7eG6REnHNITwog43QqoNa9lYtOUupp1tr0Ebr8SUNtXhk0EvWRtvggLfcoaksyxhTSimWZVANxMLMlZgi3bkLeqjosNM9EjNEPQk2n8F6N2pshqO8ClPD3ipFGqO06hnoebxPAtVi4ZGNJbl3J9gWWXxcC85JpX4DHu3s4b0aR/EQHh319sXtg7XY8ZS7STmWRVEGVtVf/EBj4sFqVOif1jS20kvLQPWI9PVw+Sx2ekgSN6TvQ2/YJ7RP48O06pmYsv47WmYYLY0FvWrtNhmLUzJx0Pe3xuOVRDSKWYQrJlm6PVzrYByw03v/cONjUVXDo5f96PBZ/rsaogizcAUm6uu3e86M8vioFjmk2KcJh0NXcnNfMN4AMPia9onHhnjF0zBl5p2nJecfJvmo1D86Y1pk/O+0ZMoR+y+Ha80BS6VSdeL4jHGAcRbwm+//siOPfu3z91oIWNv7nEjgocLDKVEo5KNwI4xxP9MyQ9K7N4PN53EUJ2oo6O/nOgDGuJ9qn2hskj6+O2Zh4xs0MGXjprjQb8CiRZj/T43CGUke3bc1FjvfoSkb8Svgx8EY7y1GOwtjccTjGpIIjyYiSiFOHwg/AutfpiHLP9aEydfDiRqau3YdWMBg7hlajFHUu7fHLOz9oMbGOD+V8j64Flksul0j50x6x1awLXHY4AqNuVLSd42LMdb5Xs977wwAGIsnn6MaYh2a1vejN8xij0cpcr2oP7e2kR9o2VTU+7eANzBY669ajtW1m2AWXrySEjfYEHEsDm2Vw9YPacp09RqtsaZ3di5iivqZ8RmKisZh9ttuVI0lDSFmohRX6jvghzkcJiVx/aSfhkd249wfteSGSZbuCw9jsejfYxX0wrXNFI6WkIjycTOc+MFtYFu1+2NMmc62Bm21OFVDJqKgP4YbHxhUd8CGH7hBVSnGMDQm0hu3M3bUB7Ukqsfy+kbMepdraCzF16IHWGxyk4TxkaC/nW1n4VNaUCPMjQT9x5owLfI4aAXliXoKbGscTtTYwF+sNe0bNMhoHLDxG35+a6mjV931u71gMdSY3q81cH3SpfvB5XPY+Z4WBP3EgMFW91IcHw76DeOncPIQaqJJKvUb1qDFDq8qI2dN+mG4Fh1FiXJF/fe6sOOR2XjAbPTUV3/o5G9+75vHH/3K/bfwMBhusf4NGjMkvWUxbD6PgwtK1BCX+n1MARY7Lknj9RH0pnCS9tO4EAV+PZxp1bs15CF5U4s8Dl1BDdy+A5zpDsA61LUY6bHXY0IZop7vDPL38BYN1IIzrLew2HnlOFGUN6DncZz2U0rjwYFu3QEWrfpytvIQ+BbtcL+mXEmWHACPbjXGWmuNsYPGoMobY+AsX4drwONkLZuLesmaZkQaF+JETzwT3uOVq0IZx4T6+jlrjWmPMebXWmYhWbobXGss1rtGy2wxvhpTplvyO3xes5C+vREz6zcaiJsOesu2GHjSchqjoFdvBOuw0x3Uj4loHJKet7F1rULvnDyS9K7NYFtj7Lwzm9BjMWsyGNjTs5D0nwmbz2DNSzQ2l+Tx/eBhse2jHIl4HImk0F8ZZ4zzP9RVMQ4TEWEWEWkDUfrpNrZn2mSx8GKNmS5fE6Y1cPYULSkTBf0SpiaDxYZXasyQ9I6NYfJZLL5TQwsoHY4eDDa4RsOYMFGIr0fPmB72W14UaYhUbkPid2DhlG3X4muyiCT9fc+0yOP9GrIwD/zSeTsRHJ78gKQMQc+fgwYddl8miRunqO/EFAz8qVoQjyVRXy9ZyzpjrPef1yISt49TDJ+0vV67drhdKUvU78KivT28jCNRtr+ubSbF8/qJMkT9snENeLwoETXHUU9GD3B4s5TjEikejp4xxjg77ztcjgXFpF+djV6r9nmUU6bj4VvksP9yTpwp6k1bwE2IoyVwfUr6JvhG3qOtCPpT5wFr1r9KyrGgSMs/aJy1xhgzC0elMg1wJZEWUIz6q7UwZVrjcEhBlCXpka2y2OE2Dfke230yGIsvaZB6SZbtD9fIVzVxK85daCzg8NIUiaqJiLSB4pGYZc2gMwsu0ILGg1Kp5+4G69rzWg2cgzm+sFUG617cAJeHoDcRzLyztMwQ9bqNYRv5ncY2RL1hY1jAWHykTJVkeHMc+Nfr2ikMeBy0PMYxYUpB7ztmLrxty7ty6eP7wLXJ2p9rmStFOWIyWGx+q0SuTUF/Yx3yGzt1UTuSPrQ9HADj7Dc1VJDRzVHQczY0UwMOJ2mfxmIoBY2/2wfwpg0WJ2jMIEJ652awLYLD57WgTBT04/CTwOPAVZFqEQX5IHwDFhv/tx0kK/aGBwCHL2qZQxpjKvTsddEzxmLRlVqOEXMM+vDx68G65ozxP9KQ6d/zYNrk8W4JnHfgFLjJ8H4u6hBR4icOgm1knwc1Ugs4xRehB8BinX9pqMD1hEUyMZV61vpmCh7P7aeUhnE1aQulvuhVr5uFnmkMC/+sMdPZsGjXYStTzMRBf+sngDHOnqo5ot6yEUwDHof3mbiFlPQY+CFPX55SFa4hQ3MxRT1jXfS8OVkLpjwi7WCmUCj9fEt439hGV2jK9MOWOexxr+SioH+bsqbzYDH/H1pmCHqms030cLTG1AaO+sURH9SCs8lQzk+lnr6WcWtepmHMiIiKoNe8YArOmSYstrudc50I1yqL9a/VbFGvX9NMAIetb5PAOb4Ej0ZO0pKoHb+3FjCYd6GWeYRZRuZjCvqb9fGsJZSYOJM0JgNMRBRLXfnzgx2MN/k89nks5WBhfXvLjJl9jpaShTnpvdvAToLnrChjDSJKUd7SiHFTv9DQjqSXzDIGFjs/nhLlqchNplL/sslxWnLFetKQDBskCqxP/O65c2FcNodDV0bKwcIvgG2Xs6do4GxLngE3Cd6pfaJKREQxTe/biMWif2okbqEkvXkxLDzekgpqiJskTkGvuFZiI9KUyAhmiiXpyt8/fw6cy/a6ssxC2t+rZejhvRwoF4U3wE+Cr2ifuFbQO7aGbcBh6ztawkkf3hvOWPxU+w1xs0SpVCXuCCaKZdDps1/s0ct1bCo4z0ObwbTtBX1KmTjqJ9DrPGPmnKVllgsXGtPI3ks5tYOlfCm8xeIbOIwTM1GI3JA0JhWYKIV+0OmfbY2eyeHxWS4oR9Jr1mibx+6PagPfmQAWm/9HQ4ZSvw2PBj1eklJbkh4L7/DcVWVqhltAnItHSWNSgYkohX6pNz8fztQzxv5Ic507Cy232PR6jbmCntVzpuscDphOqV4K/Db0mujhIxqpHZL0S+hZHK996ihuk8gopsHY15XvNt7Usph7XrYfG9MyYxacmS/q1RvBdp3HMVpyrRRpyUFwTTjzS43EGSVH1N84j1lnaMn5WHgcR1Vug8iIoUQFxWPhTR2Hdf8tIUvUE+BaBme+pGWupPfvBtdxxvofaFGPgt64KWwDxsy7UiO35h/rOGxxmwQizsTCk4pZYqIj4OttdUumpG9tn8c7NWST8mD4jrNY5185UqlnG4cGLba4TykLi0gdjnrH9sCzi0hjIdIAj4vUYA605GD4Wns/SJEzEqVD4dt3GKVcTPpG9DrOY/t7JVC9oF9ErwmPZy6XBqQG6cp9gfdoQcQ12yBDO0ekBhd6yzaw1TyesywkypD00d3h2uaw94OSckX9+AQ4dFmMGWJ8LVwzb0ycR4bWYOJXwp2ag1sj3SMiVYj6+sspZyo5vDaUxFlu3AS2bRabX6sxV9DvGdd5b+cy1Qv0xO7N9PBhjZyNa0X9INb7lwauN1I4f1NcixutJyIjmFKR3ghfyePdUmSJetEcY9q35sUamPJE/fMcY7ruC9pPRFRHr18ftgmPr2jIwyJcP+rXsM+DHPM1KC3j8aFSr9vY2CoOn9PpLEF/DYe2G+vO0CLfv9dCtxljT9M+5fj9bDRpnP1Vtqyl/s4clUoibrlUzMc8gtvYSEqFHgdfwRj8QPtZop4M3zo4fFv7xJTptg1gO81i3Uu1zPI5+Eaw5sVtCnrZgm9rQUwdxEN4zJg46NUbGVsBU6drQZSB9B3j4HGclkR5SB/dtvN2votDqpWivg69Jiy2vllje6LeuvM5Wo4Rd2MTRJRCfAl6Vdb+WyaOh8ONwyuKkHJJsV/HObw4xkREXD3K0v3gm3B4yhJp1X1vu1Ejt11EhDtUmmAiKvQH3psRFpteJ2UO0hV7w47D0x+nmIvkFXAdd7yWnOpQ1Os3hm3C4zCm1J7EK2/oM40Dd2ojTFTKfzaAq7DT/RRyJL1vY5j2OWx9j+Zi0vd3mzELztSSa1OpZzmLJh0+qoGrSkNMpDxShrdBWLiDWHikiEillFY8H36Ew9NXhZQj6hULMIYW612tRa6o3+w2h23v1JAh6OfRa8T6n7eLKdFMh4J+ElMVXsAF5fmdM2Ng7Jw/aMnZ/tBtPRw6TUS1EskR8I1gwT81VhGRhogrjpA2SBMyLlxdBqsU+gP4ER6v0ywU9UtwY2G+li/p5c52mcf7JXD9JMueBtuExaI7NFWQGsREtSpKzWakGRYRaV1G4YpEHPTsWdYOc3iv9lPKkPRd8GOAHo7VkrLdvgFsdxnnfqI5ov5nLZhmdlyilIuYGpDa1aSGjImISD6pV5mIgl6ynnHDLD6jfaI6xET8gvHweKk08MieXWbNvItyUNTTexZNOhxcShUWERlGxEumhfPXGhwhIlJFRuYSEeGcMjSbNMPMQa/aFMOMNd/QPqU6TIlX7A03Dg5PXUYxE8n08+A7DJv8R2OWj8M39GbhOjwi8Tm3aKJszBkqV5BcIsOYs8gIySQiLE1ds1mV72qfKIPesw3seGx9o2ZL+uYuc9jnQU4ZiF+MXkOf0sh5KdKJZ2vJjTYhw6RqFRneBEtlZhYRZqndRNQrN6qAb2ifM0S9Yl2YcTBY92INmTjpR9Hrsqc8lCPpo7vDN/SDbBzlpV/qJKknUktqyGAOYZZ8f19ohsHhWO1ThqC/cg5jYfxpWuaK+m34LtviZo31ol62AWwj1p6djai/69uaYuYJ0GyuQn9mnBnmceB0GVMNIgpyDHpjAYuvaJHv9J41nWUw53wtmKlG0O9ZhyYN1rpCU6Yod26+/ypKtagOZ+JhkkMqVhKpwXm4LcRU6nvRw3Bj1vqrFsQ1KcidW8CNh8e7tEzZzplnugseH9I+EVElSvGV6DVise3t2YJetM6CczXUIaZ2DG+T1OAMzMz1OC9RpIf3gB8Bh8NCGakSpVTqcfAYT4cXrSoT5fpdz3aYxTZ3UEGJiGgIEQe9cL4xjTjs+5hSplJ/5nBYUSSiKlFiSURUhTNwxWoyIJWHyega2atxXiLivv68Z80o49xntR+oAlHo62nzrTXjsss9FDhv0K/Ao8MdjtZ+oJRoJAdediAcGjpoueT7LGa7b+uqMIqo0NuOukkjDebjitLwuHFeIuIQn3g6HCpazPmWxiImIiYmikXQszeGxZharHGZFplIj0Gvy4yd8z0t+mFUKpJ8BB5NPWOp5or0Zswya/1CqUzERBTLoEteiU9qf4BbIC2TLiCiVJT6YetQ2Zp5J6xUiaEsyzJG1v53FsFhbJ39mvYpC+njT4HrMlgs/D5p6IeYUgqhVD6550xDFjvfqylP4of3gTeY+6nHVIUTqape82I/a92/6nQiIsrFo2Wi0CBTCoXQ56esqQZnzPPPeERHPnbuy6fgYMbG44CVZaIcUf/Ss+h2i6nX/7NUVSZW1eve7IxBwwZrXC6ZSrl8obGwBk/92g2rSGj63j++a1P0etj5Gg1lSqM4G7cvpZSImakVXJOIKMVQBtUb3+RgUNc4zHrqW076/qk/O/Wr791/DpzFGBs7+1falwztMJ5IM+FgDdZ/2XevfGhVseyW0966GM6icY+va6ZCjzcegHHAJvse9srD99t+HtBzpocdziANIdEI5gqceQQ3RarKMZYhxsSUi4dxNSJKMZSRVOnmE7aAtcjoLABYZwBYb40ZIzjsdq8U9VIvPbpW7aSD8YBZc/fnH/6sjXtAz6B5h6et4pQj8N3bw2HQeQy3U84Ya3qYf+RlrCkmakv1ClyL9LYbn0g6XJhTRaowmpiJUkopphgjkaiqrrrxF0duCvSQ2fV63lnnppyBMRhrh5es1EDVKIX00jZkADDeYajtWbTS2m9pSfWolHfDYqT1vtfrOQMzYLzDoiP+Oq0aQqIBZuEBbmcdHmBJhV6/01ZPe94Rn/j+Hy677dFp0qrCTLFuIhKtWD5x219Pfd8h2zjAOzRojDEAYDDuDq+4XzmERESUUoohqT63I3PkAIBx3nuLtjqz4T80pDpU6G/nWDOqqhlqPbDwZac9qqoxJmJmFm51LaZI+t+9YADAz117k90PfsOHvvij3533rxtuu++RpdNJc/Kqx++/479XXnTGj77wvpc8efHCHgDnLSai8djj94WqUCIiVlW9/bh1aZQu6rDdBSoxEhENEMXAet5iWOQDbM+g99SP/n2pqkoMkWh8KMWkWv56R/Sc601NOWMw0i/YYJvdnn7QC1/xpre957iPffJTnz5h6PGf+Mh7j3r18/Z/8o6brTsPw43r9azBxOxh1vO/c9PKJMJx+tHrfv3OLVE1dhQ4rPOZR1SVQoghhMCqK76zPhwaNt4Aa+3xjtP+s0pVlVKKiYhyUA5mYWaiFGNkVX38jOdPwWLQwBrrvPfOOYM2Wj9ojcFkdRbYbK9DDn/Jiw59+pM29oAX6aoe2P2kS5foyPLm7z3bwKGFzgNw6z3nI985/35RVRWhGGNMMVFKKVFFJiYiJiJOiVKKKcXEoqoa7/7biU92sA45jbXWOe99b6gf2ev1et47Z60xmNjOoqLrWXRa64D1nvLaj37xOz/6wVc/cPDWgLNop3HeAsDC3V/+6dOuuG95EB3JKcUylGUZRpahDGVZhsiiw9PKBy//4Ueeu+MagPUGM25jnR/qrMGM13oMOu8NAO/QZuO8NwBmr7nlAa953+d/fu5l1912/2PL+1FzF0vuuv5fF/z+ex99/UFbr+kBGO/wf9/WT/V6znnf61m037hez2K4X7jpk/Z+5nMPf9VRx53w5W/94Ke//t3pZ555xu9/96ufnvr9U07+yJGHH7THluvNwXDnvTX4n6gx1g9ag8q2N2vO3Hnz58+bM7vnDEYb551z1uB/r8ZY63yvNzU15b2z1lpjrLGDzrlezztnjcH/aA2GG2MMYGBq4n/GAwb/szaD+H/8A1ZQOCDEcAAAMJcBnQEq3gFYAj5pMJRHJCKiISXze5iADQljbvhUe+1SQUbtg06733rY1rEUlbci/2mF/Yn1K+l/i/Tl477tPeP3X10P7ne/7x/0/NY6M/Qnts/3/qt/s3+s9gn+1f4Tpi+Yz9xf2z94H/bfuP73f7X6gn9l/0/Wv/4X/vf/////A9/Nv8f///ab/+X7z/Dv/d//D+5Ptef/X2AP//6gH//6s/yv/N/6T0e+L363/AeT/mt9fe6X+Q+dDCP2l5q/vl/A/vv7w/G7/K74fm//u+oL+Pf03/X/mR+b/IfXG/6v+n9gX25+qf8D++/5v9rfii+t/6H+i9Uvsh+znwAf0P+wf8T+8e6n/O8Lz7l/z/3B+AL+Wf2j/sf4n/P/tb9Qn+Z/9P9p+XXu8+rP/f/pvgJ/lX9X/5n+B/zfvt/+33OfuJ/9P+f8F36xf8j8/zUSUsWPz0wqG7+46XdebGi8YgLpYsfnqmQF0sWOstOVGiTHXoDe09benNyzwKlK6SuXwrfsd+LH56pkBdLFj8XlzFi/ySLZ7TvmkLaq/ILQB4fdP93kfSB56QMKIRiAulix+eqZAVxliYUJ9Sp+8Of6toeN/4SBq+2yTXN8PpDGrUWazHRzagLb1FuDTaWklLFj89Ux/xWf9FXbhcLxrKZBMc1Txg9euyfF/zdxJU6FQSX6yYSDCs5e4dQ4tDB9/UyAulix+eqNOD7t7F6tn6afBr4aGhMWalqeTNl3CDF8cLN92ITXSi6jwRgNZQi+5elix+dr7p3pA0E5FTOQyozbLsx8s/FXFm4G1TDdF9nMC/8hWn/zBOMQF0sWPzwww1kevIBIuIoI6h6C/2KzOrsjLcTSrnF8ucRWoiZoYVBrSOhn5BvSYv6F4xAXSxXVP5Pi0vU1y6YiCTVPllPMiqXu3yAkS7uyAzsRuFfbcsEXLWPuzMjxaTI6GUpMR0GI/ifO7eArebo8ZU4gLpYsfnqlgxHPfRKHJp1fxVLgvi1pxsGahj7VnvUWifmkkaW7n5X2CeYpW5yHfoe3h3DVqLgv/pV/q+qGMqW/4upihIwKbPKlaSgNN2ldSrRVOEEqXZE2yUeOH+heMQF0sWOtfYR2gKGWIJgVKt6FnyoIE9DhAAUSI5uK1vciX/ix1pUzNlKYqYKMW8N1I99Dtj+GVyN+fUzWLNwIcLbjp15vMz/J9sKl6MQF0sWPz1RK5BxPGHl9EuxpVg9s7/QHn253guWNloa/Dz9HyOkWr6lRpm//xhIEQkOG1pjIEidQO4Kojj3EUgtJAJVi6EyBFLSSlix+eqYOuf9IfvQmqeauiMTBLp+qutrFXcB4fxaYNDt9ISrshPG0efVeqw/jozmLxC/28QVPMTdmIFftcTNPi/Nv12tWhQ2LExwNDeT5hm+bkROlppc7hHjEBch/O9bLPV0ct9CO4A9oxIkAGJL+LDSe8IpiJptf/O13hVLCgrYxbaRf2AQUL6Shf4/rociJzjRPQOhrQVM478OCGbXZOmRe+y42nORn56pj5PFYqtSdQ5Nt5rvMqSTvD60Cup84GRJjLmdCj5O4p83xCVEvZ9Yt+4UR3lhP2Tvt3sWdtw6aG2izIlKebGnjl0n9y0kQzsIqbfceE7hU1d4/cHPT0PjFL6KpiOgCM2FeseQQu13hjOFyfUBFZoUiGFRNs7Wrgz24xHaFNKNTTA31z9D11+LSiklKSIy22vCP+VRWc7djaPm9zPEcrVlJ//riYPXqijnVxflBx7LSSqVBZ4Lr7jWHBOrGe8jCWOVXUmG7QEid/0G0eMP2i2PfKcyd8ui6q+fzX1D7zRkEhJZhQqzklBccxtmTI8EY78V39M7JXi3OmJnfsUnnDsXg61ySxxDs1IjiKuvT2L9GS0YetXIv+X+n+nL9fEbfWIeIK7pf/hdHw3xPM3b48k9uFsI5TA1RN1ps7dyNtxXKhkY8uiS9Upwg2kcZYb1BqVrcFqkVqVkRMWVMe3UvR51BzE5FPxWe1gqCGKwVvGhF68Im9i03N1VkBrk57xIiTbNgZ0YiBTlrYJc5aeGlmxhi09YAzD5BbL8tvOEpMmhF7H/aflFPWvqE5WviSV/Nzo1x9jcE3Abk33aR4+rpQd94pobXtbBeQAFPNUuc+czMnD2eKixst92d4sl+nIKAaiyK3ihRy4d/eHT4OY2jHgH71kgooSmv+zuOXNLf0bpfqCvNckWZe1V6lnEkmbzx6AoZEQ5NUOwUTw0EhgbvqdLT+8TonvjqBcfoAZA2+OqEAv07OtPhQd1+oFnvFqLOdJYrrz7DD2KQMh32JoUyE3AAIND0r+7enXtePeFTKp5JTcwO6sMXCFO53T/brmu1MccBqF/N1swFiJyv/fKj58cCEJoMGMoDIpCJSTOW3Eb/asNS8GCkeWPqP7Q6gLlak5GiNaIJh7D2wj1FhLoVUvtZXXcjJKCVClPm9Fn2wdKJBLgHcPETf0lxDvFaXtJEVfhUHOu/hFjB8uPu0blnOv6khD2091QEdOr5PYHYS0lXLMN3kSaEPJhu3/IkpyBZ9mx5RdnLO1HRzWvOceySSlgSPxWvGM9vIetDCHlSmoM/VX/K2TI8eckuUrjsmkC0DM7rVVbRKbgrVSFi+YKUhpa1xQKnRNcu6/96cG627jIzL0TLAFMwVAF6g816V+FJGAWpQLryrsO8s3TpKlVBSDJEDS3KPX8eaSD3ylIS+7CLBEPgK7BL9/qQxYcgPJJbM5ZpP94QYewzywFurA6v42d99cmXzDxPhI9/nlB7St3pv9ojQ4eDYyff44v1lB0jbfNDRIuIlt5O5hpgjVRrNZ4R+XSDqYAJXW81q7vV5KHfmzKey2BuwjpZwPi+xQYECXCceDoM3cBayn8xVjO7wDtrSe9UomidB72FPU1qB//UPS13KUnr0eGY8Mxl0CLkvYzAFRDTgXUWYkg+DYStKw+QSFmRKn3KtzVcMqX97HsVjBA2dPx+uve//aqqyvaafzFFEYRKjDm60kO7Nvdftm4Y34Vw2w8xPip0d0arnKpghvkcVNjMDt2QjD7bnmYODlM1dVlFPah22Fb2aUUb3Emg5A2Pmmx1+nmZ90Um7Ad936GZTltApAB7indE9NwA9/+v2Pvgr1NkFPTp+/PRs+9yftb50lYM1jIwnZZzLAseml+ploG2fJrVPA9j5aQgEqIdueA2q9qPykhHvkHoA8KCBKdrd07c4arzaw/BrfqOeHdWGRJcjRQnRE3DuJ3PumoU7tboHh7Z2NRrUd/+9cSUPI9hX4WI4nsoEMbf2JLClSdd/+laUDDJ/4Z/Y5Cn81ZT6ldSVLy1RPDy41bPfAMRQ9HS7VYYxc790vj0WVQEPMe0cirhgel64NqZWmSFVScYwcOK0ZHOYXKA/BxBE+Iat1UjRlq1l+yX17mwNeYvwnA9dKS6gMxvFL6hRb950/uqD9g0sIZvoxuOa6D1JnZxfjEWtgG+UStPO1F5uRt3mh2r5vyeKJGm1hFWK3CwChde+eEb/Rv+Pon3DY5XQe6I1wMEOGEynK3CflCZdboVsXyJjxTC1VAwl6LxnNEz91oynTXLblllXy6VHO/NIf11JPpqCYEn3pTpwcnq0T6zFPvp98EYwSTA1uEj3aho8kg775ayxdNTHkv5GkxK6QYRsqw86EAOKY4ccIV+flayCggrIcsljkXC/UXomxltK6ZO9lgUZnQFMR1rNFbiSaH/bij+Jxg0U9fSPVXfVgQ309oobsxtoT+njyPA0QdarEH8rbb92sAk3WIWNCgnbI+r7qv04Dkf9HJn4Ud3/HDefakJ4gOqwQaMM23R7zp0Z/QS5C9qdROOhTL5Nr9WTdyW3DD4lONDo4wf/Gb4Llb2zwcE3lGckcZpn1QCBW03p/C6/kcQpW+JuzatMKK6rXisPBRCiIoxee0RYB/OGDAH9UJmPR6BCY2GwymccB46OxsEkQfK7GzvcJ8BklJ/umdv4MsZ2m9E2vfsqDoTOmZxDCovQ18LIXy+w288KJNdKytqbEIg091wIt8SsGz1mzAI/ZJdWTkLMxql8DN6g8XFhwOn/kz4zcBJYiLIZ/8NIogNXw3e+eaSRwIdW6U7JIG3SI49qQ9PJHLn1nudofeBlZrTq36SQDfhsSwI7IV//Qnlor8Inj1KLIXgUBAsj5t6EzQEIbQkd+D3J1jS8jwUsVPy6LP8Qxm/Ftqe26BLgLxhrJAukLJWhz/HShOxWMAbFzGGzNxjw6BajKk9ZJbh/7sf77sJ1q34qNsmWSEDTIBuUsba2NM4BhsEGdIeK5tbd1cvYh2LQ81fxesK0Sju4+17TuQcPGEvGIC6WFVNQkpF8MGoF6pkBdLGz4AA/v8T+AKmViRDJ8vNtfUmqasNelIQ/Pakhtz7o6GhjywcjTqB6xau0tAl2z3lxxD4tayIsCnE343MY9cPlZlkFsegr+wtQAAAAgloausz23q1KzYydy3ZOXqDS4+4cXuN8UoJ8ntY3RRVQbQ6gFvS5YH3SR6CX0BZyfSRwuSvAXZ+pKRxwkzeOdp9gb3XSxw7IxkSNl21OOa06ijkak46V4qQACwtk9DY13lfia+3VtzIY+kaadnGnWpVsjfYtWNIjJKBpFNZqcslyRS2sVem9VTX/3JkG2x7Vw0g0QcMt0UM9wANggAABekrFCEyIodx/lOsV84w8jBRMzY8AG77jn1hZtOgHJ9T5jd3YXtArTPdCHkMIfo1odhG84AjQzfwujBETHmvPFYkw6MIW/XdGAyZgYxeBXJ4YGda8QIFtxUzXZe3HGQfaLo4tfhMeI9S8V6Zl7t64nGJ5g+lao49NwFLW4Zbd/e7yHywuKfVeB1LIgAAVKS+84M/KUIovNamwgGSeRBuQMtrvCx1rQfwSG0miUPaS5MMLAulMjDD+AHzgW7endEKH49GXQaSLl+fWnRaKr8DESbGg12uGvPLXVnhyiIFRxfGXQL3c6+2Y5UvB0C7w8egzAcZqB518dxB+7caUOM11UYnSZT0u+04r2QajjMlybrtv3Esc0R92FHfdwYCViTk99Skr4fS5zYlXBKbeKLwn/x7zQ+RuXofcsIqhEHH7akD6RYdhRn+mMN0QAAAZyli/vdPLQU0ctifPa4jBL4sTLmAf4GVR0fIWmTFhBtTI65+GeyuGwTnM64zwCcYrhpQ2JYPGuanNlH42XGzjO6yw2/UVNoQtsJ6Bqst5upinuNZLYlbvIOdjn9H9KiYfvDinhibvKDPiMykJIMAa3Sg49XLu0s/OReqhDWobyq1G0kYc9ySXJmybQXdcPBinyZGwyUaN8w/o6B56XzQc0zpSZs8eAAA2tgL0inx7WoTmRT4baE+PkLA1j+bPFfCOu0kSSa1e7BhjQDkBb1ExKXhhjARF+jzdbuKzxdsw/Tv6Fuij8oNQhsVmw/A+PGB+G48QYWVhoHMMLub88XzgcpIfpAPea8FBpKJnnYu5Fi8T0otNxCD0S26WHUAoJ8Vqwsgpc4yrJ+IcuAE9xL8cBMuMBMQCKHLGcLC5mMACQSp6vSqUHDM5Kupen6VKPERPVhksVXjTtjYKx3/HxvINPdK1bzVfBCMd0WB2hKhiTzvPkcSljC3rXkX1f3TyHSgSIxzKQED6cO9FzFLTT/nz1dzk/OyX0AsCoMCJtzGEXi9UD82BmIS6ottVby9K2QLkJ5GJ51P56n67gIYbZuRY84UCFcaPUAetJPxbL9/KkulocUtrVFfv0G5NvbehGnDCwSaMAXJDjFdlqTvSxFG8+I2oG9dzr07qf7S0okABVAEQv/81muNiRHtEfl5RUSDDiwlVg2uO9AM8W6Z7/DdcPXNCeLJMcZ+jBAhmA7vz1MH5AV6gFwTP0NQwihwlOdPqF646OjRaF14HSTO9oQ5pjuWGlvuICRfpkbWZpbbOOzz1dB+7kESLZvid/8sosnijqkLcIY1/5QvYmo8fzk2qLHHPcXl4lwlqwkCCTePvdHUAzZWmgwbFyah1Kw3fRrZs+65DKMzjY51uPPU8IS4qiyuSe0sMRXASie2X2aiTo69AaEpHSibHZtPXUxuTdkHLLD37uBPkzUfaYiRvo3bR5nz+mnlhPN7WaBMxz2gM013TqXa1qJCvvTip/kjKUh/bQtDpSABQHzK3pL3TfcbWpr5koyADcLpY0c9RoEZPYBor6/uZ/FaXSJ8D9eCNkoFg070fD8U9DyRNFCYGikqWHGkTXu6nff1wVxI9NNqL51P6BrsMUV7+lQyCeO1d/gz8RUo3J2APeTgHm9ik3ClqRQXh63g+VaCth4ssi26aai0hLsVwg5jPygiLo1erN5mfgo6oCBiIY/7BwmU3R1QMH6NPwstkkxQb3Gt9qgHqLfpcDVlg3Tw1WjvTfHMzeGRBFNw1s3yEuYIumVIlbxzKSZuDV5wAE1DG6nkhfifGq/2n2RHLEfMIklLxmU30JxXxWb3PB4H74CsLNB7+9R6osColpbBCepGL6KXLKVeavjPmCUs4zlMRIYchZXpcAdCIyIghKE/PZ3u2iCGGW8PUfZgTqbS3trPn3JEtwHKZXk5IWBTTLpXG8mycdg0bkRqnzomonOxXC1NKKfHuTi2oGi0Jwq6Rofln2iQXQDPTma9fCUoQk9nXzUuo08j466Yror2eCMROLa/yenCxHGObwlucS3+/XXAbsNROexjOB6oOfr1BzjcbeEk9xXcl7ej7uY9+UnKq4dJ4ckOL/Nf1BaoN6e2oOHbCwr+Bj3YXGAABiMxJKjlc6KzgAEssjSbBjFVCDWsN0e9TkBm2/zMwiAnvNsKxZbQ+/oaV+x5WQisnu5ffaxVquQNAiOXASg0OfEurr5ynJdzBAthEGsj7xYPGFngksEERz/cFEq1i5C24T3QSmDopKPvUUlsAggh9fbuwZ1l/6XICdwmeTsg1nn0MeApH4PWaaY5+15sbPp27DqMi/oTdi65bQ6NWobT94Tvbi4sIbA0KnNLTZGN+d5twGp8DqPW+HljpSwRXqSom6lIGfdGQjKA2JejijeQzcuKKpIaWe36wW9HvOJ+uBsD80Ul3hz6Zyb84w/YmqkIoguZJwAk7jc70DdK2Q61TyB3m6PuWuPiflot3MNcyvyHS2eAYTFndDMYq7j8460IY32ov4FavPACk+CLHBQt3j8Xjc5uF3Xy9HD9gGj5TlaRJPZC+XMSA5kKJ0dd0pcghG4MxIM/KKvdg4d1l57D8Hd8UlXTdXFj4ncYu8vVVEvoWS1V1pIcojqpmVngHMOVf33kp3nPWGGZ5X0ZyVSzOqmplL0smo2SS/CTP4TUgkrPrW7wyOtuAWj8fqf6WWu9xzi0DNnfKOGultMsVBBZsr8WFoQk4mJK6BqAZ1h/5fHauLRtIP1W2zjB5rbWsD6s3Z+DMQnNp51kq+PuNRNGLych4MOc/K1RARlLl/wSvXyjU+0N+WWcp7TtfKGEmeB7b88tocxUPqX/0uPBVc7kjgo5IwD9p9FnhZnmJpxEKMasXjmVPaEjHRPafx0Lu/dYEK3jRYLG0+KiKSZ0Cocgu7oci7vMLX5zmGNZUTcz+1Gh/Mvbs5d2hD8z3HBiwhVV7XJ59J+0swIz3gUe8p7W9vImQMgffA4AzktbLx9tTsowKcFz5am9IROaQBui7Ii2PmQtWZUG6F5oKtTHE8QG/iZ1DFS5Lxe5zNoE9EgWHcNn38bGH3yop0LpXuIoNy04+Hvlt8Ud7D5YyUF8qTIksbadoNaXbWHdUJySywAJdRBd9VXn4JQ00cuDDUJSwn+vvuu1p9uoEQ/a2ptbhx0ugI4ALkkHSBhk0nF139+8wAW+7a08rD6mfqqN3ASKkX7Bm5SHtfzCps/ES12mlYpu3nVtfYLDdDzuLr4d3P8bZeJnzEzg7a8eaefSTPOxGgz07rZv6r5H/tEig3G06tFTW0tvR/Mp8ZtMc3hfzR1OMgZYctx3nHu/Mpnq7tcm9Dxcnk+3pnGq5pVVBZXJoAOFS6qTKdiWRLUj6O40fcLTEG6107LHCVcypxeAU7oS6bJ711V5L2jTmF/9UIvcZH+7OreSb8Jb6p/XjM+XXTXo19XDXsOY2IKdd1pPqbUBSJZ41x23YxKR3iJxxdefLRtfqueFTTyISgbZzb5eFRNi7UW/2GU48Vj1urQ5ZeLX9axOpNQ6iM+gFRj1eIl/+ddnPxLrg9dotY/Z6SsYpk1VsLHTzHVQaV9i75pCO/SoA9/j7Zqx3g+SSmKFXOAdvVRquJ+az88dmRN3SzpEElMA2Hs1/S1IlcwvBy+OYtXPnaKdOs96hyN/Z7G2T9Lh9YtSvm0sNTLJKAZnJsHIFCr62BRQRF7MQY5d2WnylCAW8GqrrnjA1uMv2N0m74n+soj4YtFKRp/b3OH3wA44K0lA9athSVKhKSHdW+9z7Qel1IbE9GYJjUtyz/Kqhywb0fg6UaHO0p6cs+JYJXRMmVNTpVKx813pEiRiW4m+RDgJ6YX0+By/Cp9P6CbJPSG8Am825pJhvYwXY/kHS1ARtEcoGtDMesEPq8IE9rmRniI9yxSZjzjcqm4cdySIoqxqIZaSYL+vzC/Vl/jBPU2qsqVdZD8oe2K2BOZ9X0AAAnkFoBRdd3EbVWHwLMXY30Xhz2kPnuM+JJn2C620cpExmOy8VkXWNNLmFw2ZONbXSurWoyCBJoVwbMhvVxJvt+2ehSQ8lKQ7ywZJL4O4Be06tMsKL9LL8EY6tSRi22VdCDs4cT19gSqG1yM0WYeAwh3KS14I1+nQBAGlOsY9X427JMTBgjMU+sviEtIxgrAjNKOa3LQpgAMv9emX7ATf5a8VuO6h+Y+25kCJpvK+cnSPsUkHbN3MXBDemobPxEc+wbSMwgnYkUCcjy7ERgSXF0c0NGepiXITMIb0ZNEmvvsDIC7QqQ9zZ1JgIdXXBnZ+9Yp52IWS2HMx4o5wcCY847SgaquFoPYcF+aqrwWOtQSTLWJz3WXSaSVPJjwYlr2Z/AGuxrdHUm66FTdn+crWGybkmqFw6G9alA6/Md+hrM+Wqgs2gNegLNex9ceX+FdWKpw/rh/e4sT7NKGQcra4y9d3tJ00lYrWAgDO+cNQ3xF3C4LdLjvjdoH7Y4ehIuKw4mWnyidFN73ArAKd5rSxc79CCfs3fpjB/zliuo2pFPzLfK5+TGPI7ZUnu/QTH8upx3/Q00PlQKNvPERE3T5NEvXOIdY1wgDrcPOHItJSJreEc3Fu0c4u4jeIWhIvl+0S54THc1wl4CH5tb+o/Mbd+Vf9owyf1Mz1XpfjC5kkmlUqBZ9c64sJXpmseVxrAjI0KyX2MqTEt//jjXePe63kndb175Ly3cOMMnzTQRc4syZFzG7MUPAsuPGqBYo7gzCF6TUjpasKPgwKR6zclZXT9rEuJCLQzTrbwG7iFm5/ZsEVefrRX6KgfveF7wOhttex/4y5se1lhwnnYyWO+5hdrIjC6o8fV1qyRndN3TGXP3L3CnklN6AezXATGfV1X3UwK8nLMsEQ2Hpbnm1ozu2uulagk0hu+vmSo/2ceX8737xJprkTwIC2R2oPlFemlZBr9y5jyaTDudVjnzEvxGc4fcwl+YBOlOTS5gkEb9+vFV8IGF6t8GYrQfQy4IoMI2rF14zs6VzddvGTTXprnh4fIsB1RVIMQHINAAFjgOecaSfZD8nyM4v5aKSk9BeTa/baXpftAX7i1w91cOJxEaNkgmqUJ/HOWYQr0xUg43bU0btCU7xtsAC1qlMH3I9Ja+LEQbISEMbpew2gJX12rUd599O3kHVT71JUj1JSgNX5uO9M00huIOjbHnStv/Qlz4IrCNBzAwhtZgMNl7mrM5vzySSti5VCNIDWvC55PNLKprAChzLV2H7cgnC90DSR06pSTbC6iRbE01lV5dYe0qXCQtg3yHnATO+Kl92fBo3SvxA3ZTwNczgI38GeTnjvKnz1QLwcIXjL7XZYqeS+Ub2gdrPI2GnUfaaGXT4RLTzK9DB0+MdU+x7Oc+L3wjdfWpKJld73yAiA0HjAnvi2nZfpXppMcfebWe7Vvuvu8HhmNRapIrINZ+dsaXQ9EDaQlxMdKJmT00mb+KLCvdHAl3VjAAk/dU/junQOIJbjMHVLiFQaTX5aEJFFAyxI3ciqWJrixkGdf8NcGiqPI+Rwh2Hv0xqw6IPI5wEueglutKFPMEidrHrL/OoT1I+yqLZ3eCrOvsdkqR8ioYBCiig17KJz81/yYWeHu/jQFN4GMp2p8apmAsrVg5c1eBQWSk3g+OLdXIjx8E+llUwBct7f79rt2ive6zwBGFBHP6I4saqEUZp2uW8Zi4/9MwEvLvE+l+1koqDThJekJS8wM8DSxUKzK4LefvkXjVTIphXbSTDMnl8y8BtMRMr66jgqjvutNySRF/ShChI7vd7LLkO9N8Ki8heYae7MRz2W4mPL0KIEHzqsft+QVlU+oMoTA5J7s0PbyQw273n48wel+Ge4KMvXw5+tkYPn+0e32hJEMHwzWKjyGSDlxqfyt+hwvYxOPpDmEW7VWavtIj9ZjMISturjXpIgTJ5ndA0FhsrsNNkYh2rr2XUYCE9YZM6VDiBO7jax+9qhk78dAOhnWC2UejLelv8NWwqQHD8nWHZi02KXJ55obfahSuApNYutOZVIZWCtHJNBfDLr5gQZpcoJEw/Urb/OT5P38U/mQzWR7sYnIa+PRPyX95zWz3fMV7rMpACRhxyR5LKAaziaVD1XBqzpg4J0a9z78/GeSPqHbFZexyQCubqJK5r/oXz/zQL9UehsJgGKqdfhwToI4t0X16I0Gub1NFPTz6P0rWrmjVmpGF9Gxb0HI609uYn8puIHeqsntxlG2x3mvZAKwDqDxtkOM069+SHrdwzV/cBv3gDo25b/Bd6O4gOPN3AwvSw6+c6th7gjupg2+QsP1ok84AJFb+iSZ+ySpyexv1g2l/7umMP/te30joV00h7r8AUH7aKGAwUpGMlVGhVJAx8/mOZ5vSSW2zQ9L7QPGd9uTUARUweopGY7tn3HCbED1LE/vUPhFXa/sGs5a4IldXjd/Wh+FRZvvfb+G38ZNStqj0/RonMdJU0h8XbhxtgK+F2lgB+5ghHwhHLc687JGMZRLdnqkZ7f9o/JgPAsZsH5NVHf3e6t0XkMKGIdXX2MY2oBzm9YU0C+GuqzMNS7aT6ldAXISZoQwiE04CwtYi4xX2lH1drdVuJM3/p2w0wwHEar1tUhX8kzWZ7wP0Hr9X+BmHBwixQlBjHnmMatWhBXO0mh1XhUfSY4LYd7n5tIB3Z7MQYEjnRhvJWbaYir5KpPzYOItdov1EHT2t1FIO4gZ3iI/IgWDK160LpvcpN4azV7h8tdFN8nuUYjbA4rG7IYmknXlVxGPWAQB3zD0G4+UdvivxRlwdBdpUGkXjoFhfUEshmAyCun63Ck4CZdsoAM/It0S8dSefTBjfJ4k7jSMadQiPFWLKNSbZb+wLTTlgRNW3+NL9ityH2/+z34IAdmXjdV/cTcId5K61Xiw0YUKnbWUD81TnLjhRb07tFz+VsDrordBA1unHWdmTkPxeSb91602IFc9H05neMOmCt7Bd5Xqz47O0O6P7J7+bwp/yK+Cq48UKcjtMPF0WrPOUevDFofcafkJoFHAqoMgzRdFTKTKyBk9yDyHdgckL0DKA4PZUkRXCUhHG3xSn+SI2GRhUrhpRx2IiFXzcyr5LWiKrd693xQJE0+p0sWL8FulOZIXtIJNTix02VLDk42OQcu/UwC2GsByxeo8VBVfizRcRPZnKCdzgMd14AbBkPKNtkNsuh/7WIIOJiRrQhep0LdNwgOjzRvyNZkDrJuC6WwcuPphzWnY578820DuE8pk2XbRtjLub18fo6W7Q6sfkeGYCdxfLdpK+2wBK2df+OSFW3TqHU7MKs1jpNTrWSwx0DvkxYvqpi65LLndh8cD+9eB6tvb5wpDPA12mc71g6xN5ltEVygpO2cyxtx2NW9sH+5wt31j8OM0xPG87QL4UuLIl0AJsG5mEAFf9OZlcIDm+B0fLKH/onGLNn7Dwac4FRI0dRq7SeKYzz5CvjXAEnP8PHxQBazLgInZabLf89aJB5coNlPRXg5cd52sbMdZWw3rIYuQ+4huybJTrTN73o6BhN09H2+cYLMnhrubzTGYEWSd6ECO2ay+1/LDftemwbsPAEf3fESznwr1Yh3DfCL/+1XrdeMLeNHWJgcoZ8Ag3oixOWheBlMmGgC9xO3fSr3RZ4AAh+8bncGik4I9su/DtJZIB1dnb8TpMdMS3+K86DodHRh1LpqBYVnZ9fydbs5dBMR5wnH0L+qF6B/2LslR//ClrW1uSF76hrskDahbT657j98XnIcrhGU8sFS1YJDB2Z08q7P708xcDiFWR98HzhRSUJb+/FFewPUMF1DaiK3CWHZ6pPs7XoGyNQJ7nzVwgpbBPw8gw6SS1XRSbCpDhL2b3MG72fRAsjg7MB9bhh3hEH/spUTiJP5IaPD2UlmWWGI0cMnHe4NkyjPsTTgjLByBXIJXglJj/a5Z1Fa6oENCDSAdcXq0nhZeyu4uwwlR9w9jRdPVBLZfOXBxvuafexRnYBGnzPpUXv5iOMccXUTVzGVexxg8djC7RPwaixezIhydprO1QYRuJ7lEFea4OLj7uFw7J7rfvNSxPOrAwNJ/FFm2mBDnrf/mF/+eSH7qqb264DrlMkWK1IirTU87pLhWFBrMA+ITQvJcZyBtOt9tEokxVz6qW6sUiQUQ/TDbQY1yK4X2Pkkc8d/Uf1tNh/Dlct6IvwSZqRNmpqxBduDJqeX/HK6Z8HFfS6x4DIewDWU7xBgS6h1ausC+Pa+pslr4Ka9UftwDjfY64RZHofswgI/eM6NEJXu16ezJn97qI4GisGlFefcakyLGz7gVn/TXhM8PDof2HeGFwnCvmSL9ieLF4FkjioIiOiy7U50b+4eedyF5GP+ABGqW08O7xdDoTVs85+6/b9hOTlXB+eZcyTtw35O7ePm9HX09DF7SHckyP7q1A5HDk/E/skNqaob7QGyUub6gpAvNJWPX8EMnqWKl4zeeOuYrgs4Qxk99bzhg9Q1aBp5bE00hjRq1kfJW9E17xnrSvB+yazH+i9IdMfIF6R7ES4aoNn1aZPakQ0VNAAAoujiKMWxpzRAacKDuy+tuatHX+5Ys1hf89oSJ0ZU5l7sRnFBT5k+s81kaywuVt2PjoZviZug76vyQHoygLn9S80W+d8TdP8OYYqD/dlkx+aXm5oHZKoCjHV9GcVVYe873g4g2wTp02PQ2aIrSCfAtl8VmaREbNqKtfZsoKNiWeLBctdcqF1PRQBf+Bgosy9/EA42z8HR5Bo5zmVzn72TP9AfZbZVeGksahO+VgK/Am+ApeCwgC9TB4kvngjbq77qGmCypZTEJZdqfwI3NfJS/dtR8M8UrfadDp/6EwiZIr2DxCFKHkVqUeSSK3lv+8+LyovglgKryaR9As6Snbd97iwZctvX4sigNVr4kYZ/vh45BDhWgHn57ePYn1hpqaRD96iAMjQPVbpESp4iOqfU4HZjH1iaPndoRnZN4vNbAFrDW5PyrZaX/uou1A8VQeJTlkIiM1EcI78hmpWh+qM2OReVnpED5Mydn2CDUU8kTqX34zK2dgVpHPduvb4awkGgoEnq3zrO21clYfhD3oDAmEnyX7sK/R+NvX0qQ2/3CsYjd9YQHSRKSe0u9BAKN09UpqFSwbs++DLsOwhARuUJ8AoakvjwG4PXSPCtYcdkcAXCh+/8c8C6OhHii9N4q8Wae+WYttus0GqOl8MGWsSVstsltxnSTPtuxtpSzwZ2/D3Nr1iNytWrTu6Hu0A40+KL3oam0sLfiF0ARevSasnkjJncjezm9RVYIztNo+tWQKFXIPUaneq3jbuCFxZapnFwiglHnMbSp5OF77OrcVQawwEyfhRypProLqd3T9FKHULTlC4LDWAc9O2tR7aL9f8+GYJxiOFPxGsKrRYq7/nQNQYRtBBkV+9j9zotgAIegIhLAHRKmjQlJnw5JDu6RHhGWbZ+6Lt3u3IrF0B/kI7Tc3EtMdyKYE14k3ldgnLFm03y9WCBHs6BWJjdrGJfNQesePp67AvllYZg0Ii04rkZWH+pQSUEfa/VHzRB85rPd8qmzFBUbIeVuPetNNFciNXvEzW+m/XFJKU6F8K5fqr2niLY61kgqw2DreK1gJ9UeXwC+iTRpenme3OQi9yY877I22Nz5TUg9x9FVUgk8/br/3Agnvg6LKG1w0KWay3QgQRD1W2LkkS4h4nsSEFOTqmZsqZB1znonDdP+X/4vbftCBOK9F0/6Wtgbp1SqZGQyVNOJ1PAB+Tybxw5GqQYHspS3dR3l43RVVSx/Jb61R9WN9oXoUGJ4ZZsM1PrYonoGKON9KDdrJQKjuAvbu5ommlKTsBuNJbLvU4M/VosY8bBQs3Oh2JBQmHBXbPX4gxrRBuWPuBQXbH7CAvZCA0oE+jQAXVIVmyzG4z3XNMjTCK/x27xKD+ZQMZlnubxKMjp7iXzhAIAAAI2A0r5ajK4OABP75BG+dc6AtIIhObzLonz2bzUXbS6ImGs6lw30ZzBUVOwo84Byyqi3wUixo1MZQpHn86GYHxyiQ/cINdprbW9drmadeXTbss8WwTeVb7gk4rrogVn2TwkDaq2ghTYffpVAWc2T8bjVt5jN60AOkJroSI2/BnsI25xyOdRGSOAEe6QRJfNYxSqhLZjQt++ZxTe9+afGCANWS9Krm0dzW+8czcSlxnOb937CI9bt5+sZB1axZsjoOHzls8K5zqRHGVzrdjiQP5+NRLzj/v6xlUDIHcC2rPVQLtGG3yE0sxkukT6JT+ArH0zpRK7V/DoLVJEO24GnGgtSfHpoiB7+RGHyErOajlsFMowVJw2TdNsBFLBBIj8WkRU5xkeChJQNipJz5+wC0hZSd614aGxs/+JVxuc51JKyNmOLpPn60tBRGH3rIAAB8s5eyy3Bf6ptZUXSG91JIAYV0YPP12eemC3Z8hg3iyejxrd4NXD+pAD9M+GKyHCghO+PUC2DFvdV34c68h7u60SPSZvcnniP6pu5NCTGg64kjsmq8x8t7FQRaAmCryAgUHqj9Gtx3Rr+LCXVopfmB+Wo+LfH6nF1FoRp6CUd5M6Wk1MedxDoPMKa1usOWb265NfY8+s2VLX/VcZ1WbcCjm4ZznLVBr8gv6hNaSPRgtczAo+G1mh40UlTUbLPBmMwsev5/xDlNQlxsDb1atGbAPVd8cfhZeyfnZAz/9zik/HoBeosbnNyx3W1HGACZGVWJM7/ihuUM2Pcyxi7sHrin+oLqDVsVlIh8zoFgs/wVKWy5rORDinVmlusl/GKAzzZhQaIjeYliKC3IS/mb3lcyp2GEQBTtGsDJk84Oe/RgJMEfj6pZiAPzb3fcV9hrDkZaJkBcUsrtHQLZghMjxNbwL2XVi88HAkJ7DgmVwtb0eFpeWKJet3bCPIkqa855q+Mp3V/+5D+lxpOQ39xnBqpXHUllrq7LtAqfMpCrcmnWBgaQ27X8I1X4kwchdJ6mHTSr/n2cN7w4z8/z01PHHDP+Xil6DbxeeFfgZ+eUR89o5AtpFEf2PZ7Yb3H1h5mf+0qnQAxHUcTUI/Lfx2C+OcxDukNYk7TSepwRJDMv2D2RbGQJ7pSQ6ppVOMM/+9jiVrYW4KmmCzzjKGYLKtP7vc4CuyvmvR52ym2+4g6998woXei+gqIGTQJQQxuGypf9NJX1vsewGYrIqp9fOAR8LMbMFrCTauIMaQus6PeqrvFea2plSC+kqTAY8odbypbEK+/K72FO4Qbt3v0FA2AKZUzZGOV2PJ2IItmUWVZEnlgpmXKOBvNnE+z6TmFK5YQyiqkQOCbqHjFWJQSV22NJJi+hDbwVWvV8no0KD/MKzHT34XTYK/rkUEZaKDrtjrqR80FNZBQVBKgjE+M4VbVdPOpHs0bT7uImE/4pUitrAoTzzGJ8fbcVCIW6i39OG3X1PzmxphojRGz2gNs9awGqXUPGze6UfKCw5MBnRDS/1clk7R19Vxiv7C+56O0VnmlGN2iN5fa5zrxCP+GP2mwco7OJ3+F27Ljr3XpaPNNRGXd31/EkHhetuPWGLx5pBVeoz+05cQVuTnmGDteKeJeGIQ1oAN68HPy5nextYCj+y0fanrdS1xb43lg2l9CY4zS0sNdEJrh+r5pUpzO3nTBXGQXnWmEbEv3/G8oHRHbwcIdNAtJeze1TkeqBARTsiCm+uDwkMKt/bPbrV/AOxOGaC7UJ7ghbwDRF5Ra7hJAb0lx3Ik74n4gPMi3sklDwAtnqyLdzXkXI+GMNtOsUZuSZN5Y07hIfKrpNsQpXSsSZ2PXPedA6u0+g47weFFS5DjI/4cy6G1J09HYmn2cm5uWYTJpCeXX0qW5zwpL6q37UwH1WwAtoA69YJQ2wdd4UUadTs4/JAi30wTMMSyS6Upg9i1AGVzbE2zm8MngveMQlDQo/VOQTu4c4147l2vNVtwuay2JZFMwZUBrif/JQslKWJV4HhaxOH0LZ7JTwXD1yiTi1uNmpPltcScHTGl2HSy01auqLrx7nSTJJUrVAWrrVFX25LTwv1zF/YeZzLH/5u/6L3guSMb/UBlnjHHaeUCMlKggToUCKrr+LDumhQPzYma0vJKkSskwhXsrzdnb6uDgbd/sGb59RnpFOxOjcMLk3fkVW6AzdrSUVg9hMJEUMBn17jHaThdzkyzvVTggliOzAxQPWBWeJlj96idUFuI3j7Alonn4DsTplkon4Om0IjFFqbAFmGCbQD4W3prY+Qu5Ntk9pSgXJ5cP5ff9ecHk09xxlLGagI9XlfO63ZdthLTgqBSMziPoCseJmsQijW8vdpd4QpvcahjBTQvGk9CoNycoYnzXXVi1cqD+mf5YAMooMWQobuadSwQN2Te3354Tn8AiUykZiaW/IY45SRbOSl3e8zhya1rphnSZtBuIR+l+0x0j+IG5hEXQHEn9FwfUV0ld8GIPUw1cyEPUSfT7lNfb34AS70PF+h2dE4PbP/rPXhWt0lFeJrApuV6SIWdPZqD9cFKUAQ5j9JKn+T9rI5/0o2yyoEEZBMdfSuWatNMehnWhU7+3Heml9xowOBACYuIgNgeKKfhNdndj4nRrUEJCjoR1in2UOEjDJ/Br5CZ5dmoKhgSYOzbW7sYp/0vXadXAhvnRcHQfA7O3oV77SOdvy5yVRXWoJpHxjZmrJhW5pspaY5gjKuFS4CVJGDnMc61LMXcR3Vw2mWd302ZHpfryZ1pMj+Sx6QrznF8xqPIdmtz6vBewznKKgD3ansmUhuDqFZc4EcT4etc26QQ6BsqmS0jm3NOwEHpqkiT7n/Nwt1w6BY4E7KOrCTdSQLI2XMcVciQtACLEuEl0UrXgcYJ1Ar7eO7ifzSUD3JkWsfXniTdez2Hgbf01229ESQjrGzUy/BYh5qyjrAe1LyTXYayhDWfjYzrHtbTO8NR5ahccggGITpXHv7WC0eN6CZb8wWIxkRhYjUU41qa8zczmJZnMtvcIRf0aCTPJ6esXmOHkMaCtkuTxmHhq5Ks1P1YGQ2fbH5yLEEQjYfCChQdK4bzu7KcmLMAui8stizAFrvLfX8pQpBXEUrGf0PxBzx3YmbjCk1TXLMTEljubvDFFB2whJ9xy2MJrUHTM0GRKHz6DjdD9zJqyMN/j6N8lwaTBHS0CZWQ9zbl5vz2i67oULPP5asH6TobdoGsKMD86SYtcWFGA4DvjsInmoorvuGgowt7oH8OUHAkXLYmuwuipEuZeN3BjqLumOcf8aw8NYTUS0odwjli0L62HbTfhAmeJDr9PGlYFsyVa7v7FMbB+pgVjH+6Dtr7rhCf5/BI6kSIAbEkq8GpHbjf4H15Egja68MNR6qsHNA1nSoYEjImBqlAVHvNrirgZCa/C5u23OEkYzYJxNlrubki8oTNl8fWyXnuJARfWrd40rG86RDAfLXGb2PrsSUCGSjkUNoUrtIpA1BacDTw9ut1JEj5NbaKsqNqE1lkalSx6dl0So2qjaOhMi9dl2FrMncQg0JDntgdKi6GX1hC5OAMsQ0LMjUYIbtkskFN2WPWXFMOHddHDcomIkwfL0fNBBA/M9ygUk9dLrJcsPYjcd6+JWfnRm/DtSicgx8yl7p9EtGK+Vw5lMeOj9ruHradwmr3fXt7D2h6DhjV/TPbDixGHjZ2zpnEq0GU9PBuY7ZmT4GPfsjIwp0YJhDeHQiwoO8TyDqEJF760w4ocKyUnj2uLWBugpGzx5YDM6eWVUQRmH84h26OGNRBR/H2J17q1ad8YzU3eKzV+qyzY9xh5EkS2yngdRpzQTOGvhNSshwsUmIa/z4rtL0WE2/eIFp2xbDj9IBb/Y8bEQcDDkAirZmIzuvj6vmqNPwj+URXdORHLGaaJkqBUI6oisvHFzXQN08SQkaXBSsHRs3C0W85BnY411J+yZTfsNMaurdka25QsOBcqsUk5lEUdtaE/ILPQnDdUC+bBCfXsW0zBYUmyfM3ShDZU6sAL/vu/ey2vvlhNQKggsD1HJXfcA++wr+VwFe9Zuy0CEBUR7N8RRTIJ5cKgj34kuUu6LZIO2V1O93WDhYkH7J3Xr1PrI+jNh4OJe/iTXnrucEvJX7FRfrjPHrDnDByEUfYnttAKHFEfa6az9kfzmPeuHWxGEObxMIyVWRHgnIcLH0oJp/bV2ZUVT1Mfs5KAX2xVA84JmMU5x5TZvzE7VRXQ2gaWJUvQzVILzZGtK3DN2rvqANTlM0xs4JKlMKCQ+GRYlVuy+nJvmupyuB1Jr6OcSmabaj7WQkNloB52uXDmo33CnXJzo5dD4T983xmwV+yU9O72+Rej6+v4rsLkKGw4+R4mgePAybtZmendIzdWnrfn2uqCmDLKKSd7ZPQv9T72UKrzFx0Yds7KmZBXYjyaw+Hq1N9QLmYkQqjApUUkJVDffJnn9aqe5sUhDmY3DZfEdOlP2Gs9E2bJdvw0PkuoQXrD4CDKibBAw43XbQ+C+avdAA6ZDPNN0hyU/CsjPvUBvO5vT1+2RR6Q+RBNM+7zHjsUOu0WeHNWdFZqmQ8ZHVY/pqUChsLnwxu20B9/+0frhQfEdqkvdWX+6/2UoDyVkj/66N27oGnuRzikZ7OSJmU+pbNc6U8SEEfAVcVKuAlkKnNztJmlVIfRzWPWWp9BNBjWKfnz5f7P0bmwq0XqBu3+0elbH8OLzN2A0WpWnlN7gaOS3Y7u1A0YJLoP5wZLTaNen6qQ1smoXAb/ZiKQ7HZqM7pF4A0ipzegRgVmfSPJYE9jyaguJJc6Mhi/Z7nY/5l8xTiF14W3Yg5JpiwWFNzNyXOt/MnoJNATQsT7gQ+AdMhF/lCRwS876U+XiK7gUGVbO6YEK2kFn4b7Ju2RCOdePF22sEJZZsqSqigtpvDbMry887laVUzNj8ZNnMXmvHpvvedPPbvuA4u22MDrxIqFt//YdjoDsosAxYs7nv+KWSRwfZPqMr3NyZQhQWriH9I8zBUMSO6O+BDlEceqjXwyz+lQuu/Me5NgdDMAAkLSxYXSNuouU325x/+JfqDVP7iYlpekZ7qq4Jx7GR4TmuZLeEsobPTafXlTmyVYyh7FfRP+hJ/TlZN97/sLqzxyvGAwHNxDqhzMf3zkUIRYcrU6LmBoA0/VpOA8ky/M3lQHiZgpm+/cPxhJ60aQIvsgnDFXwWF9u1bT6cDQCRPHd9w1oYni+wfjNoXfRxevCn/lQUK76YpEfy68Qqe9HDZt6ou0rC8eqXm8CLYt6Ckvkjot8xfXkg3c5ksJPZ9qsnYQiTEMs+nijJXmyiDyhhkcr1FfUQXntg+zQs48pLxjV9rU3n6f8fr4hTVsoO9EDUcRs4jf0VuVNwuSig1BV7tjDp37FXOOfaelONijTJRFDKZCYIPbqM0E5Xxl/6cqIiUxuV0IvPCmidNwCjAbTvL8OMpj8AJ3i53Heaxq8tJi2oIt58Faafb8QvkWaLJbXj5kXhQpWhHmLHwydAUVjOgs0OIb1bXR8R7MjdCI5j/mycp9zlh9ofa9ei8vwOE/fxBv0z043ZHyU9ttdixPTRZes7V4sEF/55fZD3XMewoPtvG6umk8KHovIBx9fAXZgppnmsyaCaUlnS7o1MdaD73Gfy+BvfxhNBsF+N/j32kca/q9tZmIsY0RoibQGxjr0I8xjcbIOCU0KqptI45TCJ+kYytu6xV1We7hoolP7ubneUX3dDkeP1ShOh1Bn5VuGSIcpoDai+X7Q3sosiKAxjmvaAzhX1Rd/A6yN6IPlOJLApzrcaHDb8KEPaNbzJCucAp6pDwCXcP8cyd/jlmJP9ae+SE7TPWBQibQ6FZPN/iztmkCyyrzaf2+zI61ey8yhBHZ1OvjKZK/LUcRmOVhS5untyj8OqKfG3I4Q0xK6/sTjg5324ZNYvgI3evk3H9lI88JIZCLWgMw8WVtaTXetjmchDPvy9ffTHwuHd3LZAJ552MS2Tcl+yz7bC8I0MhOfIvEF7vQ3JwVvQyRvBwPZRU/rw4lvtgK68KYmazTXr9Yti4sN167GSx2LUGCylsLS1t6oFmiNqJ/z+mwlhjIK6cI76pkHd+wR5YqU4vkDLPaLacSny1QPsMcLPALh29WTmPwZmOCZfB1baCSZwWZEVdQK11wrMn37SRvcpx4jEI+J1rvmqVa13oRO+KItO+FUG9f2jCZeXraXn5xqzNbzhjlZU3XLEgEJr6H3OYoxfjnfD/fhQvsIA2WMh+U2zgqBw5R6zGNpfMzqJLrG03R+69RHqU9bEgyx31nLL6lpCYZpk0W1eBFYY6ObRQ9W7V6Of8JkSDYkkMrLKbRxm9RooRqwF1ZBUS8oFmaf8OZCRiB7K9UWz9G3FWanH+e7pAaSlCYv4U52JRfSn45sGtPLceE3lfedwK7cuCb6U0Ypy7o4JH/uPLyiI+qeLyIRVaDG5JoD805JAfJtsxoDHwP4oSjwCnl/tHmGBiQl7UNs6NzhODMxDICSBEfytAdLC9S7IxQQB6dHNbDcibo+R+AGayzU0AIsEk/3FYNzOv0GDXULFxGWs7aY3Tyjbbffuj6VJnkX8XHO1RigJwAsBkAM3krifTzjJZ92lT3zJbwCOuExTB0d1n5BCTMeraiv1Nthll1dvRRbovRYhZaLASsRH7UtA5ediVwOKTcrOgNHdOQUqvLuayHFINnIAIoeBzSfvrxLlYZkdZJaCFVT7sr0+0/ELE1ibH477KWfeAlgNfaajXQmeMX4ETZU7i0/0kB4Zpc7i2KfBWOhQtpXjhWhxsZQsPUpntffxaCxwlrBRtL5m/zGANqTulIlCeI/UTX01vl9xEmrKa3QxUcV4vBgQxRoqkqeqh/yRmZx9624gIUHGpjUirAXaLl3aodNkb34iblQe+wyxTlgJ+Ja5w7lUnh431BpIFP8JppTfpuri1X/mUTaBFaXd1qC42yPqMX3lr7jta8LzaEv5DllGiOYtBC6VdyuVEq/+vbTMNRcsYxek/w2ast1c2Crqlz0Q8NHFiibfcbGwSb5kPiBBtXG3f6wjBF7FHg8xM6OXuzifzFTEs0hyQowXXpHItLzv+62VfBAfKP4quh9Z4mJHUk21QysE+tDRDIAC45fgHBYy9wGFhs5KbmOcRNQk0nZzQ7/1I2TU99j8wXkMb9EBQWGZVwh0Vm55QZpLYTpHmh44Zq3UWw7U4042UvQLBikJ9oZnMAjaGOeMbe7cyqwHv+zG5A5/4GdbYuEGnoNeGNT8z2b/x3enNc/5ss2V3KiyjYoCu/rTA5zItlBYgWj2bm0SyTaVGwTKvlFuI2ut75NzMbALyWBsVGo14Q7liyKNpumokAxCp37xJT6vbkVGLPwjBK2tIcvh0GYeJc6XbN56FdOlfh/VNDtDtI4+l4I7ZT2KykVApcOfPImSts8jcD9FtcVm2ZLtDmNKSuAb+1WZyQWsIW7hT/79wS481OArKw7WCNCKK2r/N2yJvzKnLwcUjNYcsvkijTh+yMUsiT2kpUNJZBvCY53mRuKzmClpzh3kuaLi929QiWmXAyKvAV8kygOF0Xdnva/kangzIZjyrpBzoXF87VVpTTPyU/L7TIVkrlnEhvz5my+DWnZAPikOoHWfZqSxx4CZ5LgKIs6Mw4KB1tq19Ck0XcmT1QXaRnrnxKlZPMei27cZhbBbQ/ESDaaz9n5IfOX/c9zVzS3xHjcG9ZQFWcDBOFpoOngMvz1fEain4SIx6kLYa5a6C+h6DiT5jntYnjPiJYY12zElv/Tf3v3pdA4MDQHUPIJHK+4f6NNmDGPaFaWt3wCWoE0ayOin2KXlIss2u5OhJl6uXbTtrU0/nYSVy5drB0UijHGMmhGiBSyq6o2jk9o0oTUpUnAo3gP73Co5VK+w1eanFJcupKomC6FKBknWL57UyfRw67gtpaYgxYXdUWrKxuATB2nxuxJyB6QH3UyQErKMlRiqNDuPXkIfeYAE7y29eQjGmqt816g4BfmkADWhXGoXgAMISrb8GmGC2tKGcTHN8RrBeZhJP7KvwS1W6Y63qx+iz/egU5waVLrfVcCK1Mk83qrfz0Kz6KXF7R8q5V6BuNy2dxJJ5LW3uVlUjk4/jxhC8GkzOdjWuvhe0VpxH6wiST23bq15zW5IMtUW24oP9a+1wsGumwAegvDbY0Co4MIJWCC4ySyCzai/N+eTAfNP6FIanw/WhmBR3kNh3lZ5e//qQW/V75gz4P3oJCJpQnJ7EtpSyF/E5VofJIvvPCV+b74W6MGMy5OK+K2nOv1NKGL+2iFA6l1cfMq0C0EsI28NCoSO/aRf7u1VpeQT5n/b5hJVjyuZqk3swpEX0KSzBfvNwQ8PLpvQxUmONuxmpnGB27uT8UaTZutZad84jYCPY3sNxP2YIQEtKTw0fiasauuX32UuyGzoRBs+TXv477nowkpiJPifKbRx0NbHfxwuWNqK8N2dA0hutaLn+xexHML9j1k4ou/L1NVzobhVy6VjDNbw+S1gtm/ln5rZQpHFa6LVoCZvp9sS/K+05dOZejKBB0AZrwhfS1EMVpqVf0ij9dyjshN/x8mHMVtE8NeQJfK1eSoS9+mG1RVxeyQP+bUrCkwzJ3nLzct6i1Gu73QiEGeFo8+Df42qWGcvy63Vc3RsMZTMR9QO1f7j1c7ErrHL0GyXiew7l8C+UJtEsAPPAQKVF4XsDt5yy96GKFlE7U1NNR94d/vzO1Dk0s/7XY83BAralIW0qdmsFOPPBnL9EgmJkf7aN0dclRggPWrXMFOukZW03EvARXBYGrBJMWYfUE06E/4D2SdM7Xc0TaiqpQ15EYRJsEXLDwtkiMTucAoWRCIIRdTgiOgqhpVhZoHLgf0Gtn6AP9wKtdsLFyvZVxibs70qw8Ex+SQR7HfRYXFsydFXZ1wwAEedMVbLGQrcpZlSHgt4MCT6kCqSrfE9zsMJMeBglhUmsqaQOGUnrWyTgi7cBZJt7MqIi9I0KFNFCkRHn6DzY/c8euAxvDiKwxSV3WGUiX22dELcaz4gUnAVW7PS76Jn9+bQ0XFQvUJZcpQDo7jLlewJ2LINKv/zLMZz4vOpwVp9IkOcwGS3fcH3QD2zrPXYiYzFMutqrAMdhX1Ktyc4+CJ5lXCsyqNVQzl88LSnExKMdy9hmj8YmGUcLu2nUsKDth6MtDh7S9qBSNXJusAoM0+bTX892kiQlGtV947HsDEwGG0gg5wFEqEQ2pcuJBTi5vARoNnknxqvP7zYaHp9hNcJcP8b+eqPTwKX665FykCmEWJf2vvNWUHJUOskLWf+QWLYZxaVo6jYTVyJf+IROcyHzDH8zl60yvXDHQY+vRYthBI93k+WCqmDZ3Gz+iWPeQihjfivanb46BoZXvSqe0fcWzdjFiVb0xPPFrCTrnkTJUNzibtXfH0mA+3n232nxAvO8/bP5vBMQhbzOnWn8pYVNrkamgCVlG+Kakhe53GFVdlqGwRYTmTj3xxKd54SIWsHtDVFCvwYYGhorIMpONWh4b7by2xIyMVWmaaK/x5nA7lCzvd764eRUtSgyDRyzm1KMjdoh4F+eS0I5SsU3KYVrrltQnRlKt3/nDpUD2jmjWrQcX+fhm/A9nNU/q/bx2dzOR9JWhTyOwx04TcmMZsl7yRvzvMNa6c3ntb853pMtG4hBj89f2lmTgv/CniF88yCZzuruACFB4/B/2xCbtcbaFD/wE0XltB5OwzETwmhln0Kyd+u7Z2ixPZQl6Nku98TEC9BXQ2l133nSJAS7A2SbEMYLM5sGxx/uITFYAoXAhGgICSNuCNVgkeDubl58CFyIUTDrAv/lP3T0E9kxEHb7df2tfEf9mHRM0nfaA3ZSdJPAlJxI2id71AMvkItktpAC2smgAeWViY5r1acCoac3UtYXG+opIKH6DSPU+3fkMOw2OP2YSMPC/4HKWmx1RliQHe1NDK4iw1D4b4XMtawoHbSIRIz9BHNXZ1M4S+6nWiZU7nLG0LW2cu6/pFvaogZNqkCjUHHmGsKPOGINu5O2jqiCcOKA3kRQAIVg5If16+jFilJq3+uBblbfkgusvaelG4STgQJHAc5DStFogv9TO1griWit2kz9wwa2rZHd4mOcsIY/cWUhSQyQJhkRQ+6GbRTil2sryhIy/nL40tA9OfLJmn4dasw6osH/XeDQPKUL7dMx7kgRukxKxv9djRjCdQqPfAKXPRSbgbF9zN8TtH5WP+bpmW1MaKYLNMLb2pHmY38TGsXHGkI2hnX4taSH21MaqdP+JnEqqiqgAHA6KayxyKCmepdB9nw5XmBO6xfD0eDLXaGAeFIQ0QNK4PC3nuVJJ2U1skri53X0gqGpCl4JwID8LueY0QEUc2w70NAFLDMu5x4VWuSudihF4BUbMCs4+ujFj4IbsaKoCxvGwGmFdfBI8OwDD3m1aFx9538NjsiRpxSY+UJZHPqhia54JKGB0CSqj95geCrDT0WjQLJm5iOlys5J1tBeY0E6UaIr6o/M1vuifACS7mICrxR4iDfp7W4ttpLO52ahU33sC7dmdQ34BcS+L8WwnWoW8Yy/WkmP/ZSg9okP+Ej8kIrPmJplfGF7hwVWSUvADne2BjLSFJTN7VrBgPWSNNbPujpaSloUu/9WQxsdzP8cMOwuEqbCL5uHijsas0IPNBZudjQASL6fjMEb01Pm0leKWhgC6cEU4JnkxR4uO/3xbQBdgHxs9kheoH3/LOjugO9ixIu5nGPjxvSHa7lAXhOHydAgiDc6+88tnbO3Zh06imIuv4qw3uX9Bn5llJVAuATy64ROMATgWYZIYnjTRzSARfj/8HcFADWw05wWY3KLI540o4udUDobfnsDcaErGCJBxDqwzdfhdN1wbCZrvwJUzfPhXJ37YNvcGBfUyqvLwlrdU1ZdkOTrY+CsYJqWW8KusyBpLAvEf+BX6Q5OCVr/qXKUXVyK0SNlFAvUBL8Kl/snx1EEhGtDRI5xdQrjGUAkFMcnvjEYKh68d3jkNcLj8cnVGXpSHkTTK85ReBHljc5SJk7o+bnZHiGAEG02IMMcrQbsNB1UQ9izl60wY3ztvOpRP9Ut/JC62ykRCoVc+nCQCNH78rE8YMHGVujS4vGCrQeW3h3sFXzT8STBodUND+yYxPeV/0szENpZgufhAz7jZCrcTu/CVjCes+E53rRzDgrpjaidDZh5F9G8czqd3URmc78iWL9l0KVGqhglX0wtP8/+42Xfy5HW7iZ1N5TbxDl4he0oB+QyV6mUizI4FNRMJ3tiVV0i5OsT2Nq0ikOEZGqrHbfNxMy2IDoTP2dmXCenjCsZsnrPDP1vtNx/IoEQlx/BJVLf9A2XkbiP/90rAYJ9mALdVysiDXxnBWyEgSWZeed8J/bvdhuGytzmVEB/cuz4I5Knu4SV7WLpmJ+lmXhNrUTwMQ6dVCFhq/bA+OyQnxJtnztrGoO4jN+IbU02+ln1dKIIv5+8RYiC3j32fgV/L11sY8HZdLwm176lowzC7D8WlFoxPj/ymS3KEyRAGlOM01dMT88apZZnImoQ3s33a0bdFLumJHIRl8xCMWKQqKcOIzBrQ0QrBi9ZmiL7hn91w8X/AKyHZMRBbvF8mTQk2OEErc6dJdtcS3jTN5q20lVYvWFwQCYu6lZG/7yOOQUmzQykBFZYEfYL3XcEpiiFhQdVq+/j3uKp5r7IkVIs/sdbjCljSYwRqqPaNuNoIFTSMSS8gSX8LjskTABwR18jiRa5gz9vD0t7GMSkHLwo/c6dEkZ0axsflBu1ozd8infRO2h/btW4B2R/uPLMq09sfI+aLfa2oedvVIk1ggjGba+GG47ehuKjtO7Cr1ueE/sx9rQwFgEvnYMbMn/qDPLxw2cE0IS6HUIkyhOjaIurIYgCMaYiTxAIepcEREv0bNYx1zPOHmO9H9gu4QXGlTOtzD4wtY1xw+cwS1e5rAWnW+t/Bq3tnX8LELvOcl7Iv3Arnzm5X0Qp7GjMxqKTOEfrhvV+84c32zZMmuZKwN4DsrmI7u8uCAEa/tta5mogAcXmLUBDt9o5P45OU6OxzpzzEDFVrJ9ano8h1DonhZ41dbqPYJ6m/agFzyjmfBbUTdqnfuVMxHA1VTpRu/BRhDtrAp8JaavGiRBqNexbaY+ZPsrhL4xB9byTm9GwazGgm4sabzqi9w68ApkwMa/LPS0V+k27gUCDJF4ZdZ7RuzECHCNU4Ck2avzgCMTvMRnHCVtYl/43g7J0UQJsbR3yFetfr+FOihe1+c5olNAlrUKhPTlBKy4s0VYaUbicFNhOXf2w78cPmnXFskkmYLt3jSpsm0CK5/9HX7IqvkzC2e4TgqMx5ZYeh44OADBotZFxQwDqKBY9VS+pkJ7R17Ni7MpHwInPrAgWc9lUEIOvSUbwgnDowrNAs1/8srpMR5NcuwSGllTLtfp2QgBMVrk3Y0k9YcAr2kOGmREzRPlpq529hxdpHpt1SaD2CP0P8nnJYWeoqYX+QbgOIlYwlnyVixGYQtTVF61gtg8600ACcqFjO/8GZ3Gg7E5OMu4G8yAE1A57d1T2aIsaaCr4PmaDXKXDPaRh74vBI5NxD1yKvAdRYG16KQjtqj14z5he6ExwrJ7OK0ZETBb7v4RVYsphRiTavjdty1uuqnatnKU+GIm8LA3GVKa6l5aojalhq8OM47nJXsOmORrrLcXSQ0QRU+umV+f7EDp3Xj3oPIpdKrtsUHy30ziyvWe/BuBXoD1Mx6fqXAbjUREwvT270NZ/0HGjYaq/m11DnQFOjcs9ftU3g5afPuyNuGuSnLW2cVrmXeN0LXxL5PUaNzPGd0cnnkuxLA19cVWoAt3MHtbCME8PIcikrUd+d3A/4JZN2ubOakiXGAhzcArgerLRyTEbj+klV3RuSHeP4OtxxUKFCP+2psWlPwx7y9v4k9EAuqnA/aRbNpxn6Y0+OfPAw2TFqgHbYEjTSWbZf5IFpbb5UIb8Kb1hSrSaIQUTEwi6f2GFHZxx9o4TZKCmRILN1hf8OXfbGivAAkyDqKLbg9fxWMphayXku+buUPscU7/e52jzZ0yBhV6rPt73TREFhHTGkBAgzLtbnRiddrqLdN95E7BgQAm/Uzu9eC/A38DeWERn+tJYnKbbhPT/SIq7wj1ni+dVB4t+U+fdx7AJ39kHItuqRsRoy8qP0YTQDsnxo8684PRdoqB7QkRJXBUj2yW5O+NpfY+0AgTwQnNpzhKOauhBzNuWbTR9jOpciGwdTIN3He4SvvWf5nk4Qm2Z8XhTPf9Kxv3yGlTV+fsH/2QIwdliE6BWKYZYpjhAg+HS+BTpFfZ2QtdlgWwpUw34TFAZg7DhXUjJuJ4GTrS7w1sdxrBGBiWCI4WwCFp34dLzLW0x4VLgS+AOV2XlAvwm2JcE+Ibt0Cljnn3hkiWNn8tbh/s0Ez2Z2DRwlQB5rJuDmFWcBmHgKbdeG+B3sRRUBe7ssRRRocBEL+Coy83Ip68HuyGgTeiu5FFSWkZgBn60TSd8+miaTEAj87IbwwZE/ZBwrkxoBWjHGUSMx8Gj9HZFH8CwBHAFv0Z7OU3o1y9cywQvITH6RqcbJc2r+yBbo9G0Mt8U7LOQin7rQklVNMHStGAm9uLWmk+AIV/TPs9eFCkdGzJnUI+0fV0xMu/MogAWTyhIehodBdxFClcMPeu5GAS+AUrycH/GenbURHN5ZoP4MoGawqNGg+L2cRrHhzhQd9dBr4/gOOSeJVyzH4ek+jH7i768EDcy55cEC71l8nc+wEWAMTbn9DAMqkUdMcRTE3sdPFL9eqxOwSFjcNb1hvFWbmoT5BPVqqZVYNspqIsWnlm3UQuAN65hT8BPn4IvoKjAGaJCl69K28kQwboKSTz3vxngx/1RjSZTOoXRUlHkJdIaSh80365eNE8XL5cNe7zQT/WC8d8Ikfh51aPS8i8GJT+lcu8DAVVRpitUQoD5ztkwq3CpyBLtoPfsNip5BzfayEYmxmf5Lz1xb1gBU0MFN+sK7SSQStVyqmaAtYFFvLT/JtB6WYFrpFl+gLQYxH6IVFEgw4Be1qk5X6Nc91/lzNd9oJxmRUydgadQY+y+HxCE7YphJtRbIt1bXHZuIfoqtMG+1IbNDtXD+c2kdYT7mIprYOVrElryb3YiZwwz/dXrbILVaWJJZUrtNxHyA1mFKgrPPR52H2mFJqB+mIJsVOe/jHe5nSUIYOdcGNbp8K/VlUkKjexgpk6gbpSDQv1yvp93un+3ywNOSO9AdrzCcQN8yRuF708GPYHEID8MPzW47MoZvud77oVOH/iA+e/VsBML5Ah5pojni2DVaEIdj3ts0R406GRqZNgjZS9o7JZqowugLAtUz7KIHjw9v+snRz7NZ/Xbpgs3h592lq+CMMadzvc8ipma24g5aCJb3l7579qsTgcMImwqioApzBIKzPMOEmKPq3GGUQK5hwIhxheGqSsTSWCbhPwCEghsL1YpFtDaOMDgUNj+YFAFanZeDqt8lxehsKvFzy/QHimdGgFn616fHzQnD4zruiXptBE3nEGmr4gi2wbwsfDgj015rhUFAbGLihDTTHsTMRNkR4LrU1RrEvx1c9uIIDAIV0k8cdJt8txeqJ5PoTNpbTi2uRpP34FwEi3p1qYtgUUlqwOGnL1QEMHq70sBjWQFSCHJZ6W/AV3sTqgSqndM9l9faQCRgRoqsUIDCG4+/ZaR33/kFhJV0lSY+FNTJspP+9HiU38T/jpNEJQTIAEdHxUaxia6+U5jIPJKFPsWwUG/8EDb6Zkm8zGiUGd61FL5fzFTEOigeRhvREupdtCnSIDACvmDWVCs2ui8BJ1MRluVSQu3yHakn1aZdaDVlENu3Gi0Zvz8jOr90KfRRaOzV8S9ah443YRi7Hr5SL0v2S2ESf4oFBpiYMmj7phFdI0oGAzS8TU6Sac0olgjV4IeEn7mC9ntyOOOSioZrnwP9T3JJ2QMNLWNN0e9APKvnthNQTUwCY6EFVF4CDfc8hMPLdwP5n15itre2nBkjw4g/gaMhDzuodguDy4gI3MTmmXWrQmBp2MvqLrCDJvcX634nZog/a+2/2LZf+n8vv8ZzgltOA74vNlX3YuwMy7hhJXTKT5g/o26JPbLwJQTzUZzmiHewFn1MmGC1WJHoh+sTj89DhkW4eUwZspT9hFgsShfpSL4gx4mz1GP52BvTy7mIu2jUbG9iCtf5DpQN+osUEk2h1Nq2uuMlApv1chyZRQcb5UFtVuU5FCfV4zN+mhSrHyJ5yH4FkXmMmmMyHYDbaoDDHdS+dyRJpmETM1o2PpQy+sgXjXMi490rgO8cd1IWsUmdXIa7+aP2HrzkhuZ3V6OqCFqSx1ujGhYYjnh1bcyw499XhMZffcecdMg+6qAjBDrAusFYFy3dmfFlfE3vd3TkJfPDelFMyTDw0MMZQD89jdl0pJjWxTx6oytX2XvZqBm/1D4uxMzc1JgHy9VAsDgvIc7HkHj/0vP0iiovq7sCIoeBERu5XmenCOWoHu/c7Wzd8ILBwNgv3RpqSA+aICl6PjxWMBofHID9WIobSarlFpAbCuFCZChhV50S9zrxuAeQUwKRgOheE08Oto2Z0HiN1fOFqfs+UnNnpS2vepRi/jQ+8AgksPSpO17APOuKjSFu8GrFgxCpi4plMThpWF9OiUeh7uZDZ/85CPmPggnitjBpNP3mwwe0zVrT1Fv3c4OZtzzs8pTuXjSgGBIXy6nbOJujFx+AUkvCBtjwdLLhBNogQy4FfPYL3Al+a5i4wvd9Tnm6GWjctW/rgeEZQrKUpQJrLcC3ECr8R6DocJ3qqOk36d4j8h+S65XOzaYBabyp9CpldCTq2dpkZCCtA+2LK1PfqnUZGXxLt3iKFTbJcHz9h3mKhwG4djYGHgPqhj7AWh5MTHfeaJWdLUiRa3dB6ZrC6FT8vAmyAvAN2Rc7Phw/biiXF+IHg47EBSxF60thh5gUqW9BlEtW8fwexEBNnmm67vk/l1LY/S80Ed2DF1RuQVZti9vJLAUR/77EAnbS1gTWSMfSNhc9GvKpQmvl9v3mq2MqNJOGDfPP/bQHHgNlyGn/5OfBpm7zK0npPZSMz2KhWFsA13g1Yicg2t3nCt9DPrEM5UvgygtyjVR3dqbUVC6fVdZEiPV5RyssEESb3vSqlz0FTVsDLId/G9udUPtADZ3rz7g3/TXddcjLaRl3QF1JJuhK/iI3mi03aVMDQ2Cqyu/pYGXdPeb8DkjyscnE7QRp6jvtGQ5xbQUVfaCjbheeoalPY/We6jQ5EZw61M5VljpLipkMQKvEfN4tf+Tybej2UdhLSk3dMGG/50P5U0upR+ymHvYk4eW5fFcGIRMuEULTLxPAGQggr7Ei+Vx/JLemeLnlzLA8Hv0Y+m2KaXym3Ims223amobTuPEDoETYzbtkI03SQZdXoYxOgHTDAfdVQ3gmPaEXHZ2uaLY/qfTM/2u/F9+3gHtNBbgrwhbcmDUFhu2oB0bRg/SI1PKMVzVEIJslJVC7sHPjC7jY1q7T5xvzqmJ/6YhmeQuc8W8Du5P5Jlw+cFxvCZ3CzUdNDjRjydGRlm9Y1yZ2v3yFS4bso7AnOnWpY4a1+WkMwuXb7BCuwhzxHLYr7nXUPzAX+8PkG6o30Ph9jWoUk0xohlHQjz1U80fMFsC5CZD5xeK/mnND5P6Es/MEfXM6DQ5nsbuNknwqvRke73c/WJXGq1V2IR3zxpG15YuY3+uSzIy7QWLKEsRrfYRil5QRkH09g6U6cz4Kgi39djAcbZbw/Jvp1pbZKmH5V2AaFSxGaqaxP82aUlBfb6Imm7a1qMNiEqpv+VXyN3rW/2+XcotEFpkUMNmlGL29Yii1lBVwKwq0FKGVNp/rQim4Xl2ZmmRWVXevXkk57iRC3XfuSrShsV0b8NdPBQU7t+wos1NQyRwkVq889+SUfy/vmsJl83BP2qWEO0+4zhs54n8vM4O64t55hwTHpUlP2G4c9AeWcAPh6F8VhqCUkHnsWoiqrCGNSJDAjWjGfVNKMTHqZ8D2wNPEWTtf3OCAyQV3fewV/WkpGGw/iwHlACQqh1wR5Bzm9scp5h3htutFy6z1MECTfgkbrmztd9DqjnstJafY2fpHvNsUOUEuTlx6V594buDu3icChXP2u4faB6BzQ7i1c8rqPovo2l7T3dgxNXPDlbSS1vNB7Ht0Bg07BcRKNvlKX77op3gF7w8yyokYT3j2zSTTaKQgO/VJqj9ZE0NOf7AD93BYyrHlPEsbcVjz6rHFgfI+YJxmSUIZraxNJlmneGjJlwAbBom0uhRuwWQAi72H3IbzTwrbmoXBs1DHLRdNldDDOrZRbgGjHSoFZkx1QljP5i2S8GXlwAkFZGh7D7zZAM1kjQDgg0gB3y/nDARem85kpDh812Db72ElSHThJSz0CgXiipnGZvNoLSEPyG5bI8zYV5JJ0YTcDo2wt4KJnIx+9xJ/VrK5SoWr9m7uIPDNTlm1mYjEcVv8a+qbMj1RjnTL04Cz6Aewpfu7Ni/2/ukKxHgAyTuhGkUrIZ26ncxGtpUvh2rRApOnAGjC9rTlupLGDo2jH8xX8+SDHrNl9E30ix6HefppmiWA+jBLB70yXhrcSRixEWoRuWe5dqzkbDnWZZ2/npYX1Hc06lAFnrMG5ADEGR2Fo9NU4NpjAQdDLF4sdPTqin4xJm9ICwZ0/BYiRoJeLmcfr7F3MhB1C5DOLsrFuHCaeAXS7gHP7TCY7w6gLX/rd5+Bary97Vh7sfi7lIRWgNlrUCyHY8hTbDvLnktGV7nqx5itnibUUE3Ht8Uowc21IJDYX8gL43+UILnamJpsCVYrlozbNvlcBIXBypf2ZnJaZjbDfrkdncAifq/fHQNGYSPTxAjRkwbxHSsSHA5O9rVm6UAdsNiT32ehyB1JpHJWewYqVCtvNU4w+4Ru9UTfiy2dDh1JoHfTYEALcqUy5aBzq45/bpq00DULkoyQsugxuhM5r83bQBIoWV54QjHEXACbhnipVe2Lh/gC18WlpfrUHUpADSZu9d4BSQqhfvdtC2aLNEdRYfXA0WB3yMAUcSY5xxj7BK0xhIRhQpM7SeWwt/d10XUitqWA5YjhU4xElUI4Cshp5RTT2yql4lKlSlR6asnan/pAitYk7avWRjqjJzpeBmuMuPQOSm2RvKoYr8uRkKyg70IsxwS/H02JiuPagZK6faTWuGo6Zhi3+dJvKsNIo9POQD3Z4zpXDbpByxha2InBSORoLMgfhDzFqvFwFgLYqJ6lMj7npXQWcMXPlC+G+KbcoAqRAADeU68aaDkTtlcQG7XmQ0sgtCxZ3SWqn5Vi8PrmHR1zU3ptuPtJ/GEHvBvOHdBMDmzQRbNkflrr8RTyoYiuLOlK8zGK1dmAgAR11JMtI0t/CPZ9R9JrjMk6kF7IYLEF05ooSXCr+KGdGwVkeNpmxcYQ9g1GyoX1+B9MuAeZAQCPEyJW8UheiX76G0OfLlzZ7HpVtBp9mQUXqpDlHUZIGABbTuzvk4RQfFaGrPuYOTIoa/LbXkehovtiNuMGkNa+DV022cqshXf78haUe3CyeJM11ARcQxWtCtol3Zpqy1h56eQQXmqNFOFxz7yXqfV4/sEZGBzUv/5lcqFVIsr1Q3I0sxUP3H3jBu1Fs0mqNC9J/VEvZEHjUETrmW1RAe55dE/5TJywm4LIO9QbQ1rSs2boXeTL2gt/InEtno/B9OJAsOA1UBVVe3Zc2SE1vBcVHCA822zxnL/uJ4wgfLR7BUy2SyDuBk8RYwiOvP5J6TYsJ/OVyMdD3GeKUBEwNKMGCnumNDn4k4tCCLisjU7J17rHpbXbiEf5pq+tey6vtY95tTnbb3c+YF0jdQvlFTpGSsSYrt1Z540lf9/woT2JRS4CAzbuNwkeJdbpwDL2GDhBfyqWZ1BzYWLSybO0SLwG/ooHoEj7j+yT+re+9f+nxcN275Qo1McxALkBCv9HLE8wRHSKHMPaGVtudWdDvX00edstrR/r2MhNhziAH+ynxi5g3fNJNazWTgD1YPKYU8n8fCxvH1yGZ53czBhwOTqG+dk9MVrcbEJ0h/+DkSPo+LMGQlux1ZG+79CmoNwXoS5ejbBI19QUTz/FzPfPqy2Pd5Gj5Kafjy+7DfF0APYMH0CYU2ur5bsY/ERnjA8UG3Q0gGE8Q2mznsv2lVWv+j1b8/uNcdXm4H0fTZx6uRZ3XceoGcsGUnD3096C4ZLheAklw3FGTfOe0p3QmhXJQeClTZyUr8ic6ki3uT5DaVORQ3OwDq9aJtp7bPG6eid3mvZGYTjMe35R+Naj3mL2zeP66ijv4eCBCDNZXurH562PgUsTdFTtTdBOHOU7HVlevOYVQBgfrpepw/7rl0QNMKpqw6bUTi1M6JlpJzSW6tlomQ4Elcy7GlGu6KqGup0CK1hAkWObzDdvEzoWlbWLe9GQCFZqIduRZEMr+7JDGHFV3fgEEof3UePII+0kH+aQiNQfAP2jh9un8bmGPd63qI94Qj6eLm/pC5zb9k/NJOR75z4LXCd1FTM9FdU/bmcaujRduyKIr0n8MrDCB0fsaO2htErWDMSXzEhUW68uYFzxNwhjbaaGOiN8oMimmXWjSw5+e/NnoABhsBRpaVWndz3ANX/c222yXh1HxZbLR2f0bA7m8ZSzmO2tvUWxC3njrLxc+BX0/8T7XxgrsTB1JhBDwPhFpph8Jx+c8DCZ0pKhcAb12nio/anfoalUG1ILEbCPPuI23pdU55w3kn2u+o2tk0Fb3f+hbjYufbjJSJGLX04p/7un2nCGkcEGD4rOmMswiEykkwO7geIEyfKWLmEyk4hFveX2AMd3RSnNjjPmBf1zv7oDitKqt40mgSHfe2RBYJzg9LMI5pP7K/s9FR+eDvtoaZ4PxrUKMKAtaMu9zZQgfl+X2gaFUNTt5XSBJZXaA+fcpOvHXoVxCn4TxUwRmpXme3zUOdAr7W/k5eUpApC8e7KPaY4dJaGEn3eIR9XsuX3RurMT7Eqj2UYvkKgHGQDATy1Rje8FYwm+T4ass92Dk/BasTbKAdAChKxUz+Fw/eofm3kxx36WWHhh8T1Vnguv20PRNEmQpVk4e8M+sMrADM6SWR2ZnPkT0KYiuTp9RV9Q+XrmvBWin9rLNwHh2IAm9DaNSBbc+BAf7SzMRD7LG2V+1+4a47ZzXya5rHRwKq32J6f/AO4NO4xhUj7pyiUVmjIlMBdW5M0Y7803n0RW0eKSuw4IDRkB3Owp1Q2PkKJnh8wOiNi900WXUvqkk0bywN4m1oDmx+8bEgczkFbseYbvIJLnErqlw8ePAeumsHtsjnPwOK9QpaVaWDhwLCEOePkPf3uHht/PZjaG93axNTiWQI1iGTLm3uaFsj331F6W/YuAeyE0QY4WTbCaep5EoKDXvAXw2S5fiYTf0/5WJG1ykFlP5pDaLEjFZY9Y0D0KYd5I9mwYLxB3/700PjyVxreenm76W0pkwUMBbfMRPYEDS1JGgyuMlB3UA2hdGOMikzYUiJwvGWABEbqHcESgOxuG+X7V6pj7Ep3ZJrqefRQlWKXk0MzamFO1Mh+YaEibjwm/7JQCBMVRemW1iT9Npw1ZWb/LIGGlNWUzqwx+8COMIV5jrXhvLM9VXfPTV7NttpCS1FPuJsJ9bqSgZ44Y3CM/6i1WJVKtRglJflMUVeMT9lzs6MboDW++RQQijqlLvYUGLPNsYr6GpAidncmYXvJOq4R8a7EaOL1foecvBee1GgwzaD+BoIgDrOtNhCEg6Tf/s9sMrA8GTwDEov1qKg2mB4g0Y2wao8QoP4h3gQ833qF12xpemOIGXslAgrFk7QNOyzlsJzQnuXTfXp/nQclcyvWJ7XenjuoYgBrJT6ASvkO+tDKU1YYrf9nDspI5/sRDrvjC9246ZOnK3Uo9ohsPFL59cfBWcvcwPBXKXPnheTQaDx+6c675f398R7jRWTppS6I7mFdwrxpJCF9wW4SYHnkKlzRJs4zYnlFyqP8/6aM2yhELdwXNVA5M2oTgCDxwn0TBgVf9h6E423yisVmXhhh35dpq6vLAzAAZ/OH+Apl7IrvpHqz1Ko5uF5npdtzo4WvTrICqj7ro+Ue+rExTq+M9iCQ7GVxY7jKqJQbKDXEZK6eVN1YCGDCN67t3wnoZPQsralVZacJkbeBYgrWaYu5U3vYpa8cA4sRphpD+NvH4ydpPSJ4Ox6sF2aO2JfXUCdqLVIUbm94T6LYyIzVWU6mIYvSymcefuxvN0nMfog9rC3bPPPh924MnIwlj7jEDL+7zo264ZEqh7vzjHO6xTdt3ETQ8SiEvmudWcZQVgIBsWwckU2eKFu8u7EUQAe6BDKJo54E8ilkQDcYBBvofFROB0UsxQxbJkVwdRVfMjfALUBaNmmt7iNqQXRmjzrbc8dagC/sBNAq9jzNUj9+mVj6V0KzjcEYobH7kG99OCk7fLK8XoXHIgQS0tqdIbVniEa91HusX83L8mi2H1UUtXTrLNxHI7Jd0ShFou1WnRzI784oaFFStvQWP7tmDLbhy9ZSx9S60nHCCnArkaXPA+Nd7IphpbdESkPBOrtOK7kDhcG/gqoaMrnfB3qmaLkR3dBDi3Y3ma89+71AyTb/mdd61RA7i3k7prABkVU+UK+JivaTeg9c3CiY0QNdnht+vypDXy1bqkFGlVm88pVPc7myAG8QBR+zgBbAkAuXod6hiz5LuxCekmITymUxMo2LkL+aAYetOyueBK0itT1DhDSdemoDIXs6jlsgIsbV027S85Uj2BCQTe2j0PVWr1z+EJ0omHeTkIRut9VwF7n5WMsWGJM758ORk/wseUO1LK19qiIoYXrs9A9OOTsiTENvGsOsWM0wBgqOGQbLqq1OXYOAGiiwZfUejSVxPefm8zPq4EXnnAL8JEk/X8Sty2v83vUGLoONwq68XrVLs41f0uD0V0c47XQzualE+bdT/QeehmAkxk0r88yLRiFnpoZdhxyHpRuISMkWpbAXWQubhRrj32F+/RCov4U/yvYlg7d3Unf8Lfdq+8R3OEM1bfrVM04L1TlavMLNX4kKyFR0T5sxD36GnTReCWG5+vQebiXUJUMzaGkNPwcokWeD9HpkRxF0zV/xnhY5bC+j9TzZ+VJeFGlOTEHLSuzhkIswX3y7T30R1BBbQgdfYZN7kNxvGWYaiie57//tt8WQYUq8D+xDko1gZie1rhawrcQ9gbUiFBmji5KGtoGNkW7coBU++e95Q7G46+2EKh5emZJf4rqWNvbfcJpJgXfe3uehAQ8pLkn+f3JLOZrxVF4NjVJaQJHf1pZwM7PNSG1mOWcG5IZ+hn/PJMe9BKimPI0z71N6eQyX77TOeK4ZQWHCRohy/A5jkf1Frybpj3EB7B7GNIKeMDBSXhfRaCOQNXBCROJnmRVRkGF9SBh8/BI7iDnF2lPmYFlb/Klby/6iLJPIx+9l+n/x06e1/8Hi+iO8FKPr6lkZ651MpN3F9F+jNHFaToRYxkbEHl15NMsT1u0C9ORiSYtgvSmZ9y+pdGz5/P60bZYaXALoNR6ErTwvSBu4FQKubxLxzr1W7pf7NNz9Y90h91i07HwCRqr8D+ojtFvOTROm7stuZ+9KfvucutlaCu+p6S09TqAYPaP96tXbzE42Xt5XOL4DueNZD3Fw3udqhIpkHTDQWE5UEN1B3SWLekbrMF7kgT9rFtZir+OOgOmI05m63YF/7hCb1r+NZ+C/zTRX/D0uCdHcCUXSSLjNJe54EP5pmUZWj5d7mqCs5ED9gEI5uaGqymqIyyEpBcpsJadn0jXoV/kJ88b6/x4CO6bW1c+svuOj/zp4Wf9JWe2HefHtkwmkJlRqwnJlKGLDij82u/mndJ6sqfuo4/lb0MLs/dCAZ4p+1Kan+oIruuPCnvXC7x1X7JElX7BUP6qNAt5ySRJrLnHzWlzEpAJ4rMmuASjpV0MKabDEfKPW2ylqI4drj6qD0aFYpciLxk0zLhuoKJGw2mn3YLWiK8NsXNL8fTJQL6rVgMcgl+XDx9XIrhQc8KnumxfSwQjCB8fMjf5Et3jIUKCXdAqFuDr5IJqCLHD3ImJDhf4SgIl3VlmiojedSMfr4K7wfBuK7c4UZR2nl/SVQTRrp2L+nZFqP8SdU/Bv7PZQMw7Q7zCuu++LHi5xuQlyFJgXX8YaCJWaafV5cdIopo92Lgi/L6gp8fgN5m11WcpjJ7+F8mXKtaQ/aR+2iCq9kkxqTmBBWlmyB4cBNldkbYZ7eNyB/0sCNj/jNIZmZ5Quod+wY6d5P5ZskIOr292cKSEe6DrA55wqAEXbv/+vx+THk0M5ONn1fnohdOsj0eg5y0YJXxLYdzoADXSWRi64CmdCZ+6b/ePISWL0qvcK6ydonQv67lszfdxMw7+efj4ojhv7UbFPYCQ7Elw+coHSS8YRnUyRJlHtqVz7sZtMFbXP7ZIgmI1gdzOcGTy5Qlj2HbHAvqN8dvJRpYQ1aFAMpCyPQS++cH7oU3S9HHyqWO/PuuB7BJaiiYH7583aeJXVOGvdaze4xeIQF2VJfEG7FpTMyNpKU6kKoCCV/ttGYkVYpyIFxK4t2OR+nzgNYPC+32d6TAUStYdDg0Uod+D+9IXWlcxtGdEm/RfmJO92nJY7YDzS8emmYJ7x3hHtLeI6J4OdM9cBkngjw+2ztOSPBopbMnEfrZREKebcPqGcda8IzqjQUkgbaUZNAIeSDXLb9jZFigY7puI3wsEE0jozIXEGlyj2SMhJAbkiWPiLeNHdNJQWT4AsvL94W/+pY2Wzetb/38H9rmcwbGj6BQnfDs+s9+f+YfJ2sjZqoOckkAUcfG7ORAMguteaHxgIwVcMtiIJr+kBR3i29yOBkkIWlEjPp9LxEScEx9zke2Y1iUmNMj/OoOnROC6V6vhSwsPpV0pJfjHiBSWd7jRcQAAAAAAAAAAAAAAAAAA=",
    "data:image/webp;base64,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"
  ],
  "eating": [
    "data:image/webp;base64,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",
    "data:image/webp;base64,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"
  ],
  "sleeping": [
    "data:image/webp;base64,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",
    "data:image/webp;base64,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"
  ]
};
const SH_MASCOT_AVATAR = "data:image/webp;base64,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";

const PixelAvatarMini = () => (
  <img src={SH_MASCOT_AVATAR} alt="" draggable={false}
    className="w-8 h-8 object-contain rounded-full border border-[#4D7CFE]/60 bg-[#131C35] p-0.5" />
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

  // 미리 로드하여 모드를 바꿀 때 프레임이 깜빡이거나 빈 이미지가 생기지 않도록 합니다.
  useEffect(() => {
    const preloaded = Object.values(SH_MASCOT_FRAMES).flat().map((src) => {
      const image = new Image();
      image.src = src;
      return image;
    });
    return () => { preloaded.length = 0; };
  }, []);

  const currentMode = manualOverride !== null ? manualOverride : timeMode;
  const isSleeping = currentMode === "sleeping";
  const isEating = currentMode === "eating";
  // 기본 상태 대사: 클릭 인사와 같은 말풍선을 공유해 겹치지 않도록 합니다.
  const stateDialogue = {
    coding: lang === "en" ? "Working..." : "일 하는중",
    eating: lang === "en" ? "Eating!" : "밥 먹는중 !",
    sleeping: lang === "en" ? "Sleeping zz" : "자는중 zz",
  }[currentMode];
  const dialogue = showGreeting ? t("안녕하세요 잘부탁드립니다") : stateDialogue;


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
      {/* 배경 발광 */}
      <div className="hero-character-glow absolute w-72 h-72 rounded-full bg-[#4D7CFE]/15 blur-3xl pointer-events-none" />

      <button
        type="button"
        onClick={handleClick}
        aria-label={stateDialogue + " · " + t("예성호 일러스트 캐릭터 (클릭 시 인사, 5번 클릭 시 폭죽)")}
        className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#81D4FF] rounded-3xl p-1 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
      >
        <div className="sh-mascot-dialogue-slot">
          <span className="sh-mascot-dialogue" aria-live="polite">{dialogue}</span>
        </div>
        {/* 모드마다 새로 그린 투명 일러스트 2장을 교대로 표시합니다. */}
        <div
          key={currentMode}
          className={"hero-character-art sh-mascot-stage sh-mascot-" + currentMode}
          style={{ "--mascot-cycle": isSleeping ? "3.6s" : isEating ? "1.6s" : "0.72s" }}
          aria-hidden="true"
        >
          <img src={SH_MASCOT_FRAMES[currentMode][0]} alt="" draggable={false}
            className="sh-mascot-frame sh-mascot-frame-first" />
          <img src={SH_MASCOT_FRAMES[currentMode][1]} alt="" draggable={false}
            className="sh-mascot-frame sh-mascot-frame-second" />
          {isSleeping && <span className="sh-mascot-zzz">z<span>z</span><span>Z</span></span>}
        </div>
      </button>

      {/* 현재 시간대 모드 표시 및 미리보기 토글 */}
      <div className="mt-1 flex flex-wrap justify-center items-center gap-2">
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
        {manualOverride !== null && (
          <button
            type="button"
            onClick={() => { setTimeMode(getTimeMode()); setManualOverride(null); }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#3B5BDB]/40 text-[11px] text-[#94A3B8] hover:text-white hover:border-[#81D4FF]/60 transition-colors"
            title={lang === "en" ? "Return to time-based automatic animation" : "현재 시간에 맞는 자동 모드로 돌아가기"}
          >
            <Clock className="w-3 h-3" />
            {lang === "en" ? "Auto" : "자동"}
          </button>
        )}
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
    case "gallery":
      return <svg viewBox="0 0 36 28" className="w-11 h-9" shapeRendering="crispEdges"><rect x="3" y="3" width="30" height="22" fill="#60A5FA"/><rect x="6" y="6" width="24" height="16" fill="#172554"/><rect x="23" y="8" width="4" height="4" fill="#FACC15"/><path d="M6 22 L15 11 L22 19 L26 15 L30 22 Z" fill="#7DD3FC"/></svg>;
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
    { id: "gallery", label: "Gallery" },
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

        <nav className="hidden xl:flex items-center gap-1" aria-label={t("주 메뉴")}>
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
          className="xl:hidden p-2 rounded-lg bg-[#131C35] border border-[#283863] text-[#F1F5F9] hover:border-[#4D7CFE]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0D142B] border-b border-[#24335C] px-4 py-3 space-y-1.5">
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
      id: "gallery",
      title: "Gallery",
      subtitle: lang === "en" ? "Photos & project archive" : "활동사진 및 결과물",
      icon: "gallery",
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
const ActivitiesView = ({ onNavigate }) => {
  const { lang, t } = React.useContext(PortfolioContext);
  const ACTIVITIES_DATA = localize(BASE_ACTIVITIES_DATA, lang);
  const CAREER_DATA = localize(BASE_CAREER_DATA, lang);

  const [filter, setFilter] = useState("all");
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
  }, [filter]);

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

      <button type="button" onClick={() => onNavigate("gallery")} className="bento-card bento-card-interactive w-full p-4 flex items-center gap-4 text-left"><BentoMenuIcon type="gallery"/><div className="flex-1"><h2 className="font-display font-bold text-white">Gallery</h2><p className="text-sm text-slate-400">{lang === "en" ? "Browse activity photos and project outcomes" : "활동사진 및 프로젝트 결과물 보기"}</p></div><ChevronRight className="w-5 h-5 text-[#81D4FF]"/></button>

      <div className="flex flex-wrap gap-2" role="group" aria-label={lang === "en" ? "Filter activities" : "활동 분류"}>
        {[["all", lang === "en" ? "All" : "전체", CAREER_DATA.length + ACTIVITIES_DATA.length], ["career", t("인턴 및 직장 경력"), CAREER_DATA.length], ["external", t("대외활동"), ACTIVITIES_DATA.length]].map(([id, label, count]) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)} className="achievement-filter">
            {label} <span>{count}</span>
          </button>
        ))}
      </div>

      {[
        { id: "career", label: "인턴 및 직장 경력", icon: Briefcase, items: CAREER_DATA },
        { id: "external", label: "대외활동", icon: Users, items: ACTIVITIES_DATA },
      ].filter(({ id }) => filter === "all" || filter === id).map(({ id, label, icon: SectionIcon, items }) => (
        <section key={id} className="space-y-5" aria-labelledby={`experience-${id}`}>
          <div className="flex items-center gap-3 border-b border-[#243461] pb-3">
            <SectionIcon className="w-5 h-5 text-[#81D4FF]" />
            <h2 id={`experience-${id}`} className="text-lg font-bold text-white">{t(label)}</h2>
            <span className="text-xs text-[#94A3B8] font-display">{String(items.length).padStart(2, "0")}</span>
          </div>
      <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#4D7CFE] before:via-[#81D4FF] before:to-[#A78BFA]">
        {items.map((act, idx) => {
          const isVisible = visibleIds[act.id] ?? true;
          return (
            <div
              key={act.id}
              ref={(el) => (itemRefs.current[id === "career" ? idx : CAREER_DATA.length + idx] = el)}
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

                {act.location && (
                  <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <MapPin className="w-3.5 h-3.5" />{act.location}
                  </div>
                )}
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {act.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {act.tags.map((tag) => (
                    <span
                      key={tag}
                      className="activity-hashtag"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
        </section>
      ))}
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
// Gallery: configure these public values after setting up Supabase. Never use a service_role key here.
const GALLERY_URL = "https://YOUR_PROJECT.supabase.co";
const GALLERY_KEY = "YOUR_PUBLIC_ANON_KEY";
const GalleryView = () => {
  const {lang} = React.useContext(PortfolioContext);
  const en = lang === "en";
  const L = (ko, english) => en ? english : ko;
  const [items,setItems] = useState([]), [filter,setFilter] = useState('all'), [selected,setSelected] = useState(null);
  const [panel,setPanel] = useState(false), [session,setSession] = useState(null), [email,setEmail] = useState(''), [password,setPassword] = useState('');
  const [title,setTitle] = useState(''), [category,setCategory] = useState('activities'), [description,setDescription] = useState(''), [file,setFile] = useState(null);
  const [busy,setBusy] = useState(false), [message,setMessage] = useState('');
  const configured = !GALLERY_URL.includes('YOUR_PROJECT') && !GALLERY_KEY.includes('YOUR_PUBLIC');
  const categories = [['all',L('전체','All')],['activities',L('대외활동','Activities')],['internship',L('인턴십','Internship')],['projects',L('프로젝트','Projects')],['awards',L('수상·성과','Awards')],['other',L('기타','Other')]];
  const request = async (path, options={}, token=GALLERY_KEY) => {
    const response = await fetch(GALLERY_URL+path,{...options,headers:{apikey:GALLERY_KEY,Authorization:`Bearer ${token}`,...options.headers}});
    if(!response.ok) throw new Error(`${response.status}: ${await response.text()}`);
    const body = await response.text(); return body ? JSON.parse(body) : null;
  };
  const refresh = async () => { if(configured) setItems(await request('/rest/v1/portfolio_gallery?select=*&order=created_at.desc')); };
  useEffect(()=>{refresh().catch(e=>setMessage(e.message));},[]);
  const login = async e => {e.preventDefault();setBusy(true);setMessage('');try{
    const auth=await request('/auth/v1/token?grant_type=password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
    const allowed=await request('/rest/v1/rpc/gallery_is_admin',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'},auth.access_token);
    if(!allowed) throw new Error(L('관리자 계정이 아닙니다.','Not an administrator.'));
    setSession(auth.access_token);setPassword('');
  }catch(e){setMessage(e.message);}finally{setBusy(false);}};
  const upload = async e => {e.preventDefault();const form=e.currentTarget;if(!session||!file)return;setBusy(true);setMessage('');let path;
    try{const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type];if(!ext||file.size>10*1024*1024)throw new Error(L('JPG, PNG, WEBP / 최대 10MB만 가능합니다.','JPG, PNG, WEBP up to 10MB only.'));
      path=crypto.randomUUID()+'.'+ext;
      await request('/storage/v1/object/portfolio-gallery/'+path,{method:'POST',headers:{'Content-Type':file.type},body:file},session);
      try{await request('/rest/v1/portfolio_gallery',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({title:title.trim(),category,description:description.trim(),object_path:path})},session);}catch(e){await request('/storage/v1/object/portfolio-gallery',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:[path]})},session).catch(()=>{});throw e;}
      setTitle('');setDescription('');setFile(null);form.reset();await refresh();setMessage(L('등록 완료','Uploaded'));
    }catch(e){setMessage(e.message);}finally{setBusy(false);}};
  const remove = async item => {if(!session||!window.confirm(L('사진을 삭제할까요?','Delete this photo?')))return;setBusy(true);try{await request('/rest/v1/portfolio_gallery?id=eq.'+encodeURIComponent(item.id),{method:'DELETE'},session);await request('/storage/v1/object/portfolio-gallery',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:[item.object_path]})},session);await refresh();setSelected(null);}catch(e){setMessage(e.message);await refresh().catch(()=>{});}finally{setBusy(false);}};
  const url=item=>GALLERY_URL+'/storage/v1/object/public/portfolio-gallery/'+encodeURIComponent(item.object_path);
  const field='w-full rounded-lg border border-[#40518A] bg-[#10182D] text-white p-3 text-sm';
  return <div className="space-y-6 pb-12"><div className="flex flex-wrap items-center justify-between gap-3"><div><span className="text-xs tracking-widest text-[#81D4FF]">MEMORY ARCHIVE</span><h1 className="font-pixel text-2xl sm:text-3xl text-white mt-2">Gallery</h1><p className="text-sm text-slate-400 mt-3">{L('활동의 순간과 프로젝트 결과물을 기록합니다.','A collection of activities and project outcomes.')}</p></div><button className="achievement-filter" onClick={()=>{setPanel(!panel);setMessage('');}}>{L('관리자','Admin')}</button></div>
  {!configured&&<p className="text-sm text-slate-400">{L('사진 저장소 연결 전입니다. 갤러리 화면은 이용할 수 있으며, 사진 등록은 Supabase 연결 후 가능합니다.','Gallery is visible. Connect Supabase to enable uploads.')}</p>}
  {panel&&<section className="rounded-xl border border-[#40518A] bg-[#171C32] p-4 space-y-3"><h2 className="font-bold text-white">{L('관리자 전용','Administrator only')}</h2>{!session?<form onSubmit={login} className="space-y-3"><input className={field} type="email" placeholder={L('관리자 이메일','Admin email')} value={email} onChange={e=>setEmail(e.target.value)} required/><input className={field} type="password" placeholder={L('비밀번호','Password')} value={password} onChange={e=>setPassword(e.target.value)} required/><button className="achievement-filter" disabled={!configured||busy}>{L('로그인','Sign in')}</button></form>:<><button className="achievement-filter" onClick={()=>{setSession(null);setPassword('');}}>{L('로그아웃','Sign out')}</button><form onSubmit={upload} className="space-y-3"><input className={field} value={title} onChange={e=>setTitle(e.target.value)} placeholder={L('사진 제목','Title')} required maxLength={120}/><select className={field} value={category} onChange={e=>setCategory(e.target.value)}>{categories.slice(1).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select><textarea className={field} value={description} onChange={e=>setDescription(e.target.value)} placeholder={L('활동 설명','Description')} maxLength={2000}/><input className={field} type="file" accept="image/jpeg,image/png,image/webp" required onChange={e=>setFile(e.target.files[0])}/><button className="achievement-filter" disabled={busy}>{L('사진 등록','Upload photo')}</button></form></>}</section>}
  {message&&<p role="status" className="text-sm text-[#81D4FF] break-words">{message}</p>}
  <div className="flex flex-wrap gap-2">{categories.map(([id,label])=><button key={id} className="achievement-filter" aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label} {items.filter(x=>id==='all'||x.category===id).length}</button>)}</div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{items.filter(x=>filter==='all'||x.category===filter).map(item=><article key={item.id} className="rounded-xl border border-[#40518A] bg-[#171C32] overflow-hidden"><button className="w-full text-left" onClick={()=>setSelected(item)}><img loading="lazy" src={url(item)} alt={item.title} className="w-full aspect-[4/3] object-cover"/><div className="p-4"><p className="text-xs text-[#81D4FF]">{categories.find(x=>x[0]===item.category)?.[1]}</p><h3 className="font-bold text-white mt-1">{item.title}</h3><p className="text-sm text-slate-400 mt-2 whitespace-pre-wrap">{item.description}</p></div></button>{session&&<button disabled={busy} className="achievement-filter m-3" onClick={()=>remove(item)}>{L('삭제','Delete')}</button>}</article>)}</div>
  {!items.filter(x=>filter==='all'||x.category===filter).length&&<div className="border border-dashed border-[#40518A] rounded-xl p-12 text-center text-slate-400">{L('아직 등록된 사진이 없습니다. 관리자 로그인 후 사진을 등록할 수 있습니다.','No photos yet.')}</div>}
  {selected&&<div role="dialog" aria-modal="true" className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={()=>setSelected(null)}><div className="max-w-5xl w-full max-h-[95vh] overflow-auto" onClick={e=>e.stopPropagation()}><button className="text-white block ml-auto p-3" onClick={()=>setSelected(null)}>{L('닫기','Close')} ✕</button><img src={url(selected)} alt={selected.title} className="max-h-[75vh] w-full object-contain"/><h2 className="text-white font-bold mt-3">{selected.title}</h2><p className="text-slate-300 whitespace-pre-wrap">{selected.description}</p></div></div>}
  </div>;
};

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
        .bento-card .activity-hashtag { display:inline-flex; align-items:center; font-size:10px !important; line-height:1.3 !important; font-weight:400; padding:2px 6px; border:1px solid #243461; border-radius:999px; background:transparent; color:#94A3B8; }
        [data-portfolio-theme=light] .bento-card .activity-hashtag { color:#475569; border-color:#c3d0ed; }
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

        /* 현재 모드의 대사를 그림과 분리해 표시: 번역 및 접근성 지원 */
        .sh-mascot-dialogue-slot {
          height: 42px;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          position: relative;
          z-index: 2;
          pointer-events: none;
        }
        .sh-mascot-dialogue {
          position: relative;
          display: inline-block;
          max-width: 94%;
          white-space: nowrap;
          border: 2.5px solid #17171b;
          border-radius: 17px;
          background: #fffaf0;
          color: #17171b;
          padding: 6px 13px;
          font-size: 13px;
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.035em;
          box-shadow: 2px 3px 0 rgba(12,17,32,.32);
        }
        .sh-mascot-dialogue::after {
          content: "";
          position: absolute;
          bottom: -6px;
          left: calc(50% - 5px);
          width: 10px;
          height: 10px;
          background: #fffaf0;
          border-right: 2.5px solid #17171b;
          border-bottom: 2.5px solid #17171b;
          transform: rotate(45deg);
        }
        @media (min-width: 640px) {
          .sh-mascot-dialogue { font-size: 14px; }
        }

        /* 새 레트로 치비 캐릭터: 모드별 실제 동작 일러스트 2프레임 */
        .sh-mascot-stage {
          position: relative;
          width: min(260px, 74vw);
          height: 225px;
          filter: drop-shadow(0 10px 18px rgba(5,10,28,.34));
          overflow: visible;
        }
        @media (min-width: 640px) {
          .sh-mascot-stage { width: 300px; height: 260px; }
        }
        .sh-mascot-frame {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          pointer-events: none;
          user-select: none;
        }
        .sh-mascot-frame-first {
          opacity: 1;
          animation: shMascotFirst var(--mascot-cycle, 1s) steps(1, end) infinite;
        }
        .sh-mascot-frame-second {
          opacity: 0;
          animation: shMascotSecond var(--mascot-cycle, 1s) steps(1, end) infinite;
        }
        @keyframes shMascotFirst { 0% { opacity: 1; } 50%, 100% { opacity: 0; } }
        @keyframes shMascotSecond { 0% { opacity: 0; } 50%, 100% { opacity: 1; } }
        .sh-mascot-zzz {
          position: absolute;
          top: 15px;
          right: 14px;
          color: #81D4FF;
          font-family: inherit;
          font-weight: 900;
          font-size: 16px;
          line-height: 1;
          text-shadow: 1px 1px 0 #102348;
          transform-origin: bottom left;
          animation: shMascotSleep 3.6s ease-in-out infinite;
        }
        .sh-mascot-zzz span { display: inline-block; transform: translateY(-6px); }
        .sh-mascot-zzz span:last-child { font-size: 22px; transform: translateY(-13px); }
        @keyframes shMascotSleep {
          0% { opacity: 0; transform: translate(0, 5px) scale(.8); }
          25% { opacity: 1; }
          80% { opacity: 1; }
          100% { opacity: 0; transform: translate(8px, -13px) scale(1.12); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sh-mascot-frame-first { animation: none; opacity: 1; }
          .sh-mascot-frame-second { animation: none; opacity: 0; }
          .sh-mascot-zzz { animation: none; }
        }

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
          {activePage === "activities" && <ActivitiesView onNavigate={handleNavigate} />}
          {activePage === "gallery" && <GalleryView />}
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
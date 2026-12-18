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
    "data:image/webp;base64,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",
    "data:image/webp;base64,UklGRrjdAABXRUJQVlA4WAoAAAAQAAAA4gEAiQIAQUxQSPBeAAABCc+2bUmSJEnSOuc9RADgh/T/HwyAgIhizTii/xPA/72//4CMDTL/uQiI/5wq8IZ/KGLB3pz5L0TUot7I/CwiqoCaHk75gsfOiOA1eGf7b0QB+N74JGL1enafqBsREZlf8Ky1jRHRIv0m88HumKo+6+/x/c7xQnwH9r547HcFvXv6Tcu3dOE7ztOLx52tNU/9whfcoDX9QNE+udNgAJTUa7+pqtTFAWMsuBnH8R59qBv9AJIAZBaOI5pjvJP5QgE40wQ8WnM6nqHMCxU4FiBrj6Nd05vqI4GS41iFx+F0bgWQ8Ot3Tq5gEsYIPa4xvC43YtHhQW6oJTj3MYa6USsh889FoTYI4DicF5iZGUHmKlg0ch6TtuYSvMVl5qgIztNpRNUEqU64JFiumA61e+bgumJyObncodXevKL3aFPtcN2AImPh/ZSoomNBH8oiYg9UliWozDX1301mwiGOqa82Le5vhvI0M1323mFsSduLiBc44ZrMTMZYCc1Mb/6ot3bPE3aA5GbweQBk5p0w7uL4ZkSUAJmZqza4jYj4xoiIG1ka/86vbs7MXEXAIQFnfgW/FZnAANcTZ+YbscW4GxEBoFIVVZDMEVuOsXWbLff6Yn2mWxpvJEAya82AE32LrltuzXbXC4Xfdwo0QNm6fZKrcCXcza3VCup4hDoJshRAA1zAF/QNJ3WhTSzaYClatrcOOBBgokqnelDP2gIxuR3MWurG8g2TTae19qlVFYDSWsQTenentfJmt9UKXygftPZAQBUVdS8A9M55IYK6SAWeOSb6lOBG1hDQAqK11mC0Ry5AdKsSptsVj3rXogBUmvJ2vUJSmckg1YiqNwo4JHp/BmUmMkdE3IydAOfW2pmP+l+mq+2pIU0D73mWKF7idTHuAEVOdev3iGtSVDeK+735k7E4jmMlNEmV6S/ikeuFq3Yc3gFZQNfr+kpAUBNQBSywu37gU7wRCNVCwfHS2Pg5A9dUELgG798zVz0yVRl/w0CV/l3EirgGVUB2Xf3e2oypph4BA1CFiXd8UCr0O1d8x6omUOZMTb9L+CnUvMOpp4CQWXW9MxIwgFVqW8Q1TmeW8aifEBHAed5dCdeCiEi4YvUvX9P/pxSHbdsGUmVr/6Wvyd3/BBExAec1/aWaar6tSQCqq3OPYa4brhaypM4XJYUpTNzy2qwNr1CBczVvAZOEa7Nl7OOOfOn6C3+WuxqTD/Q8Ta3vqiaJgab6Bq1JBdDkVWseDaoA3VQF8AnKunq2wWiSoTZ7r1PNFkBt1VxcaduahAla5SrLhq256uJlz/13fuTQKVl10EeYM5yBjxd+dGbL+cK5wda8YTJI5a1zU2mACihWsn0Y6qUkuqFpBVbsVGbFNJ5x00crxoUmMW1NW7X513NkSbKtWtHaZ/7jxLnu8hb2uQunO2ICJsCSJMlhJElm8/8nr7QfCAKBAJi1x4iYAD/btq2RpNvWdb+KiGTOSIrkrCzoau7BzMzk8xgmj+GxxeNPfOZgl31mZubRDJXSexsRWfkK4lWaETEBerVtWyTJrp73j6rqQTHLYzB1ADoBtnRAksuSh2cgi9Fi5r33cMN0F1NWdWVWZkb8jxGREdG11N1rrB0RE+CP///1bZtte72/358k2zEkThxqqMxdu+I63jrmg4/jZGZmZmY+D2bYwThemZnTNEnDnDiOY5R+3+/7D0uyZFDS/yJiAlT++///UsWXvBgyIH71IyQr+paUSbDxuzVCIgFocWNtZW1laXFpNBoG1bpebTebu6uz81VHP8jG77oIZEMxvOXG68PD3fXlteXRcChm165u7xfnRy+Ojg6fH58sIYDxuygCA3Hj9bdde932TVsCcLQdMUhJUmgA72/ODx3Y+/K+UyUIv1si2bBu1wfed+MVI1VIN7YkJImpQZEqJU0D9fGDrzz43KEM0fldEIUE62/61EdvGImklAkKIrmo1cQYqR/8nW+9fBbCux5BCXZ87CsfXEduQJAAWTX0jZ0dYjH36Dcfe32WqHcxRMiu3PHxT9w70CgVI6apSD+EBTiX6ufAw9958BwRvTshMLUPfc9Hror1XA0yLUWdDjQ3uZH6Kxde/rVfPYP8boQw6x744Q+uL+epRtoUXXZM00YjDtTf/LFfnkB+t0EyY1/4Y3fXykaICiyUxZJ0lJFzGWrlU//hO3X07oKg/8M/+OHKfA5RCIFY6l4ABjt5YPKX/t+rBL2LoMy1n/1AbToUFgiEWPpugsFyQ7U3/vcQ1rsFwv333z8wr5oxWsCyAC8AA+RGtf6p95DfJRDc/PErSYVMS7GcTVOr7jX3fXI9+d2ASPWe+6r1ojAtxXL3Aqwsb/3oHaD7PgX2P+HQMSDpllqdCTjKEkg/pdnyYz/+AbqsJ5mji+LDIFO7g/qsANJvbL/lR78Z6fKdsc4nIKhLGmYJBJPS8k0R+7KdIhtbEDD1StesQIIIKrlcr0JhZWAb4VpC5yyA9JiqX1YTCDRVqGIUA9P19F4jQGBiGl8Ok4RwNM/5Nx8F426BrCBEMR+fC7rcFSRHA2hldWl5eWEwGMTlfxSIzs0KSchx+kBSvpwVRAUsjCdnp3tbu2urq8uLwxDi0sKzEYBq8QCyAkIK+18hJtuXo4IxML68eP36YH97g2nHiJHKQDdnEnIiP3aQ5lrgy0USNlRv+JSXnx5vrg8qR9tICIRVAKiDwClArpxqfP/06VPjk3UvULB9+SeIhEZv+dgHbhgPHF0hAhJGWHS8Uwzyhj+fUn3q9MG9b+4/eX4KiJB9OSeEZDbd8sDHbuvDJZZkxB3VBI/BCQhiiASa1o++9uyr+w7PQEHy5ZoQSgbv+MiH7xohZUmAEb6D6PRJmObGcghi5p1XXnzhjbNE0mWZQmbjA5+/f4fKpCgAMy3ruTrfCQiJljkbaqRjbz/9+88QiPcuRbn6D3/++qHcIASxek9q38I5W1Vx4on//10I9n1KkLn5O77kklhKglxhUM0+d3/6axVyDJdNFBNX/cCXj7mxAjM1v8i+fqUpiz91T40ULpOExIaPfGVbrggWM8VcTxm4C6xl5It/7AM1K14GEVn3fPlaGgRuF/M+ZTulb1mOfs8fv4+G0OUNKfG+77+3bx7xnKLxAvkSQIhiyusf+OI2HHw5I2S2f/mBjSXCrUTTJQ/IRSDbAFGIDTZ/+oGQgi5bBDHw4U9vdVKgpWi+RF7zLQikUOfaD+2EcJlC5upPXEMd0Vq0Pd+y0MiNyq3Xk8NlCafirnv7E0FogWi+wRVyi9A5hMyuO0Yyun8Qo7fvICkKWSxDASkMeAOy4Mh5hOU8fPuNlOGeIYj96/uzglmmsjF4HZl20kKFsnr3+9eskDHBcASnx+QQJAm0DO7/4qDQKYJgb/vkM5QxvKpGV4fkYJatHyF7bQODVA6vz4N1X2Avna4ZRC8bkN1qA4EVObgYxHA/IFb2hjeIJSpkyU9oKrXAAPbK7sC+DxiydYBlLxUs+EkNlhwXdkf3AJEPvgmRGR1kLaHyIhMECnvvB9/2oHkHCU6SZ/i5X94Dbpu3OwEhCXObn2s5wEvypmMut62AzOiooTLGPontXatvNncPqzVmFvkritJdrvMmY+7GakWqZIa+yhNnSGJZn4tvLnevLG+BKG+dmQFMWd9R3spCbs8JhLfQlf72Bt2b6NV0/0UXA/j2AVlieU6PcveQPrptFAhzxl8PMic8Pww9h4hXi64e70nCKze/2rL8x0m5x7h/rl+PIG/Ntbl/Lin1Grma4vzYtXQy0fw5Moa6d/BZ3GuI9zKpcmulA0eFYVb87SC7tPDYwZh6jKvLc9etndcJu7MAEoEUWbkz2jD7rTL0EoZcbXrNrjLAKF/Be9LksLvIxVtPKfUQl5fnr68RydS8AfWHyRgePFbJl0icGx6tR0tvqfUXygu4cvp38aVRSBeuDBKQC/zWxnrypZguhaRT1cGGEN393TIT5n/7oi6BVGlc3BYkQWY8xd8KkYqXvqV4CcSZdUNlAOR8+bXt4J89waVvpXFhU2HESijzUb7kDbnyzK9f+oiZsKYUoCmPkJ/cKv8busTJmvlvr9XSguWYKVmOOZMJUQxUuNSpvPHvp8Pi7ALkIT+91t3jcGlTFr/0vyvJi+r8B1Dq/yKXtjIPvV0rzTIOyG/v4sNbc7iEEfQHScuKyK+v6+/nUgYN94OX2R8wrf1UyLpUUa6s73c2HQz+pew7d+ZwiVK4tqGWHDryx1Z51XvRJQqjnWFlg5OoV6Xh+2PSpYjo3xwRZBL3KtDdG71aiQ8vRd8QVgScpk+LUN5wFauTxKjkSiaugQAg+n9sjL1feVVCkXBrQ0ZC3AuK2/utVWnoncR8SZDA1KneJAJXjrCK50pmeoKAJXFPqLxjE1pddJDHlYswexYhm7rVe9RGWrdl1eEpEhFvozB/rCGQuDe0XfyNr4c0V14lgty33DNNEpcXc/EPf1J5Ht065HiswPYilMb9yan6z/696Y+5fA/ZEkuh/7oVufrac6C+EOvbryssFi31snYNm9YR3A9CGrg5mg6Kvu+UqwX9MOR842DugASoh6kNE8i+oeoBsm/bnuisSKne07YMoqIHhg/PX6yc6P+DsZwB93ghrr9WVKERsnqZuHAK9Xbys5dXywGqSwCiH7uCOHUK93S8NZ44INckerU6JWcOToReLrq8UpRRPaLfm/T6RfdwHp+sO0jcbyadew71ai7mh86Z1v2Gc23PbvdqIU9tX6jEvaeBx6ZDr3ZxcHNJM9X3HM8rLxPx06zG1K5ooSagvuUckKpXTygsi6f4XT63dm2WRBNFz5Zle1ttNi4HIyCfHRrntpFFQwVWj4ou2Kly5XjWMvj8cPaKoRyYVgMQvVrBOVxuGr4gLRPxqzRf7JA0JZ5XUiP6uDPG4cq5LC+Xrw46tbOWJSRxu5gZHATfMOpfoC8oNEZGz5reOk5WNyJJ3C7uMQ0Kvnq6EXqqwmc2FhaXSwWE3D90wj1V7ezURsLlk6bKO07UQ0ZF7ycmLrMq9eswGV2tnxwLtK37CzURC8PGfTlkU6Bvpj+3I3F/6SYIUBqeP51PMV2zJma1cZ8Z2nYc3oNyqUh/ZBDcSvcYoW3JI6ffkTNJa368ksTl0AWT+ut/jvIocuNdwegyRl7Calnb/8Ttk0H+5GZLtPZ9Q6KjaS9w5tNA7TIghrTp433JbkP3C2GnGwOfsVa17CujP3IzBLXh+4VxKgQqa5/yIjmsVPnoaLK5tM/DHUDIAgin4zdwBsV87b2FRNvuX6Gh1Nb1qWtW/gTuvCaD2urf4VSHhl8+Jn+Vwl2Dpbi0Pwel8uwKlDtFdfgylvrdyU1ceQmTu4HHTwzxvgZ4YZnsFQ93K+5xxdPd7NHN0uuhVOuM3QdSEneFanKaPSEevSaHtpkeK5tVuXmKlDlsT5Db1usDw4fkrnlh85noSPUTd4EeDJw38eiFkaWO6IEpyS6LyYqVN9XSA9F+TykX8uYJpGKz2GxukLdh40oO6Pmkxk17/mW0aJNMVGbT4Noaypzzsemz9pjOXNguoLi8Se6erVr3CWQmNPXSdvZMRqbf2iBzByou7IByphaTYaW7qGfgtnC0KA53ERmbGo6KeBeRubEmJ63aD4p1YtawfIDu0kdtdaCsFTJ3ZB2mmwG8Uzwib67loCw4ky5Av3oaGR1Ai3AqYeh9gsF+YdprLMpkaCqZWuhpYH2R6Hx490JPz8K53baRAxYGeloZLlBbciY0yClh7FHSWM5MFwvU04ShwgK16njdsS9yYMwLLrgFt3icINm9jAxFDO5ILhZutFcOTRNDw+plYE2BkDqyaJUnhMlzzF2sA9IBmDW97UCFTmcBi7rnMSknx8iqddJWC3oqTVs9jFAEpM40Ta9wE1hDa6RhXop9ZIczaRL3MJHlHTxHrmxJ0+zYL4XyAuphKt2LZCJp9nPmIKz6BLin8WKWft5afpU9zg5zE/S0YS5rUekTuk/5Jbmfps70NjJZyoshCeCCJfNpQSYunRq5fta5070NjNeF20oAAujUawKOkkEG4RcIt84uODxO7mXCRCmrrdew6MvzRcYJs77FEiAD7xPuHbYH3p4L9Lan5sCdGDpRmpcfMHx7Vv1F415G2n8Gs8TjYD5veYvxK8I1U5EOjqdfp8eN08dt3DXnChPWA/xehaGjrN2nehs5lLvLYLlTviy6VhieHxGuaUXbp6ZwT6OQH5utZAB3BF2R9xQ5IFIeQCfyZqcMJIbTg6PwzFs6ZTVeTOppIPD6aZExSz2cGpBiewTDGz11BwFnyCAsu0OpOPgWorfNOvscmKUezg17HYSEFJG3trIxjA2Lrg21xkmPH8I9DuHio/WI8dI6OJwe2reYzmPdQXUuyofn1PMU9u1FDgKvAnGUc6TYnFFsxd5UuWaGQM/r2WvWNmSB28uWHBLDU+matdBebh/LzSMXRM/rylzcacms8GE2D22AS/V+lXC44lwOvQ9K58dqeWllg0uZWJWmfTDWyNZcAMp1lVOiB87FhcZYZoXMXNjYprHUytZwvgKVjYdz7IWQD/fVvJSy4z2Py+Y64YbBa6fOyD1RDlOnh5XQUgmf4kvYlRq8gVtykfcgemPzznQ/Bty90DPcNIPt0i50FJWNAVX2zIB6I5S331kkkNWtsD1AuKnh6GxoKnudwuMvCJPLget3WkGmq6FluKgQ2qZoYxoo+82hWZtmKguyrhm1MUrqPtk+FxaXsiYOp0g+IWqjhckAqcrnSO8UJUXpQNhucxItlWwMuV6EBSQFCb+zOAFJKppmJWu5mDuLrZxSbpw6TzBXN+Z+Ivvtsd/FmQtYZHWOjQMHE/8eWfMOApcS3+TprhsarMPnwapJmUEI4b77zMXl2lLqRJbSLiXgxMHzmMzKrgS35Uzu0F/AFvJunJh3LjQPpQaLdxAmr0056wB5GUvYLNjDQTqBNPaxKL4hkJfGeYRqu9o4TCiVWSjPZEJ/xRbXdlQqx4eEauN4ok7vbXwx8ZfMeRsNuDjgHgwYTzrF7xLrbu/w9gBWVmaJc/NKzmiZa109ZYIc628TEz23mbqoeK2xl5HvzvHMSci92Mw5xond7JDHib6lVxJyNVcOX0TuwXThKERMk31prLZSZlOwV5obSacc9xahpAeL5w8SaLg2cgDYqTI9RGkuG7UkzD9HkXqyxr6EG9Y6b+hJkA4HSjdXTr2J6cXg6PSADM4+L1Mc3g69GebkqeDW2Ms2qSHb+susFa4Z8zAh9WSZk4douhPLQnac/maVO8yEMQaMtJfjhccxvVlx7A3CLDdOrBAyk1wD8pD28gxGZufShBzeiPSMauGlEvPrzwrPaOwE4NJw6vtlbwx9sx4U7o5iXBUkAQYhbHsJICZeGcTQGpyazUzy5idtDb1zZeppuiw1TLRXNglsQGAACXL30OGrrRLJLcGZTEDe5gXUX6F72f/tYdSlcnDj9HHkFUzKwMDYzi0j/YXK6bOHT5ybByl3rTI5fiCw1JidyQSQNREBvUu2WJd2ln+XQFdj46Y/vWXm4V+bk7MKyrDxulvvv27TmmqhQC4v7n/xlecOTkGoK7p4OqiCxDz1My6aBl49h7pS1Lf8JcpNX3z6ZwJJK7PmY3/u/jvXVnBpIwgh2Puee/C7h5Dqyfr/ycaN6GIrHF01nGi/TPwNAl0U5M+nWRpbfujhvTElQeWDf+qvfBo3Ugg0lW1CBZ755V8hhjrkykc3J6LJ9tnqPcJWyw7MffvfRN1w0Ri8lZma5u5c97gzktnx2U+O5TmFIIObAKLM9KVHPn7gOgD/19FSFToiC2646KZyu0Umfi2ERjdEeeUowbE+eNMr9SKfkNn53g2NuVAII9NaIFJDfS99zk4dgvDBzR5YnbCsQMi9wpntzO47/RDRXZDh5plcgLn9zNGEiJMJz4qBSJx2Ux+7fhipU0Sl02N9ZViRQCBcO2y2rL/S4Ngx0dVAcfNQkoj5xhtQ50jrVp+pwE4FFA3WVHDHgGIybfGSkc1Z+k3TL++czHQ5jdxUZCCU627DoWPkUGBMjZIjFMJdkM+MVvMKUehnucNuyf0bjkvdUd54EwjI4b3rYrdYni6yFMF1WEA5gTqX4/kL6y0tDXBTlsb5oGBde/P20w2648D1WzIBAty0NRbqEDsfngs2mHqF4PC41DHQwdBne4mQPYUCIUnukzq5pijr/sox0eUU7xwpA8Ix77garO6AN96qJgWLuiSH9FQjdM5x5tBgyGGp7M7SdFpooy8ModvbcKQMXQpp/X0xyyA1Bu8dVcHqCuvoww4sdE1gUt/+6dw5sg5PjSitDB+ac9LIYLc/cVx0OXL3rZYwFvG+3TLQmYHfOtpXSjRSOWl4XJ0j5LdzUS6Z/HrNu4N/PpBjt3L47KZGQCxMt7ym7gjh1Z8vsgHcAEh9X7wjq3PALTdlLZXNfkT4RpHjn7z/uMruyP9/TzVjmjaqv/IbocQdUf7Snr5SpqHO5VVfjO6CCLcNZ+zl97eUuvcPP/G1WumupPjab6Vgmrus/MvHPiiiOiHw1s+ZjFCCjHEXdX9qi0PniKoNFUHGs1RLNrgtAXJO7mYKCGxO5kmoC478wbEioWYwr9/+w1DhLlD5C0/VymAWqRkTbZEbt92Ku4CdUiOAhRHgGsqlZUJ99t1d3pMRqAepSsadS3r9eQkj3CSF8vfflFH7BP/9XKVEbkvUW/a/P1hdgJwuTDmbadFCOV0+XaYzgiCq4845XHgjyaKpAXn07t8SJKS25epPyDbtitRuAe9ZR7fT+GzOBtWWmuPlnjli0TEYcfS8OibC+UbMlpuAAfTWOxCw3a6YBn6jVrI0WwV2ds1iaoobsFA90754vzQiOS0ZQ1xMP1qns3KKocRCtGlAXtaNJLVIiFx5uG9ebagO1MQhrx1Rl0Ccn9yhCgLhZiDkBrI99M5hQEaAwyuPSItTUGZ0U0C0b4Ttjad73Ai3RBhgdPE7yx/S7Mrtz/01RLVYONo/F4IXLGnlj2nmyL87Hr0ISdnhptv7SpyAYGUN6OjB0kFeBpJh4eDJq48u3lqIbha2v/X7z563JtQAcuj546HALGnZmB9tNVX2/g65raCcqd71fe9RsplRkFwZDSdPJhPVMIVMcfWJn/lJJysBwy3ZlqGaveXjv/yTMZZqYfrxJyeLsLSq8/jskLLUuMmZ33pbakMkNt/2539gY1KgAwawcl6zpa8xOQ1qFhT3/7nPf1KUFQ5GjdmplUfcfdfnb2Olg1yw+3ceniXJSyKDrIXPD6mqzh5S9Z1fzKGVzL2f/Ng961MZpM4BycM3bN8wH6wmZW74wR+6JX5IUSBkZirb7UXErjYrn/w1j5FrIDtOPfxOzaaLmfARlkN3LwSkJkVxyQVy+NE3aCkP/40/sZP6fIgynWhqrECjXHPVld88RM1xcedHtjRmikFhAGlWywDIYFd+sPJ0QqUawDWqt1fKbpC3p5CVG3vC4TpXVh/5KdQsln/mn+hiLKINHXGzhVI50/89r7hoSmDk9ivdqFTETNF8ByiGZdzaEa5DrnP7mUqJO0dC3sKJ2u2TFRyZ2X/fwvC+MF0LAO5MU4PBVq7tnqOGFGVlU38ZY/AsMdPNyBDYw8WIjXWpHuXi35lE1zPQpazpkmA3T0i7PDIB+EK9+n9ACzIcUTVn2dhdYUFqDL31L7gZyv2ZJFnMmima6o5BIZDeJSgdEPy9P1MN7koIDp7JVNdM2ALt97SNvDr3bmIcpXlId//lLZFs0WULp+rg+c9arAo1QcF3EyTA1i2iuRNmOrz5OVWow4Tf+Mrv55y6ASQTkC3JQgaQgXyidaqIZFQs0prbWgCbB8Ngf8wJDM4gg6WcNHThwT8I2DSyvus9GC1ktmi0UwQO378XQw0QGj/6J49WrO7ItHlLAeAjK+09amMABM0OlPpvRWoWfOatI413ypBtwGlNbaqz3/qNhGlm4XhbNYt2RfMdBYrhs7/G1Bp16lRfpttOhZ0yGT47jxTgiFBsE6fqe4JpGZUmDv7Yb+6fJyNmtuPcw79WQkFDPbFlbZndVksdg8rhV+7EUEelPDpaS3KX2hp9A7+qXpWdaUIurh9uAyt4+oVf/r1jotOp4hd//jQUnm+Gi7p3hcBK6Kib8hM/njpVmZwaA6kr9vl1DWNrhsbaOEZoJZsYy1e/tduxzmDSwJlffgqiGyxRcXxNXz14JQDcQbzZ+tQQlS5yQNUc6C1zWiAl0tOs2UybAsgu0utvplScotT/xo/XiDmxVF3Mnt6EWSlAs4SfbpBOlXRgOGTwsnAtXuL8hHNN7tuM1AKQbIuJ2S6ViU4Dz/40RdEAeYmE1PfJtWU0K6eaEHXlKF2sBp+/d1MY1ZIyXJLfP9T9b2F6PKjN4YpRWxLLJQMiDQ5p6wcxWkFQE7xxQxcU198YWDQ1o7w1DngPL5Ad6N6HOAk42OwtonEbxgenOJpm37ijFCuvQxrehDrHC4+jgpqy3Q1DLyF43Fah7JFpgYPT0+uR1Iqb7c9cvAk0Ojm+Z7As8IoDrgzgjsGrx2WwG5ICF1KXQd9sUZCLJ3aEeZt8dLDIorkp9QWfEAVgNWjg+r4sFukdQqOO1akYrgcxWA2xAJ2yrnlo6GluAKSdJ8QLlc0ggwHni29YqGaIxjb07USg9nIDOdQvIncoeP0cg+tK8ihNZqQ6vcKxkj7F7uqWOAfIp7dUUgCDKStf+ckx2DaNDXus37BgRfUC0MVxOi7OLwiikUnenNmYgY/W4Vw5brJdMHPW+JoNtsE458p3bJSBhu+zoR8Q6kqAtLFpak6c7RxcnETRyAB52R/eP0OGaZOi9ELaa3AWCqdriwQWcnHhCwhqmtSiAdwVSUiP0Nrav6ZzYrxayo1oHX710M/mmmSepJdekG1s5/jymzHQ7AAIMOpK3zCt3Sh3KrIxiKJjwy9szaDNaoHOkyvTj8zHZKys9MSHcsMg1DNIdDmPpCoTsyr7zu7rnMQCtMsZP8UFX9TDEpDFJZVZJdJTpyvIOFfGny4LGi4yOS8Wn6XX1ITaub6Ha3TcJmC6ts6r3P3peZjXZB3cIxvj8OprMTStf+4iXty6DkjiUihVLhvfJjY6BUTaruThBJlKyMuvGSLEiidrnAdyMf5KlgH89HHR/Kqpw8hdAwdP50J1ve/b52U6rim3qz6jWW+gN6mPz3mFYe75CzFDKqZfzEULCLNHrOxFZW3eBknnf5bY6Bx8BHYTjGkGLsj5Up/DMmdz+y+zCaNXDxTZSpU3XqONVfU354O0KLIFkEgoTxT/MIaSzot3XBhwHT5e87CNTihN3WEEi6Y9YdFy+NFsgIvDLwln8+IBqQXEHG6vsiwLjBZYWBsriK5OTIcF8lLq7FvvVCGrqTnfPHMed44wt+PmKGU/cyFyojx/zboyaBkUWgaUHAkh01VzdjISwFoiEOyUkfaCvAhkYv1SofH1uuhG8nU7L3jd3m8TjiDMxB05sNxNy9QgTpwqUXfg1ElluiufnIe8poi8OeUJZpdTePMpuihbx498eosu/MQ4yzIEn1nXn4MXpTrC9WEZUsrVauOZ5+uYrp0Bg9xjrFoFZLDoAWOV9dDxroDT8y+uO/qb59GyQI6TF9eD8CL67jC1m2SyqIaJx3/rOWS6bCbPY4PVKbmh5+0syUlOxfjvl9GdAwzPPvgOyMsDw0EGsumoOtVAI0tMvfPot359gkDXHcqjBNFhOd/B3QO6cKRDVhm/+zSm2zERMctUDnNHarGUOvFwrXPj8+P7Hn9ub4OIl4DyvnpMIK9M3+wJg7FSMfcH0yF3zSKznHX45CCJZWyHn/wZnzt1AYITS3P3icJ0Vm5pPuZgORcvf1es+Mrr3lcrwzIi6/hTbx2fD4HM0pRnDyoLa4WKQb5Wz4iKbK5OhpWP4CtvBC0BK42Bof6+IpilKuL8Cw4ZeYX6lWMg5OKKY6yGwVyzOQfcHYNIarD6vXDpOJZPThSZTsofW5Q3eEJeBcBxYy1ggXMZBKgCAZtriKUc8gv7o4UWJafbs0Ue3iVnEOLoflZL53IWkpm7ihiLhAYDOzblsKQIxx7NmEXLHbBB+AkD1LT+yMVVA/voIWreVgpOkKtqOKSSSCkA5U235aCl1fj6eLVzwev9iAa31fP7pFVDYu9jh3mUzaajDAVwLBkWH3zst45uUAp7QTn6WZa6nn9KuTMBDsIP84CY7Tt+uRSrpUAc+K3f/r/10bvNdr0ugdgvRrz1O7/4gz/L+FnAaxIQ0sDfGnFYWsXE79WjFzXtJ8SrdI4QlGzfefbMheBVA0RRunbjh9733h19gLOlAPj1Z7/52Mn/f37jmAVaVHP5rqvRkpLy+SsqKXTh3LQqDd7PgA0yHhiVIghrCCUMXn39jdfs2LS2v2B6/Mzxd159dd88sQIbRxIdL+q73kdeUsAFb0kYdyynQEaR2C4MvVxLIw+sx4RXsoHB4aHB/kqenpyevAgEnJIZqeBOSKAcP73BWlrBxweLFCR16uwwbZ/w+hFyjqMkYZYy7Us2GEzNxmC7LQwU6f13s7SFJs6sd7ZZ8cAus36As3F/wSouAVYTm9Yil4UFktzOwji/9ktVa0lZHJiulaLz+TLwBDtZ2I0U6EXF5JRiFjbtCnCl/MItLCUhh/ndqiapYyTHhG/qLEylMYl6EptTRwllpoOh3PonIlo6gAin9/QjoU4dnQUM+EuAuDBREnoSBPtfnKqqzMi4mRcQ6z/84RyWFGTtOdxXIlbiLGCM+/wMp8DRI9mmR1XMM+uuHqulHAphLQADlJv+xM+cUi/HNHprJFgrTyg0YFzIApm5uEi5Uj9wBEzvKvKkx8YqZYMiSLaMZccw98nR315iYDZfSVDncg4pGK+se5gNLCVXOPPaWURvG/OFM/VP3rGJVDoEEWwsU19z1R5sBmwbswF35s5CJrJyenZZ4FLF7HMvXVRwjyPFPD52x8fvu3k9UNrKypjRs69DuoXAcASvIrI5R61KdhkZQcqh4pd++0Wi6YFDKNG2W957502bByNNFU/8Qh+mvUwjSaWlFca64JZ7GoQYLBY6W1XK53/l0fPI6oVwUDKM7ty0dcvmtQOVmGffebPKcsBw8TSVnHEnclDbXErSESiCnXBGfTSOPfPQNw8QbdMrB5ENUKtVQlARkcyR5sBjEzFkgxdFrgdZ8QohWGupiSigGpQnX33w8bcuEChBPRMgSWRsQCEms1w48sgr9SoNUDAGksFPnQmgmMJwmeoTJw+++OTucxCdMKbXFhLTjrQ30piqbN5QTRbtC+x54EoAT8gOI4fJHz+7jaLivL27WiwOv7h+CXtUpceHPDnVt3GkmhwkWZbVZD4u3TD1N75cryBhaifAHlV5yw/43FRj44aY6yAhgZq4K8xHaAFX6Gf7540hFJKq8nVAx5xPTEx+9L6RiHPCVgwLOvM7REi1kYMXsVgo8nVER/KJzbffc/ON6wb6akE0YhN3xNa7IKFNF+cqDS5XhpAIIxu3blk/Oty361NowTz0Dg5ZqW/4OEryZQqIcjIoRo396n31ypTboZ3uKsfRM3OxIXP5UlKQIav8oz87V53CbkPSzFyDvCYfRemyBshIZVZa/0fRjKwWfOSWVAC67EEm2x+9rxHyyQFDueuBmMIlmoRwbkTr4DVfXlMFnEXKcKp8aHOOXIorOAOIBhuTb/mgJatjvBSDdlx9ZTaX4EEJwshgX/1YGZoDCtK9B9UAd4t4Ixmu+xuuQVx6q1Kn74a7b9s62l9/8kcJDcJK/a+MKhvbHSGXluEObyhSvPSKpOEPfuXenYMimX9BUIPAHj+iwqL5KUIBSzxKdtb9P9pgcUltNCR98C98bCxNN8guBv6DFJokxMOzKmBADSuXpwXqDbqDL3/J4hJLRA/c/b6x+kzoqw6Orau+/4YU01JCEK4fLWW5mTqiUK4YvOnegp4lCKl25WbPq6Kib273r30bYpaXlOXKtf2lZLEyvngVtUrV965JgV4tKPLAULUMVVxh/y/+u//5BpggLOISAZTXXSWw0IqAg0lHZ7cI5pptWfTv4gEycigmHvnaK3MqpEguAZKWDGJ0o5HUTO6CTFxSC8wV27j0lvze2x3JYs+Db1ItsnGDvrFto7XJzdaSwfT3mTbbtmo8TzLCSmt2gi61cmhsuIOM8L5X6lVnO5Ts+tD9V29ao/Kfb3VcMoL+vqQQ1ARwA9IFuaKBEEcqEpfa8vQN/TmQVR8n5kQo2fr5H7l5IJeN+donrkNLBgIDUYG23Rnni5CEiCJKl1wT/ZsT0WwscBZyuOdLt1Xnp7Ot4twFlrSpFlFyGygbjDGU02Xm0jvkq37QLmDXVoQCDN98a20uF5VYHTw/fkOtDEtJMBilrDbcDd4AOYuZ8QygSy35e69qxLJxxQ2UsgND160tc6UgrClf/NXn6yz1TKNkKXe5oBiLM+OQEZfaMY1+ppKktXfVcgCTh2qNIiT68+5vfmuvYyeEwMLgDgDTFwk22E0g+/Qod/TFgWMEDLrUkj94awpl9SPbk0xQqjuDYnHhkW8epSJrESI401pCpEVFThwqsaPphqNlpI5z7xwnWJdggntGGylOfVhZTmHyPJIyHHv2MBVn064kZ4BqrVDOuaxnFkac20Kc2jsVYgRwfUSyw6NkpC2ThyaxbS69Yxq6US6rj29KkRRmXpstEsDhfY3olIVaKZCg2Lph866dw/0h5frMxfFTp86dOAuKWW0INLHnf4NMI2O4tYys9WD6ZF3ZgC+9Cq/f6BnVv0F2hqeO99nB5dQ4MVumtYIzAzff/J7bt69fU6Flmh2fOPjC6y8ezoSgFuAc5/7mXz2wm0AkG7wF5T/PIgO+FIvMo7Rm36O5UAq7Hw/REFxHFgJpgYIzVz7wsXt2BVLKxmA5SEWEyTcf/+azlJaaCTvwj3/0diGMmzBMzdGy22z+4hcpzKW64vjcfRvGf35K2bFx/ycaZcxhQx9GNBWSctaP/vxP/9g73dqSkmKCqbFqZe+A43/Q+KRRE4wMxx7dXVaRumPq9aTQZg6zP/8fD5wNpXWJhvI3zsUHjxGTrAfG5pN8/S4CpoWDHW7/Yz/7ffv3XWlSECIEMBbpWvb3d+xcc/5sJiAAOzvOvvjYaUVbXTBz0Zp5+vE/OJ6yoi/RrImvvdggZGJ51X04zFxxJ0momcFc+4M/dF1dp0kRCJNDV7tUbNsZTp2CYJqnwIHvvlAG250yrQ9Y5BxZkTfnZi80ULg0g8h8QUaRa7c3aMSPjpUB01QSlXs+syPNNyUG4hx9A6U2bJncT7vZlfzSs8eo2LYWZeanTXJ1441j5blph3BpBiEhgLHRlObu/6Bpf/iWaz1fFBrC2OAoIQQ1KqO+oR1IQacfeWKSmC0twtTtVQDKhkau3sTR6YQuwcRCYXN2frS+7lNDWa2UWbujv0EEAmYoBgkgsQcCxVyv3nR9zGqFc5VXfvfxWVUSaq/rcleDAvW05oqhuVESuuQChEBJT/3S56eLzVl2M8GmHaQCI0aG6dIXSDmP7uozagHJYfK7P/3gxSGcHZaMnBjADaAQylwb+6GPrMG69BILnXTh39w0cwxLNM2BNaNYkgCyY25JSCiWfZsHsVspl5Gz3/gfP/zAdihBAqtL0jov4WlRSymmPHj/n/xIDULfai0MhCSjBTCdIRgQ4UEaiNbW9Qg1WxhCCbd8+SO3bFSZFSzAdjJpmbfX8GqdaWr376jvO416Ggo0lcCGs+eRACEerkRmbC3IbYCCM+vu/vjHbu5PCRQwc9iApEx18O03rZ7WVAgsHE7uQYAwS9oIKg3cHhBjmbn+E1+4c11KIjjiudNSqlcG9q7gHgcIlMPkoxdjAlssdTszfha0CIgxl2y973P3bx2QsecWKLl6sYXV40TTJ1+tZJZt4OA58GIgRDU8sOue++/c7gGp3ZMCB2mGncPpGNTbBCiEI0+WpGVijNKBi2FxMlLImcr2u376V9/Eab7RYA4O6PWimHvoZCVb8nJAyHHmTcuLommUKb/xB/61iO1Ijd2wgLWjIqN8C6bEIARjFoRbyO0IYnr88ZixWR425OLY66DOmAp++upyJG32yKuOHJ1oKa6sB6TMUQurRZDB7JJIIGJ2uWtuiWK+PAKBaKk464XDAbfXXMGNketOF+1ET+sAB+sOUiSQpRBSm3SVnRkRiGAQxquZME0FqBkSwFB3PMT0IgIZDFCd37S9WgXAbktkzX13SlltuFVm++2bbj6KsYanZQdKeaF0q9/Lfa29VynwqiRlwsadOzYM1iJgtFbUKLXdrDfrdttut5Zg3da+Eeq2bbdbVQqR2nUVFSy0kKDq9Fc2ZdPmQNn3+mO4A8psubpoBLmupxeQsY9MCRju/vFydbfdbjdVUhrsat103bZtlPPz9bmLE9OzdSBaq0/IrL/rQ/dev7ZqycEAJkFM6s7tdi0Buo6ua9tqUru63Wzbas1e01hrt23bbbstnZFiEUUI5PcsKgDIbUE48zsHRAcHdmwIKgRuAHYza8uZAALUvc7UUBOgJOx0aszNXpw8derM0b17j8+jGFYbBj73R+9ZF3ICsJr0Qz9ATIyRgIGghtHFBEoAyYAsAhiMpKk2W6nvwG+m0ExqIjF2xyZCQDiBWcNmmF1kCqGpIrtjdIggyQjlCwdfevLZnIlaXXZ8+QtDjZJCEgvdAjASewLS74EMiwNAQHYLZASGKEktQ6T4o7tpKsAG2HLjICEESTSzQwaOeuYtSYBghDA2iDFkY4UKef8v/tH1RquGYPiaoflcSIjW7gJiGDZCDOMI7gDSs9e8mZgpuUUo973yswRAgITNui2kIAk6I8xnxU1zGtMbaQAnVP3Zwy/83a2g1cGiUVBWgqAtcAxfi1aLpma2RatN419aorVQDQIg0fVCqE/dK3T2bf/h8Et/rEpYFZTz7VvKIggQ7TsQ3iRz9fxvBRs1CUzMEcRKngnADUAeGgTlHDdOP0/QKhBmBrYTMB31jYMQ/iWYpplTZ5BZvNwh7X1QIGUXXMEqqHxqXV8KqDNvnqb/r52oGgQO5w4iOihwHd4NHxagVKwfxl7hFC6cHQOxUL0Pqf9XX6IMIYgwfbiR8+LErTkuhNwPEiGQtcKxd6KvITfphUX9hk+SJIXGvlllFm2rru15C5NJ+oAPzAickVe2xqtl1UEC1ANJVv9dX7qJVOPAmWgv7s6pyJ5QnFyr+cxZVvjzT7jIopd1ClAu13zwg4M+cgQ64btA1siOUN4JH5gXcPjQyqajDxYYuWfRJSB5x41XHnQwHUiZtfJwTR8WAsQTZ8PVqAaDtaIpc5RvkLFzwnb//tnZgiHcyQqyYtlnW0K+cS4X6i4oLdFBITXymi+Q96xQ2S8dQG0Aa3IRmyFQObx5Inba1HxhMJCpZ07wJTNOpF98KbQqkNQOUhq+XWw57w7LnDkmi7Z9I2syueZgNiOZTjekfwlZkNZ+g6AcjAuVOsscfImc25HZTrI+kvV0kuk8kOq8yWcLqQMRR15S6Kwcp55MBWpjOXMyn4GD5mmDU1/zeUhfryLTKZGUhz7FsbOAZ/ZWS5aARFZ8HPlRRpr6uGsDUFn91FWHzsp67WFw5wgS5K45xYdizae3wMUnPqXDY9ZO0aXv3hDfqFo6NCbXuLvI41uHGjGBlHy8K9kFAScDa+IWJ7yAJ0iNwbWszrJm12y3eE1JhPgDEMfhdIBAMI5iAEwZvt0we0zNwstlOjz64va+lGRAUkBAPto5CHEE4HTTPnhPljLAkTdwD6RGcL7eYYKLY5sakV/ah4WEWWcChBAAVeTGWYFUAOPVLlNseKf+EcggBfHXGNmQ1ZC8AKE+9yA9vLrYYRA8ecVwkB/V6xBZ9s0pyDUqUyCPRp1GmK5u81/yo+x2GwpDaQg5xbWsAV6MkbpMhDS/q5q0iniTcTqpSMiMJeGuWQszXlhmGJ8fClhu4RWvezp0lmcIX59JNWx2qYlQzhyqJNGr5iptc52srRsm2SmPP1Jk9yw/uAUtOwsJqRHqX5uoJKmZejJ/CjyiMRNLDAh+9LlKiZt55fNG2MptOa7QJdeUxkoyF8CJb5Uhq9lKGDe1T1r8mDqnLGcN6SxSAxz49r5aws28vMLQm/RMlxAgNblKZchUaW+THbDnCWXUbGVM7uK+zhY4GAt58azM+Bi7o3LKr5j72ng1eSWB5DtiOlUOMpqVo2PeZNoqIw9ELDvz5MtF1sqy1ZuEO8p1Q/EG60mQ7HNx+htlcAv7kPTBdNsY7miWPI8UkaqyGEn+Vn7wYJFagGeQPpBmloVi021d7lXejHoS0iPp7SeFWzXPQHrvsFOolWF+KTMaCKDD1DfnA8uqf8rWpTysiiCrOQMvAASscgkGDPDUa0VeHuHcGCFmh2wsEFnv5W22OkUGIwKyDv8+q/aKgI8gO8OFvUKwA0kyBnoTBCs9cqrIaPVLUA5MlY1UzGf0M0J6IwTg1edVyqsSmerrygVlGDk8UmrJ+EcLBmv8wRwyvdNtfbv1JuHBQYyBh/YWKaxK4chMeQHkG60h3rNCIN98NmSvJLnctBwqmcELBdeKa7O8JcEQcpx/aKrIK0njMzJ1qjwzEaxIjglDW7B3dUU4H3q9SK3Sx/PC6W7JPvJQpAZzSOhcub6GITG8OYGbfOkZmTpU3iOAWEQ84z0tYFHBIKZ0bYHQUvM4ckLbbKitCX1S82o2XY44gs+vG0nSksuKkFFOsYUzbum+FgkNgoOWlp1sigsKivmJzYCXmnMCEQRtQxaumR3WxJC58O6ed6fy5ouDYvH0IJyRE31DSSxnGSoQPjzsla55ke15zOvLRkfQrE8MBNUndxrULDMyKV4tu+4ZQBoGstDbcn8sgcTnNq9JYam9y8GupMHmHJWF1ilKlROWL0SMA+YqVyc5vRzJciCZCli2mNDQPeQkzyE11WHi7amgBi7sqOTAcpTVMGmQACR1mQEbANnxWxvOnmeBC0NbSq0IBF96LjS9VXKOc9mTOczxiWAoIadropeaM3k4IL0gU2lB6tyWQbAEyBFBpsPOsCg4VsLI5zYON/DSQsE8Xn1AKrIByFvXAJY0zAOCNcdmkMHOsOyQjkGret6hxFKXZes2z6THDYO3EEhCYaZCrRqHCDDBZ6/oz3iJlcqJM4en0U2lPDPFDrNHEGNBM4PbZJa4lwizSacYnPIQJ7IWsC74AKvIW6p0/iy4Ic9cWyy50oG65I5wrMgVfVsPYIS45VBjTl7kgkacuz7msMSseM9B9oGAUzmkPiy60tAdNpiDM/CqbEwqg5dSY6kPhb7EfWQuFArkFoC9Nsvw8nQA4sxj1VJmKaeL1IfSQQCyb7Hk6LAh7lJ0wjULHC4+l2U4MPfrdWXkJdTRyM6wPb0KbWNJqBViWNA1kI0GcCre3IeFN/Lo65Uky2iFkO0NzFnDdAr4RsqIbE+oN82znjrNaiwOfVM2TbU03NWwwVcLodoaXVnNXMsUJ79dDwZC6cHTlYwXNHVbpb3C5T0HNyBnu5lS9clnwQEo8PzTIdHuAXK3YK+2qRiaEim2jZqVsf5bZ4MxIMLEtxsht0P2ZU7u/wjgIBLz5lrSIlgjYCqwqNA9MVX/8LYckCDxnbcLq52Gc/KTZlut7LXH0x13fgQwyCm8/R3hS4qwOyWyVVoHcJSbhMbAx2sOrNJW/v2zxbKR9vmE+8rZRiC4aVsWq7eee1ppSZE3+cnTD+NJoumGTazmKVz49XpYlD3kx87oTOM5IEMxilcz4NtPFw0t4o+aZ1UAIUpKkGPFOTBdJ7Cqp3D8R+fxYrxSPm97qJaDheyCsxdAqxvysaFaWsynKhuGrsnRsVbD9OsnEav/7PSVpbxU4jlWiECZ4YIcrdmfeu6Zw2SvfuLCFdUcV75qkZdyU6H70x/7poPpAc3FvitSWCpHa0nGSjxLajn6hZMhmp4wevaqwqsA+aUMyOEhN2chmt5QPr91tBGMVjp/JQXkfGHTzgX1CA5l5UqEuDwoyHsGlgiqdYKsl1n0iuLsNQNlYBV04FsezhGEAIaxFSCAak0A7l869gwOJ343yVr5RJDvNcJqznR4TQrCZiHc3xcX7wakrx2qZrzifbXBApAbt9kJSyCyrEHej5m3vhOMLlGoCACiu60xXPN+FITZr10MGf1NXFWBAoF8E6eKAxevNzXRAguQXnm5kuXb5ZusWAYULFmd3LZoiXRXrzGBDLgJRkKnnwbzQ5uHkC1iGYgCZOQWGWGrdQGyvUQMSRggBGIgYCfbUpGeOlzNulku4mM6ZUYAY2aKpmaEiiPd5spgti9BFob123duHapViiIEUjk/28j85b/+t98/JXrkRgzNtEUbY0YdrbnDeEJIDN/4mY/sXFeLAgTZ2RkUQrDUI61bdkdBbLEepLsD2Kz77B++f5hMNi0FlhGINnKh3AxbqC0BxBMkaZevoczdf+1TsZFExGrDALJo56J5+3DPaq1KOFTaJQYj+u+8Z8Osi0BzNWm/neSk4CMPklzHLr6oZU9PIe0S3OrGdeVcLRrAYpFqskLG8Bs6Qs1zqWdKaO8IKJmyFspYpXl7sgBrqQXwl5EvDRDXZHmLocTZ41JwwE3alBGdTQtMAuT7lLsHMBgfofz6vghqfvJk4WAWK7qZTWELMRdLhQty/8dwziW5qhpI4MK24RRZrJw8qg9fLsteqGnqhQkks/VdiIXO7DdlYWeEUOhxukfyJus5KIALkbRQoDurWMCI6bBr5TIYGlwJLV0CPUlkewZyulNh6EzoXS9ADCP48GjBQjnTE9AVQQ/LpkvKZHh9Cd1NveQ1KodTa5IAcbB1Vl1WpnMrqR6E/tJeEwwprTlRyYA43BFZ2O+Up0hhAiH5AgzdBUy6l2AUBA9PFUks/zeykhTpQy4or5kQwrEO0glsNmg2t7w2ZRiZrWRWEsgcWDPOVS6ckQHZKQfGcnODFEbUCiRp2WVmVaoFvYBM54jMOQcEIciFr65eHwslLiHzMIfIdyqLFa9RA2hFyIRtvNH4CGmd4wKL9nUiDF4RnFh0R5bsZurGscdnX2+RA8rESi71gazgDgeZAzf9ssKi5TVqZusr2k5pLZPBgI8f0m6B69cKTJ8Ae6VyB1ZYJr+uNhMvyetDWZN7jekVrVB+T1c0dC/16nUCRWPzrVbojFlxlIHERzAST9CCcSbkR83CkRctMZKQdGsty9iLC44yum5S9gOvpJ8Vh44EEpjePtoIEnhRk5cKP/zKgRZmDWENc3knovu5ToD8bGTFNJOi0oHBp/sHGureHzy4ATJXbCQjyVsQEZPKDMZh+p1ayDJ4VcvPEcBgVRhKkNTIMw+BvLxd24mhgA7vrdlgvOIkKcpLBnlC/B3CZNkwyFNck/cYw6JJ6yC0Iby+u6BEaIHURmwRA8YSICmpDfhjhaG8qm8yHeaDiEhjgwM5uhEalQBisdkVwv6spYgfIvSeADIK2x9tgtFILk+d2zGfYoyA5TZwj/RMsrCaGRAI4C+1msd8CkykYkFwMHOv/qVPrE0Nh4jMck2RQvKWhVDuz9a1J0g5MPSl77nnCiA7EdSGO1zCmiCT0vXbyMiLjYCwQYmRO95/286tI7VKcAqtSF0ozhLJTN+P6549qbBi1xDjWWiFBEPrx0aHat/7lRTDW3/Xnv5l9saaXkO4FbJZ+OfIYtZOMqtOkG74+6QHJVKMZmAghEOqI7zPGkLeAPVFwFb4EmwQf5VQamG2Q2uZkIMjvlZlmIHhaHfJL23K2gs/vDukVc4kwPxv8QxATgLckPD1SSsoa49874ECr24gzAr4Em5pHeDHQZJOuTjxGydOJsIq16u6IbcLGLcAaYSpbR0ZP5Gl1UsmNHGCa8Yzdik8c7Pw7hbSyaps2BivwauXAy0dB1nhdiHcPky7pTJl4JyK0U/dGbxqAWo2Y5KJcOFU+Fi3hGQmoVgLFHBi51XBWr3my+DOAP4Y4T3nBU/rbYRTzQmvUsGjH4hZQOb4CYtapyaUurY5QJJBdgGOIp928GqVbx9uBAJkjvwS4dQUhEuGZ9gqN0N2PP0aq5Q8e9XORkiPzADkJwjHhtsnkB1YbgIyD74srUoOeWYHLhAAnSLPfNnpoTKDLFnglHVA2NyKVDn/c/OrE+I4I/UmMrscn5FfkZGEYVwJteH2klQWv/BY1qrkkN4ZqG33AEIApxwbg0CQAPLTht2ZEDwCUKPvjf/CKm2deVl7G0JfIFOSRpmZFAiAv8x+J1COzSr/GV6dgD3f/s4Pu7Z28urNwhtiCiL8yyNzQUCvk4EfMSlHN6r/W2i1gs/9zk9al+3ompwEyK6aGaJYegUECLABI5kuFSAP3GY6xH2+DF3TJmhoAK9apTr84s9/YX91NMDYdpGtKgulPWTOYFMrdhUnQzYoiFAoRrlLCrMBl1JBSjKHCjgo1SbrRgmrFkXJ7uXZ8c4vvKcKIEXhzG9fjCZUBp8VnMPa/MWfQEWbnDMGCkJlzXf95L8VVaeRDcthnLm+GWRJ+lbW4tVLgQoCP1fZU6TCSW/+RLQJZfn/UpmzZv2HL5j3xz9WmDmpYIvZdCJAOFaoD61eoCBxM1mJGFNsjlGUwmV8l8xiebniYBsMbi+W/768WGpOgGKQGCsKQzoB4VzLkdU+aOF0EEX64CNEIJTrPmTm3K0QwCwi/ct2wfyY1wbdQ6EDO0AOq5xcxO1JwZQha3ac3YMN8tiHOIu5uKfiJFF5d6USmemEVRZVSmdrlYOiup7YEmkt4oW9yLJ8xTcQxElwsc+cMV2/WEQ63n6ZSJFUZ61zDmVe9eDosBQgVUDmzEESttj0nohMFc7Xc0jct2k5kW9p4SiYFTlZuma00X0WTqucMKfbVUF6s/90sFFm7F0BghlFeLEszpDWfnqxEkllPg8HqZB3wzBIfFxY10K1b7WqE+CyvsqhitM1lMoy7C1lwIw1NQDGjFu/2Mzim94fopRCtmbDT6nsVBZzOHsSr2qGhf3gAEphLKUDCDtYYwzKcIbM5pQZRfjA5krm7rI7U/KjSu+sgxOs7sLbG4jUUg6ze8kGct8Gam+sCrK5JNNCHnp/pSTlPogZyKo/g7T0xZi366ucxe5KKTTLFXBxYi8LVY6uY06x2V6Dk/BVNybrbtI08iOmRBatygtW+Wxe5TD7ZQxGM1YFmf1nF1hsWDsLmvVLZhT3bm9wZ/l7m1w9+hzBqxuc3VRBJDbmUB0DYsMwmQNYbWZQju/pS3JmxG/IHJThO4cwq7uLa6KYqSsGOJoCTdcPh+Ll/Qwhb77R6IJ8eB5Dj3MfdhtSpfGDH0Os7vLKHpohsS7Lh4wBsX7gX41c3+MkuOaaJLJwah6eFVbtkwrp7dgY+jODDqscrG9TGBAp7TB1kIUhMxbynwWB87tMM1duSJHzw6wHVUp6FEpzUSkf+JTFqr+vUiRXKk6dbCIzRkJlOL8vk5Qrt9ZSxMPC/EGp2Gm/bCGUgx+v0AOcffAspAMdHscAec0YmArq2TZMYuwmzNlh3WOa78KC7bdsSoFVXuaaj+owR6ZBtvLIRkpjaU/FaZt3ZWnFZpW/AbiSXaMb6QG98ADb6eDQvLAUPLIe0CUo9YwwfeuWMuLCmU7hIWnW0blQbSFn+gfx6idv7RNQsqz0toMFMDxKWE6w2V6BE2SuHc4RcMYzlj2ifyZSNB+qBS5VnGsQ6AUnp5VIn4uJQ7QcG+GpMwFkeYtMzcXVssx9ky9oHYoNzqF//lfHQT3B1UYMgNLI8cxZkBds6s//8XRi+OWSyWJoC0gXOjIn2CJAqDU4VWq89lOzyKz+gqthZFpJMCcnyBbKjBWZVXtyM8voTgLt+12H2gBCsTOqVNKB33gZZXpDXRaekdbm2HmQgWIDfpFMBBYr6rRNW7Pc3k8tJ5fEInLh1W/sE0VJbxgXT5FAaYI4Mh9smdy3EXSwfLFkqmDz2iyWYfAnONnU4OI7D700D4Xm6A0D+yfIiMRWPkwAo9y/GaRQOV9lCmasYhmcCrFBw3RLzvDFvEkw+2Df2/teOVODgnnTM17sxkDq4OLiMRYKBtbT8av1JMFYyHTYLeG+4UQxEcKrCYYY4b8tCfl/PVyAKrluesirtVJSInA8dxwDFmvWdioswAm4sj54QQqw3z/AY840/OMfSAaCiDzzDzfgOHimP5Ma9JCCq0ULJ4MzJ7BYODrcuRvCpNE2MYjaLcUOiGXrRXlpGBe2MHFAa62VamX83Izopg7XVFVlsjKOrgCULHPwlHCTtf3uTE23ACfIC5tgJ8Jm1lSdZRsWa9n2ElD6Hy/3Z1lKk1Bru21rrTX5a3/p14LdBeByFAN5GbxzMpVceLssaD5ac6iIze0lMy5tI5I3S+HIr5wObiudlk0qbZZAmb/+TTr8K1/9vcmQ1QVxOCmVGTAZozqK6bdxXmC2FqbULGYQK9vgZGAjJ339F2ZojySnEJ8/HliCIRdXxWo2GEcFo157M2S7Y8E7T8mPk92KOsPpPZgmlW10isvFNFhcYnZqwDZl9eQvTFRYIbPO/+dnAuoeDmO5btO2DDZ45wVKI3cI4sbr2WEuNqpQz0Gau3JFh4TLW5wiFoZoRnkbmwefX6Nlk6Ww/7FXEl4ChC21OovYaaVX6kUGqTPK4SmZWWJxSaxDTowHNyu2IBWIXC+ZbIbBkqZShD10mPz2fM2oA7ZYtTk6faih7hmzuW8i0CH2nqpk0c2j1TLkBZun1Cik/Ym8IDC4HrFukMUdTpBYCBHbbLUDOR55gUBnc4Dym7Pj8+BuYbF1DR0Cjp4O2V3ZP3VewPYRUrIk9X1IC2B0EHcADdcbZlwsALQnHeL4xmGkznR0wcSp13x2Jpjui82jdP70cYzBHdu9Qpkx3jdOBjSOYC8Q6wdQJxAuKJPMQjBdqGYfmYRls5zj6bc5O25w98qhKzrmMH0QWabTqtbPsuN8fFOQXDN1CtF8Q9VeXKCWzTFxCiwWBnlTVkLWarzwkinzimDgnUNcHA+my4aQBq4BdSodSiGjzrm4IitTdb1QhXSxOX0KtwpocRD3Lg+ZczhlWoewvo27D4gyrQgLXz8XZ87QNTCu7ipMh2DPeER03pwv3IScYPkaKx3mxFmai00xuxNQFpezBASoVe2WR84WzM8vvZACx5lXqNQPWMbtOcgMyrqimtUZxDvjMdudEydHVkbA5jGi1sOzITcx24LVCSuL61mEAZ9mbTyXA/ONpVccT72G8mEynZ0QQmwbdKcyp04oi24eT8iLrf1YuAbZj2kWtwi5AFnc4iTxLIr2Z3vw6uuY2fkOpZnMgX1KnCjlRTgiL803jtEp6+JrCHVO1fiEjEw4PSiDasj2HdQkeGg9QhVw/ZI5PzRduHnnW8cw07MdckcqkN+4GM3pedHpvAhiHt5Jpx3r++aCjTpFDA+J+UDk90YlNVpuD9NcXjeC6Wg4v58mMZWXgZPU6D/z7RSzpi6CO5EdpWbudULl5LIRnGVa5fokGfDWTDC4UzJPVqLywcO/HsRQQy1XZ1oENvTTSanhvC1OoWCyrmx3Q9QsALZnV554BTvMnAW7A5MZOJMptVCY2I3h6ssGwRHJi28ixOXz4JDGsO94JQt1yuJqm4xg7e1RqRrI6SRuAhvXoA6ATXtqpsHZk4Euqgi4Bm5l5ZgeHg85Kx/LstyBBAiTloimIodjbymT28+oyLy+IJnrpag0ZJ19C2N3SvJkg3wU2xSuo/LxDM3FWL/diZC7c+aMJ17wAqeRrW6B08CrxwAC+2aD6WxkUSKEd2lTvHw22qw+FwHnmBZHG05lXXwjy3Sx2j3OCDgamno/nRNqtqWfDufuahamH58RgJNsbmFhPaqAMG+N02nZHNpuPGGgeGwIr1zsHZNc3tMISB2Thy/ijDgbVjUdIrMws7HIHSqrazIHj7xSK2Xa6CaQ+s4+RrBJ2r1b5M4Q90w7nHhcBjjdFGb3Taq2jpIZDlyMpuNW5KVRNojweFSqBpvVM4QBmRGsjtQsFziDdegPSpsWyan2KLIhx+nfnw8ZuxOkSsEFPXo42DWcvSwCcY5JK24e4ETAyYMxqWNy4OEK2eDRw1Flp6t7Z8eYhXJlENPh5S2ZIYf8W6/015Uo2WKa2tWZ3yFmmv7OK4XprACpAJnPofz9OhlksSg8wBAHZ4ohkRnfi90xJI53USbg1cthRDXw5KIFaWAQdSLKeo0zSNYnb56PiSDDopYxDfz5TZlkQPDh6zPuRHhakwXHay5aELk7j5nkmiKni1YiaNyG6bhRuX1OLgYOD4KpUT6/prkYHKTDcreZBUJe977+bCUaZ4eL2fs/b2QWBg/eO1JKkJVXS+aFN1cvCAHcXRDNhHdvQxzvkVrydkd1DPDiU5QJ5uFaxDXAs7VajQzYi0kChvOWWWWx7cpG6Vpq3UxUvn+joRnK664miw5mkBJnjMOOKQcjzO0pMj2jSYn9/WTIIxNFUjf0gpwHguvlStRY6jHRTWB0CLQIJRDO2uJMYsPIMDauZSzvvhtEa3ntBkLogIPdkvJo/zkBxnJ/AogTCkPc20Opgtccj5lOC6GXVq0swOGiME5Xm9UhLcWGIQu3lwBke94WZoFK44EflVuS87r31STagSHnDsjQTeC47mgKAFo4ojBjRrrFoVo/JrnMAbI7BQQfnRCyIMStx1TUaHN2SG61ftBY7Q1rWR1V5nHQ+q9/61nRDtd1x1Cmbang6hvx0t6Qh4GY3jkdvKB/uCqCU9YVi8tQKRGe34e7oWr9jDwU5yfRqgGur2gus6Uvi07a3H0JzoFi+ktvf7gAtSFXt2xGi4ih9ss/UzOZcw+QICBO/vTbkZby4qLRzKdZwOmWE4ngPQS6uvyQkAVwslGZGitXix1YGwOovYzK4ktmjnnXo/+DQK2WSJDDnjG0CGrlDx35oRSZl3erhso1/r9DW09Bpid5iNkSx2OSB+89XqQuyKMnxByQeWGzJBvC4U1mqVzbFeK5ZYjT65lyOPgHKWb3lDsX/4PEIuVja6opaE5mswPDs1N2qxw9RR6gmIwJyXjnQJG7gLhejCEHqtHDELXO8Pmm8SzWt4Wfb2c4XpY6h0P65hvVhuMGLSMVr2xzaEcQpy+OBdqX1WzA4WKshxa12Tw3xPk0w4q7Y5RKnDqM3QXYOzRZuHUGsrGsn8Fta9tGKYyHmzBn1mu/YWywTMotm7+SC7UBgSONgbyI9T05bD3pFoTjNfLqQ1zZx0qEZvdaXfHOCSEDxOTQgY02t8/ZKda3uXN6lHamXMm/+lJ/yXJ1qjyzkdhKJs6dXButtmyFw/YwE90MTm6SB4B1XMRkhXdPFnbnVG09QhkAJ4c32gGL5zgLNtbuZs9sz8FJqhDf/ukSjHVusJzzkb+UilZW5Nj0SMZt1WbCrKRi65lMc3lxWxRfWeR41cngwOkiqwtevCIHzcV6GbLl/Ihhwe5KdadB090wXdTLwd3P92WxXE39fz27VaEF0dP7KkWWukZGMqkmkLdqUm5xdl8gzJjg5xHn6+kCJ8fpps2JKs09xXBOlBvk8XXjlIDtoVO1t9PU4Ko/+leuUWDZGLjt4J/PaqbqNPfftjEgdw+ILLqJ0Y5jWS2ulwiZAYLtW+B8l5Bu/HBXgOODmAGsnxMC1SrdRzV1CpntwnKKpH1JcZRg6LN/8isbjRDSKrdgNPd/vzaCFsQ8d/Of2nJXQLTrS3CpUAuQN0xNyM0WLwF1jvkQt49AiQgze1Jw56R4dEKYezA+IbCz2TwhmTJxuBMiSmHub5GMCOa6j96k+jxglq1B3np8Dgjkvg8+sMOJRY5CY5F/ZH0OC2iWV4SAr0jV8IxIYim9M9sNq9raQxmwO6lUh7n7Ep2CuLxrRELl+gYgQ0kubry+r56LAKgbNij70xEUM9d+eCd1aYFbyUQaaAEx3/gAWmA8VOSVy6PLUVQixKHp2AWIq5fEuSfOd8tQBzn9EgMIsbKHSFnkchl2B7bcs6V0lEEsZ0PUzpOplvvvvmPNvAJIiDaFGAAbtO77YvQC4HAbAXw1WKfLTmZOTtJNefhkodKcC9XgpaKqRR6foICBlXEk9dkaCyT0f+CudQlZYC83pUGdSjvfv0tEFi/DAGngFrr3phyHjjbhIZr9GuDMAdw5AVc7zDmJnZeoM9B98ZJhibXNu6VnOF1HgAT47u9VFgslOmsXDIob3/nAd2plAHUkDDX7mlt5x+dQT442ZSBTBEnPEdhbI1kO59+iq4oXh3MPJlcUNUBpP6tNHUCMV627EIB4tCkIEHjnfSwEopOi0tr9t//yP7SkRZmpsN/NJFc+M5oK/ZO7DDhBhroNr+2RXuXhMqC6UE6u512Aq7OPapHlJ+y02RolGCyeiABKK0UAppMizRXCTfcNi0WK95fOVr7t/W6AyskVs77cbuLKCVYiw4F6MBu89GKI863Q8PFypToo15/tAraGShLTXRAAGy7XkAWik9JeSCTRvmg/TdwKlWs/ggnk6hxnkFWFavkkmNTiwPmuIJ6uRc01xdVrRK05OscdDptCpoOyw9R5mpqDpxEGQqGcKvNhOjQ1rSVzx7oygDV3sktuYlzdPkpXOXxCtZadI6xuxLUTpDr0ycvUHbm6LdJR5TAxCRYxHnkdLGrlwIz2BtOhbSvffBuygKPIXTAtza7FqFRw8wSjdKHcummVE1tH4ClrDF+0hQwE17ZGqQMGzk+BCHHy2bmQDJqCO6pLwMA9aYtQjt2AMOIwEqDuKJiNq4RUlvvPAadTXncjFpjgYKsqAKRYnjG2uhk6sfD8DODK/BNHqhlwZN3zVCqDg60JbUvW9SEL4GgjmA76MG0G1o5JLn5sqdSYq9cGDAZMVqOmqi3L54A7htY6oA7NIYo89AwIIb40tJe4Z0uKEpyeE2hx6yGtnaQDPjndr0oncV3VAlMcHA+N02k5fQFkQKxfk+msOTMdjOpfvFgpMStmmkC6IV+1BcCcvSCzBOWRk1oOP6dSY/DVI4a8WjodIKWLeX5BxQFYVwW8GIPh7FxIobHhTxQIrRzzOSSPLFlpdCsIuHACY3UvV08Va7h5jMkESlu2ITCxeoERsgh4sghkwIyEjFmkAcREFsGfe19sgN0ZD8jc5oBF1crVq7FlzRxHyF0jcziMSmXuPuYVCuXhG1ndN44taqzyxV0xDggygNtbmF0fh9gY+soAMqKTcmC4trBuqiaB5v/jl+qhWXYEc7BEDX7cNlWyhQO3YDAx2awkK5Vk/ZGE3SdmA51ULs4ehuC77nYpsWJezBLXrEEmNv7WXygDIDAbCBwcpiO8uGiikkkh3CgClszVasSkd+/oY6JD5p1DssHtGOxcvPgGmDs2OtNRdwRITbhqFjBs7AdhvvgPkoRJQnb44KQGOXpcIsmN2TVmLlxcL0ehVKaWp6fIsMzZ51PGLNJk1x8/VYQ0fHdR0knZKuWXWZY80g8W7Pwnw1kIQOqtNH5Iejn6mOhksrzxKrhCXDrHklMhPLtKzZBd1H/vBBljq5WhXnvr98DpylvQ4pSGloRV72LSmmGEc1H86TsbAXIgGwiNcILTZfUYpUPB/ZsosGD9iBoN4fmq4BDk8Pi3ioYxgBYYKJ1/dnfFget3OiwqrAYratduG3L/FmxZ5dVfVmZh2ComoyqkInyxHsR04GIAAzs9iAErjZHUZxYyZub/vDnQyKgVuJ4Hf/onhbNuG0p4ETIdQ+vcxu2BhkEmwc3byCmBWyQuj6jj6dnQdcgZ8stxhUlf964eg+4iFS///d0DNOolsgA3GMj/6x9diKXKDTeRtYhwcLi9axgwmXiGfv73v2wBjvZJL59/QVWDmTmPUSnyYLUMShUhizMI43333/vkkG0LJMXJx///KxSlY96wE1BbcnD4X9hxKe8waMRv/PZHfTVbXfB/3jCGOhbi4Mc+NFfrHBqfBTt46ZEcSB+4WyLjpTz62S/cNFgJYDcmnv21hyGkEMSmzYi25dywHpKkUawYKf39HSRePXv6L56NchdIuWYMdwzx7T/SqHTO4WiWUZmDSySUyCjHF0BGoZAY2r6uL8jk2bN7ISoJzBXDmdaiUsyuvJQGIC3ykFJ39C0FRAGadGf//JdKumttxaFjg+r6z9ey7M5Yfpp4EaDg9NgBnCgCLy6aiuMgqqTdgmxZwEjFrcSZ4Y4BsGS6kX6kOdDhenB32FoxHZf1J26ZLUAdydWDz0CwgCSYjG+CSRr6xee1MKMUrAUyZAMCCKAWq3qoc5wrRls4MCG6KVwxktUximrHJ7E6kxT+D6EUMSTM+UIUKIUqZvmUOEP7YqFsaGSWohtyibBhtGV1RBxB8fFTuFujdE6C67ejhLLaU2rUaj9ZykgQZHnhAou0od9cfELlQUqYi0numqE89My+sMUBgVrOPkNGJmHiAN0NbF5P6BgmMThNLMtIc4GdM4NTP3qcmCQSmNg5R1KaoZw8Rs0DAIujU8G4iQ04CJI3iC9ZaZukJBPvFTJSa56ekFGq/naSu0Ee3UQXJQLHXpqt9jcSCEBYscZjv9RHrIOZQG8fU6vw7DQhPExzeA9LOBycuQwqK0anUr57g2NA7J6OdFOpuoMcOgYilus+/9m7roy0O/PCrz40R0uDWttyAUoG24/WRR5qiseeLmUvkXB03sJOF7KgB4crC1P3XZQX5Uxw2FKYriqWDF33nhvWDvdVihBDeebtV58+RswtqMOAerP6hIYHm0Pj2fFI7zgV1rfv/ckFUzPHTrNYRd9AtUC3Iwnor1ZCCIE8fQEiZpV/9oFch9w/pzwcsp59NaQlEMwnAEIMy0L3wdGfbJspMHkM3N5QR5YvluoWksimdZDNKm/e/E+SCaScfkoeUCqOfr0hu2sQ2kpmyou7yst2r/v1EqfkMH+wVHsO3nNoHMzK3VoYECDLONMD/vvfEpXoWcvHh4WHnOOvP1lpsHIaqM7znkO2j/Z+lcL0MP9aXXI77w6Ip3djem7r3T9AMV3n9g+6PKjE4X97NNQtrQjG1C576BwZnVm797tfvaY4zX7hFKZN30DBPPlG6Mn4zX8e3ijdo3/+I+qDIsdv/Z0zsd4AjGeJtZoD1kXLNBnbLtSa9y9+tVJaZgh7nggJt5oVjGZ+52LIvRdwpvqJ2VpnrOLZa5+HaHgwW+6+okhJCKs9qdZc9IX5g9986S1IWYCV4IHLOedY4cDbs3Q45g99tqHCapFdGDbLX7tRBXI8lPv/+pYUgixrEYKlT1xsHgTntVeMRmdCCJbBAs1yFjMmgFZ1ryk4/tJjewd567SrKpMwFiADKI2ZQQgEq+1QqH7wyVdRp5T7PjaaqWAEEQhCLKy+8eOf2uS5ztz95VFbiEXmVLC1ZtF8xTw5XhlcWyWWlhRAeIaMFQISQz+AdoppGtievvXMmxFChcMP76EayxCCMDOF1TNDDoWxDtGrahOFj73xtQcPU7hThDS8g0ZZkWTCTsm2/eabB0iZRmDXHTtjaGQJNTOmCB/9PxatDCGdO3Jh/qXjZSCWWHKAsDM7ELEWhQqQlH2A9eHT//d/P5qLUFCW4uQ3f/f1VBBLJCQBmH6YYgRiwChSU0uaAp478ebzz75xjmC6KPqmf6SaGgqIQYHavNM8+c0CkevG7h9aVy0gG1kQgPTiH79JewPpzO7Hjx4+uTrcGgSmbUQREIjZxlispZQwWNuz88vDzz797OlhC6HIDYNT9Es//6O//trZAlBGkADSc8BgAAQwgiopTQOwPnn8yf/Zd2TvLBTkrgATP/jH76zR3AAknvzRX2EyPsgTx4+eL7cPRiGw09SR155+7Aa3xw4ysHk4Pjg83Ds63h0NQkmSksJ4rbXt2nZ1dnl+en1xcnq+uFoANFAmmmdCfv1nrh+/9OqjzaWFAFDZNQpBoAaQYCwJpQSgdpv70+MXn3387MuTDRCVbbps2PXB9998VV/saa23zx7/v6fvULIOJJ9/+5UNo32RADnPjZ8+NU8wrbaEI9PL65sbq8uL7z7aP3j07juP9psUYmqtdu16tVreLG5vbpd3d1sGU8BK284KAHt74/MHF0fjjcXRsNiDAhUECJgCFWrXbtari7Pz68XV8YvLy5tbIBG26b4gUdu0aagSrLVrt/nwHUjTkvkOQSXtB2E6MEiKJvKcpSlJIIBSrbUynNIEI1VmdCLgCihWltfHu9ubq++8903f+ME7j/b3YqUb3q6XL69vXt5eX59fL1ebTQVIiVhZsi6UMu2XPbqWHhgCUgubnOlOSUKygIChbwACEBAR5dUGSURHpgelOXjvg/fe2d8rdl3XdtRak4NH266TflICaJWHLAsF1EqoytdJQz9MF+QBSwRN2SrzNrEAFUHkq1sBSSC9YEQiVBDkq2CZYM8IREAiXylHwmSB+BUSDJkxyFfRGSNfXUcgyP/3/w90VlA4IKJ+AACQtAGdASrjAYoCPkkijkUioiaSuZ2MaASEsrd/8B2X40clvgrRnNDst0PsaHTW1n9zjTXmdJ/wP8X6ZnIPd37W/Afb/80H9r9c/EbszzP/O/3X/yf4/2pf8D/qf6H3Xf1P/Xfsx8AP7JfsX/mfbd/cj3c/uz+XPwH/qX+f/cT3gv9t+0/ux/sH/F/bv4BP6n/rf/V69XsXf5T/r///3Bv5f/pv/n7R//v/dj4Wv7L/2P3M+B79fv/P+f/yAf/v1AP/H6gHpT9qv9B6Sfjf7l/kf8B+QfrT+NfW/4T9kP+B/dvdp0J9rWaX7zfof7j/mv+3+aHz5/1/8v4x/OX/e/y3sEfi/82/z39w/c3/Mfuh7u/+l3ZtuP+n6hHuR9L/1v97/zP/l/y/qK/5Hoz9jP957gP9A/qP+q/uv5Ne1l4b/3r/pfsx8An8m/q3/F/vX+z/cP6bf7f/y/5//aftz7s/zf/O/+L/Qf6P5Cf5L/TP9z/dv9J/9v9B////d93//w93/7m+xL+tn+p/O8vkT0PK2t8ra3ytrfK2t8ra3ytrfK2t8rUrTQjLu9haCxh1hkXHVc3gPnbQHi5CZYHLHAcscByxwHK96OfUt6+Cf8qjWsqv9/ad02N/6RTKliPVyz2d9aLFd8ra3ytrfK2tp0hWmXr149S6k467YCJFAglgmjTziA6kMBaNZsZVBEsYyFHYsMuCi91ndkT0PK2t8rSwI43fMvgOyP1a9E//wiAffHmyW3zDVjXth/ul/2JWewQKc/lrqC7YrxtMieh5WuNGow+BU9yCU9AjaLnNuBnq6E5f35dGBYyyHkUE6tmdI65MEVjLGjAS3wnJ6mc3NMI7mUOUY03IS3NRXYfBtMieWlIu654Yum9INGAlvlav0/q9zhUmlcmJb+q/xTt6ofADN7vOn1YyvYO3Ic+rCQLa8FuivG0yJ51YYFyULPXV6sNE5hXwlvlbW+Vta+OoICXcnMaxljRgJIO3MvcTEsEs9k+hbJY2WMhdr+esiE523uUcxv3bY27R1th/vbKA6RNrfK2t7WNq1UiFYqpGl33XZgk5+KLcATtmqHjaLG5JdLWzmlVddS6n+Zc0liFdXISdS+qUVdpSZwjAaqO2kdm1YnvqDQN7InoeVtJHepYtrSwXMP+jn3DEcJZI9w0QvGEH9TtLC3/B96mYMnBT888x3YBCWgnE4BjvV7W+Vtb2iJWikDpKgxBsnFLG4jgr9n5O52HWeVDNnS0hrmwu/UYffGCvaVN8QOwZI02YNaVEW3MMaVkyD+nNpiT/jUxjoeZsmzVO22BxDNiQVm0IkqHvMPehzCqn7ED/Qe4NGHijBe3WtRpSZ2dRQ+Sf5+mGOQYyEJMwgc5GQvuElcH2cbNjiRWF6RW0+wMY9v8Z/YFdzitB6sspTaJacOjgGTosMHmOp3iPSmOZEv+7paWJ78sY0esb3My6xSYPtlxNCsDTRDNiJRcWjwMMdjjuKo6MoHCL/YHREoEsYUJgL+qWbpt3cOAIkgypCnz3z29UZyAu4i0UuK0RZBUHXurW2t7WP1Iogam+MrU7AX+aX6NInhAVaL+54jS8qoKDakAs7MR5oHcEeLUxYIuIkdyieOIQl/29/1OtxKY5cKfZd5KaTRErLftUPi+O2HZ0uYCJfUduKfTKF6aaM7pis9UXCT9mXcc9dYXFmH7kJ32MdVKNW25iNcnn8eLwn0+4xC4sI9Thx/PbGNO4FHKdaHfawuD78RIfeBZQppyZAvjY7tUBMtOu41TdlTwtm4C80HcvKJAo9Xy6bgvajQ2JJwK4HZVpuxcIJDTtngy3aVGFbEHfA4mvIneMhQwBgOYrQM7zk3KGAJ0QwPi4R69jL88F9ghm/UMyoumQ0maxzmB0CgpE5OKH9fuEY2Gex/Zo9t+ik3h3+0JbOo9dAFcMZlnnDoNeJVtIJl3DJ+X45Aj89LioIoCnJwHRMtn4PO6CBuHmeBOY5rH7ASPnCGWElRi1a2GMqwV4N41dDyBh5fVv6NBG207TpOvkB4/vLhDsfe+W/X+7vNVP/iYQZB0LayqlQiZm6w6K9o/+zKfJ1w1xFY2b7OJQCx4j1VXmyUlpyLzSHqfmjjSOOkoGrI1uRjHGVKE4KKof5CQDlghP/V7UxpX3I6jFJLqyjLhaiunUrBZwPzCauQsokEsjIhHzaZE9DusfSFsY47ZJC2QE0He9QzbYP960ngK3FfabCSkFSjAe0s2DbXl9Pe6bnOSsSMgsN/mfhHijWw7NXVYQXvBfEbAHHLv6Mc+ZgcscByxwF8iHEtcqqV0WbPrDFj25hTGM2k3opufxW4bvWTyd8EScUudWCEvuqNrYJiwr1J8h+51MizWIIPUcIEBMekJPiDAS3ytrfK1e8x8jJaqnSPIjhEIjm5MX+q4RmYawiISF2lNDKGLtxAKQCSICBeiqO1fXajVWHxEYN51lPluil7fUf/T0HDd58mK7zN/qc6c5mSA17fH9NHbfK2t8Lt+Y6FkygdzzX2h8qki7uB2l2eqPkJ/Z8ZBgEOtqUHr2UGK9og28sCc8b/GDvvJpqwwSpV/czJhXmdaBWjyk/3sw+F/etyHDTnRzapC44sR6yp+KZB+wV6K0YYtqzcdr174o6QtI87K2rZ/FZacDrSQWjVokvA7BB/fwDq6GxzaNSS/uEe1iA/3ZM9u70ZsQuYEy9Da9sUdZI6Wr5bb7gRtj9cybfrn+P07XQQeT5BXGf7zTItcbbjSosQbfKjULO5U6pYcWbsf+OvEbuz3DJNlhpcMfxIlVXvYe9FfrV6g/iRI3OcgrO+C1kJYrXkRaOWktcLUPbPEKZIaOGZ80UETk0sLWDW2BxZAXvVr3jDaBk5HA4W9R3TBx/aXGU46OlCP9ppu8oldqDIIu3OUJP/gv9VR/Hvy9cb/bsFeUuFw6lMdAtOYUsdZjrt6pQ1U7ZZVf8yf4mFzffgW2wN9feVCtpUvbKIbebU1jYI86RhiDIXZd4iFoqtxXR/Zj16ApE8PLU0g1Mh4ntWT9kY7yD51CPbmROuH6EPSo91TNe+fkge6Q+UsWsDvqI1hFtb5YjaepS1fNJceAEYp9SGCck3I99ejyUFU4Wf5XrsM+xP6n5UY8bJ+R8IGTa2paeOJKJV/c3FGtkgfXWt2lV1lfvk2AWPDNLcoOEHCac2QHqS5ts3gRGOJX1prLG/HPlojtx62PbPjhfuxpzPeEMivTA807I12eFC0D2l0Aezeo5jVCT6/LVeM/c59P2K2VNjsJu8/CArLqjegzcYFz7R3rh/Zzar0lJkdFuAmHWwfPtOcthluq7ib5W0gatjDjH2sr9592rVYrWjaf/WzOvV0Sxz/acXvmxJN/E8HysNYd0aAzwyIKDGplNGBqoNdYswZ3BFIIECW+TWedp8i9pqimztUjVW9bv7TK6Zu77wMDlcNAFwgpsecq4mcdY2o+Id4AsJTIuzJNoJlQTAAdDV9qLr+o5IGLbYHrZ8Kxow2z3FyGEVnNJvZITdCv8IEDVXPfjHgTJF7XdsA0XJcqzhKONFzkcBy83mrGlwatsm0BEiavok7BnPO/I4YxsDllPF4tBFH6CilXCDlaR7y+vYgKk64EImWC+Yhf/reZS5YzEDk9czpzDoyEWYzdalNgVbewDE5kv3q2svk9AxImUdY//8PTXFuLwboAnv6ViMDlZWWOA4WGx5TtvC3tRXCHwuwKW61C6Yh0V6/Zojx/neq0kuDW03HjfN2bL5H7KelgGEPnHati60VbTwZVVuurX+/uo4zvUliCvhbEOFMPlzy66nLc6I0yJ5euyDr3UNRjgy+DULcPtMKTX3gllc59dqCWVRLVrtazONleITCBNm6ls79fxwiF+YbPeLa/uWr5WLHosC/6B71mWDb9pOyACzsQG7IniaJbfv5WpAp/AiiE/Qni5o3Ifw/gjE9c+gP6QOmL/BUy+TTdDPqn7TNP+oF1Qokli0CBTCkmiO4vGu6feEszAEjz+sij89SA2fELgkF3K/dr1JNVPRwVWh3V+21GO9hf5kpmc24noeSjDMmOUZ22yoA0GMPAJeCOPWL3YAk7ya2MwUFFzcmr3J+Jo08kyUrKNyTrszdCtI0YOfUe/kHo+JCG9hc34lYLPmBvx/l7Z283jC2KHNyTBO/JjHd4B+iZhB8p7K+9aT8UoAsa/wk4w3v2sd4Kgw7S2Vtb0+/2iOeCVSFsEmXfBlGonD8j5YFNtTPcYHkyj7zdsMq62xxdTFbUfyzq7MUpw2jRp2/efqeq5dJokexo65w1Hp3BOgwKlkAp55V7jbU4NBtR6MsfqCW6jMpTDbrN/cE9ZJY4aR2tWKWw63HcLVeC2xkT0OpXmzZICxzCtkExHbvmxVx6oDl3OTQhyz7IxXtxqIu4YxN/Im8AmVkFcnlmdE7DDa1b/5y6aU/PzRlA5Fxxb7P4H4qmCHxF/vCJlJycZs9AQ5Mz/A96NHmFUWBZyI8jAgBbkZX1l9ZH+mP8UaBAkt38j9ynspjAsY5CDQ9F2ebzXu7R6pKXSPqYU44cFmMrNxPUurPr/4Ht5wakhxjyhPDT2rE3wn/zpNfad8iBZiihMbgzvLaxAfhcY1YxEaDH275nLNWxmlbRP38Cg0yhRVkw1lbW+Vu58rd4fdJNFDdqNmnqxljRf/AA/vp1UAAAAAAADtwTD5lshIFwUPHAxUPsG7K0ju7RKCEBeHZW2KgWSG+dxofkkf9DXdr8V2Pe/+2vr6uSk7tU6Oq8NA16lHl9sqMWaz9Mg79Rafmy1PjvT3Avddf460CZGqfcb5fYIq5+RNJpLzqWwWSnFZLLzJ0XB4dFE980a5tkBwstxch9K7NfU8i2eefLe0UpllRNI0/KM4ljXT4a5SPt/j87yQSxgAAAJCz4WigWoaTDump6ZF37kym/3FMuh4zFudaLsIsz2h/o1PN2QyL8S9vRlWkGNT8jJbgxc0M7Hrj1JyjiGO4VCH1qSr4JmcMEWgAV0uGxh19loxwlmUYNpP8fIiq5ts/5YgporgeE8sUhi0sAAFBsGweolcArlEf6/6cY5E+y6VgXULWR4Jm83kXh6iZE+Bi+FKm7YSKaPEas5fmQvW8J4k/bwPBNrhz0CR9cvAAABKxAsmcMh1cM2W7dRxMXqwl1bATXBy9EDZ+uWMoTeYHMT7PMI4jPV97sdNXZi5rf+CVplF8UxftVu4vzGDA1uVKUARMYisrdaOZa3QykRV50gYexPh5FpBSM0yqlHor7XNNQ3cHnQupKlxcZg+9dgbQ2TUEZ49jtKrLewjTUE3LLiKfyRFoJi6D1H3KIQ80e3T5CpN2VGSF3d/eDQOaInVOVv/VKKG3hUfbEZQZN38FKDSAADTyD6qIvjx+MzHOOndKK1Gv/cFZv/cksye0jV2Tx7NBq9L5/CS1dg1EPdBfua4P4HDtdjZ539CwN2jhXES2NIXoLHIVd8YRdFO6mX6KKMdSL7JyYRY6kneFPO/NWd4asp3v4i3HN38dkriT+sVAIsMX6xQWPhf6HJgABoQqmW49aFWLIOlLumJecY5QNVOdV4EoLlVWE58bBUFPP727P6YQAAkFVNUwwjb0Ew/r9S+4yDOmrXPCSM3auEoWEtZl67kKfgnk2ikjiaytOR28sH9MAytjIKtO4jZONZKAOa+zCuTpAsRZLDG7FfrxZNePN6FKbaE04kLqlQf5vxPnLE3zy54+eLHd3nHDo20ghteoH2fn6u8tmN7EPGV4le0OvN9jIT+1UmUQwIc0BRjpHT5VaJl91iGDi8L1GPiyCsRW4+W8AASIsf4UX2ag48Ny6MNAUut6OIn5nTvqrqpt8pm2hIkUAnznXEqxOwPJqZ/26UI6+oD/W50wAQ7DA01eRA3tiGGUS5dxfjm2DJFCEKm+MgSegHEOh4cG/GY2I/KtgAEyYmwMK96lSE0VVhL9dl2UkURN6p1YXktZ17oT8Cvu/GgftaKoAA/dpHbp9hcU16EOAEDgrFM6Df1e/OmbkOghPFp35civ0b02INgnXxipE043OmbrGNFgm1bwWToZLsvqDg59xicVxMljlBFTEjm9LvPQmVYX+GAk1INVp05JqKHUzS8VJod88XKdOABRoDSGM5misqgz5dbLgcX0H84Lesj+iD4ut5Dme4kkxcAUHlRVTb3yxfdgqQbPoqPvVfIMnP+o/iGV1zRwxzN/Cx3jyiljGT6UQNJcw5GAVn30vPjrIkonOivErWyBKeRObJunEUwsJp5f42KTuiFxp3SDPVrn0CCi1ZIKJ7bXrX3CgAyImca/X0EJKn3fQgjxVJUQ/sTn5OHKRCQ/PTFoLOZwh2C6gUs3OYPha1zeoxDAszl/KwM3AUA1kQ4x4QJrG7VzHYnGEIEPEdpL8kMZqFF42E9aJF4OHPFO2mnFBIGLTsdSFdSnDJ7tRA1H/FheUeYZxRsvJBto4oLOP9arIGyGhDwUixs2bWJri1MobKHkGYKbTuiEAQ4nJ5csFMtUTCNSDJs/21OGH6dv8h3mETZWATSQoAIAEfSbHAXWkKdK24XQp7ufmMSUPVD1jokAUvGxpSGsggtzWKAEGU0J8OTHf4E5Y1BchyTXrIZWslHybEAKwIDgT7MPmSzEb1eHYvMqI4w4jJGYUHf5bZBmyAqfqQMmj0UnnWBTTEuIhaSYnB16ZPngBEujh2Fld14MB9Y5GQfbcnPKcOC/RAWc0VVUbKKmTRYxUAFIVr7cXzxHMdKM/VYb3Gabh/JMQ4fgF6ogEtvM4h60aqOZqnrbRV1A3u4jpRt5nbftqLMvqqYi9AH1f6/HNrvEYvGeIym2WyCu9DjCuTLHSU+ohVQLDikGIK+2l9HEMwW7h3s1V0/ppZwSpsrFkmdFgzzbUQnXxMz/jAd2dtqavv7PprKcFm4IRtmy4SHaqLCtotTqrdzz+r+39Yrd4T6oxtXz/dPHkMRFRbrpUhHvYkoHxohVfyyknxknEXgkUyHkAUHsLibQJqeObyUfYgYpSdGTFr6WTYpYDFPXj4A7PHEMbmbEAtRKfsI3GYE6o3bBwkfaOlDCNOWmPvvZVBwwFqynHjV0TEmeFW8s1x5Qq2mDTO7AyuHa8XmP6cDwFk5/Zo3J9LT+qYKE8MJB4tqA9rouGm1KH3ZCcD2xW07OMXTbwkCarjZAdV22Eze+B6eoL7H65kPUm1cyh/5OG/blRdITHXWTRn+UknC+J6tN8pL/i8Wx1rSo5oewBCIArjIHsmZHHGPqoZe4zc6rKyq+4s7KkkC4YSEdREFWieUsTXyUSsvd4DX6szIB2+EbZtJvttzWxYDOwJ62Am3Rtoi5hEMbYe23JLcMz6YzOo707B5Smm7Ny6rXThwhAQzCc/qBQPb8Qbx1gomZmU5Ssj5UMZ/VyAXd0oWI2ijb3LNiCw2MF2J24r2McUykGktVXZ0lrRcyEBCT4KhCA0QQv9JSVCslDrd2B0jLK2ewkwE8iPB6ok6Gug71cJFX200VdoDWJGDm3zWkWloEbFTepW1Q86mDm6/flqhPfa5/KqSqJC/GxuK6KgmC7dkGZ0oGvosA8tTmB0ECS7IgXJFK2fxiqqvgSTMJzPuVjcvWYnqmXWO6eWCXeBo7BNUdI233b+Nbf2WoVfGkJI/s1sRlRH6/Mvk4Wz2wrXUSS8PKRB+Ui0R2KOOVtqAgvo0CNDGLCPROIeRVyiIVqBQvZgABXQ2w+TX9i7xlL0PFyu146N3/FxS/ZaBykAUX00vLUmsJLwVOE9vMxTCTfgdjJxrJOPq9+LIoFT9kc2OfmesJof9C6r/fm4TvINxAO3PXzcv9F3xZMCv8TYD5GbHKXE1hu7sHosFW3Fapp6noifb5DS23T0DHKV5EYNehxXIoUl4o3eIVp4Y7I1quZ3ILFH7cc5254L2Mai7PhaOX3P4EMiOO0CNzXRXSM4V9sPZ0s9+VwbaezXsYhQ1AWTDRCxRux8PmY3DtL7C64dS71ZRW3bhLalgC8uT0VdxfW90uW1lmJk2y9ejFYyrckGbvDDMW3atrD9am26F98abg8mGxiqZGdPg9w4lNO7MkK7YE7lyXP9jii7e6KX7OL7KygQhXSF3j5YUT5HjQ2hyPxkmWXTzG9n21HfhCoU1ajieTkOXxoDIzzh8dXWGZJpfmindZOK6DyWmkD8K9hDcuLzvhY3N/dPaUTtw+hyZLcRU6yydR8h6SFGSbH+FnP8OqSnOdk9l+3ApUGhWwobsUcPQUO58hsrUs/aao5yfNUsiK3/IODcimgjZvB01LYQIfjln+K9v0hq7yRVb9C1arsitbG8808o0VW7A865AjaL+J3F3RSWCcyNahlKmdrpWNXf291oZdQzdVkDjxBxGctZ1t+PFgFI8PTyX3R1VPj0sTH2gsXtvnDKQzncmlU9/DMyMn9OmjQlGYKHwM7yEqLWqS9AVvj5lGlqgxY97rRPyAvK745fEBx3d4FJ6Zr+LH3cVERV5yjkIwIsCDw7N1FcBg9IwuXFE96X8p1lcdcify5E9GylJscfOccFx/hHih31YPBmZit5qR+szlLzIfGlGJqgEKu2VMsBiwOH2Qt39kcuTTENFCwwP05s1I1fOqPoZg9E7h2DlZ+AvumYHEYBi+L7g/6JaCQekqSsyhcWp4HQIkdEz/crsY7QFTbM4ToUW+VxqjhgGXxbS1EKNsSOLOy0AqDdncFblg0vTIY9WW+SsS+HPftda8uwM08B0wZkq/CLHwEWCspCjQz0F1j/w6uTtNgc1/tL3X2NTWuoaH7PHyspvwa95UgW/kvrC/NRXF7Svu92e5bGuH6Akw7QNEcWRlAm/v4bHx/unV93UAYc6Bfxj0kC6kDpZZxmljvydQC15TpTJNXwHnDZNHh3fQcRjYzOjnpSSSIuBBFNfPXXSPj73lcc3/XByNubIVZ8fXk22p3JbIJV3+HaIa0fqDHxaa5a+by4+czkUwcBX6DNHTKJFp8e6jHPrFATDK1TaWzOcFFrWud2eJeGlp6R9WOjcyZc1XWkuR0O8hulaG4amioeAHWdvXA3FusRzQ3KMv8hN8FZsU8Ce6UKjJGa/DDFucclaRa0KefDW9pGfIxrzZuxLWlaVFFAegyXbjjBNV2P3Te0Se7nBaZrR9Bllt0TYko7FFoiA5b/54UxfCJCp1oQOndQGt0zprtmP5k7b6i0UiKnixBwOknhT5bcOHGhlE/yZbGCRoWKP1a4AWOGMFgDu1KckEYZbPGF4TMps6h1GZ1NJJhLLGS22n7gIvlYja5hmnr0GFu1vXyA6kH6y24796k2Pd9KlneLx9dsXNLOwqvhS1En4G1Eb94/+UuWjbS/hczHzhLLu8dbuAHEUJhJXnYb+FSLe4DQH8j6aZ4jMACVyfukFnSjbamt2+kdtXfjXmwo5QMZeKTD5k2YQVfsy7L3uHTrAyjESZguYCFGxiwF4Ge25sEFA5GJ89QDTIqRpAaVBTXb6aasQH+5Vx/DB3HSluCKrczeadlt0SxZklGs0vvLYjda91w90ACY1j9eZgmZBJwl9STe0YR9VeCeEGlc8hLRqFKKgaSYvjnr1tF2zsLXjRw8mzqBszOdqMArdWy1KYZivoizPRStpeoRKNhgZ4zNzLc2jJMk8SZ0A04Wz9dS+VfjeDi6j915Qwop+0/cm2CPoFf6KKP9AjzIDXDOsC4+Gihw5s9qpoi83AdL8J5APZExV7IVAkO7HHX994paO/who1wAHfwEOvq09y49r6+5mJgxq3KHnEQmkIxTUgxGqj76Q7m7vAgH08YXFW4fv2xfMas/RXzFtK/lV/PhRkZ5zWRM+nYqLcwVmPw0Xq3MULR/pTWJ58LPGLtex9SDfRVBqdNFwc+9qop35jzfoZmStfaox4c1egDW103H0fHx9sUoIJknl5WbICI5LGVz1DRW9WQ1dUMREG3fa2PUiu57yg7zgqmt4Qc4ME7J80sIb2eyW/tFTxxQeX26xD0fxau0FGE6xP30TKZu0apOKoTZfTskDxHg4M3QcTGggFDgwlQBWi1GO+edd5HA2s/scb8wz1VTfJub61am4rmuhGU/ZEoHdOzwNE0ZZOiY4pDH4ZXn64klcGByGGc+M1dcnxWHrpoZOyxNRmqwpV5umNxuabY6DQ+8nNqMINXtB2apW0ZCbJeIizWf/v0BMkgLryCDHvboK+MnoqJq0NKMHOI3ocK8lTYEp6h1CWVCU0234pbCx8eYSmc2R6TDPwTTnqFOKYwHjK7hciaOS0BJHgmxFNeq3WUn+OxVQyzbFwpT7sd1yKKZfo8WWSn0q+Y5w86pU/rcWHEpy7q18WWBN1KidvwGqhu4PHYz9HdQ1an7QzP5V04qWJC0Hj6BB52YyEYd/lq/dk2q8S++Zpw9Vr0Tv2FA0CJNKSd3oRlf3JDQsf+tNS21ViPnJAcZ+EX9KXC7nILs+mjvHMM78LjeDL8dztNHw1cAZ6BvAwwqG8HgMmQm2/P1LCZYlTIKQs9oCRAhPtj9njeAq1jK/DC+URKsGCl9DVqFVH7mjhvXLgHNegul04qfgpVSvFYZx09//lV+UKmf/2wSbRWoGX+w4QThcRln6fl+9UxQZabqnuS6e47SHLL9GIb7lBw40Uwu1CC+qqp2EBHVaep+Hc8X9acp1Fj9ou5hSgh920I7Li3zhpb2D3k6upjhwpbitFv8JC4b5TCUquxEFYMEJP9iE4nhY5BtAdvJMRlx3Vg223pySAd93fGh+4vBkTwprCKqEtVs/HQY630gPQiw8S6K4DBMtXlypzKzrZUZLvhrDAMuXDdGniW0jUcSa3tiqudrmg8VHqkCM9gPfTOM14w8YEi43JfxrUO/o9tvqfOuq9x/O4E+q019DlyicPhZlWPbI31m79PqZNQW/UV9ZoHKv2rAakcAgJcxHB565V3S1PImRsPn98//sMhrZhttfk23QyPnF/GFYdJfhRhXxAdR7ifHVt9ugCSYheEOUnc4o2+5NTHm1dZFJhfjEFhi+CidhVd+FQv1AfDvawoDeLZxsSLxPnJWcMDawtBOVNM8xgcR31z4dzAUhZpKl8Llz4eo4uzcEt7UykO7ckwmP9U5pxqVL+5oVd7uq5Ku+D8fqkE93wUte6HFgqc0iYhcfg3capwYcX6bP2SmN3eJIvvBXY/qX8pDjN8e25LE1dqUBLZqm7FYD/OXjgTsVjP6V+5rU1OF69JZA8mws3TNFbzj8OiSmeVY1YZGaZvgQ3V49lxT3vjm9RCtSZFeW2/bq7wiFPAW9oqahpM6KX8/XgUOmer2DEqVtoUoeT3R4WahsVKPU8sWsxRNrAKgduYoacxpipSKI4dvRy5QbcdMQhU/v/XhKl2wuiSMu+9//y+u8sJfBTKaaei7DHQey3vK2bo6rrNhdJ9dN/HTuTnbV+FrimxDXCebiFwh2u7KTXL9BemE/Im7N9AW8zdXeJzcalfo+RY//vaDrwuD37W9MpFEEgI1ORiG7oCAo9AtsxL+CVevhZ+23Vb/fgtrIfm/T1pLtLNdF3bwWkEgC4Pwe1nXgXGIbTUFke3Bn2ZqA9RGUI0eYn7XT1gQKmVxTvLTWJqKklCogFhGQq7aYYd0tVGo5vlZdL6FfzUDqISpveOMeNAZIdzBJ7yfNScRpuUPR18RzkW9VEucTjslAg/3Lr6ykrx2d3cey8U9oz0B9+wJvEt2GEV9egiAoe9UXVOYmLnktNUWyr0z12vsHSS/K0cnUjGH4OpzL7PUn4bhLbz6fNEwNgh4szX9YGd1eJh6+xq3Vr7ORfZPSN4cLUmdRuSKvnP1u1TkkIJw6eFry+A5Vusubp/vdnCyvCysYQxxvppeBPaeewRraZNf89GY53GdiSw25AV0SRr3sXlkUWfH3jIZ9fzWn6pMzYDBrwCe1XZCBDSqbiYhG3hsVks9DaGzfCnf3nKhcY7cQzx2Fevfj5PMap2nJe2EmOpZwTJxsPS2wktvcWxphDuiJqsQmVkY0pxEZtMft5NbERXlaEH0zDe9u5g3yGYJr66ICAfnINwPOk4hJPOvgTc+Xd3L4sWT0idJJDFRn0vkbgTmSb7FbaH2KTVATuVOq5fazBgziwPH6h2VotgCBZk5ueFaFOlS2mmRlS9MIecIvl/1lfZ+cvAwv+e3/E8Y1wawz4LRgQbDJIV3TZEClzZuCsY5nIC1z6ciUu3a+J0tA0twdo/reinb3oCuf8hvzClHE1TbXtdtafzGlTJ+Ye0Yvp15Rto6VobvoVK5nOIdJupMeqxm4Dbt6WPxj07SnO3m2zF/ZAdwqSljyWk2eGkZ5l8k2tkOaL3G0ScdSL35MDa4nE54PXleX/pHvwumdua38U1d1wbrMirBWXfhevNQf24BbHC5vSucE2PUjGz1tfED/b7UL/h+Da/F7ZdBK/k00I+XYIoQQ6BnAwsEvRanE9fsNvjFH71MjPqVUeZUUVqbpQLxlrWslQgwkYkv2TYReNUPSo5KNN3q1VF6HajfiHmO60dDEYiXhYG+js05ZVLNVducG2Y5QXdREqrOL1DxqzKg8aaajBUy2pq/biLZMBrdHRD1NuugqT5gyrpmsoBEv4wD9a42yi2bfKj4DZG/BAO1fuHIcCwPEt7fMkisHaKyQ5N008JTp0iKjtCrGqfqCLpmlWi5khv99+BS0N0tdAOVWDgRdZ3/nh3k6iBfXwEqI11rikOGjwUBesShh/YlxS33HNbXA5ytF4JAv8xRNQ9a19X8WKPBYYW15VCNqTerAlX0lxhYsDq+UTjcGjatxHdIw+X/IN6sdLYcuBi+uOFjVKBcabpKw7pGQ5O17cEC8eFOVmChE45M5FpIu1LRPCNEWHCcedBG2ei/zMwgp+ZL4jb2voX+UEX37L7zabpnbGL2e0rDRzN/1794uIVxBv0lH4g4TyBLwQh3YPrs9w8z1t8E0jbXPNuHpv0XA0HJfbSYbgqtk2jbH+igPZNkhkqwV1QaGCH+g7vbnWQSjg8KcieB5LXcuuodK9yT1tom/QyaCubGys5azvbOWJuk8Sj0FZk3VX/3/EVpt1Etp6wNQ5iDj7/a7090hCLGcvDM42hZBBVAuGsys8py8/2+f0UdzptlGcxX813kvKzNP18XVN5AvXKtSKQoDFOuxSye0+MdcAPAejBrHvsIbE9DQUP6nH64hiwWA50Zd9C1P367jWi1Cw5+MEaSADST/i2h1VIyRy5fyx6Z4Gc8e9cCgkUDhC0rFofv7RDQoarLrQ0HZWIAobL9GaH32ysPBL1wK5K+K1P26ZM+euPUhE2Jr5gRa6f6xqjRn/tMl+VKjRBxl8t0CjE0gdv+BTpFJ0Ki228gX1ABL45H5xjE93TLHc29IR8Y2leCEAiRyAzBHV9ZoqfzL00bbtHGgmZ1TBWeBiGS9pvXl2ggvHahc9yxOtRhu7Q6JKK15ibJOtDqoSMqV+W0FCXdqvVvcuaSwpKGOBU5c2823sWXWjbUoUOmrNQL5zytmtTm6aah+qrSv2UEggMbNTl9v1eTpfKFIaS+l2NHQgiinbMvsFUpW/9DOSTlfcYN+o1cziecFFD2AGo1PvgHZ6dNUUtUxH8t7ooNW+sfGG4fKNY0MHJ/YuSwrc9OgwrsclDKyXasga13p3EKDvLRjFMcl+i9nWiMa0XENB/bRFBR54n3RwDvxAykp+CKHRZ+QItNXMtMNKjvXgfMGjCZGD5xpPlXHji8P5VG3GeOUXdyUCPokk3CyuHS1hDynRB3oTOXeQ138oC3r0F7T2bbwtELRtFrO+10nopob7NqiseDxsSgWOYOeAY8I3//pz+Othb+WRmobv/kdUfvnmrVxNA4t3ZAkhQ9yTErjCDstAFanVI2jwiMLy6/5lcYD41z9pWGrm2Cu+sJm1r+7AOUKrEgkT0yy8YdY6Ipz810knQNWcshA6cRA5TlEK+LaD/AGbBuREF8XeCAW9ba5tntnb5UFTHFdlPiiVZGpHFXpGY2OCCbWlwWX//Rc6OYIsw4REWZulTLao2EmFP7542SfKxCV6ZJ7odMwkIvE8obOIkxqmuhvlXOdye92hVgnOQIDMazGppxSRe93azvJ3PfxKUhmW3cK1dRjlS2vehu7MmA813Fw7tvtjd4bCbkq6f9k+6GfxmdIR630bqAN3SS6Jb/1t6VzqF70YDcZJK8C2JbRXRCuoaoYajBxQs7xBkj3noroehYKJInjG1f+1q/nb4HVmmj+jOtdd/MxSOXYLl8t8xBxqk+teAchklrXnP4wacmPsI2lc+nScd4JxHSQXxZUb6vIUTIGb2mSz6cNZw8X6Aa9QdbdWcx5S5mxtB/gwUJrg/Hxh8JqWrI5Z09nUmXoBDzyvvXKCiYCAijDQBrHu/XlkdyrK4iJcKMcReEB3gF8TKqEmIlcfFr6AxROV308aIVF8y8nvlUI+1L/1As1kSGEpj6cbJBcqqjWrro3ZqhsZmjaYo3hhJUJaCMeuA4Tg6ImD78r1I0vNbwd2beuR+ym56dcFQ63BdYAWd8rRER6gbJkmP3Po65BiB5F9Br6SxcWcr+wY9eJ2kO3v3KU19Tr2VGmdI9ZRBnRTww+HH2VYcP/x/hfG6A7Gjp5ZKVy/+9zwjf3RoBk9L/KzI6U3FQvhDqmoxlPChvNPnP3r20h1Rsn6gBzYHxpJsy+/+QTetgRvDGlr+kL2OfRM+iPQm9vjiG5azOQOIK5nb7pSCcDMw6du+xMfY7prYVjEWV7uI87dpNtw1ygxhqDKRuSGQpJaSFwzJBUiMnC6a31iU0OpNtOVYfi1YraH55kDXKiLcGdWzwJitidviWg1teO+iaBfAL0/BwDOrVU1/NjcsaB/c5nnxhEnJWlc9WJ5ILq5X/8N14UhncqJtKFf3lnH/O8Te0zHBl1ZuLWMUvF4neG0BrIFT0Y/+ly3MrlJIBuHNQWWb4DKQU7hkOCoq1MoEjCIH6n36F1Ux9LqTJd0IHV5vajT096g+HSASQjPoN/DDqQHcoybgPWxXS/wMMP3XAFbwGBklaQ/sD96pvoHtlkYjTbZb3M4mVzY83wPQA6PSuXUdv9QSk2Ynd4++yiFNNIbOcSZrMUu0gvu8mJIINJ66XeMz1t1A5sgxEIG7MfKJyAGMJS/u9k9JLKqQsoeLLdYL+LN2LMnUeoJQCDQ6tQkKXZckpJUbyuexG6p+eDCXsvRraaNR5nltaOB8TLKI4Hby7xmmUIqODIZEFWY11qlpa7KhUTZ43LlXAb5bcmd3ca1bX4dL3KrK+oJnxlwiXmX768lhKLW1zKTYn2rxzB6VCocTTVIpJ3SWG7+DB0FtB+FmqsWXeOh8ysmZAtrmiNCmjqNP0VU4r0MjBEt2PAfqVA6WkT8l1GsRilVZ87evZb9gD/gh2GKtVyq/rJIrGonmLwa31G3eZroW7fbGcSQ/UyyTL0h0w3p6ft2Mqkh3X9kfh92AljXnDa40/Y0iijjVuSwVGtEZX5L576y4Ajx95QT9P/TzfR79L9b6soTG2jjbWS7AoH+6s8gyUOV0Ez2ppP5FRtR3wK2klp4tLRcyzUi2OXlfyx0HLnFSSmOhHHs6tSI7zheD75FgnCnksrCBaxOUi+yjx0TjRQ8sVwIkuSlXvgBETnGUolPdFOKz7LZFIRHseGixRJSZHfhNQ4x0yV/5CkXxfHSjwl9Ue7ar+6/4glYbNEM/XwKBoowccU2kXNF4ECHUGMwXYdMjR3yNaRoIREk3rYTJWkGfb7/cEXO04sVUrMcJsYuBxtz1oXJe76TSxFfsaFas4egTsTAiYR/kqj+7MqfATqvqxT4lTupQ1xQT1EJGZ/UmvOb/xtZlrTFsJ19ERX9mJCGkMSst8zZkkYVB/Hvqi1Fg16Q5cpEMN3l12QdFDIbjX+sfNuwGFyJxAY9YADXPD/lNYIAAhVH7/U22/RntJJAhWhyqsankfO8YYVpL4KmNKyqBQDcn/8Qe+giL9CKIeSLyYGzLmHWRpS6F2Y5c/AhRLh/WXiqFTeSLj8eE1yzLP3VHxBgSZFGMTmlICcjD7/VKIrCNbDm/Xv0G/pVg4lGj/61ggNgt/cJHup0JgMHId6AoWxaw1ewofN9AJKWcuoT9AJN93wtmIqJRHiN0ryiuzB4A5qrKO68clp9RAHZtU/QnWZmFTFk/jkeOKLBBEYv4Umcx9JBQWuKIYnlekCD4n5NskMqYePrF0EWH16QcRIFvqTci4FO0Yk37Ih4NOythU5NMuTIeppUkfestbxERcsaijS1FHAfTMEof4y8IaCeaupD1dcFMhWu2drz3mDDhafJ1VBFy0+fBoAv+vqReG4IvBaGXYDUrN/Wt0O1/5ayMSCI1eONZCZCbeE6zCC4iRA2gh9Eox8nlXQ3Nhe/zgl32/+FpxmZ0+/azZgVYEN+RNCD+RnxZx/CLKbcx+uD7m+wyr8QbYrUi7JzReLO6yaxV8B4bHJkJTQ9BOnKbstEKab32ay1UPJ0WcB6odeRajc/4VNk447/yvbxaSt4y4bxKoh0XkpczRdRC4weelEswAqn3blA0wjKS/kOolXna9bhG5PQ8ZY9XtW0TfPh06n4AkmM4LtBea10Mam+v3tgS2NAnHnICtDimxEEnviMZBjVY+pMWRPPMLbzbPdcgz3wZqDYp/mUrc2xA5cvudi3KrleDe14KVVx+r9Wzd8NJ78GWX/eHsqtPymx4a9vw9YQgyUr0XnZcDisi1lp7HOnPc2OlTZqrj1v8sBg56rWxBh0Vp3YkRs4sQ2idmPlWrDX6gAn2D6l/LwxCIVc3258PWaSqnnWZgQUhaLBGD+jEtVkYfg+Nu73HjuIYczN2Ro4l4Stlgo3ELIxwhBoYpQowGkEqHpDrYTqh/j3GRCD335U1jWSs1Q5VeBAuaE9defYWERKKzeXLldxZlMEpgb9ItCGZUrHLtt5Mqh5Gzmnj/IfENnlkGM3fozvGNXYlS9RgBFX8okkl0PrPzorG2gn/qDXY/kHf6m0K/69dMf7f+3kXquQQaukL1B2H+8r2y4SJTZvvSM7KMXEVtryvwEm9yyG6FATzKZ1EdkkqRy22h3VgVoVECmJeTO1aP6v5lLAYpBwLrIDxRMG08dJfVyAi7zLxkZPKue0L8zcXmEPZTpOcid+QGWQ66ObUQ5WipWLRtQEQcsVZKgNbHH6UQIcCU7jwDW1JPtPLGTnUbf6JB4OYTSeh/h5ZJc00kqAvX8agWg5mSTmP/dXqRWYO0PyzAEPSsO1dSGSXJcpr0z7e5/aHQ74ip/8NgGtkD4J76C3TSX/IsthP4EWasWlpzzTeDgwZ+l+ejDtazP89Ln6uCI/fKV41lcoGSzCrdK5PVw9g9FrSaR5JO7wDanywIxI/+/RFSpyhvmpCoz9XcavkCgqqHXk27MhiuYdaQ75dwniDaX94wOuOXPxjTwrNOYnqODE+fRoU4bOPXoBFTMOobVC+dA5OyiLbXQ/4Q3yiWtFXzG3UQcOMQmeCz/XVFQWzJUA1o97BY1HsRfgL4TXhixUMuhivERPevv+WsWMp6g9yPh9EdAEjd2Sr0Iqt4eq6Xz+cABnOu1Og8E0Bjun9FvGcTWdJ02fCLnRmwN3pVzyMkjIN2QqM6doWtN1PQM+xEvYXp8z7TYgaleE34/Fh7FZITCqCQjQR9qFYfQDih4Dl+U/6PX045ZYTW4vAwMS4pWf8ykhGqSPQjkOH6fBVo40lypo7urzp2NMJjqwZkAkFIsHXVfkCcSrZanD200fNJIAoig9kIlTNE5scAA04YIUd5hbxllgvKoOwcbBQPG20CnhfWuWajpv4AAABw8ilMZAVsweaHNrZufXaPSJlYSEnzVeNbmRFcs64kDRw1pb0F7u4WnL9wVCbkeduMrYLuaoAX44X652f1Tva86Ie5u2g5794QS6Bm8iVtbzGZBXXAACPRgb8QmhTej4TDHEijjkxin97CtVHyvpmilwVhlRdkYXVjTnUonLrtZm4377DbbqdLW/CoEDPLFJpb1V4EZCkzpzEec6i4s6jQVqIwkyj0+DitdmoX+AYNWcfzdQRwyi+iHBiF2oWICunvOp45ATOgshsaraMi3udmZyUffx/aId4Ks8LIhLerMVov7C8JUW+HclpmFEBRCOlbMDOi9JdEwx7Uyi2tl9kyTLT79ylcWPnkSbzqSQ1RQju7MxpJIttVqqXWor+9x2uWBLy/8nOKzsSuFrkNhBmlSQHSSbkPNHoxE0b3O9f67Fot3hISKzn3mZp4LJGua2f28L6pY8E6wlM+g0YE8VirCP+/lJIbvrGkuRZn+RCqqv3GE4of/Bs9nH/LhXdDbngKtpQBfbRmiK7gYSOg+YG2zqDwV2wJtCsCBVGaAdowFcDOdC3P7tNCyQZ0FJ48tpBiX3+lKQjYy9hRlmYMD9Q4f/x208CIrkVL0vlFDvs0Z1Jphmt/SLzjPKUty/juwOUKeD5U26N7rjhE90QvQzo8gA1h7PvOyrGz3xb1QFJKnnkQ1Dpe6kE9bTt18gxkbvO2IC5Op+L9vG4ArNKK/LIyS0OyEkaxkPt9TR8Y6/x+UuhfBk0CgmyL9K//CJIjbqrK3REnqlIuHylYVWfT+1DhbMtZWdkNYI4BY+LM7QxH+g+Q5BdisCrw5XHoRSRZQjOnl4cfTr2CnEBYAKl1Bg8uoaKP9Iv1mqA4b7417jd/P781cAGA2rqBTPUjo3yGwg+H1WvHh1QOcC/83YNdhAYqc0fz6NTNruMz9/IMQa0Ys7qGCsGa3GQqzHcvBJCqOj2AO/eDeQbucksK/l8CXRMZckNYjVVgxK9NANDpwZVsbsPAaCKKOgRMzWsN9NyB5fz94s3MNdJlCN//f8rnaq8Uzj4ye+9oji0kdM2tgiG/e+Tf7yobjksH3zU9wuhG7HDwkKaT9AdRAHqECK4fD355zl/Qgino+fNEAAAVuXFrWovdv7mACimh9E5HhP23SXEuX2tYWnQesUmDmrHMZylpmY5VPhPa+K2gVgmijlfjPS/5p81YPCTlKuT6aqGXqABSyQWPK+yz7Ij7Vl6DQZhYJJ7e1EZ5IErepfTVSaZ4cEx/gxTmzs7xNoPy5DS9u507pAi6VpMpM+CeIaNpx/Pz9lVlx3mkQb1YyeZ17a8qiFXihx6QjownZFcIp5oKrAXewDFBAUnLd4bSF+TSPkhAiyTtVWB8uuVkchM9aJQO4gjqBoSAWL81L2l/OYQ3TYohy9QK/jtZkTKrtcmfQksKvX0Hm4tCdrv3TrgPmP2MPWPs3enQONbOTvbtX0pimz91cf7kXpitpUSEqQBahT/5bkJD6cZodOvmH1X2AQZXPY8ji+pgCadpitNLAbaeo/lKKS1yMJMMxdxD+j8n99Ioq6FqrYbzGhnL+NGkXdsIAjIccaeDx5l20FSZ7j0t3sInpTFwaMp/kiJbMxMotmC/exLEjRmIDRZbxPwAqD18/D3sfVGFNJPpHGgs2vv8msU6Z1nB+bl09vO90jv+N8JQhbEa1XKe0WPvktBQyMpm+VZW6XkmXFXG5sX8m2gCKcGAE5pgYtmDuZm5YFx11leJ3S6SBTJAtUh046I1czpPth2fwym1vzCvkAiJu9Y51DrPhN5zM8rciahajdimqJMUqPhMxJavBxaGb8qiqvfV7HG148Odf6yfKRtR/eIT9n8oChtSRHv5pTNEvPcZuYVJeeDRt/XIuN2XX8Fq8xuo6VH05C1l8iYGmkBSwgtmZptqH5aJ3l7rz8XZSaKYosyS0bCcpcMyI6jVn6Hs3gB1cwr2HFE24lWY4hh6GRecfqDudljq1wGOP3arf8BjnpZTnpL69q/HIOQeKls0HtUgSOQEIgim3eE+4buM1o4pwobz+JcAGROhJh0YCN39vArrPjNc40bK32mbaaEtL4jNOwN8MHXod0Pzd2vd/os9xJqhWGnf3i0fTVTdfZ2V/ET+eAkhV3HzJfZnaZW8Ut3Q+xnQoZj9A+la2PXZmURK5fSj8ou8nm1glJILO9WBsiGTlXWO0dAEWDvdBAAAAUioEKrUVu2MI2oEe4xkWcClyYjtkhhnrPfVTdKE1hxIC0BvV7VNw6LSOdRanFdCX7Ivg0UiGq9DBK5XQHImTTrqOjP6nmE52QSm3fM4pZ4fqc0r/q+OGFdYjL/pwY9vAvfoEPI4ZFPEPrfVSWaKka9TODwbEQjAla3hxL8v0r13403bD3YqmsWolDsg7LlfBYI+wg2SUBvWBqHJStifw/8H/1Lylq6R2Q8MiQqxJ+W5r/xGhEuFU91LD5fWpOsXUw8ZpxdcyDvXGNAz0r4e7heNTaSYohs9BpVO7EXkfXkr7jISur4kU6TvWNvFzdN77TIgTNlLbXN1BBnill7ulYGxjW7FoxUHMZVU6ZhcC8LIE5MPc5ykgvBL+yBMPmY7Hpc+dfUb98HN2fUvqn2zg7GK8fWnAhtvsqIW6nxkVFvvN5ldjw2CK2HN9Fydf7muXAvLtVhBwisaZNxoxQc/FYpu/omfLRAVOTNSf31z7JWnTinBcRHwrxVE8exciyIQbYDq/QBrHY88M/n87iNK3QJylFXagu8Ed/umuv4TqNleHf4hniMx/IKVvhUQA/fDK3+s0Aoh3G5De3Sy3WfyV3BMuyWJ2hM/+NFk5I6NuINP/8xSxTHGi8FHCGChqYUeOEKX7j97IMZar+/eN+XRaQOcrtSFq/VDsxfwE5/PHOxDfI67LpThmtK+Vv6KyPi2PN5PRxrBOzlp8OUqtypbTRJLn/gggSDsrRxACbTDSBVktEYtY4d9i1QX26zKQKvkrKdz+6l8VhFu591tQb9bL6EZE/xIlc5aKCDvfxR+WGgkBG/1nmr0YHu/B3RM1FYdpOfIijLD33DR0SRVmuHyFq5eSQJI5+AS9UmFqP8r7/JtvY5z1Ej6Ff+bMg7n61O5Jn90bIP03AVcUzbo8N9JRhc39vHu8meG/QVVSWi2srO79bpOleKUcIAtrIXJXmj1Mwpum2LQO+z0hbWYkrZvSwWJ/r7DNJSup/Q1rrrh3vngoJx3WePijM4o6IIhPB7nvVNyOikXieorf7pf5NS6jBdUmuo93rjN/XNUMjdmnjOBwSAN+s2znLtpKTBXgsTqQl/rgJ+sbS2LGxDu535tMEFwiG9zRRrXqcIfEe/3wAOlF3h271AhqrCBKp3k+Toxqf4gWnJEyd4dBmvAXpqmMand/IO697t9Fr9pLVdNGu9GbZew5yM3w/58OF9jbg2a2pYlyndUrgZvXvV1fg2Vrl1VOSzJuPhqLx/60Tju9nxu8UijhtM6tCUp0YQF71/FQ3EiMAQRntqLFp3/wOHQm7qj5tH//sGC31EZSjZ6sQ0ePGzHYv/35BBQ0Rde9mLgriWqudwK+9P4jdwMy5JhyPQ32sZ7Ah7JHi9+Y1resGeaRsgR6kUhGqh3VLg6Z8kfs1rxGLvmtg721Wg19QjPRSY470a2X92hHGlQ3wH/Z/sn9bqcVOQCuoxz8Gfw8Hqp6VgIcVrpoFWXxR26HXJElX5ZjkYW3SVQ8Ubauw2jnTqJsAzGfB3RnYKayCv8Gvr8bJMBM3VeixPp2WwnBAlxGflGX9A36xhNU6/T+vsyZvrbm/bYteGeecDpyEZ2sz58XS0981/7D/1m/RTV+2rHJrJHzhUosJNJeS85pS4Q5XZSfN7f20dKrWDkYR4PuoTEfYHK72XrVpijQ43ro6AM2iUsjGYcwaCjAheb3Q7QzChcZ3CeZxCli8wkc6ROfGSVbFsQm7wb10MQfyUELzCZYbyI5I+bBkHjHSLN0fqg6W80SQyAkKannjwy2F/FIVIZZ9SeJp6tnxz1iSn/+R4Q1ToRho7egYHgWNrE20AC6boE1BD+UwTsJn+bctDx/4lvHvZGj1vEm/Ctp2XR+MnAzkso/5INHwDMvBhcZ8e4Q7ppyH2jK9bizchJMmxpxGw8TVM53a5p5xSwN+Nl6xUXMOCgfgPAKXvLreZmwPWLivU/gu3wzCwRg1fz3LdAmC45YyOD9JyfLZ8+ERSaQE+7uPnuHGg+VV4m4dR6q/p7CBI7Jalv51s8DjyaP5Kxxlh6NQse4xztnR0tvat+wHwTuee6VCFtEb7BhFh5vP2eYW1GW9Ca0byZXmATigtlw2PiYhvMAu0b8Yvue+R7msLkt0P9dsWuzVD7MMxJce7Sn/aOp3dnnbN6kve8BZjSuJkF0+X/Qm0wA3ippgFxQKQp3cojRpVNCjXAxMpL3tK5Q2PXjeyikccigO6MQ+fguWh38SBb+k8UNmI6V2bjnXhonmXqkm8BD0LYccRdEMHCt0kO6fk0sL7jJJqKDhHlAaBlH9AmSMPkxQbmd/Xqzb1cCA0Xsm1biezG0aldY3E9mBbah9HbVukL3E9fCOxjJd45RJNhp/gkJ0xrW+BlFyW/a+F/Jpmr9Cnihb0AB0Oty2MmOYOS/mnZOuAdsde1cr5z9L2q/EMTgJFvxvsowQnJGhMUcWPQeP8zzB2p1StT4njIQ+YNxFGfqOSFbGtG+214lBy/zKkq6CVJZj8m3XcTj812fIDi3LLgbjsWDbTp6nq9mOz+Fd+wIy28Zo8VH6WxYwpjzVi/vgxaJye48gC8TtxkAhBkaLSuBvLDIKl7k2rVe0+C6ok/xWe+swwH9HwJyq+m9NAcrEdS7pROXNSV8PgoPrYyUPkNnSW+PxNjsm2/rSOR7K+twh34FPdTiWzQpiK046GvilSl1QDg+ZPwXkKuG/JqumTQU6U6W9dMZgwIWrI5hxZZopoK4R5doI6BbQJOkkWHTBEO5hv8EdT0Csg6y2G83iORorKzi8wSoUz/Nxoz2wGJGPDAAJ4II70oRyI4aFgSQYzLdb23HUW2OSefIOFu3DjUQlkzJ7pyffjseH9oW1ag/hyNzL/Ts+6b/O6hFZONihyIaqnh7Z6sdr843mPjYjizMTflG2rQfHceCvXrIZr0OkyjWWN5bVKDYdMzieifWEuwEyUaIwjFU3nitN+UHMGyKCLNM8/1qKr/Edk+zqTCMPZqI77201Un81h3RvBOyojwyYg37RVwD6/eweTo3UmIn/Sxi7nxuzJyFyS28mBgwut1lZpgVlAvRHlPN1W/LzZzFHIrIFyaKNSJiGLCZBVD2VTat13V3zfzqHoo6fw9UPsYVoukUilGTJ/8Q8JBtq6deybHBIYm3NT6yucUkluGppmd0XGlxWDpnV0JEN7z2aBG5qRkmpYp0pwfYIeCa9TkrMQ0KDsjJKZpM+EfFd2tzJIb7yAQCKMEHXBygGRwOewEBHXlipgHGacONzXB359P2tTiQtyb9OdB8fl7htM9Pjr7Q094g4IPvOMwtzRRJqIzrnJ1Lygr9mQIqU4p+zb9dgnNMZdJvY7B8kY5HO4THY1Mw2Ku4MJMTciYjveaYG7IAwgDkm+mt+97OQuWoV9mASdVw4Nkm6rB+fDfBFhUcdxpQlj5LOvU9b/YnVTCRJVzeQx1Ctj1mt9jVtFitRbD47ZThnHhYxLUECB37bUO173WkcQKsk6BvRwVayj5SUq21/pksG54b5R62k5qxt9H/qmCF/LQqnPO7cscjvilcbTz+V5WiIUMdt20wIjeC4Ze/yGUuqHSgNbxxmLczBATMqf5+afE2IGSs0bAtS5qxFWZouLywfoDSNz3Q8AEE+yxQ5FlLcmiq2vNcsvE98bRNQtjjOAVCLyjgsw0AbNKBtaI5Cnl6i9HOlZsQ0w0x9C6NO6KRZE9Ey81fX/VnVOGm6T0fKzVO9dvJ+1WTvES4MHV/ZMMownnMuQw3s9Cl/0i/+bkmyS8ryHnY+qrgTnSih/lgVImDzRDdWaCZXIib/mddlLzfzIPoY8kIh+QnzxFh8/4dx+tRcKRkvtjM+8msC7VBcN2QB6AqRZVcx3s3HA8RMRNP+zRyyiajQb0Ft5OFUYT9Ui5h8XYFShGqh52pnX/2ZI6SOR9hve/jOOtM3fMzpA2B01ln+3MDHM/eUIyEHJcxmpHh2vm5xq5qk7dirqixX1A7Nqd9MmywhwsVuBXV8JgouBHS8a/k3WofWZa7nR8qntpcThcammusgCv67EcSIp5FKvr/QP19rbsmykzRLElYvcQKIMriJAzTd0w+EbcC/DJlyyF0kugiSOsWCX5lgF/QhIMOs6lmFY4nWZ8fpyNzUvcxFKNJ+Ad2+xQfQyyRge8DL/2kRUzc4ruCgiVs5seY65KSco3iX6ORypRLr56vNJiKB6u6Jr4E7LyRN7+8MfPyhl/3PV84Ug0l5YRDHAm0BsIAYjAj1HzDspyLiqY7nndQFl9qMFJNN9O5aKDNDRSaJWfjLv2mk6FPKJYOpiL2BgdQxtWtwPxlj7hKJ5yWMTSeZc7jVFIp2+y/G1CvKvR4wwz6rH1Y0R5oRl08XkyZ8keV9mVU9zch/X1mNTvstRf+mmbjg2CHqfduqSCmkdt9hYuUsoBDuIiwKK2fSzI+jA5troBy8RGwcDgWABzjMtb+A58I1ytH5ZuOpEIu2uYvaji1bFuo0VQ7FeEyjoC+4hB3kW+N7hyWBYoS7TorizNU1Zd1orVVHKHOruPeQnxf9PpBjEG0UGjtrbaPDxpsZyz39H8ay3i0fWsrkKZPKF5Q75h+jOdL98PFAG/FXHrT9d8Qrejqy3y5mfy3yT6l4+URiG/uIfXfSR7WJ4DJCNUP/e/v9e+CSj/H4j0HqjuiikyTwtRaLmF+aerT+W6mxC9D6p6ub3aFJ936OaNLawf/ICVC8/AIIg7QsQoyc7O0pBCNNPEkJRPHi/7QyJ87RbVI7f7N/kjRaDb/fxRU+/zeodnTHQA/5r7RQxElPXxg1zWIl476JaujXl13TB5AD68XHN1hnfLCsSr40Hc/a4gGYFtrk56lxZky8W8e1Ti0Z5C1vK5G5IFDibzs1qKp9urR/rLnXKAdOXNhfloWHGZQQEzEPvDBsit2QquFNU1khGCX8CME6yTYZY8WePF5UJoyNWuPrJcxtKPXnU7izFrs/f5fdIRbnf4Mrjxlm8A0q7InHWURX+CDqQUdgQCK9+1zsEBEIfWtmHa0YpIT6lEeTRUEnsdoWDFUhOFLG189mTiGOpPqa4nyXE4/3EtaVO0LAeDkdvKPSNdlscNofPPjPV2bwEcUJnHF+L5gceBSq8Oa9UzfeHMC1KiM6tDoyrETlPH0hTx7Rv1VHa8rFoQN+MkWhi0tLwcCGaRDidDaStkpC/DyhckjTCH6d4jfAuohCag9qP/6GVhA2OyNzgLKiAD0HB0YkOyVOsTgXq983kXezc0Rw61i+wPD2VVP12NKyZn+sTB0ptXaDpP5p5rlmouKhWnXym1WU7ZIDIdiuEKZ4ie1525jvG9xGmKAx9MYPw8pBeV458vxCWWAArhsmN0IhqFcr12lkAddvJ69nFsBFNOmtIo+ts/Nwuo4jpTm3RYyAZgQWPVndihavIksd9svIU050dVaSmEek2ZzpQE+7a/aejvQGBkLrGhd483YFA73kMI7r5oD7oYkAA03PLhLspl0pef5JfcVzhq7eCCe79T0AfThWwvg3+RQ4OdV1rL4c0AwrQbwlo4O+lrw4GB/BwyCb7D0/eh/L90cxdM9skafbmRjLeOlowFGFgGiPMy1e3WnIwA/rRo6s9K5ngbrh+1buqH3IJHNXa8tCgLlt60cgAL2CBS0mE53NhLX0YZYo/f04hXuEpf3daGdnKuAXOq76wNoRXO/DPnVFRwZVXI0GtloERt3oFDkh89FalQzyLNRuy2wlFlpH0MaY/FGpOI60LnLk2OrVI1z0RNBIJphwPWbCeoBmTFRA4EFHPdN/PFc2yP/z7W7vd2c/qBmpz0eU0jbOVcFep4qI6L0fVorD4oQ636qNWAprIOHeEJvhc0WE9jhTqcyDK1soacz8+9L3IInGgLTQEuT/DWvOu3vRCKEsuOhnm8+0jqiuy/M57Hp+mxtRt8saK0ntWKigUXA3uerrkg2LF7s4wCCrxVR/I/wJDoiBHQiLp8RrmSJ0nQQLgjUE3boAaNIEIeTOV5g1MxpfRPJQDbCSPeR2pjSxb1txGqjBjOeFVOOF0iDzczBp7Tgt3IrIto2xNgQoEUnuBczK5R2W2nrkLmuOHAfDPjRh4HbGP04cOu7NR4QvgFkUk6ND/EL7jzFdrjaTUq7Thir4UKyP2zRgjl3Hd8sTpSdcx0Er4IMoN6cM6EjxNCPkKMMSqUZYsI8ohMFP+/lDJa6pUfZsuRLwDaTswnzL01Hcj6SuZq5ZqQJinO8BsNr3xfR9CexW7XmoUz9DVSRxDShaabCHtJc0OBfEHNpS+GmxuWMhztfakjhphAaEh7uJlvlvWvaS3LSkPm/8+mepWUhosOjtaHAAiW5JxWYxm06i5JNiCdyh0vS9ySmdF+mtseH6ola1u1HnFK1pbGMAyv5LM9kYnD+FSQdKG93PQXxGoU0+B60EFGJJZCIK9k9LnNZLBQ28hMHdnSO3EElud3RWBOb9k2xlGf7AwF8RhhSdDDsNZJ8b1S/SFRzCR0SbuZIRPWhO/73mWSv0WwyC06qFBMqkDejmGGDUkw3eJfANpGaArsCSFFpUgNrZOBqx1gpgGedSZ09Mn6XnTJV8UAOkrt+ueQGUYUB6XV2ECaeN/CYxuiAcm5q5l0eXH7aMX0v1vhHoHy+Mly1whCrrEY5BK4Sg2ju4VKLbN1Rg9xalNEeIEKnGYYUNBxmgf8TmoN/1WsskOz2XtuyknhQd0XCfT57mJt9zw/yaiG7D89ZtNad4ZXsvZ4MGHD5W1ZTEgH1kJtwlM6CtFeWjICGMpISH2zKwI6CBFAZrCvndfvELKxH0xUJTgpq2SzuOJO8uCLg9jUTPFardn9mSFC0EyYamAidWwt6IhUxzH0MWrBskK/fL7q8K4lSt8guGFKPBcaqdxsoFgzE1+tJWKt26vBwkQgiqcMvvhaatY8dyGnXd/l49Rn/ijWLiBALPgZpeGtExkwyuSdcGQaLuK99LynV8DLrRxk5/F9+EZMENnVfs5NRZSS5ZoXvgkbAUjYpC+reoFC/Jwj9bOUopgvuLSh3Z57+XXgb09SCeHfkoNzQ1OZaahgjainpRyarn76lBvWCWLTKPPIlhjBVffmMEVh6y8bKW31L6RtLlFddKUOWoQC6hR/KyhQlmetWx8IhRtazJPpucjC7j69FiZrW9I7aRt7OehhoDiwsGxzwjrX8J+k95i1Fz2QA2Cg4sj5k3lPfOizPPDM4v6ycNW9uEQLvTSdWkoFCT7WAlX9c8ZbGYr0UjjQydGnZysMZd/HCGClTPsoRPrGrHaRttpn1VoXs3Vo5gpn7S7HLl4liZhTv3kwiIU5otcuEef4/85lFlg3yFJLLbhXYMlNLCDshXaHxOfLCvDJWmiQ8XicDBzB4D4olhTdeUqRYN7p7f0PFpa6UlAMYD/lc22r3YldFm+18NRl8WxMha9rB/8Br0jh/t/jlH0Zf6fXifLdTieDHYLE7lzVp/8rFwumxV1CcKs6nj1poeVvN9FbObZ5E+Ug9TJ5wdnb6QeZzAtGIOHYkQGJ7CHF95pQeQ0dRB4Z37KNS/8MODH9XxsGhON17hB6aLoa+2FEgKrWqDCBHGR2Zw98AxsOzjtY3rqjq3D1ZiTEgnbF7e+4+wVdnPfTyqlgrTA5CZdoadzKC4qIvFV31T60o14TOfFrrX0lIOUjE9MXpZnwkfZu3c7+sue57K3qrv5jI/GdXr1IAkD4SPBHSQoV23gRPdt1sCXQYDe6HHaQW//unF+1WlpzsNv70IK9WOLVyL8+kVBcUqdCJcM63nT9yxBZi5VQoDHtEiUpsLvImfAgOVMffdrVnXEjo6lyzK0S69RyCbVFePe72xNxzmAo0d6zVtYe9X5PA1mUXU1bbl/aVZ6Y4Ox6S56BlS3M+XHofVmIZQYjRj4E5Y77M21xnGUKAqQHCF1i5Tjw1gOtvnGEWE+D2Z4C1MO3wsqYs52YiOp7cn7Yot8KtvqEJhFmNNLu7kQGOloSZr7erbS/L1U6SA10LH7aPjcwId3OMPU4LMt6PhsYATtvbc6I1CmclYGAKL8ox6jJPcqTxUKwkL1ry22BH/TNMWQWMwe2cGTsaMtrjTJnfWXrJw9XiYVh3MtZINAJUMcd6meIzaLTG234wU61ePvAF2iUCkDVSvNHhHR4kUGN+DhmxtFiJl+Lks3rn30Uu+MwaJf3sQLeL6s8Xha4oW+TEAr47VNBlJmuCZasoJsoQxZpe9tETGbRY7cNH0f8+KBCzhH8pUcDMlQx6O5nwNsNy77jm/+PsgXf770PzVS9G43FThkNYU60Uzy64TjorhDrLpJML38BGoTRNpvmuMSJzOpN6M3KhRBB4e8hoy6FZW6wCUz+V+ciVcSfMk9vGdLLtE0I6OoVkv5DCRIwMdwzue2+yHuxqB3V6FZEZ6aRCws2p4ZrO32JMwXBOgkZGHtEuHHDtwnVc8xPtoMnS/rimGCjxDjChNoyI6JiSWin46XoiuxFaHL151uuG0lt3xgqBns5+8cU7TwgVvsWo0lvGDppIxDKIIQiUbaCUjC2c/8TPPwNOAyhVv4TMf2bNW0gTTBegr2iEKidcC17uWNXQ5ZygwV/32sOxSTXa/w2Y1uNXgKf17dLQlx2yHqRpOAcCvmUP0Zef/qI5KYtenNWLqtlqqUv5yeQp6IaRRYMuL62jLbhkM1d/m30jNOAEA2TRK4Gnp44SiCdE+2srrbfwtTdb3V8drUS3Yu5XjPGt9poRTyOKUpCH2A55yRZjbAfLcMdOiffNVdm6wRcIL6A2sfiAzQbR2OToNRR7QMEdIu7ssZdtVWIebG1LWkigp7hZEyjwmBfecxn+LtXrr9P82GvF5AFiEy43HNacqz5WcFbXmYi2Y54jzRcLOJM41i7lILyQ99ZLIIpulKWsgeHQu044TfCRgOQ6z/H1rp6py1BELrmufkf/PpWRkDfD/SdyLGILKe5YQ/WQO8TCFXQh/xA0D8nQauow7XYYavth5WGUxKgp3D9M4S+9Lsyp4joX71Q9N43YrGgttiRH6ACd52nWNZz8ktNJo7zilf9B4CJi0tPA7B/yDDYoQyr8uzfTwb0MFwfb4w5b/n3Dsu8nokMusxgCL/Rt5pjkWqGMaWU/KOQNk6xcJffxGdJh1kpQ3E1noS7FoG68WO5ubzG0Xg2UZIGS39U3UuUesDK1x43Dp4VR3+BxmGs2kh48JIBMHL8FCImhp/nknXjPOhpTiGQJQFl3ExgC+dp88MPgShMloNhDZCpCTpBqMofegFUA/wzN6RMLQZj4cvMS69yFwFf7IhA8PA/LHIuphoVwdq7ZlZT5S9HFOoCgDFZmm0IH+E7a1ib63oKGRxA72tBBZG4BKftUI+hCuicefA3knwQNzD1euPiS1bBrXlIXeoP7zmSMHiYqyE7k57pTiMJrsqP0uAi+BnBcrUIkA1Xjoqjw1Seg+PTB7sb+a1aNRH/9n+WNF2suTOWWfZ7dMVYygj1FCx1czBzUMXugVgYxW/OsYpyja879rJoONpIijD2JsfC2KcHDEGW5Zt3UIZz2kCh9XzgOrg3hrVAeMrxS3og3sFg95UQXIydHMlMKipbG03gT+HJL2YM6tdddOb4tpDFIi3uGxX6AypOGfG/IiItNtVf5mrdeaZ1jvKxM1fnaCvHjKGyPJ70sv+Oe8WycgUPdHwxIdaK+a/4DV5qUDOWih5xypoBkIFDTkAb8Hd9ZLkUPqR/2dJhy00zYUR+XfzIF6IW/MSCfUtSoOeD1PxQlzGGJqSJS142lnROx6YMhiolIqa01KEuPaD5aOzk8XvObbXeGBX5m7axHiJrH/KYtkZz5Wat65/ybKGmhoWA7Ort/yPUGIp+aiabkLsLcuMdJtaN3aRTOcou6tvs6JlXVWdZrWK3kojSpSUDbsaAjzwglc3/Y5WGE5MMapn+0F/tp4xqjjaRiyz8JgsvndZ+fg4RYjIgl3kxjaHDWscxDF6GvYo6eRglECvJRJ9XJdF/8NP22x634iFWBIecAz4IGEkNovcbM2cpkR+01p2LjqYlCd7IKVFOEkZeUV1kZxLAZgI0dBfLpRAi2VwWgi/ocsVq+fNDhxyOgO1UIrprkkxL8TMnb8ZYPiN7vEKnn+Tqao2Gvvrw9sZeEOLEMcaL8rHQZwKQKbDJs8Ko+VzuCyMliXKITkIUOUzcXL/T1+hPrWNfHByZtygAEDhzwxxZVBEhaI79uamJ3FkFV78H97u/sz95TRmKrfMHNgvY9PGJofthJVuCCdCfQ4iQNgLdXmOZJnMQKySL1jVzMw/7Uk1qHqtGYMM0BaeHNEGD3WLd2wAwJhIKV1Hmp2aDAR7fQm5GhL0VntLPGt/My/7Fjy1KPf/xR8qB+l4R9OGz6SWiTUA1AAAEneFUNUMdeNQ8RbtO2e3KIiE+tXIIi/xMdx1dE41tZss9cQeF8aSmQ+Qz2NyGsYEo4Eg0ggqyQstXhNWxVOvpP5196HIp3Iqz+0c/gdzNKV1aKlc3sHXd6DP1Bdi7zLQt5FADOyehc+Obni/nhCVJcB0qs4ZU/qPDlDowG42QdQ3wF0J3IXxqAAmH+cgCX0oLvwy/ZMFwfEVcOWhySJOAle/SiH6jP3nix++eiWENNLemaGj99++SpzEGLvSFyVPeT3WwUQKO61Uvhdy0rQfyVd2/HPMFcUXMSxrigAs+PAshR1iEPyDK0Ik9zGwkoW5DtcbjCFEjFO1EOEwNYbuBP/xi2irR0vqQTgyISEfxxWVaAUSbLOcLcaRLQxcmIM9UIEW2Rn1sz183DWVsks/5i7ucrvdgLB3oStNfFYHhIpSKJLx/X6mQCCIpQCCkJeT4gR6c0sVrsg6u0eRmScO/V8kpszBX5hD7ORN/hhD0fSF4yikuwxI4KxqS0BrZRtLraxC6z0eniDmi7QfvZE18Lekjdg97MnxfEA8uyRdINLkI+Uz9mWzH6P+HuNjV/h8JDcZpbFILmIdcUJBiI+uiT69y77tmKcRw6k6QNzhSVslgKKoDdUNlUZ27CkzZtktuyWDDkcopxf95Hva5eu1e/ffhKobbISjkV/KTaUOZyUGafJFhKhBsYh3Joe/bQz9D+dySNFXjTR3XRa3sJpvE/X397NjER60mjZAsO3iRtyY0lmTbEx68Ub3aMVKHcFkieZlplF7nhLrYFfJPNO7XwGN+V5C+TLqODMEroE+SkmBrafYxMZYa5P3R5Dv3L8eEpOF8k55k+URQbpdK2MueWV50lQHb7E0o9Baz7HiXlHJ7baaDMAxvqm9lOh/gHzGfQCRRMCPwyRvfGXybMkBPQ5gdiDmxQcDJgtJWM1jQP6+iGpMDZE6wY6nS84lGqXGQrDPF/+Pf0KKCXA50XQ+WJJLUJVPILTPkvfgwgoRwsSrF5oAKz12mw25zXZmCZruAgXvzTww4Tg+dQeoivitwVzxA5tVY7rpivTReCLBJNDzDnMZzitipIviafw3oWc3GuBOTXPaXwpXZn1CFjwa/P+tHsatUimrcYyCQDYUybFUUOG5U8jcAsNq4xelhOBmm2NMOD6Q8rjs5I78/vJX3qNBMiEL8oT6Bv47uFMyMhrs29qi18+kxMTRxzlhPLiWAJ4nQ8raZHr6juYyNDZ+dOQliFNC5ezLopx6mZEmeDJmU3cnL60IDj1XhmqQm0fISHJO/XSoRYNvFrTIxBxDus4pkC6D1P0NE5ROr/KDWpEoXIJ5PKIgmMVM2q5iXDxMtGaR2RsLiIH8Q2/cf/J/s/XinEVnuHUoaO/g8qypmLBIP4wL3HKqCqN6jkSMhnX/mdnHyLN60pFTjvGWTYnTMhhHe2lRGPHZns6AOpetZESwMAR16iiMwpeOmAY0o9z1VOCORMDIZLE7CJvI8NqYBlc4ZRYfQVdznMo+LB04BoBbZde8QzlPCDy6g+8lJXiGGX1flNAIMJyd3ROW2O0htK5ifp0mSuuJxw/RKUa2zMJf5KIrOROuDbFZ09P40pn3Rcn0a8K/CTrn0JUfzqY+iOB0pDDv9RI9TD2XpS/NXF62zltopJZurUtvRwUtR7jjI0AyvSN7h1jJoAiLD+mFi4ajyCPCjxlj4qGTHMQWZnd+FvoR2A3+VCPR1S0tS32lPplLakV8L/GkRVh17SByeWfRRQBXpFr3Aiov2ZH2z0NsxMizFXseCZlyqnKpNT6SAI9xMCw9h+Y+KnUlILPNK2Mx2zmXNQvhAcDwJw0glpzkFs39NbqRSRyz5TJbtweDzx5ifWYmvJuP71KD/M8/5Ud0xaQdT9NIb/AAS23mz9AtykJLxGhr5m+By6r8t1dJhRlwZ2foYjun4uEgt0rC2U/ZE9dYi2+lvRGakWugDRg9hMn9DnfwhGMGPduXMSPlmLHR4Ub2J+CRGlmYK8RnZ7UuHguoETwlW3gT+pCWrqVQ7qLFxx39JYXZPvh7fdUrkGku4dtOjhy4+ZAdl7JiR4ErLHjjkKOce30Z32U8Gb8+SF++61Qm6/q+roaLtsusgYIs8x6mPwaNEVmw8vcOycfr/ZLnii178Xa7cLaFdGS2rs6HArI+zNZhGDWfD4dwSaXskkfKOHo0qVhhSHh4Y0aHpq8hnTx6WZBeEl4auh9zcdTCML4rm8T54O6IaQrLFdyF5Qt8fyQcU25AECNJKo4BPlxHLkLTkV2ZjsUJng5U2YsWAJox8VTYAgWN935v8OM/8DCKSPBvcPoq0C7lXMIWO4Y42zO3y9nKOkSnZrS54TOQb9y6n5hhrg9OkDboR/2TPvON3SYnC6Lv4WNjbtzB9pbMcsC4rpgrJxXQr3F6B+GpCQxy6MLrLNVlXMYjYYqHCGQh/Fmm6RaSjnZFWaRzOU4jwmV/KsI6sOVAhcbl/F24fCGtmTK9QeojuqDuTuF9oWRIy5vg6io3YFaYUa7AtF20x9A7E1Iz4zbnm4HpERd3ppKdend6ptu9+JIX89ttuy6mqO+QvzGF/kvLUOoCiVkH4jO0sftaSbZXx9y0zLUzWRWl3dae7vERBtQdkIEm/HyZQ0hU/0ar4S4oUlMdZ4JXJobWsIuoHZ5ciYEumaEPdudq0fTtYdtfaey5DQbcty6u9I6YXP3ifunxBoG83B+dBkQ+Yu1Tets6lOEzBoZtZ+wchZCMilR403cQfRKAUwCUfagmCDmLixdbqJSe+kEQ2cf7914QWgQt3+L8mP43ovptu00EZpc8AxgiSlNX9DMpaKeKJ6NrcNu/sEXzWvMbJ1ZpL5Dyp7V+LhgruXj2ZRxG7LI3rqx7NW8hB2/BPN1CLmiH35QPxUD0fk8nmhLQWX2RW6tOufgOA8wqk6siSYeqJF3RYlia5HORrahT272+SpkQ+xpvKzUc7COjHR3jP8SBp5YG5j5HD8IGBXYTh9SN1ZIQAhyQxZfvP9tuh8vkHG/b1pI5yvFCuh7Gl6M8oVUyyt9jJXtP9V2BkkLFzdo8jxDoBOrkqp1QfID6djmMNOaetyR7TckmL/U144KFS2Tqq7WxmAo8Q+gs3WrTfN9D4LbngG874GaPA8nSaAjO1Dif67X1m/jsoxFzK0hyJUZDBlqXECs7v60C2Jwn7TfQkHMkx8HzyfBDopxoLhQExhdjXurEsmMxRMiLpPV+n4TbnHtM6mDfQ4hSeZlKDHhgDNkDWRl0mBlcS2PHX8LYJWh1LdWEQzddGqZRfvQFzOo4I+JBE097iVSoT59LWKnmMALtIOKfiR2tm9gDB9o3jPwazBmNfXpVvhnZ39pvTgZKUL0wvhyn2nNfNOdwvKPL4g7hITSsGvKg73lQEU+8vggxYB9FyUYjZDwPY06/tjICXOfmtkzyhC4rVGE1uQ99WTQiDUUZt+SYTmv2UnVJFevqhFMd3pYnbcgcoLqKYaWr3WLIxvv1DhDnBA9MawKqlbI5T66R/A5dXS+FTwrFYq+GaQl6DDUeB6BIjj/lmHSdtWlgOKHUbQaPSdcOCjF30uEB3jKZUukUBqAahjgjfPJJc7lwulXVZN6i+EdlWas3++U72UdfRnrYOtNVnrhp56oelaTa1egy4gBCcQI2//eDhVXVFPYxbBEG35o7MR67/eOcWIdDaxWKp1b9y1FEFEHc/I77O2fUp2yS1jrFiVx6afxoMREkZ29pS0ZwQjLf/RwIQlzeesrc/7A1yq34xcJMTpJT01CKh3mzRYA3Inu/hzVPwV5RnLp+ZQIlyARv6OVD7ftY6e9l7S4ej0RUHvbrrwrC9inW9nSDyXxi4gIAMpzFStzNe4JajIs8Y91papIySFNVTuIngAcQyQGrFIRN3WJ6gXR12V191v9u86IOUSELC58rQ72Sxvtls3o+4uoxu3/MKAw2xW5OL4h+1iyurk/5oPhiq1swgtwwv7/pFU1qV1iwkUGVosfp1fjobrP0PoAau4mFg8PVB0eWs5/bf6Ax0IrXsA08pwH4mkGHja4RGqrett9XUyUMyIhLdaURWv085zsj2++l0K/3dHq0D6vOgItxFQkkk+7dkoYN0w2ia19VZIRXSZb6+rfUVayqbzbeVfs7dNomgiMtfMNEbirQAyjwEE5/g0AAFu8gacs/AoltrZ8CTiY1unMSAv6Yp6/xzs3HPj9b6zl1KkOMj966Z9XVuHRh0WzeJF9UxHoi6maEBiUKkZQKo38sp1XnuzLPGy0V6oKiYN92X0rNjeXYdbRaMeHB1mEVwuuTvCTPPwufYDnADMbHfLNlfCAhBrAwNyha5m/pJRAjsVDV3CqRcgn+tSVQKAxIHizpGY8IVhTmGZAOua+QjuxfDD2mgNHZdb8iRYdrd9tIhMHQ8DxS6hTUeALHnXiLZPB7idO2bDZAzKN7xmd6t6sSWBhJNcVnOD1fZS5HMjXTUZ9Kh0F+CeRYSW3u/XO3pRPKdYAO0u8/tBAq1ndzbY5bob/c01n2LtpJvirfxznnWEF09xick4dd2vClfw/BmFKlXFrjJ7DGmfl4aW51uphQO3Rffj1uJSnrP4qOvgMNTzNSZIdjkmqz24NQzIj7ZAC0gXNbpJUjyM9Gv54gTMkLU63aexA+jgHhsWV9/lxgxH1kLlfzVFpgZQYiODbJQeEUuwCrvPBZHuT8/hBBwkHVhZKmzOXSZvg8W9kEPeuhqOjaYhdSi4+4bvVDqjjvZGmSSpbzdSEBnCb5wQJDzOLwD1JkL4/ybsdjKYiCwfpaq3afwuiDck613NXX/eORhAD4eJRmyEST+1lykAN4rI+v50TgRApPqUPqeyAuha3YyUxhI3rIQ1FQIY6U8wVh7MnbsqBKefGtmgymPvuT3Hxl+h90CUBwcsFlelnj89Y54wtGySGt+K3sJ2mTceW6OpbK1K0y5KCkas1lh16mqnI8pilHqEwj4KxQa+Q1c35tt8BU5wR69CRty6IT5SADIN7PjaRE/V+4xhHRoiz32km0ObLA4julSY2rYgIXH7gzFGGQlqVRgU5T8Svw531jT2b8oyaxiahFsbZ3oq00QBbt3k8oG6TFKjJZ+OqoPWnZLZVtP6OwXW20w8PU5OHnG24Redk8rCNJhGM+EmMfp0JojqpCptCSPWgyoe+8PBFP6xzerzfLwQv+EcQ87uACfTAbezfoyecAk/nADubRriAb3kl3c6HPS+SvS5siHXFnq8ngl4kQshE7I9spq1PhWrREPKxkMLb80yzeCJlwaZozgvBrY4QaFyaafW4C5dN1UtT9JZGlNuO1nHl2yliNyTDOqHFdU+3w7Jspevi4O9Fpz3VU6ZS8yYhZJpp+xm8zqfCRkADWeeHajH5SM757tV0BBN/p1qJBrROGXFyKKryVRjd4Q9Z9l2vt3hZcgmbqhxncOI71h9XM1JQjHbdQSCrWkR6gwy5z89CWQ8LhIrTYKezH3wueOZGmUQY+CzFnOXkQF4NYAHzaLZdR4+NQmm4/ZC/v+ZHfJSDmONfJSwyMWKtpbH3t6iWCo7B+QpRkA6sWRVpTeae2bdmcbpMrAE1lLs8GiJIHifzFl7cj30Aw/pLogFAufyTPpObARKYXh+4PfsCs6amUYyMclYKIbkajwUZcKDF6TQ/pVU5p0E1GFsP1tDLYK2YgNDUKwdhwME0bmJLz2vxooiLttM4Iw9fW3chset2yxfLruhWS+nfHA6PSwpgyfpFLTb8ZEr0nA0cc4iVoD3WjkBPL82gtK/HqhmJ11XIJ1O4pkfpcb1GPTF+4/DDDmbl22A3/YlUiIJ1ftehkFyd4QSVhm0zR90BCg4B8QX8DI7fXNJ8vvz3Q2pe1QiCfe8kNRUFAW4xVbd+YRETltiUqoTUKATWlcrSU2czkUHlgKBMrUAQ18wDHxtOZH6KgxMnpzyU5/3kbHNGjGOZb5RTfUO87HcXQonBiAhpZx1tV5l537xayEosLNP/d3NlvqhiNI40deAix/nDgl/NRr/ER0AiO1VZct5+SCOLFKsPwiZ5V2zNIBBwI3Yo4JOY2lzUXG59Sk9dbpEJkWRQXJtHXPUI9T618kyMZZRSwBaeFFI2CnCSE8LxK5RzB57ogTpeJ+AMDbhXqLtQhbk/9kJk9Iv7vs3JprTk8XO0zBKVT9PT+WUnjkXQtHT5cxxyt25b6eoW+bt9qrb+ovjU2+K2C82CGAgvPPnLUv3uE5KB+/f+o9GkcqBiJORsWsh+mrbI2GzPbT4EOh8uT53u78Ye/9cZumPniAvyPelNXzU0pr3s9mY0v8gGRdAuk+9GCkPYbEidLhaVVymvlth1q6zD9DNFsUhKa2kf+gTCG33cD6PhKAyd6+Ezc54Fba8KeSoGkFbj0QQH5tvTVLItsBlSrJA2/IIkWxyAG5FCPrVDyn2IaY9W+Vy9FBjR5iN3ELteWOuwKj+XR/2FTEhaBWss5JB4CGeKWRGrVjz0aDsuxLKvccSwS2ZRnFbcJZgE1vpYyogyt7zx0cuWP+cmJ3SGN6FYR9KVJJPHDKT8np77dV/K6ufnaceNKyuzDtQzmYWUAtT1QmGjuMP/CS7ZSDPbn/ihTcfkCwe82+ij/wePjcsH7Msz11Z0axzNtsTfxn7/P4Z2Zlwgi88ef1F2ggvAt7Ikh8poEc1rrqSc893GBxqvJaup1z6vIqTjCGELpG1tsIL5cku/D3gK9daUSUjyG8KHNsVctuUVEFxphJaxiYkcpflkUFSwMN7wxH8FWdubNtupDL8lA0k6weFOLfYn/mDJqBNhMAxPASK2HyGzsMq8G/7L54rCfFv58hApWbiQe0w6tnNrb7dqDJaDwVgHhfpHE3gREok67a7F0Vbx6gy6Ivz6Y6OTSQKVGtTK5rQ7SRxt8SF4xoSU+n4ofgL8jubQio0PP0eMo8rd4s4gYSuOXRBrG/oMnNyGTbdwdeOKvb34c3n6cIlfPQepbBmS3NfEf7qPI89JHSQJAq6ea6+r/frEZhixVv1D2nvHH5Y9Qm5anuUM+hMozZpLtd6XUxCEGbhc+hrmNiSeHMKTnEy2NqGX9L+uuajcWdytn/rijGysPOrZN0kKOfTto1YbBp5ohkPIuoX+fl4RgkZd8LqfJQZJe5rIoLsIcyA1xvVehAf850H8sxOIicRumuucY3mIhkstoYnc1CqIvH6sbIaukQCOTLqLCrO9+ytbB48M3YApk+4iE9qVTFYLgI5VgxbUJ3/05mn3Ib7DfeAd0iHhKmv335LCPFuectlauR5xvkGUcmOzVRQXE4H05C8WlNJ9+OeZAY3d71LJ7KgxhpPpZNvzNBeq0UKjegsuviwOhJVMrLPKWnWvc2XxhzTAF+T2bWBwKabqkA2e67lxodEOy9dQj7bUAWJlTEX+n+9T12+leorxmvvG8BVq0W98HVxVnn6ur9xzrkFeY5BzL2MMRnrlBvfWDObmr/S+AjVzroAd5ZGQM7VoYlIuwaW9rv7LM7qQO5A0SouJQr9uWlZhHGxNsYA2PRTq47PtxW7Uhqlhgp1HIs91F6ed236PESe5Piu+dQv17Q5my67LYMp1QFFRV+bWCzJNKHDoB66H0Et2CMZj336bJsf60XM9ph2ufJxr312OsAafuHFghLrhHwGj0yfWxw9I0Z+qd+Gt28keTFdGcGg8y/a7BLvNsOygDykR2gggbO9dlQ3+rx8F3dsqrGyjBfaOBjljorpA9j1NuYfUSyJ2i6XHxlL0vBjQkc1fpaOTEv0T1OqSDhpaIAp7lAj7EB6satfnsHIIhqCVPVtELAUtknm5SDW7ViAneNT7SCdyp9flae5tr28nQs8ugZIVW77Wyq1bJfVe3WJ9KcnqvzxZ1LVTqDnfP1wciVnVinQl1ftNkA8/JyG3HmD/kp6IBflg7hFJ/s0+ccWHGl0AnmsVQwXw4m4Tx4499GzVKAAwsqI7qUiI88AR3BNsbDyi04wNc1AwrDmU1pQ8wIkWbT7hJ+THPOXEVh++h2dJmO5GAUUIjHLysBCjt5KbDfoEzg59blA83EXq2XGPHEQptuDrIbeoLZcA7qYouWXQBCb8isH3MGOObT7E81WR8J1+UR0l/sWQJWJfv7jMER+GS8jL1W32itj3zwU7WfuU4hQb29YBHp0U4eujKUk6ctxKJMWfOuZK/1UebKmRimXFloMO/RoUdDT5cK9LX9AG1+YGmj+mf7vjw3Nuifp1+qO0qOsaeMp2mCf29ODKhFo3BF/vVIrovx7p82NA2EZo40h8JmxBh88SS0Zh/Kkchx34BUXzKB6y470pOTexMf2JgF5VzTUjF/tL36hk6V8qFKGw5qXQVB3auz0Un1UncGjp9pWBF6OxkOnKYQh97H2n2oqAPojsfzUyWW5Bn8EfJcWKBHkAL3aKWlLgFt0tM1mN9r2Ki7HBOmlX0bo6lF9e6MBoZaShcNWPaMkPXfke21goGj/fgyYrDXWOjoP7CIofppTnnl1GRC6+S0xDiyMNRzYEJYoXqn0HHpIXvIJxWyx4b1ktd+8gFX4pvyFOmwVagZwIp1K0P8QLGcJOgJ9n1Ln8X2TJmwpjpSzUfCFR7J56PmL7rZ0/mmUPcesp4HGrsog/wTIRIZvMnevGGTv50I3VS4sO6INx75wHMthQhWf+WRvmb34HzkmiJs9cmCN2IilsIkR72+sR2ogI3g9QfIeSkWmy9BRups+nOlMBLfyv8ItiPwN11mt7k1eYheW8+Yu9BjQL0ZsZmKiVlPez8P306YTlePluUbMLat3yDtra3alL4KSYzJXb15M8QmdNcAOfuth9AoEeCVvTQj1iDRM5WHcWoqgd2Wy5lm402DQaNaZWsx2k0XbtYuLGpCYsieeRZTGOvXmP+tcSx265+j2T8f81hOvolkxxFkvp3weU/05vnKgtMQ3bbH8IJHkI7YEgYYPm5X8nY46ogitrh5sHBp1y3PFdvPcx5syv1qCYlSpgvdQYd6lg+fb2Our3uj+K+O1XFurq5pUWFJ0/cK/VuUPUmjZ7eaLZouWA2Aa9t68QO7VKVa/l1TlnUlH4JHw8ZQtF7oN1VPv/aM+S2Sv6pYeGRHU/lAFxVbarAnH5k+qPmtAA2fn8eP+AsyZ+8SEZP+etsK8jBzji31gpfJjj3mL3cUZB23IJqNmY+XjhdvTzuYEuH+whFxp1xKca8m5XQpo+ZW3LbeG/PlXsW/nF2X7cmk+NlGxQpro5aBE8UnUJUqvgtnaWdiEHVubUK0SdMeprjJqFkgb8lE4jFZXtMtaZVbk1DxADnmRqBJPuBrVJlfZVHb1kSt2TtamDVgRcwl5vAQuxPnTPOUZTiI1mmfLdgZuCqwQJrAOIhwG9Bj4i5Ox24NYEabmrTcsak5iNiNahdke0HA21m8FE9bKQuoW0s83CXdLDdESQ7QzuLJPfWDNbI3q0kjeZoml6VRz7WxvLeoIYYjyBGehPrWpu/w3KJ1nk776C8f//Ta8iQHr1V8xyJ0oWv1d13e1UWI8aujW3SbEltimqK71A9OfdeCAFb/O+KLcB2mJ8WxK28iOdN2sIIioxKU+h783c60pO/rHf+sQ0X4Gzdm4fdqiPCW8B9AqiBR9aosYNbvtIOGDxyNSLSTX9oQG9D51UWM9lW+ePQIxoVwHjpLSlSX2g+NR0QFIVQSGJReU95VYDM5hsJwlOVDnthSw9zRX/swFFxrbuTbjOYNYo2fJG9k9UudHeloUM9UyhBB0pj17hnTP/ZaawnrHkHsA38qCScv+iLhjo7LiBXt93SScCxPOEK9eXcYIHkhr9p+5/2v0Nik1c8oqjedfJ1j7xjc7ulOYx55ZNaLuVv/fRMNucWOyzW2eo26hdfskPXQztG1YaugJys10zd6OedVHQXkMTd1r3OTwuNPLH4aO2G8g3+7nPdxh+T2187aQONTD2GVQE+sMFA1izGjYkjlImFBy1fmU/zoqttkdiaWk3dZcQKbWGQE20kh+nFB33etOn7MZWQibthh6rb8xxN1MbYf9Oq9YjnVAxpBJLkXg7zAGUBKD/33aL/GyD44CxZ4u2hvSmx1GnMD46wl15TJwtgjCDpYiS0qvosIbx3FpHywTqNTrF2URxxksg07kLK63eHsuSleA8LiTWBJMFr29H0oeo8OR1IU3h0dgK1Ea+n3avaA545DsmnXDPeoZTL0vcvF2zzTOn5lXgjX+7ibAKDSTapDDEnEceSKNOVNcUL/W7LgAnUrsFMp2bcLLGxxkNAuNmpPN3dya7XlkhFA41Jc6FmtIpE8CpHDJc/XOCAHFa5jddfIk9Qg45/8n0SVO8Scep1flPENeMJltBe2aLbPARvl3ehyZA4xOXrtLjsSRC3WgWyJgSfP0m6vKRylRJE0w+UOvdH+A/JCW+nYT9vhopbEtxShj3l00iRZipDtPPHuPn3//6ftCDMD9hqkPcxiEg5i/l/qZw0D+fAe82Irrg9jfK2bFY9/8w+PMjupNyk9RlbNxAMpv+IPKV0OJWNzj0nTmd5YWNpZjzubO0JK5VvMh0/p/n6DdyOLYPl9IBvo7+2eQ6QTsrd5Ii1i2SSfJo96iPpNBliBaioFSZNP46EvZsxyrKEc9++WK544+XHgEx9xERwb1FdVCIbS0Nv0eBbI5KmSUycisADHiqYFbnCG9vxBeNeVVZGRyCTgNkrLCBVrcrzn106PjYAbMhliMABBhox4YW8zqOPbi3klE/KfCYELnbO3CmT8kp0tJfJj9bzkfirpabD95TOu9MZj5Q4Ndd2K//mLiH80h2gns9ZakBznmYSxkxZP4lN0kULw5SUBITK+Ry/jh6ke4I3uX8Xb6Le4zQK0Ohy6lMtOXy+Y4LuecJZahDWsrRQCLyWJGWUh3d7H2oF7UCCkTiXhuSDHtLyKL6m5Ai0vTHRU1l469QhJx8k1aUbMLEGnjAzZkvWsxEz8S0UtJKogGQntCM732PEl/uH8wILQBa0ibWM0DX56JbMMNamxwYksQE85sVZ4UH7um6GQVIR0aO1HCOzvTm7ROuyuNWlJmAJ6YHUunPNPDwTFSD1851GGvn2F3qbyoyY71lmlWYDQ11qv9/zoKML5sSerl6ykjPxpI/faGbV9HHvYgkI1zR13ExB+3hzHQC67WLp2BQ+gFPViPeD3+9IQORyGfz9oOk6lNc1Zk9CLNo0hrmq096zE7KW1Vzoq+xLKmRYk01FNwyypS3Y/9NOb3RwxFy1tATRjI3BT5t3p9lfW4bfGpTNgNj8U/Z2bSX01WWm5THaRQS33OzRId7FVKbotXzGX3WmYZVeuQjydnOwuzB0PiduUfNxveDagxzh1Jmpqq5O34TD4JrP17q0oWBMTutt/8mxGAUSuhMNhmgANOsMIrS35DyguuyqaoVrdOmGxYBNdb9xenGO+QNRqtf7XicHRf7aH/XXzDN3Q3G8jdWHJuBgUikSXHiCazJ/8H/tUHhFIGlMAUsfHH4hdNH4MFzJLgfR8aapbzvJq/kDsGVGAz8oYQUGfsihwaIRC8f0CG3Ayq1HHppxjzAjUbbkkctwubktdCN7ibr7Koa9tXJP8/IPzMSLgApFh3MtsZcQ6SAQ5mlVpcofDFt0swqpFskoubtiar+x5O9I5mO0h7QvsWrf7NruA/GOD033mahLlXvzQOzQvxD25O6pbgyiuTl2mQcPR0+YbLoroqYjoYmtabgWp0jk6VjHium8S/f3TGQc7aq4h4uoewF/IeRVFMonjYjEw0Hi0tqfXbLUSASBLX+tYDKuhsbb5NJOlkSII5TG8ZzYmkfGMohoUj9vgYrueFTgAlvp0/XhKttmH2TLGqYMyBrkUupFbfh47lQ59Z3011K1P0jte+Z43mzVpytIZQbXCBnUGOE4xKfs2+C5M/usWTloCOk9w2QnwgX4+pr0zfQOeeU7rKRxAMREIzEM6hQKMN5grUGrLUHvvsph35n6NaK6mp49oUCOCZbfYRb98xFav6ltJGoHgcrssH9IcYtP2EQU+tSjRMTfOGQhCJV+jb+qaM8x/YPbMPspsxOLnv2J5vsgwiSdA+CmiO/7KVkL4aR9fBPEjDbABnTCeCcge9W86iFKBdw50jiEpc/K05tf+SFmSk7+fW3MiziuvbyDrymR9feG8L8khDzStrvDRbQ+lm1mY7YMLfgXZ06z3bEWFXX07L3XMhJYzx+0WWlq9K3WAITFjTy/33G6Vi0BWLxvoylQ74e+136XkJQ/aZx8Ozv3tykE3SzeuiTKtFm7RUaS8HENeHMsIjRBWp2YoTbNmTfAWDUp6kZ/2/Kz58qsF38pCr/xYerrxwQkxV9dIB3a7Li3NjM7d8RQEl7wJ2KtKShRXJqE1FN9jSoT7WiNAshPsnJLvKrZMOdsiEHyrL8py3tqL/52cq63iK8otQQJx6hdgtfoZPuSPtRqnWRT8DNFpv5MqGBgAVGoWvRMDVtjQKTpiF9L49bKjpAdxVvYAF8FYliDEfus/pzSjpfciv8mLnmL1CpAOLvKfYJz4vCwyDzw/RIy843nFSvHajpxJQvAaZG8k1uhJgH/Zbvvjt25Vj0+5L0YwHA59qnQ8b/I37YpopBxzw8v6SbGxrl+G8WGyiAVvcvQRth0zr9VmOXhwudj/dw0O+hQiiy578glJoX/7tsYJY8hamGjn1Esa3mxGsvh0HvONJBKXXh/H9gL3LGHLeAU3vG60zuWxBE1JAGPh8y+ua3PQ7bri9y3yrJQy4x3v5l2Qv61jQfMKrHXKHVSIZizVk8Y4gFEeDef/300n4xiiubadeuhMDA4aM1G81oYkiyFPt1Q4gUjCh+Nb+kZWhAAAAAAAAAAAAAAAAAAAAAAAAA="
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
const RESUME_DRAFT_BASE64 = {"ko": "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiswIDcgMCBSCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMSAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0NvbnRlbnRzIDExIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDEwIDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago0IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDEyMDQKPj4Kc3RyZWFtCnicddbdautGFAXgez+FL1t6Ec3/CEJgfqSSi56W5ryAj63kGBrbOM5F3r5aa4VTaGkgYUUejT5vjbbmrj32x9Pxtr3743rePy237fPxdLgub+f3637ZfltejqeNsdvDcX/7/I9/96+7y+ZuPfnp4+22vD6ens+b+/vt3Z/rh2+368f2p8KfX77sTu+vv55v34/7nzd3v18Py/V4evmfj5/eL5e/ltfldNsOm4eH7WF5Xi/y2+7yZfe6bO/+e84/I75+XJat5f9G0P35sLxddvvluju9LJv7YXjY3vf4sFlOh399Zk3QOd+e999318+xw/rzsGaz5haHjGyRjTPIjvM5HvfIIYzIYc0124AckZ3mSWsuPTbkjNx0fMS5pnCegvFj6ciV4wPHNBw33iN3GLLh8Yl55pwz84AxZuD8MwyG/mnmcfi7n3AtQ79xmMfAXz/Hw9+s4ZjIeTLmN/C3lDlP5vfVtUZ+38AxRTb4DfzdVs7TWEPLMfB3N3AM/c1yDPx2MJjTqv4WNmuUUXNrlS2yU3bIXpnnBmV8FxuVI3JSTshZGde1ozLunS3KBbkqV+SmDL/tyvDbSXlCnpXnNTv5WVsnP9eMk9/B7+R38Dv5HfxOfge/k9/B7+R38Dv5ufac/A5+J7+D38nv4HfyO/id/A5+J7+D38nv4Pfye/i9/B5+L7+H38vv4ffyc316+T38Xn4Pv5ffw+/l9/B7+T38Xn4Pv5ffw+/l9/B7+T38Xn4Pv5ffwx/k57MT5A/wB/kD/EH+AH+QP8Af5A/wB/kD/EH+AH+QP8Af5OezH+QP8Af5A/xBfj4jQf4Af5A/wB/kD/BH+SP8Uf4If5Q/wh/lj/BH+SP8Uf4If5Q/wh/lj/BH+SP8Uf4If5Q/wh/lj/BH+dm7ovwR/ih/hD/KH+FP8if4k/wJ/iR/gj/Jn+BP8if4k/wJ/iR/gj/Jn+BP8if4k/wJ/iR/gj/Jn+BP8if4k/wJ/iR/gj/Jn+DPelfwecnsn6nAny37eYMzO/ZV9qXs2d9mGDL7pzE8l/1/4nOR2T9tYWb/jFwPeeS5heeyfw6Nc1aOr6hDZv93rGdm/0+sVYa/TOwzeWYPZ98e4V/fI5h/hL/0mcetejuP05/Yw0f1/wHffVT/r/CM9PeM+Uf6B80Jfwszj7P/u87x8JdWUduxKnNMY+Z7amT//5x/4nVZz5H+oSIX+iv7W2H9x8ZMf+JzV+Tnc13ot3x/lcDa8p1V6M981gr9gc9Rod9oHtY/8B4V+LvhfSmsfxrhL033i2NY/9B4rUlOHp/lxPg68J52ZvqDsurfMX+l3/CdVT3rwzpU1n/iequRHq6ZSv9Ec1X9+W6trH/h/qFy/ST27Up/5r2uXD/DyDGd64HrvPL9O2YeZ/0D379t0BrD8ab1n/F9m/Y/fC83xzXWMH9j/f3Ec7n/6QPub4O/Nb5rWlJ9OCbrmeKc2j+wDo1+q/m5f3AT52f9HfcwjfWPGk9/596szbqPyF39p6JXdPr7iHm61g/XcNf6YU/oXvcXns71o/XQ6Y/r44Fd4+fuEPtHbH9/bEz379frumflHpmbUWxDj6flxzb6cr7gLPz+DSn2gEllbmRzdHJlYW0KZW5kb2JqCjUgMCBvYmoKPDwKL0ZpbHRlciBbIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDEyODIgL0xlbmd0aDEgNjk2NjgKPj4Kc3RyZWFtCnic7L15eBvXeTd6zpkN6wxAYiOJlYOFAImFAAESBEiAOymKpCRqoShTojZLsmyLlB3vtuRstpU4ctysbZOobeKsjajFtmTLkdJsdhxHTmtnb6Kvyc3iRJWSxnHqmOB9zwzARXbTfs/97vPcPy5FzpwZDDDnvMvv/b3vOQMhjBAyosOIQWvGxuPJ6fnQw3Dmx/A3vfOm7TNN87EvIoTz8PfVnbfd6mU+ZroTwcXw13L9zJ6bbnum96sI8S3wJ++58c7rJ1+c+R1ChgmE/tiyd/f2XXU/PnAcYfJeeENmL5wQHmQ+BMfwHuTfe9Otd9wspP4Ix7+Czxu98cDO7a72n8Ct+DbYfPGm7XfMsHXa5xAW4HXkvXn7Tbs///rRMMIaDUKCOHPglltLC6gdYclBX585uHtm7oHXfwjH8H70CiL4In4EcUhDzpHDcOYOdU80KIle1yBi5Fmk/DyCyKfD33vjz9A00ePxrtFeVERo4ReMdwE+i/kI+gXSICorhP9AztG7KUdYPYcMiMdnlNb34AwBAbFwXx4J8C4t0iE9XGFEIpLg882oClUjC7IiG7IjB6pBtagOOZELuZFH+Vwfqkcy8qMACqIQakBhFEGNqAlFUQzFUQI1Q/9TqAWlUQa1ojaUBRnkUB51oE5UgH53oW7Ug3pRH+pHA2gQDaFVaBitRiNoFI2hNWgtWofG0Xq0AW1Em9AE2owm0RZ0HZpCW9E2NI22ox1oJ9qFdqPr0R60F+1DN6D96EZ0E7oZHUAzaBYdRLegW9Hb0G3odnQHuhPdhe5G96B70X0ggUNgTfejt6N3oHeid6F3owfQg+ghdAS9B70XPYzeh46CuN+PHkV/hT6APog+hD6MPoI+iv4a/Q36W/Qx9HH0CXQM/R36e/QP6JPoU+gx9Gn0GfRZ9Dn0efQF9I/oi+g4mkMn0El0Cp1Gj6Mn0JPoDDqLnkJPo3PoGfQldB5dQF9G/4S+gr6Kvoa+jr6BnkXPoW+i59G30Avo2+giehF9B/0z+hf0EnoZ/X/9p+1/eF3+/9Ve/P8//yd/ouCN/eClefDa/0c/jLgwS15GGsawcNfCDf9nOnftD/kD/v3Cywvt5OzCMHmQMS6MFQsTG9aPr1u7Zmx0ZPXwqqHBgf6+3p7urmKhsyOfa8+2tWbS8Vi0qSEY8Mv1HofFbJKMep1WI/AcyxCMmvrk/mnvXHB6jg3Kg4NReixvhxPbl52YnvPCqf6V18x5p5XLvCuvLMKV119zZVG9srh4JTZ58ygfbfL2yd65F3pl7xk8uXYC2g/3ypu9c5eV9ojSZoPKgREOfD54h7fPsbfXO4envX1z/bftPdI33Qufd0Kv65F7duuiTeiETg9NPbTmGuSZE7ihEysN0tDXfoIgjZHedo4J9G3fNbdm7URfb53Pt1k5h3qUz5rje+YE5bO8+2if0Xu8J5ouHHnvGRPaMd1o2CXv2n7dxByzHd50hOk7cuSBOXPjXFjunQvf9XMHDHn3XJPc2zfXKMOHDa9bvAGe4wIm2XvkVQSdly//duWZ7eUzfMD0KqJNOsRFMcHrlTaCvkEPYXw+H+3Le84U0Q44mDu8dkI99qIddSdRMd64eY5M01cuVF6xbqCvHK68svj2adlHVdU3Xf69ba9j7vAOb7QJpK/8BuAXXvfOMcHpHTv30v323Ufk3l5Vbusn5oq90ChuL4+170QiDtdvn4ZB7KNiWDsxF5dn5ixyt3oBnPBSHewbn1DeUn7bnKVnDshO+V1z8b5e2i9v35HpXrWD9LPktRNnUWrh0okWb90pGns3037M2XpAKcG+IxO7rp/zTNftAvu83jtR55srbgbxbZYndm+mWpJNc+FLcDufckflXTC2a66uXExHLgQ03glSx2ym2oIT3n7YyN15eMEE6lIOqUa7894JXIcql8FdylfQ1orPgQMm0DNIX2LoW3sG63ybferPX+hSXblPXGBOs+yzTHBisU/qff7LrqlX0w6FvX27e5d1cMWHcuUOlj/trftJqCzKN4Z3aKg6BysvMQHwXDhH4GOUU1SLDu8cWuOdkHfLm2WwoeKaCTo2KmtFv8Pj8vDayQlF22UrWb/iSH29bfG1cmuO9IAB9jfWVXSqHA8ox4uHg9e8PFR52XtEIw+PH6GfLJc/EHmPDM0hMNkiOGdbVUvZf/sB3uT+7bLX5O0/sv3MwuEdR04Ui0dm+qb3ttPPkYd2HZHHJ/J1SvfWTdxbdxe9XRUaxsPru6NNAD7dJ2T84NoTRfzg+OTEWeC33gfXT5wguHsztX7HXhgggF2fdxcVzj2b9x6Z3kxNG9lAkPCL57DcieaI3HkCE94wp5N3d8/p5W56vkDPF9TzPD0vgFqwDUcRsN+HFh5mZPJ+4MI8cGADcF/E+cw+jH0BLePjMGbk+evJX5dOlX5NYvPPYFvpFdyIbfMvk25o2W5h2NLu0hO1eBUeKl3Eqxylx0tPIuDV7Qu3Mv2MCGw5CXy3Hx3s0iM/7gRGbYdtD+qCLY9iuLMY18UtBQs534NRj7cH9hd7FnqgOwm+yB/m2eM8tvTwOh3fY2HzaaczfwZvO0lI+gyeRoVUHH7NVfZsHH6mZqdmZ6dMl9V/zQnOIsv1abPM83J9jKRbOkkqabOn0i2pVNLKtMSIXC8Sq8UNpzsJVi9WXsMWIZWWbTbyQTEoHnVtz0VXt3m92dXRwvV1D8CpP1X5WwOhtE80+dKBQKu/Cn8WzsJv6WOGe+5g2QlRxH293aGRW0dHbxkJDI88KYqlL8Ym+hubBiaamjZDmBuYLFWJInMfvPC3XamX7Qkqs+zCDBMFmVVDPrEaTeOPFovaHP7PHH5P7vO5p3PP59g7c3gkd1OOMLkcjubwfA7/JodfyOGzOXw8h9+bw+wdObwvhwdz2J/DuVXTZ0DAd0/ycfzHOP5lHD8Yx/vid8bJqjhujOfixBDHr8bxL+KYORafi1+IM/vjmB+K40i8PU7i0xmcyQh9+LU+/Jm+M33koT68qu+Gvrv6mMa+XB8x9OFf9P2xjzAX+vD+PnhfH470tfeRvs74psKmsU3Mpk019P43SGgVnl41s+rwqmOr5lZdWHVp1dVVmouT+Pjk+cmFSQZNeifJ9OTM5OFJZmwSo05vZ6KTQZ14pvNw59VOZqwTH5cuSgsSgySvRC5JVyVyVMLT0ox0GNrsqslOSeqcXMVya8/hbUgGy+KocVwuLBrG7MGDU1Oz9A82s6bLqfiUOTU1tY3+zio/B+FU5Uz51OxB02V6lXKK/szOblNONycCFpEsGZWbCG+yJsHN2G28IPB8KMaEeJ42QsFMayYTaknZk5xqheayidan4ZiJxsb25btuWB2JrL6hK79vLDbg71jTmFiTBeNbk2hc0+EvHZUMje19QR4TK6PR2nP5TJVvZpgzsDUMy91+ByhUj/eLYRF+XzAaQ4298ZqaeG9jpAf2sZ6YO+Yxmz0xtyvqNpncUfKzoUJkdXe6itGzPo7lDOG2Hv/qe5oZwvlYAzP0k4dMzD99UxTnr4JF6wx+A6WaLPh0FfM+8jrkvUnIY1ejd5xHLSD0PIrAth4lQOcZB8c5pPzxPMku5LE3n8gTb/10/Uw9g+ov1UM7UV+EY1Zy4OMOnK93OOrzjNgH5vJ4fHhsmAyfwdtP8rztKfhEEe8AZSbjhanLqkKpox+cOrgVdBivODsGjQhWX9JmtVp42VcfBIlmUr50jFnSUVCu560WWyqZqVq6Imm1BuE9cILqwEd+7M1vTOMjnE7HvfFFXqvl8TsyG3LeQN+Ojo4dfYHRnRMTu3ZNTOw8Ls2v5rRajpyW/lUqLUgSxnhGzkddzG0CX89pNFw9L9zGOqN5OViM1tRGi4FUR74l1dmJNRrey2uM9Z8RvZLkFUGmPEqA7/9N2fc7IO/fDjn8k10i2gkC2I82wHYK1cCW+lInWket/BRXLLZRB9sWmdl/eP+x/XP7L+y/tP/qfuHiFJ6ZOjx1aerqFIsk7JUSUlHxFk7i8CEOezk8wx3myMUIvhC5FLkaYaTIoQiZiRxWjtj9U9I6LhLh1klT+/nm/qfAq5qpR1UcSnUp9W/q4BT1pwrsVnTxl7yDpWKnipIVww+qyvAvAbA5VdajbCUrNbXiiDT4smOx+Gi719s+Go+NZX09toaM15tpsNvVva30XR2Hfxt3gT9oxZKf05EB1TuOUNUeeVia/76ixAbpUan075xWw+FqCd/qzzU5HE152Z+POByNedkRqpOkupDDEXJKkjP0z7wc/rooflkUBM7fIZJmgPGrAu/lNL/Et5aVexNYAa8RfRBZD4BuA6DbFrQGXY8eA61KoEMrWgPbVcgDWwENwrYbJUGbpsONjzQea7zQ+GIj19gIoPE0vITQdngpPV4ojEtWjzVuZfRIwEVJ8AhE2ehRN7ZLCA8cR9i6SuhG4+OoW1hl5bOTT4HqsqDCZeqb3TpF/ym7shMl44CAy5RYHVQFDd5S1pHiH6BOVTPgSlYL1WZrxmanUMfzeDmopVVQS5X36C11/nTUI0e/JmoEsfS6wYDNDneVIEe/Lgq2+Ia1a5t0AuGJoF3/BXxW1dpxo/E4/JX+8RqtYiOuj9wVcWmkrZLGKBsEk8t6Kz3cZyeCXkNYjVfLE5OIZ94FaPZrUTxtkA174a/kB1X+SBS/q6gSETRV5i11kPXvPE8JCmpAWHE8N2hAnMteyF7KXs2y2Wxra4Z6n9UXbyg0kDEJN0g+n9TAcPrqaj3Qk5M1NdwZKvflLGVqioo6WRY1+ErKvCISmJfxEMZGowbowVw2eIpSPFxqs9sgktjJuw6pvKO8O0ik/ie2RX3eJlwFQvqzyOvETX87amLwB/CNovjG2wHFv1taA7xjAKTwlMiYJYIbIvjTESdguyCVbpB0mDGYGQpJCCP3wl2A879HKRQ76XJV08HqAnr94QAOBBj7ObwLxUEwDN6pxNpsfJZaUjLenKjKqIYCVlHxZJ9ZMRoYy6IHdzIwNtUOPqzjiNnhMgnEbvkUhd7S7QLfyGlK91A3Jft0VXqWEEGcL4EH/5bXVbuto3+/VcHZ0qwC0kcVvA1dd906p6pK0GUb6PJvFF02o7UnUBV1JAcKwTD8iaxuSEciOqzjjjlw3FFwkOkEjnMFjjgSHJdwMC4/hT3XMtijFIDyAcVbQHMiI9CY3trJtGaW/MOG3grHzPjPXPue919n5G2CfsM7pjICMYilb4LND8XdmFuOSeTujY99+P5mQScbuKbZdz46IunBouU3XlLp4sfVUXthfIp+GDNqRftw0zkl+iZQGneetjOM3QDqOm1hWcswHfY4moJhn+g5kDiUuJhgIEZ3HE/gbQl8MfHTBEEJU4LoJXvBfsDOdP3UfsVOxuwY2U32on2NndUji9dCkKVombbMWC5Zrlr4oUcseNqCJQtGFpPlsOVFC6sfG8fSuGec5KTxbeNEaerHeg70kHhPAXaHeii156Ueeni050oPlx3rOU65vgSvnu9h1PNMwm4Z7+kZt9gTnHs3DOJUEZjsOdADTR/cqrFVmAANRMADlL+tlBHMlpt0t3VK2Sn6UkCujHQ0QMm+t+AK8rLYorqatdykrAGa1csvX8TFynEZGZX3KdfbgKMZS6+vJBNPN3nBPxfAP6tEHf6TaCwJOhG/apS07Pxv4i45io+DAYslI41LeF5FxNJaUdCIhOe0+KviuiV+sc4VeSHiMnpEvZTX+4wF0WCc/yQnyJFWCn4RScNzMsdTNGxXTohanlNKkosxSY98aCN6+DwE+E4wJJqWhdF6sBVbcWTNyPTI4ZFHRo6NXBh5cUQzMjI0NPi0QvGccEFUJESUWj2t8VZGL4WPh0luLIwL4UNhEg8XwkSqx63helGsD7eyGisNQprlQehgWUdvCj/NieVM4K25Qqj+fzs4MQHVyebPXhM7ZBqDfqfEoG+DP3aoEv89xKDcjXt2tZRj0NZf/SsQGIDN36xeHjHukSO3UclOLoadGXq4285qjdpy2DFXU19VOPPzSIbct+XJVArwtJorUPOOh3AI2O7peiDB4lNK8qLy3ZTCeLOwTwGm+ldaa8qsDN8GGLPY8iHVDO024MJlaFqEWOadi0Z4RcHWDytb3D1fC+BbB+ALSQURDBrG0GDmNAaBMFgjzv+B040u2RtO0feXXqjsye0KFiduunlfkxneYJZvvPVASAVgBt258G6mV8HfLBpD951HdQrtqYatkaLVk1dlLMsej5tGlkRcp+uJpwvpsTRTtOK48YqRLBjx0fjFOFmIYwoOJG01xnt64kZrmmNXnaMpB1gVq1jVEiCoZQCzGouWjAq/Rca1SE4goC7aiiwyasxVLkcVkdOjiltbySXVmF43Gl+Hv9L3dWLj1NTmBq0WhKBjG7Zfv6sxWg8XkHdDLNOXrQ3/XxC93n8AjOhuiMRxoB+zlIKc02GCWa1AOG2dQRD0VA+hCKZg/0ApAdb2jCieUWXKor6FexS/rQZLGkM70afPoX4QxGqaKJye6g5lIjSHKjbj5uYita7s5KRMxdvPPJDB/RmczmA/pPVT2fjqwuqx1Ux8qjA1NnUc8oQsnskezpKxLI4zBYYUmKMMucTgMQavnsoyTHZqNWtcTxNsqkXjygRbza0hPFZlaZRUEwIqe3MqpYq/dSVEQnLQuoiTqg8zkCTbQBG2t0qaV0RY+1vwzFcAVP/B4TLz3qbSFN1PiTrA1fvp9itiSq7fldMQxsIYOFsqk7ZnH+rndHDIcfc/kQIALv0IXL/Y4n5e1etZo/FwxMWbnNZnYGeusz6rlz4h6ZUN4cNrQv6uGkbP+TlMdE5/xN52nYcQgFo96Ty2D0BYNgQ+8kPQnyiKP6ZpczlWk1cBXHvQx4rGV2X8KzD+V03YxAVBPycJMVJ1aWKxTqqu3oyew7/k8HMcPsPhT3G4jcNhDnMcfoPDq2g7yxGuqMFezVUNmc7MZS5lmLnMhczVDDOWwZqMJlPXQxmaFZRVV2Fo2bJ7ZKeW1ziSiq5oqQPIDTgKpZyK8N+C3FAoLWsJryBzy2kek2Wl0cdGBz+zTeQMvDj48P0HmwyMqbTOaMTPhaLGKlv3ZOGDA+ArpTsqHI9ZV6F9+H06rqojGOiq5YxeialOd/TUa0UQqdkZsORanEkz4fn5b0As7VUwSeVD53itEtcGypjTgPKQJf/jOSW9CgBQdJ7O1DEST2VtMCh1qfVVqVT/3RJm5iXMhSQsZarOB3A8UAiMBRgpg89ncDxTyBCp6koViVcdqjoODbazCser8OV+fKEfH+rH8f5CPwlkqvr7qzIBNjpCUakAzhFdgUpU2oqT0F/qJNumts2aUxXBl30Elz1AUGn//9ABylj2XwAVJ7bIDftSRsEOpp/aF80+2KcYPsvd9nTbmw3/GVCRD/TAVyDrFYCs2yMbI/HxOt5Yz2HGOdGc3+UljGLt+ZO3qNb+d/OAancBqo0Z6g3zDwFofUkUz5aZuFIzWrgZ7P8/lfpGF9qBdp0rlzNSoIlYrrExl5DwnHRBuiQxidyxHJnLXchdyjHxYqE4VrxYZKXcumJxXU5iua1fgjf2gU0vq/RdXkKiqdlFnvfflemIzfoWNJCGU38ZrWhViS87wiL7YAxtm2daMwcm29omD2TaDmxuG4oPrvcH1/fHYv3rg4H1A/E/avDnlrG+3QIfLv0rxFmOJjmsRs/Bx0KY5XUaBliIjtMFm/ubrNam/uZEf9RmjfYnfTG3KLpjPm/MZTS6YqRWy39mKRB/hte+pIRed293h52HtA2bbYWeLkclTmyDOBEsx4n1aC/62TlaXEBttOhw0u8fpGATC8f2Ukdw7/j5AP7uAP7awMsD5IEB3DuAgwN44Lt9uK+wbZsSPqYYqc3TFm9j9JASd3ljj8SOxZhi7HDsxRgjxTyxeIzZtuPADiLt8OyI7wA+WMBdVwpYKngK8QIcMjh/hcFKTDmmxJS22I4CwxR2xNo44+a3jirxqTJFVMoU1H/onrqMClUUwyipV5zofxZjMKWECi1szSy5k1AGO8XP+HogAIpLcW8RZn7zF8LM/OPuYke6irc4arRWLe8ufQtcazhRz9u/+pSZk1iB2/lITG8RHLmOjjojOaB63Lf+QqjBHyWEADkgJBx3gZvVB97z0qhg9Gl0JLw7R88TcDfnnyDSGETxglqgZcqx5nXkgVgzgLad1un6+pyUFhC/v7OzheqzpslLDhNSbLrQRA43XW0ipIk0WbI9PdkzeNfp2tqBAQOlohYlcihUlFYwlAAyO6USK3XbnEDLOOnKDEo2UyhS4oR8TZyQl8oBtFXtM/uYkDQ/Q5Oed80qJbm9knTjYWn+Kqf516UA8Qu1LPBngQfcLs3jOzW8h9dgvbIz+oylV42++T+Ax3Usiw1fUXywg+5JO9bT5RJo98KtCo9KoyH0sfMoAIP1KNlPDiHwkEQi8rQyQwVktWhZY5w2HjY+YjxmvGB80SgYjXq97oxS5ZY8Hg+5lMNSzpM7mmP023iMeFyQlF2cL/CH+KP8cX6B5z053uHgcx62Vamnti6vp6p56tapqaklzpqMV4irSOpDMrVipehDs5kKQ12RqqaSSRomqHzRco5bJrL4n109vcXaiE5c/9VNZoYjvDaya++eqFIuagcO+y8iH6kp9Pa6geb3g2F+zmj8HOzw/YQh+GngPZKZEV1AUyGzYTGtG/1TuW50jlopyFs3/zuRIDiFu2m1qWyLNzDvYzQoruQA3zsHNJMmkLRKYUHIoqVVCjPG5lVUnvfkUb2pvli/pn66nuuhbdq6VM+taNLGi/VsNVjnOLIkLBcsTA0yY2SeMR8zMx3T5sPmC2bGBDs4LJrXmF80M5LZYyZ6oAHjc/kLeTKdn8lfyl/Ns/UWcz5vttSzDT20Yud2N5yhJg/2vqiaxUJCpWh6kILQNQWFt6wmAABVcjOrGlZolgYXBRYx6a3LovjVlTWDJ2h2puEaOQF/XYCdBtCnG2DnQ6Ju/kcQVarL0Xp+ntPhv755KUzcTAEF13GChp2d4TQCV/pJsPaJnZJWK+0sdUKUflEUn1+sl6n1JD2qQb146iwKLPzbyfBQ4MzCL0420N0rxWBo6MsBfCqAuccC+I4A3hfAwwGcD+BoAAfcNUO/C+B/g9aZhX8v2qxDjwfwY+pLTU3gd//Rjtl2+lI4NHShHZ9sx4+1Y/7BdnxnO76hHa+mL9ucQ+21dUP6dvxqO2aUq632oS+341PtmPt7uDzSjttbWNZCrWWjwduCLxnwjOGqgRQM+KoBMy2GFoOj2R0emm/G3CvNmHm+GZ9vxp9rxu9txnc24/3NeLAZh5rx6834t3DJc3DJ2Wb8+WbMP9SMg5A2dT0FBuAA5lwoVOYDl2YEZ7fBv0YFB7cp0x/UTyEaKdc0wqnGxm3qZbOz0DoIqTs4NaSGjZW3wxWNzQnuv+TO1SoHpLOHKxIhJTxRMp6CF/CX3kybTYRnGA1n7t64K82zxMQIuvTeySF747E7TWw1Yfiu2yZbGWyIcpp3g031L8PHp3gtc5/RoddXa309uZiRGLh6jiVic3FVcPTeBK+TOQOxDU1Mxw0c5pXlZqi/XCdvAkoxeQ7VK3UjBrTSYA7XZmuHaplai1oGMuMr5gUziZsLZhI2WyzmMJOJazQZOo9vNMbfNI9POTKIdIkSX1MhXy6MoOo2igxXzOB/m6syfUGtin99w1eMgo1juZ6b1iR4YrD8h0HDYR3Y5dvUC8gt8Y1hHAHIOgsE9n994e1anYc3MJE9b7u/t0Yy+Dkh+Mav1cl6OnYOTZRzcD2EjDjE2E3o4Hk0RIk/GodtmpbFi2mJEElK496FND6aPp4+n76SXkhzx9N4Oo3jUkEiSMLKXPaYhAtpuLTAaEI0fahZLJVV5jun1OnrFROey4tk3H+fXP83THixOva1v0BwPuIvbko1byz4/YWNzbGN3Q39dbGOejkXrXE05f31HbG6BRH/B5AR48P/JaO5Nzmer/fl1yfTG3IeT/uGdENH2GoNdzQE8012e1NeiRlKrewFkK6MUqgL+IvPR/lLUXuFLECsIdVJSk4ieMdpvb6+vkapolXj6jN4OypMqXSFFs6m/ocMJQDsA10D32/NRkoRyjpIahGbmXXYplKQrkUKct7oA448f24JhulcijKmn6I+NHsyne6j5KJDmcTVtrQ00bHFyDbtJ7RE0h7VktwY3V7V4ri2oD0EbZY2xpQmpyVaUtvxFN6Bqui4a3FtedzlBF8tgVfmZOl0TGBZZft/ULRWjt8U0PCJZ5Xq9FdodXr+z4pQTOXqdIdSna6Bc2zp5/ihpdA1+kU5cm+jUyPtpaXooFqKVk7cSEvRAU744jIp0TwxvTCj4AqdBV+LptAT5+i8G/KjtUAUhmsYkWbwTx7SH9UTvd5GSa15cHDDBmUefDTyuoh/LeLPifgmEYvD5ri/4B/zM9PDeGwYH6MUAc8ALbhqZsbM+GIEFyPHIqQQwVcjeCxyPEL8w+ZIxDzsZ7c0d3dvWZr2XrbGaGpxKcnyYtebyl3LUvk3V1PkSuJB3jr6v0XesQLcHq+O1MojSVFTozG2DMuhXT0GwaHR5zf3Z2ogpf8tpB1Ci+cXQAx0lTo3D8TgoAp374UUvzxhSB6IjcpNXR6t3qvXyj2RxnVRrcZtEBqGRtan1cS+hIAlXBXF3ygsAd/2PLi3S61qlX4gioRRQLFS3/6B4rHrzqllJ+QFpTiJVIcHD9Qdr7tSx5yvW6gj5+su1hH6T5s8p7oxnQ8/FddibcWSL5dNWaFaVJ6qC5v/0uSM1XatC1cZ539OZ1uI1Wicf0PUEVE0zv9OJxK98eByD+ZdEdwXcRl9ol66TV9vvB2G7vv6csMs51SMAwXRBLoRXTpL661PmPx+UyDA03qEiNqVGfzVMOT7k8dNF03kqOmKiUgmj+mo6RMmeuaKSdAXxWnxsHhMZL1iQpwTL4iXRA5Bc0Y5OyfyHY+IL8JJpiiugQbjEbEkesQrIqPH3XjE042lbk/3xW5GvzaJpSTOF5JjSXIgeShJTGJ3Mtktmtja9V9S5DqNNsO+Vq3+XV5GaCtkdnZx8uygGlZoah1X5P1fr6OxqittmP/duTC8LNykIfwsm5DA745uX5PquG5/PLH/unxqbDqGH9inZed/qyDOF5W5mbeaD+M4bem8d91gMjm4zutZN5RMDq3D9ywpbpiYQ4VES1dANAa6WxKFoJmsLuno/NgqOkuTWDY/VqQnOigoMSmNvVGWG+2CoO41FJcay+tzYqgVjaCd6NRppzOVinxJwaZJ2O5AAqi+ahodRo+gY+gCehGyR9TURBPFJ5LJdLquzqHAlcG8Zg0tvxRb2iW/xx/3M3qTGXvM+DwFqCJkMWBm7bg4144vtV9tJ2Pt2L/D3N5u3uFnuzZSUOpakTtOLU11qgpUc0haFjFXpj/UOIjLk2EiI9CcsqyspK31TVExkxEglzTL5mSG/+8W61iXLdbZo+UJj1mds2/ViN85NDrsouq153w3Ktr7oyStkYuvWRosJ2tT7/iLK3PwQ4QRfDxPOLoAAPJLSDC9kJli3LIYaH/EaO0YXmosvYCPA0z9SRT/Q4GpXhFD+/eKIXxTne9sLa8FiCgr1m47j/pAZ8PIB9sQJOOdTxQGGcxUaWh92Giso/oJWW+o+lwVGa7CVQVrfLgwPDbMFEJ4LISnrXg4VLBaC6FhtilFVdK0UiWzanCo1NUXF0ZBHKDMnkaF5bz+mvJu1VuuIECLOkil8GvmZm91siXt0AvVgtGRSadsrQ+OiFw1w3F3PtlOC7vfMYh4sMXz+nKplr4svSZJr+E/Rtc3OJJNfgNv8Bk0YiiWrMntCAg6H6cn7V+8Q4X++bXqioMPqFlChNm6uF4NI4LdzFa8DiSrO0nlqxqYL+1jtr7xSeY67G5R84TPLryEdeSfkBm5UKroigsFYUw4KhwXOEGopQt/xywHLKzF4gUe8xT+K/joD4Igp+gCTSBwzYlqOouu1opCTEtLJpMi1GSpSMAOX6nm9bzZZOKwAUiHx2mxuFwWi5P8k1A9/2czx0FSBCCD5zcqp50WtU+z+Ae4i1xAEjDMxqIZmGkd7hqrO18HoWoMAtMZ/MHHCUmA3lEcelKgrkWHV6WWrCqZvNV2zfEpRh/UM8oG0ugAbcIG/xj2z+tXbpR+JBZ+RNLQDw5tQG873dk5OLiW2p1Jl04jpAuHPR5bMslxdGKo6LHFdQXdId0V3YKOO267YluwMTqbzjZS29MjjeAR2me/36uwwb9CBaXbiyW7clnJnKpsFhFBpvlVK5Uvv7RWR4a8k46stXVZqzJQsNXFNhguHbkgLGtRpH/ovZyBe89XWMMUZ+Q2iCwrTrkJa3CJLHG/1004sQ5anm0GljVcDwrcqWdZ/X43YfR+PUM87/EQRgeCI95NBhZ/IjIWPmVkYcsaHEb2+0aWNX7/B/StP2ANNQY2PBZh9HV69od6ltH/6Ed6htX/kFXroNcv3EsYRgL56tAadNtJnlfWwhToYruiG3V5uxJdTFdXob09kylomnVNTQTp9WR1MysVngI7DAIWeDyNFLUdDqm6mqGJhlfCkipiNVpSF6eOb05V/qlCnq2Q75YQwCnDWy12u0XgBWu58Jnm6+X6UBDYYSsIz25LJZOtZqCKwXQLxYNFo0pWCgHwmplSSvzU3lT64zff/MvWxCrWWC2ynJ4Pxd02iSMsEfStq3kD15i35NK1nWFWbzOyQxlAUJZo9fY2OdxRlX0sXyi9JvUTp+36rtzvx1sTpj6RY8Ui1gkaCA5+EQtejBP2SFVr9+pkrUdooybbUgVRw61nOZ0Gl35hC1valFz43oWvMl8h34dc2IoCEBsHUV+XHtChE7Ugkc7TQCrbiRqRBUQu5Vv6GvP5xr4W1uZ1YRf1d5vq72XkXLaGtEWuB5GBWFozS20GTAyXTRKDyXEWaqD1ZamlQFYYzlC5KlJUThy5frfV2ZJ2WvFru/fYalt3v81I+NJmyGJcIqPBj3G8vvTzkK0rEinaQqHo+PpoCL8Walq/oSkYhLMbGkMEv+99OX8s5i+99PDD7YE4+Rarn9eDCYrkVR3zvc0pp9vtTG/anM5mU6XOyVRbW3LLZIvT3Z5SY0/3wrfJlyCfNQFLHkebik7UoW0x9PTEzdZo//i42x3qaMmGomZm9eowSzPbLP7gSVlW8lpvGIcXzU3Jau1ZcOolayvvqMRCdIGzQJc422lEEZQ2FVsnabWrYBUKVaSzaGpUSFaLkFYzFnhj2fLgGD/jqkvWNJqDCb8/pY9/usPflE711bQkGk3Paoi+E6hU/+Yju3tWzdV6Nd5iXX9wsDmTNedjqW1Jr4eweq+BJQ0REk656kSjL+FaGzE7deFPOsLxfF80ZLR7q2/XEKwZ3pnM7vpgjytkbEkOxattgejAmgSWAva2G9qiewoUHroP55W4cy/+AbqgYHft45J+DLJAQL4nFghOEEwArqcKs28G6guMPkRtOLQCjZXPe9vCGN7MGJEd2U5X8bzR/hT+KDLij9BonqVi5ah1gaQyKsRZVPnaZJwRGHbLxMQWluGcPPOxNaOc7gTmDr5y7z2v3MJhwv3x32555W6B3iMI99DCPRxwD66qyuCg9zAsu4e9Hj4cuFUoSIM+nV0HlKCWHddyo2Ojo3AHjuG2bNq0hWOEE8Ldr9xy8Dd3cwRzt7xyz72vHOTUR94hL/kY/k9SBZ4XKJqY5uY6SV9fH9FbrXp9JoLiylIiiAjQSAFIgcXQBxQqSy7qQ4vzzYBIFViyUzMpQ7syu2DHr7KM4X2OuJ3HGq+G49ZbGqt5TuvUYs3kI3rCagGAH6GEDfDeyGJBHpD1HIvvg03Y1ebS8LyD1xx2Fz06LNgETjcbZjiDF97YGhgMiBAlHhVrRY7Rw3hyKEs2k3WQU2ZPQ+pmpPhbrPXabJK34B3zMnHYHfAyYHqawKU6XAfqL+eNaoSj8IsVYlrB3EWrWDQNuiGbOfH7rDFkZL8ncpz4PU6URe77IodbxHK8YQEV2e/SQPZdVuU/wws96PuoCvI+zQlQchxu1QrGocZLKrrU80bSzQpCxMjEiUZfpeVPaThxjterumrDSdyJ76LfNXCWAuWpOI95GMBS7rXYV5wDa32Fmuwr+C5G30RbsCnrfOExyDTodxeYH2cYr5JDq/EfzKpliSrd6LJaXfSvQd254L2mhffg28m3oQ/2U14BC/DOUxKcP0MxebZA14Jcg7d4r4FhS78Gf4xAA9tZzki+zRre+KEOtM4E9KzCazoWXiAh8mUkIAtqKUIs1kC01sA/HaEJvwk+nqfQpsO6MrSVE36zEjnhtia53mxKJavpvgzsNvzTL8DP4B/+mOh46IFOuwMP4PbS10tfw7nSu/FdH9tx993N96kyed/Cd/AseRrZkOcJia/SakkVDOmUFxBCvV9BdYLFR8TKRLwF9KZYBZ4FxuzJuPVaC8P9Daupswo+USRHamO1Wr2D07NvZwWreq/Ohe8QRL6CmlD6BE9X8jypd7lqvE24iUY3M1AHrw2DxT6lFHZBrkqdCAIeOD5dRWxXqrX0zmkFv9U6UQWVeWVqmhfUvGxSr+cgD/rUmYZQ+9oJkfCMMbWucTpb9HstQ3G5T8ZbRTGOOT1Efc0T39iTbwhFBaPPzNptiZbpwETCOZkKjgbFerHS9+cID30vog2na2LJpJX6l97QFou0dYpipJOjyRBoT4lDnbiTjqgeToVCHrX+qg7nshKbLqvIoowr1RFXYI1iiJ0CDB1dJXdJtqpQpwar5aOtLC1Sxw1XjEjAW8TIcHIsU3i5xWjk9ue3eGodeV/9uqCRsIwpOtq0uziUaCh6Wy12RzgYmM6lR9xsdcjAm0WMw5G179MHjHZ5i6vZLJqqJM4YEHlJbGze2tPcaGFr7TWFYHKtq86DsU7NDepBnx1gOyygTvSU02liFZ3Ksl4vYIdiRqqnUDNKKZAKUKMQPWpGqkGly4UQxWfURZpqYo0fXPXoMN4vNoilJ6wC4XCB5/RJq7BTFHd+CX9p5iczPxXFvxesHi2vwT/WMoK15BF9Iuhq98I3iRX6FUP9p83m+npRqYcbGhqa/P6aphWaAts7B/3zLFrccv1Q7Sg+Zqc9BGGr+lB0EUxXLxXYYDCLagH3v0UU/X3hidb8l4MdAb0IPBZvhNzwnzGDm/v3dXUND94b7fZyxohZMIuNsY2f1egYvR4XrAL0v3BHoTqb23lnd0FHZdwLYwmB3ZlQEu0+S52kaEFRbzQRLUanozPRw1GhJhqNUMkX7cirdeCsw4uc2OucdpIZJ3Y6/ZZzZQM00hH7sX8ZkNC6YTZLJ0voBO1WCqkBxbdo/UlllNVBxdWETOuyMapIoxRtLTz+X5HIaEMxWhOJjYwlmmrtOdeDXa3EFmnp2tI51tU9c3XVpuO1WYdEiO7c2niipqkzsLqlI50knEa3Y93RBmcg0XHvDf0DeMfZvbdpBEYKCBzosR/sSwI9WlDtCbOgPt62ApoUUCgj7mJFADQi/F4wJnmOwXLpYVHEn7AKjE/U8OQTIF/BWqPhVa7ZDrJtBNlWoRAaRgeLGU076qt13A5w6djjIBEHFhzY6hgYaDMZtUacbzBi2P3SiI1t3pbqhoaWtr52LsZS8RZBvH4q3hiOLYm3kulMzc5SEdN/dOHCwZU0VGWe6nMqmeoWmrwEVSyrqKBVZThldgXHFY5FNQDDVVKdbyWbcsWmRFKMezU6XXFVTdLUHjGaQvkqS022pX+wOdsfDvo2Jps3yMFIS8P4RyJB71A4sdrT97fhLkuGGLM+j9ebbYkY3RKLOXmkdLw1bPRWC4LkEy1pd0coVB/qbh6ttTlq7XUjsdHmoGf4bZGuWovVak2s3zsh+asS5Zj2TVKv2GwU7T6t8UfcSlpe/Zwb+92UiBzyXvGyXm9DE52UKNokM53wHDMfMB8yHzUfN583a83mmuX+ydJHi5b8c1Zx0Klsls4iXCNIWU2DynCaSoKcWheznFTSbPLV45cisdVrY9EwbhxbF4uVHpUIQ8SalLd/ry9JOu64jhrtwaul4zH83Gg6m0qs2RCPxRKlScYiG3idpjW1/v4d8Y77DnT3lT5e2qeukYG87XtkGriFHdmLWkmyWpkarVYp9pgV6GtOVC/jGOZl7d31dnv98j8SKrdL68uN8jzy0+V71KK6otFgYKqLQGK0xxjMKNWXKcpbV96neiXRWrzV9hWMa+mGd13DvcYW9uL/IK9Cvlpf1Lq0tTqtjqkxPQ2EvB4xQM0LKYrsWVUNnIUP4RiTpuVvwHPqiiKhpEido7fi/2CNpft4gcGYEXh8n4mDvVA6o8e60PqNG0J69h3VxIjfyWsEnaZWQ3Ns/E4TsQd1Bo1GKJ3SC7rQhk0bQwZdFZVHDj1JNuOXlNqU8ywF8VM2m49XpjglLFGGCPJ4iwr9tbMfZCPQxPkSJYuE6Je18UuMPkqbsPkuo2+kTdiAXFoXrsf/Sl4D5AC5GF06t8tt5/xPg0REZKfpynK52GkxTpnQainLJ2PHbqYinmC6lT4etQEkoNWXnhBAPpyE76/IqXSPkZ3U6jQaPrQRBq8T9HhU0ABDDNmJqXTXMmGV7jKSajU2X7/wIr5Ivq6sOegsWusQGgPcMobTY/EDcRKPe9M4TTmKD4JhMOim4Bpe4ii0pKh4mOJcljKz4itUW6m60N90i8pM0qFKdoyWVRzxRafGZ7d7dXWMLqxjnFq33e7ROVbna3siJmxsGPBuznSW/rRYidTkEmJDjSNsjmdogaoraQoBUTFH0vkevUif+2J0+mhy/h+XCpQEtSw8yzTDOM1oHN1QTDQ0yBwnJ6vaV2k9sZjNVmcw1Dk8q6oCXNEr4wsyPlyH5WJdXVFmRnszmVFaCuzs9Pbi3sVS4LLHD2cVBK/UAssVK5V1t4SsCuJUMCYTUIsp/DKsoQWCFK1mqbxhCevhOLUcz9U8ltTX1dRnW9qBi8lyN/AtLE2sGhvWOntDneFw38D+NUHOyPVO6Ryd0eapyXsfuG7z5useOLOjq+XxgxOPZhLJHfsfH35HOlvA74i7sCXftzmRiQTk4YZ7N4/2eOVYvPvA+uvGJVkqXXJb6np7p24d6pnc8tDDWyZv27it0J5596q/vvn2cLjpTipXx8LL5KsQe3nkRi1naQ5SNEsijosF8ah4UWRFUcs4qfSs1uWJlELzpg5SGqFO5XI2tZTiU0yIwhCmNM9OzJGRSGRtBP+BExO8ll1VerDaX8Vq+TjkkjDODiP3o73P74XfP4ms7kx8Mq5jRfItgwHi9lbom4WchZxJQj40clJj8pxZ+LfT8pDHQ8ldUUQuU7XBVYv0WK+vVvKo2gr9UZY+LNGfWfDRCg1vVCOJstAB4nBQabRafHJ5NhV4KQ21+NQ/XD++ZYv9xrd1jby8qvTTO62CYP3Q5XeuHiPo7tKfB0u/WDVY+skH/kWwki9YhSfe47ZtVrjMs+QGsNMI6j+rPBJmRnavPWEv2lm7vUoGcXpoP6ugn3RNJc83KPFvUbSKX16uUgAF4h/IF+DVbhNUeytbEX2cSZ1FVy1NySYyZBOvI1jy9ae/uCfVvGffZx2hgN8iYUKMof6mh9ePBkNr3x8ZdxGGDxk5ve6GliObPn/DDYQFBmVqEDmjdnLT0cFbGydV4k/QNpD/e0H+GlSHAqeRVmviaN/tlVzVhE3LZLwYn0Gc3mpL2QwqIrXbSM/E6IM3duCpoWI289fb91BxfuxL0xvxyCdW98x/FKenHk2Em1Rp7tmGFH7/Ev4D2KYLRc9Chtz5BKJpIzLSTgjQCQfthJKbL1P0ZZo/rpgWN6/c3w83rsZbgKi/hF2w/RluE0V63xPVgiiLpT+JfrF0CTZKXNyy8DJ+CWTgoH2ook/7HnfgBQd2OBglf9VSpgpxucJUFapN+1BenPCmXnxKjImCDY/CnX+Kq2F7GTpBztoESEFLr6m3hfuOgh2dBjtKoiHFjk7Z7ZYoNXqDX5LG0CFQD9J51PXIHzzVKAjhMyvLB4Blam+yKue/rFQu6FJLYeWXvyxaUmUqurW8SpZ8xCoYNYl92fGHr8+md75vc9t4XGI4LEbXpQZuWdsYG5/tPRB/Doj3bsjJvqI3sVXVqe1Hr1v/3uuzOok1BYysWR9ff9vAyB1rI3WYBeGqY9sDdnUr6LUOtZ9ViuCW8/xFnlzkF3gClsXzNUThhR98XKdbygIq663js7MHl77Jxrf84XA4UvbkVjEqlt4FG/jFd8MGZIzXlo6DpL8JIv86bhfLfQH9ok+DfvWoGgydKhNjXFZmc8K27LM/LSZE+G0UybOiON8G73UsPIutim3UK8gJ2aZW0QKYKY25klrHv6wI3x5cTC4rn6hmkUENL+pd0gHoZUN8s9mbJDreb2RY5j2kBm70q8lMjlX7egDkth/u50LFohPjBrQXkefQfyLSgB5En0GMDYmijjObdVR0tbVeDnPXiA6YNC0EgikI1uVyw2o5E2MVxXHNDrEJnELEadHSxjNcqYRrtcaMDohc3y1XREUEpXfge0UtV/pOaY/Ia2j/AK/xy9C/KuR4mqZwFOFOeUGhFQcFNCuvVFGWAau3/gZ81DlREjA4hgVsBAsmkczByPfRz9yx8DKzDWwlgnYWfSFLq2XAssdyu+UBC2/xeEJ8Kz/A7+Fv5x/gP00LJzDwom9AfkAme+UH5c/Iv5LZIRm3yRBpsSzZ7ZK03J6UhyboIxOFFD2aWqp9CSJjVecGsHnRkamzYFVSVmYbqGtVriYRdHC6qMCT0m/hhGAdhqwW6zBhDautAnXsD595f+ftU+1Yx3HkQ/P74Mw5q8Bq5u8kD+or9TKwQXK/gnPZYtUvja8ZSYOxzUiMcDevHduhu0XDr5x/cpJWyPO1WrNSi1SW0dJRmJUn1GwrelkxsMoYPql0LmbUcvhOUKtg7aDrnh9pVHrDaaE3D4DAe2nPyD3z71bqEV8jL5FnIctpRI1PGrzI4XU4eYq8Qbg7XWXnhc4sL1VWMrTFMpYamMq0qZWvzEEtJrQ2csTrkrd3dG6XXV6vy78j30FbQ2TNpo9/fGJdQzB6aHTs3mioAQ8UZqLN6XRzdKZQmI0mMtCaLZzcdeONe46Pv7ultSOfzbxLeX7hZeIDOeogT2g9iWoUkmCssUDG0OX1YI/HyFQA0wskeRlkQ9pelb1c7r/CB5a+/UqNXpTCh2T83VWDH1qbGGn1ln4EItVaT97cWQx0T6YO4V8NjJRe1nlzJQAd8pRNk27d07K21UmgXz0LwyDLrwOLiaGB06hB4zYojxjZY+4GVh6rPVpLpNp4baF2rPYAHJyvFWprq5VygwyyrsYfUpa9Qi8PAk99cyasVm+UuaxQmZeWC4g2u61M6cmRjr577u3r6Oi7956+DivH8FmLeJvRXf2JjWsJHgNJj94XHcO4zu4YiuOBt2/evXvz25Vt6QOcVryVMPt3zR3b39rR0br/WPfBaKyvSs0/KJaPgs8bUArlHkexlMMhKGW4WMM0rUp5uafUnP5xs9nrxd5FQCqzssuLJZIYKQu+PBRaHqHMcvHrPyBcLa61wi9XRwcze/aF+5LO24HBtEhCNG+26u0h93qK+bxB/0x2vLXO6o/X4P8VyQVMpe9agumSDIPZersctnEEl74DmjqjN/DY07am2Z2JBQyqP/YvfA3/Cmy/HQ0WDVIMsxLmY1JNG39mGca34bZyXvU4Uspvy6vZs0v1xey22dly2bdcqKCV3srSsTeFX8igrcq65OBGE8MSLS8PxIamog3yxJpMQ8/GaCgvS4yGEZ3psC/XWCuncg5fZ8Id7t2caOrzccaYhmerzWuGXO21tkR2IJ4Yaq7V6jljyKwxak3ehK821uATqxuS+VByNOMy0PFaQIcO0GE1ctKC6WIBbhmtUaaNVjxbqdIZCKQx8dsQXH8Fsrx7fi9sPyLSLzig9dlpwJB7wR89qKUoak2oxlRj1LH4TyxmFRFasRU+/6TLZSwjGght6uAilLSWTTuzGC8rGKIef6659bqtrTV26EEiOrRv79AUtL63DWy0bjiBvwthJTJ0QG5t7fsQPYD+VMM43wfjrEGRYtU37HjQfoedhO1ZO7F7IYWgfbFY2MW+0NhAF4iVYyNfBlNl6s9enakiPRCpozxg/xVG0LQC8pdeJTyfNPC/yd9FPs9rtNx8q4bjNOQ5sLr5W/4O96n2ZYeYdhn6EUFTRbG6epDHNJAR3uVSAljTgA0/YMN7bXfYSNiWtQ3ZGJteP+DFD3jxXu8dXhL2Zr1DXsa7LJZNKXE9pQYz2CtBnlP8iOGJoDYWe65O2y61bAIDqXuPnjyd2JpgdH168gIMJC6yp+Nb40TUtpi5J2OTcRhuBIbr0+nIkX8oPfNJ2H+Ljuy2T+KOT+q01fOHHsPtj9Fxq+OkueWDME4f8JXa22twfw0O1jxRQ2p8PpNJGBSw4GKsVhdlK3r9krVV2MrsYlEVhqJiAsNUJt7Uwdjs1dXlAZB3sjyf12t/+DNey7XyPIv1V+BMm6Dhnntep2uBM1dd0FvcU3pGA5fgO/AaTstrSj/HTkpj5irf7/MyeTvYbC1KFi0aE24wtZkGTYyJ52trbcRotF0za6b0VO3mIn2ozA+DgDOtFWb1NjDOnnf1AFZlDZof5m/Iq6Xr0h8pNW3cd3EP9K30d1s+u4V2ZrvSFw/0hSh8r/6Exq64jAu7nqErRCDvUCcNwTXp8v7ypBmkhysL5Fh103adnsMsfnvpUbjZ30ECBOTtnaLYiOkKMWAv0+CwgtUq6uc/pbB0jB5eWIPzjBF8N3jS4fCcwR8tipJ0kT5cP60hsNecodWvqYMHFXUtJV2LC6bUb2VaPD5Gp5EflDjONEiLPkMmaM2xIvMRus7GKHGs4Y1n9SwnGUSOri3NLHyLeYQ8jHhg5ib6De/FqnyeGRxcPzExMoJQVzrd1aU8tWm0NDUZDF6vIFgsdetBO0+aQiG9tw7Xla2JJkLlbwxZWuZlVg/oTqHD5SKGbAPypGzKy7/KTs+saFcmoRfXAdjtqUx5LcSKtrr0ixj1Fr3OpsO17zR7zaVfvRu2ZAurn7U32hlO9Iocs2GvPWKDtlvkmY0HafVxr+gEgVVVm3i27QOiy8TykizxTPaDokeECx0Sy3Ts07P4vvj6RONUY2TooSFcN/TgEA7pmK1PbaXT8vi2rWe3UqnjtzF6Uc/k7+2o5jnT6533FUAN0p8Lhwoiy4lvqOsKFtagV8r6BudU9G23X0TYi6YRuahk2aq+k6q+q8vP7S0tKqE4HVw8/t5b6JsxsuIbexcVzrRVFI5RF/p3sh5sHcha0RgCNB3Q3K55QMNpLKDSk6KoFNgLlKPj8qodZlElrdUpslrDmOtNgvB47Loonckws5qf9mIi0eHPXPf0FiPcCT+p+rhuYQ3xLrwT+JjupCTx6jpN9tpasQu0UOKpLvDr9zB6B205lJqwjrSgZ8gLEC99RYtkxMeMOA58UmLxMRbHIbrRNTcH6R+ISeltjIRUU4EAf1pLRJ1GK2j4642MzaXTa3iODIgcZjTCQUnZAa9KAQf5AeT4ZpRHG87STKpoyQhCQ6JxJnM4QzKJTKKuMRAwKKjQiBspFwFWDr7artTFFft/tFJQUtblqetAYJdUlrMH5OAiSVfWnwd4OnSVONIV6moJI71YeVKwTK0E4/dXt21yRSImszsp55ocpZ8Beslj8V3XESL6RevO9t1xkymbG/ygMdsTXXMFXEDKhWsaDQ5ny0jyOwzDBUWhWto2/Wd33CaKI6m2nCVd2zFhq3UXuqspr9y08DxpIH8AGTehd55FHIx/LfIEPbWMH7lMLq+r6FrjmnYddh1zXXC96NLlEJybds3A8RycueS66tIiuKhyySWXUFxsci6XzR8OS2eWJkpPxSFpP4PfTzG9LC31WQulNKzU4a75OlOVk1BpmW2UsIXUjBr/FJuDhVi4o8FS05iTY4WguXS7GBJrrsv+FNe0bWi/IwNHv4ysKYbkznWx6HhnIFRcR8JAV74cbi79om3PaPz6UYWvpBeexd/AJRRGj56lT48U/QD5yOQ1JUxF07RpxnTYdMw0Z7pgumS6ajKYTEaXRsM4FPWDOT4F6g/Am1ISiqMCGkMH0CF0FB1H59FFdAXp3/r0AjB5VK8IZjEgU0J7UPmCsXJZUqm//DdVJPW5bHzG3Rbq3N7jDw7s7PRlPCJmiLE24UqNtNTWpYbicswlYQbHObZp9d58x57hRk5gJa8BnMCXH2+OrisEeA2rD0jUJgoLzxKRXAWMaEJHlIpgcQL56nxBBhIlJHvlhFyUp+UZ+Zg8J1+Sr8q67B/UF9TTh5UXLsBLuspJeoqe0BShSRusLLviERwBUwBf4itBd2m54ZRqGPQBkbJltJbTXPURDpqU8bjsOgpbNVH5qJT1IclkKzQ1dIQt1nC+YUOTScLvAmvI3LE/3/qT/JQV2j+Pj7j8wUjX2lBiXb5+yDVS+mdRHL5+3er7cE0iiHPlZ4vSgA+v0hogyKJLxQetu57OozbVcYoJ1ON6agLVCiiYlIEsBsUyKJRTsHLWrvRcsPJl7VH6oExeLM5cKIkJ/rzJHOgfjFY5MHSoJ9zQ7zbqfYORu+8rdO9uW+dKYV4SsTZcrM3l6/p92eRIi1My88aoljMajz4CKX1Dw8DtRpFX/xca18LL+DoGgY0XTsoyXcHxpNXptFobHMuzrXgDbgCNnPI66HqTv6o46WVzZbEJjeGVJcFKWmwtry655rutlKHgMSOmD+frqww5s3CzKN4Mct8uitstnikX+U/W7OIZwjI5x7oERORSI3Cml6ERvikxWJ73bicS+KWEsmjbSV7WUx7irZMbmbgbS+64m4y5D7iPu8+7L7qvuBfcgtvd0EoXEkFkddDsqhV/4GQsxiyN7NHKWtbymMDA7Go9IlD+ht4y6EAa2VKuqaz0v1A5RVJSR/zCxPDadY5Ie73cGa0tfcZAGGOwP7xlC2+fbG1e3+mvyWzsSK+NEDEo+rqmO6O9v9h/641vaxxMuVzpwdKHGUOTUTBLB6ajMX/31mzPvsGgHM0AQs107RsK6anepoCbasnvgNvfcBbpYfw9dcjtdSfcx9xz7kvuq24hS4+L7mn3YTh3QTmnXTpFTwjFcoN1u6viSqXr/XTBXhWuWswEpio4nF2q+SpexltXVH7VqEW0YoNo9sac6zZBA36d453bJynDbgFTrRrtK52gVAJG8hOv6+CtoMuxhZfRHLmkzOfHilVezSUN0Wgk+jiL1RpX1rW/f3lNuDJlOruyOMwsm4r/pFo73VCZ72wUCRbF+QXyLfXYSW1Iu9COvg33dSA/ZBpGs9lpmwaPrY87sfMpCEOcuniJWosNf+Ca+drlK5Xo7Oziw+D1weVrAuyiyEq8w6vVgyTuFauHKz36Cq5yGhiMzaItSXTQtysfxcyti70r6xe/Avp1o3zRoUO1e7W4QdumvUPLaO218M8Yt2AL1RfHLdXSVH3RRYvZqVllMSGurqyxXllwLmdtWPo+Q/hGnYk73aMq7OdidZxnOYxL/0azs38f/gdVYfOvYZ2oJJZK39CnIA6Azk7FlUxkpYpWquZTqjpACwvwMfT/vZqE/DsF/tuK+opSS0tDQ60kNWmbqirP28Rw5+MGnoesQvFQxRzLHkrBRhmjWVnP5yiv9wiq7mdVi24ZZYpu0T5pTLQvHVQMdytQpYBoH83mJ3XWqY5QIeoAd7xFbg1VYxDErb2jgEr4lkgzEKRMoDGXzeaczd2B0kdFI558yJMZbCj9DAx780MTg6UvKXxhs+KTCMmo8XGXl9TWqtipVN0efXxl7btCcpacKrjcp8qZTXlEql9159dugB1Ap5b3i86xvm3T1LNy141Mri19A1qPNCYAg8XWxoabdyGVw5IU9MeKInSGhKOdCeIgjUqmawrI6oK0YGh55bhcOL5mTZQSifCva2wt45GeWntNjT29Dhq2mlX1Tnl7Z+cO2enr6L+3MC13/iy+zlv0ebzr4ol1nq56j2ddIrc7GInFIsHduTtHNjU2jSl4vnYhT5z4z8C142j0JPKqDxc1eB3MxQCWlO8+OxA4FLgS4OlmIcAEAnVNZwDDrVbuTWS7cA18V1ijbYk0CmUDUcFa5Y3BNP4XUzAfDedDlk1DwVzYWroPzIGzbCvkxtM1rtZ1mY4Juxjktb8Jj+QD9bnRpltv93VuxHFgB02ZyNCubOcNo9F45Huihlfq93mIUeqY9p1EPqUW3l7jCzOSM+7c5jzg/ITzuJMvxKF1yHnRecW54OQlZ8E5ppw4CicEeo44nUFrU5PyRXwV5VkpIK1kyeXhtqrUL10etZJFl1OIa0PVw9aGXHDVJktDPhzNB0z47Vo+KNonOtPr2pw1LeO5wrSFAwH8JrOx03f7rdHR9np/frSU4TXi9yKJ6Oj+zvadQ5FM07CoztNeB3h1A6H/u11GZUO62lrWZnNoq6uJ0neFOTy6bKa9MgBzKqlMjpZ5w6IDlD1aWWdNU0O8pcq9yu+kTonBcZu32e28Vocf54eym+fB+j/kj9aK4o77eKLVRHgW+hQFjvZu6FMWbVf7ZJfS6rd5sul0ol7kGhs1DSKrdtCbwAkKPi5lYYPNa0vYirZpG2ezeZe+y6FsY7Plb/str1Sh882tlcpyUHWUMitf4kTqZIyyklj92osQLUl3d3Rl+kNOT5fbX+9MFP3BNievBUKu42qS8q2egLfT7wl7M/0Bm+zxVomYJfaadLS22WT2mC05b+D/5uxL4Nuozn3nOzOjXTOStdmWbFm7LdmW5N3yItnxJjuxnc1ZHMcOhqyExCYsAUrclP22Db2P0vUWt6VAF5oUAmXJbXxbdtqG9r3LfW15F0MphUu5MaUspdh555wZrTYELr9kJI2EY805833/b/v/m/wFKuwwlaUqDqmV28zeAkOJ2dhTUR7zm0hjAa/3GeS82uOwC93E+JlL7lMqKXOFz4LXzhKxoGbGMm9BZZaEZcIya+EmLHP4NWuxIGJ6H4GvkCR7woh/yixzgplj5pkFBjsCJ71qaZOWClJSOzIFC3k5ZZxGgPJ8rowOSYKZNFjAlmDF2mLjdkHYrg/qDwjCgT6Hh1cjVCnWe0chjvHfjaJ4I8GDd2zR4a9WLMi+6HGkhb8ybuzF1YoStSiGabjwz/e/Rh1k+4Pq3BEEw5tS1S5jeuntkfbhxEwEUi+sSIvD6eJNnY9iw3vU3xa0EtdA2hbWt9b/hjYRPPYDV/PqIGAnsXSJq47+TlZ8L/wO/04WpvwBjUb2Xwl9sz5JKougz8kbS2MRfE6G2JTKeZfxYlTkTiCFokqnuO3rSKOoVChQqV6PEElXNsAzUrYXmALsU+P43wwyyYTFbCY1WeRXNCh6FKyipETi8/3nhJVk25M21qbVrpTEJplrWpgdy/6lSJ5HyvjkZlWlJ9Jviv4Xq2/RcV/09ftYsVGpRnfj37lap/iir9fHF4RN/D/5e/341y/Hv36ZVgu/PPTKpTpOhVjyNZou/X+XmkxLbZe/cLmcvKa5VxzJ/5VxMrGEpRFjU6dTFJVNSlDaWbNZtvikPyE7bT2WnbfOZK0DSjlNJaeFbXJSWAkvsLyiSae68UtqLUkG//RO/LpRpzp8tVobxa9nScL6hRcw7gHjAn566hR+ukB/v6JzLfAL/PtVYAxj0duUNvi5De6ywXU2uAL/toESuf2dtlMH4LYH8C8tbUy5/CZFGrT8nZpLqEv73BUy2HK6ze0P42hCZ7BYPGqtXV+1uQrfC2FBcaNvlY8XQwoOPae1CwWVhWLhaVbn1vEKvVZIVFz131eRK33Nzocvwl9h8bcl1YLRiPD3COHrTL6HnQn8RGFJRamP4itqJuQB94cFEGS7l050+z8yz91rUaqgkxT2YAfJcv8rtApCSGkx6NXwbXzvKi0FetXSdsFBc9w159ZDNatlGhhvQlMhCHav9wxd2K/i6Ix5iHS91kiLKk+kBci/LFtYmg9rJBwPjZ7srDf5bcjz9Km3w84ys8oqaFVadYlgdkFJTYDkRl3RsbGoR89xwr1uX+yBFr/BxHMqnUar4rSl/rb7WrweTjDouckTh9y+y340yemNek62OXsw/j1LtFlPEvwLTDi8Muj9isDuFYQPb5cwvYi/r5Z+X8+DFXo9/rr4u37tgerqTHqXJnelr2siVW+5Y51+Ezo7ib9dbXbSl3x/8jx9qv+8X5fVfsrvu5H5ACXgVhyLOB6mTV845pCgLTaxme5fsMpzrsSRuyUSAeK9pT1tQ00qVWS1f+MGq69arVCL+MJF+oNr1xaZQ1YVp4I9WqV+2F/eptdbdFphwF/uKtUSYkQe+64b2C+yPPZdMWaY2c7sZe5/mFlHerG2VlVCZYMuKeAHiQW+AdpPEp0fOosybFUorMxWw9ayrfiyu6EL/yWCPzNu9ljh6cJzhSxRWTiOH6xxKzpnBfoY7jrdda6Lneg62LXQxW51F1q7uqyF7q182ySh1tgDk8wAoUrKZXmVFYCmsgRMZGassdDYJ1UDyk1xFqxIn7uCTpDsW9Hzrti6KNyYRdN3Q+36Vpe/e7y5ebzbv9oeXVVe3hV1OKJd5eWrovYva/jFV2S6C6TjNYXi4mZKonSP+H/Fc6J4Do6XRrxWtidDX9LDWrzR0rI6r8nsrS2zOC0ajbnMYinDj5ayxb8qAhVHBeGzlPECPSvLznxDwLbbKVAupfZz18j6F93MEHMR8/YpwoPMdDLb8MJd2OSsdNPOUkNFWUWiYrhiooKvqCCSJg+G160zmdRD5N0rhRcq4dlKuLkSgpVQVAmqStBWXhgWw/EwSpwJw4EwiGFneCj8YpjTMmroFtVONdIyAjACIbtJEdvMCapmRn42LywICuk0ecrP0ge288KwWhDU4Qs7eftmwgnbT8mrczlh85gYsV3fLqlz0T2wjIiJ/2gWxhThuOK8fMuQplJrWJH3BAokgsZKXgk/UeIHVVnlQ/rqMv9FDQpAZlalbtxT0XjLoEw5/k/HIxLzsgDtdaVLSxK/Wnc2Ucd1lLjRySuU3N7dlLjxD/5i1oFdfmCVGWl5D8/xRT0VDWNumXe88xs7ZNaOKy4m9I4XvyHAs4Lwv+luOiXXe2VetTATf5ipIgP5NpYdsp22oQPYjdp0PmpnnOAk4lscZybuVJclvtUsT9Z+rIBGHkeTxM3EFuiX3somBoPrnspmZqKcTNAg/D6z+X9fEgQbJWXSie/jr0Y5pAmXqMCEmA7KDfbXh8k4YsJV/nwJ2LDDf5yFnewN7O3sXSzHGthhFmlZULBGmfS7+GdUf5AoLQ2TGyGxu/oHRrjdCG8Y4T+MUGwEhRFeNcLNxq8Zv2982shdZIRe4yYjKjdCkRFURjCamXJDOdKKZihnhhPDKDk/DJHhieG54flhbmEYzlTDXDUcqYaZaig3D1dXD5vLufoR0t60DZuyesoSk0UKnhLBIC1ZYymROaJWl6JjwhtZkqSjujMZXrFlFDL5IjQrs/bkLRiTLXx2wtHlb/pcXMUiNRLKhjeOBHr+Zb3I6TC47L3m4J46I2tYmtbr4cSge/HePNJRtJDFp7X0irj0d1EEJaozBwqMJWpQKt1aljeabNriSpHVuHnyL/gr7Wo93rGNS9UKT8UvBeFJasl+mKU28WKKcEbJ+LEtk3SZCJPsGuYSZob5PDhPM4covcQ1+Ogi7Is/vWHw9kE0OHgxIZYdGRkfv4D4qj1EJCGhTrS2XncdtmzNxLJ9UVCErCF/qCc0EtoZUohqV9KFur/met2FnnCB2lXkQlr1ni17kEORgBZ/Ar6WAHzsSYwkdiaeT3BiwpkIJ1gtDI0eGEXiKJwZBWz/RGz5mlNGjkvIRo4jZjBt+kKuPYlRYupGE3tcIeUt9oGBW4i9q8vYuwzlXMroUY6n8e1jEmuX9FoixDamqv1Svf/NjLoULzVK5Fs/sgnyRdrYtI0L5Oh3yVJUpMBFSyZp+hJFikDKKqka5iZ/svnqyjLW8c/0oaxy6U+O2mRVZW+Nw1HTW1nRV+98HFvBnwqaiwW/8EW9/ov44WsG4EFfPR6hnM+x3VVkezVfEuvc77f6IsX2sMecbCqO+Kxwt0RnR43mn4jNHB7i8V56w1+M/uhsqCgsrGhwupvKLdZA0+I3VhPzuPoFQSjAkB1+iGPJx1k9qcJp2RvIv3CUZZG0/RDLqR+0ua1aLT6EovpC99KdgoCMUj81mdM5JGtxxJi3E3WqADwb+EcABbze5I8CwN0SAPbqACj2BqA5AH8PwBsBSAZuDjwdYBsD4MVhYhOtplzO3+N4yPGUgz3suNmB9jqgxTHgQJUO0DvgXQc86fizAyUdEHTEHMjhdr8Wge9HHo48HWGvitwSQQORfRFUGWmNIH0E/hx5L4LuiUAs0h9BoQhEguGmeBMiulbHeTYcjAdRExH2a2LBQGirIFfeSm4Rpv9JHVbyi5QQ5pjEgDs+FSIqmNxKNNNmieJqBQNF9oqthjKN/kGv/wN+WOrR6jTB5t5yHtgitc7R0hgxlu3u0+CfAHzb1ma7kg9rPy8gIj1JJhc+PMoOdB5uKt+yeb2L03FOrbZwVf+gd/RrnSqlk9XwsZnbfrxbqUQMy+zHa+OnHK0BJspsvN/ptESJJSimjs+vC1viFsQUw2wxTBSfKJ4rXijmSFsqSujAUoydhYUFVf4lkjQcZD2p1PeXvrfvo3FGBj2wfpll9Z8zhM4NKULn3+IbQCFoPk9Jtz48+j7ZzEgg1M2v/ZkggEW8naHmRbJ7X2SyOBf/yASZGJgTV4IG/qqBP2rgcQ08qIHDGtirgQENVGnaNEjUwFsaeFkDj2ngAQ3cpYEWzYAGVWlAg4NTF7ztgldc8LgLHnTBTS447IK9LljtgipXmwuJLnjZ9VcXeswFD7jgLhe0uAZcqMoFLru9vJnAhChckOjWWYH7wAp/sQL7Kys8aoUf4RNfsMJhK+y3Aj9ghbgVvFbQWkHxmvV9K3rGCg9b4R4rXEHPW6UC4Q65yY8Ir6bIlOW/49O0l7Y24yrT6q21Y3knp4m3XMalLIu2pbmU88co4e+sEim4ot4N4zUyjXLjRZv6im1dGy5oMHAFiFWsmt7UqAJdlQ5uyfJ66DlHkdakjG7uqyf43sUrOFMsuSkc2bqm3UwolLVs0dqLLm/X8WhxOptbUsGEzu3DOJ10TE8wlzO3MF9l7oINp5iv4+v6HezkME67TbgGRPaaOn3ympguec3PqLfbj4+XMTcQvbdQyEY7kbUcBjjIRngHiWm5v2BysvNRqjJJJL1qY9rb7Le13Ma2jt4G3G3m27y3sVqtC7ovdB1yXedi512AIq6Ea8417+IqXKDCC/zQuV8nduuSzGWgZ2zQOk5k4eAO23EbKrPBXAHMF0AZPvaDsx/m+kHsd/aH+4/1c1oxFo4dibFt4diB2OnYmRgnncBPwrF47FiM/c5trstsBf2xWH+B7TLXbd9R1ewhPhDHJkwNXJSN+bM94JQs40tehegOSUlESIBJYmPdPpYKCA1vhkLjKRZRSKuBZUX1NY3LyC0bGj610htaibPP4suNMtk8MdPML2GxoBk1aVvk1WufvPA5sqXuxbG6v7O2xNs6GAoOtXpLajp83Z87o+YW36G0mN+jMnE2Sqz4N5kWc5TQYsI/eLU1h/VvATvA0tKGiqIi6bHwGnGJocEnI/6z+F9E9vQNEQaQgncqFEgrqHiHQgHNyOAIFJcE7XrBHnQUB+wGtoHVLtXxSnewNuhQiQHCn1km8WdG0/pysE1ApOr8Jt3kP/mdwSYoFaLNYLCJSqVo+65KUYQDVfuoUlGsUAlFNOewn2oEuJkmonuN0dr195cZDKsI8doOl+uiixSPUoZVkoZoqhN3nN5xZgfLYCCFMNDCxyESa0JYGBJOC+yCNNCJTtTN1S3UsTuEujphB1u47We0NX+C6g8U5lCijlFSX4k0OU3mS7JCebahtj5VbCD7BEOhWplVm0udzac4NeWzbJMKmAtDpyzu0z9GOuJj+6vD+8faO6KvXJrYvr+qtLs7ES3Fzyqr9o/Hl54pW5esrU0ShtP+2tr+db9uWL3WUbJ2oL5+YG2JY91Aw5slq4hgeyfUZ+zKt82dtdFOv6GgvKM62mn+7tILtQmvXqEv9NW4a+JeQe9NoBtUhUGXK1ioSj0u9roC2FJaA66ycjKyWA6P86ovfFHiluCYmiyN4tXMBTCZ6BRb4B8t8K8tv2pB7I9b4FgLtLQMtOxrubqFq2yBD1rgLy3wLNUnJxrm6KoWuLgFuL4WaJAVyrcQs3XZDkmh/Mnwn8PoyvBNYbQnDMs0yu8O/zT8ZJhtDifDKBiGcLY2+VPd7OHum7vR3m4g2uQD3WxKnfzJbtjdfVM3ylInH4oPoaEhqmvTxa+kTX5wBzDtQMTH0VQ7DLXDCR5m+Xl+gWcneKKcvMBz/Tvaeb59Rz8nbiRmi4oZ5amOE5JoAhnSeuNp95T2V3lK4+NZTmycurDGLMNE4Hpj1vYiW8t0PqVxZsWMxbMpifGU5HhvSmI8JTm+7RMojd+WbWUCssh4SBYdL5dFxktk0XF0z/nFxhdfp/D6LbqPX5F0owjvsoFM5eKofQJuSVzzchR+Ef3fUfS9KNwehRujsDkK/VGojII+WhJFZ6Pwmyj8PAp3RuHLUbghCsEo2MmbEG1q+k3PSz3o5z1wZw98uQdu7IHNPZDsgVAPOHpA3wNne+A3PYA/cFvPnT3o+h4I9oC9B3Q9oOV6EptIVDmOI0ifFEE6E3AkAUwCHOI4dE+MAzNuGC8bT4xzJkaYoLHfgsDTvBcNBycyOS9RADntxSbGSSw4nuDsmjZYagPu9TZ4pg3Yf22DH7bB4bab29C+NvC39bQh1AaLbcCfJe882oYUN+OPhdpa8LO2NaewVSvLiiDHJVmKlMI9gU90qopszvFUFCnJm0ynBU3G5WxaNrrKgKuss3IX/vkETtjz6VnYbDXLQNjbmYDxOTmdttSoIRdM8xjCYZlWaekc2lKlQMiIlJrayZEuc/nXP2PgjIhVJg8MhlWspopXwc1Z8OyGjBLKxftSSiiP7CRoeid6SqHl9YUaV0vYrUYa3s3zSBdq7nR17w7yGi8Rv6hrXxPRA69cSkE3j0JB+XbWyzoYLqae6WB2nSYzvthV1eNjmNBgJgyzzhPOOee8c8HJO50lJbQcbFNSHxUmSVQhrMSv2HiT3x8nmhihUNNyTYyxXDFLn3VFDaC0MnRjrmTGMgp5ZEKiZ+PYjjBV/3Ho9UtvUbHouwYNbLcUTP9Wr4fHpaffF1iVnhB3rKgV/S7UyNIZv8PvLD6eUspgmfF0fBxgapnmlOKbh/R381QCY0IWoifC9BUREm5VSOFWWmnqk+jJZysuoxZ7bDTROdpYWNg42pkYjdl7TeWJ6kjcbxD9iUh1otwEUclswZeapre1xMamm1ou3dbUNHppS/X2gXB4YHt15diaaHTN2JIgx2I41hqRvwuJJ1f9REclS10qK0hDS3usnNU46wUiOCApnXiNXmNOACkR8RI3MEUqe9mx40cpSadEOZb+toJ29M91OlgbLk2Fi+jvK6pGU7+999wNaR3sXmYtc9v92IKtlVjry6lo9Br8bVYzpaUtNG0vWSiumUKseQlhHRPQRMqK0b17jIFzDBxsmWlB8RaobgG1EGFaWpiIoOa9nSTjWUc1m/PEWSWPSJP4aYROg2nTR1sTbiVsbbSuWLGhwTaVBX4gE2N75BgbmrMdVpWGX2JTOodv8prFIxrhbUEDOmoqbiGm4t4fUVNxwF/8VQERLuzXJS7sf39X4al4TMB4kxZfJm8nduR2yi2d3icJ5iZJ8dZDUg74JiAp5+JIY6JxovFg40zjbOOJxrnG+caFRk1jI/4aZEeFdbMeCHviHjRkghMmOGCCBROETXHTkOmI6ZiJP6KD4zrwmHQ6k2eFBIV8cfPNRU6iwp8vnZwX1cjiybLYGLYzaW2YrxKl5A8pG//jNOzokcKORUFpveIPuwRWwRrqLzt8ZWpP/h/kCj5J4oJ7stQ/fkZOPGhDVhurd+k5nZGQRqZqE/+GjabrPlF0StwbFzAhUpGgbQeyMESWvLzNKnAZffm0qjyfljz+moZHhVTYGFiFWqtTfDtTgED7FXodYZYnIsfv8Rr0KJVTtK+f3LdrzJPB0cUjOw/u3pzSlGfl+ijHFDGdzGboS6jBC9w7XmC9RKwqGkj+3AsPeOEuL1zlhYu9wHsLHCV93mJ7UvTCW1542QuPpT7hDYWaH6IiW/jh1URlefKPzcD9WzPwJ5rhO81wuBkUe5phoBlam6GqGYRmeAt/4E/NwDaTf02wJH/SDN/Fn2+ulTWxSnVhXVyHTuhA1MGMDo6tBrZWt5phVutqucT6R6hy5kSiQROBpQj8MvKXCHooAvdG4KYIJCN7IocjbHmkKYIUEXg/Am9GgP9VBB6OwJ0RUEQSkjbauARU03mW9O09TpSXpyVJLEkPS8Ye4ynlrFAa98pCWUQlaxzDXB9Zr2WCWJaUINbH4gfrytKn8CS+US/NEsmaUSqUCKNNZUH72h31Mniov2BDt7Xye5cYOBGDh1UH19fwSFulg3INv/i7VLnWxmuiasUvM5JZv1So0c9URpWoLWuvr9DJmEFf2dTp6bu8jFMTzFDQklxXISAeffglRaDiSUF4IqXNGcrxi6PMl09nPCMOh2OkKDtTd2vdLA5hn6vj6+oo7Gxr6+kZIGvcvA7fIGJYZLUiD3pxHSQOrANxXXgdOo4fO8Od8U72eOfpzjOdZzvPdWLPuq6zcx0vcjkONhWjpAtQy2oHn8brsjSxQuoDaV1HjE9SAhPtCK8U6vcmNtfVSupRtZFNnYEee7jd7W0l6lFtPnd72A4uydAc49Uk899xax/N/Jf19yYsZB1L1m4cspesWb8WuQPddc7S+u5AqLfW7qjpDTojLmOBK1JaEvGYzJ7I4n7ZBMH/Ap5zC6AR+aXnaeExIItJSAl+AIVKTfoeDpzbwX6WrgmZExpldkHXaWYIrwdLC4YCDj3a79+5bh0106WxCRaGBFjYCUM7YSEGx2PACjtjsZ0Cy7k2YxSX+DFXDe9Uw6vV8GQ17K6GZDXEqkFbHapGf6p+pxo9UQ0/pWerKypc70Tg1QgEIhAptzXZkNoG79ngVRvY/Nf74XI/qP3wdz/8lx8e9T/rRz/ywxX+G/2o3N/kR/itD6Tzb/hZ/M4X/NDk7/OjCj/4OQe844BXSQkBdjsg6YCYA0IO0DngT453HOgJB/yUnna4JMSZDfCnc5Os09PTJELFwQAFMdnFAWwB0sIXGfVvaROZUp7FmFImW1kDI7/iblWAnFxL+ans7abIasQ4gN26SRYse5M8oi+6BqtKepN9pXpOw4reLWNb/b3f3CiwGk73jaVRPatfGsLY9leBoNa0+AipPb9FJc52S5vvJnFRFBfRXZKC2dKbkoTZ0petFSaloNdyoHdpgBNNFm0Rvrs1ZSIqWRtRafQuncnhQldrxXeI1Bk+LE0K8J8YMrhdQokolggpHeT9tIZN6pibmd2wKXE5xOCPsbdj6PEYPBiDu2NwJRVEHIhBawyqYyDG4K0YvByDx2LwAFVN7I9BSwyqYhDr6MCb9OWhvw6hx4bgrqEHh9CeIWgZGhhCVUMgDsFLQ28NoZNDjw2hu4agn7wFlUPADSXHSUptF1VomjKfS8KxJJzYBZFdM7tO7Jrbxc3uWtiFhnbBAfMRMzprBqKyib5thhkzDJmBTe4ym3clWQUOmD/oIWLYT/fAv/bAj3qAu64HDvfA/h4Y6AFFDyzSkPpXPcDf2XOyBylu6YGeERKpBom8qhypSoFqxldMpeJU6awkuDUlQcXx3G2ZFZtmlQMw5BE4OTPHYePFWarZbNslhaXn8Sr5clK60pqO7u4SR3d3R00ped5VUtLdk6gpTTasWWt3rB1oaBhY67CvXdPwzCd2M9kVBHVtoJikSIsDtW5Xrb/YQJ7761yuyiK1uqjS7Q4VqtWFITd66ZN6nqVNWYUGNq3vacexapyZOMXEqWVrwZaNKSuL0D7lclK+ns1kVWekHEUZhrMIRwv4bdaCbeCF92k0llypVKJSOC35Efne/5jWm4/Uv8wUy/4rg99fStXIlsteLn2Ab92fYNR+FUXt7QS1X38dRe2P+ouXGGzxm7OkLp/EjvvxaYLWp6UaWrWsC+RnWpkPEm1/N8GjBHYfMx03sV0maDMBHzABi/+8aYKnTHDSBHeb4GYTXGmCSROsNgHXaAKvCUzeWnIBp1veU8E9qodU6GYV7FVdpUItqgEV0qkqVehV1bsq9FPVkyqUVO1RoaAqpkIqQXjNAd93POx42sFe5bjFgfY5oNWx2oH0jioH+rPjPQfaIxV/+x2swypFmKR1zttitbZ42fIw8erlOYVcmkv8yDJuKsk4Np662yhN/seXbZkVYzC46BMUcOFfsqMu9KtPUsH98Gu52kPUdm7C2HsVXqtSpobpw176Cx1aQlCMfbYVH9fQTkGeTDQlVqkRapXCJhYHt+E18TVoiIez/DkeMTwcJ49H1HBODUda4WDrTCsKt8ZbkWkNr25tVfNrTLx9FQlBSMOOPT+EnRqbklp3MnKcaUHOek/u/Ifcg2+EfPC0MmQ1K2vrPVLc/5JrR6xmJO7zxUdq2va5/g/JAzzlCLe5Pa1VxUWVbV53W9gBI/gu0KZi2D/xmqUF488e0h4Wni+vcsdH6hs3t5fV19wgCIs3wiXBjpDVGuoIElbroqrE4umcGPaCmuDdXkbWbN5P9cMtTDezhdlx36pVbaSYGOjqcjxK9c4GyMyQcYhqYTEBOB04EzgXYE94F7wo4DUavQGWryfphTA2EBvJouS0b8pRQqpah8F/XhmlYaW+svq6FfrKqPyfi80vs+iWV1GuzLSeXf8waT2DRb1+yUw9/9v42Qdw06n8uopxWcnkbxl7+tmS4ElZM/B2ohcofHbpd3nVEykHdpCtoriSXMtrT8sdmDZ8rKLRra8xSlF9veh2iwS7D3Wy56pgAv/xnfDN+VgmGomiMnJIiDAhQmeVLyqKUV9VJ887SOkh6wpn98eOSUCN3POpLerLg/RUXXcFtcnaek+ONlkGly2raFWlCgipgsLSG6yC+3fpjj+n1597I3TfrQaFyCkUd5wwKUqXfqPTQU/E/VSqzpCqOwTkskFILiOgJMZMd+Cd+9+CcJ3Oozu84xutSr1LpUGdD+wp0Xt07sUL5cpCqVxpIPZ8+7kpNoavdy1zEfOT0xRlRIguMQ7Y8TW/3+hz9pK56yGrAIIwRKtPQ/FEESSKhosmiuaLOLHIWYQY47ARDRsnjPNp6XAnGBIUUpnEOCSOxyEePxZHB+LH4yhSZHQOxeNDTmNRRKHacYpOPedp+GbVsKVCNq0LEYG+7AX6mAVJNy7kLgh86kK1FSnYrPV53dS25fCgqBQ5Xvm9HxrxCv0Wr1B3xAMlam5JTUvNt9KcT4jmfOblUvMBWmr+M69Gd+ps2luwra4VhK14oS6tWjvQ48JLpVaxXXddQJfqw5NEdHGApH6aSS7IK+WCBtKii9TuuGRfbCHohLmuQ8OM0ptFR/s27efeJ+m0hO2gdcY6az1hnbPOWxesSqu1qSlYWkrLeeVBcgehcG28dqj2QC1HBOYQaXsaCrKdtebhYHDYXNvJL0+cSbGLlLqgibOm5ZmzjNtLd8PlyCjWNNSm0I4RP29nmXSeCklFOexN08kpFmV7xc8ZQIHEVbNrSwbXrnGQU6aaxhYHjX/xenmGhwcWlzQ8XCGns5Q6Ff6Z5UZerSc5Dbw6X1WqpLzb0mHJZ3aDldV4dEhbwGciXsD7Bf/wpf8GDFA1yE+TXhUjmzb4FBpgwegb2bTeI+UpWKnfFn1I9HeYJPMD7G1JeQmRWRVGzyTwsY+0LCa2+kV0AKFVcwhE8ucsxryMHtoY/a36eT3L6A16pBX7nH1oYLhvrg8Z+hb6ENOX6EOFjB+aZ/wn/At+NoEfUJk/4kdI3+f39+kRZ646hdeomPIYTuaWVlP933IFa1pWik2rxWY5iOXOgzz9ZB2y6G/6JSV2Ee/o9YsfULeB75mlAow33xcWZz+uCxb5B7BbKBVKgq9iN+HEbiKpdS1txj73V4LwFL3E383TPj4g264QM4ZDs32gJHn6XR16itIL8XEvDhjbMVSdxEeGoPeTvR5PLxUN/Eojozaoy9QJ9bCazzydUM+ob1XPqufUz6nn1bqEMCPcKrAGoYw+IUKzigN7wbAXZvfO7UXHyNOyvYjxG/xl/ln/c35eJFOIC3gzMAbmOYY1zPcC/iP2gl1sdDaON7KJ440Qbow3HmtkDzSCWtjrZ3obG3sZ/15BrSzZcorCgAmmJM8Ypq3hNJWjHRuTBzoMb2aBqo8vDVjyLKXU1fppVWnTOQaM1TyPZGIOL405HpduUqKKvg+bQxU1h1+i5jBIzeFL+eZw8bBG+Jug6Xr8cUjSkORCEpLc8S0Sklx6BN+eTYJwsR2HJnXnMYnoqmtJnHJtyy7i1w7KdUY79mxTp7DtIvlCP6mkHXTNuGZdJ2jX1oJL6XI5nbQ65a6g5cVjFbBQAccrIFFxsGKmgg2LFRVimOU1BQWah2DiviJCHTqeX26ktbdUCQH7pdrcgmI2HQUj1xypRZRqklIl7npZZVp+WIpohI1f7DGyPGuI/3BLlZuU4G6Di0maThDg+aVhQWB7scN/BVsig4EzOATOaGJRIAgv4MtWkcqf3IBt0lsYT3mYNmY9MywxRgvl5VQCvDgygcPWCMyQP/MRJER6vd7eiMBxgz+jkiYTtEDL5WsiT09JcWtWxsqSylg1preLtJ/Yj8xVcyui+nvx5nlEzlD1kMcxijq/So5/WJ6jhkhe6hn9QMpFPSKloh7Xit8kKSZ8WLwmPyv9vZxUM75te2WbEsUe9WLmhw8zm7DVGFtX10164H96LHFHAiUSZNLn/r7JSdOjVLabMCn1aFXd0N33Yh9Qw63Frrd72A6ifdx+xs6K9hftyCRqnVqUWNDCcS3EtUSTnT2gPa5FY312rdbeN8axtKOPVL/Y/NaYbANe0JzVvCfP7lDhjU95K2dC2LxWmPzhiOzMdeyToZylM4W9pkhtrVXFsiak54ubGmpMZKRHiwpYBR+fGu+1SEM9OkjUlYJOMhyfO99N/l73gNnvtiuRjvdgP60t85eboyMYmuPPalFhx5oNIVmI/SIBnsb3QaN0H4TSdUYnXtt1JLLw0cUjV9vINOElLIzUJGomag7WzNTM1pyomauZr1mo0dTUdJIbJZgM2+N2dNoIR4xAK9bhZDyJ5pIQTwJ9ajcmk0b7ikVGOrcyJq3WcpzEfmThgI4GmKRaARGhzisRpAqNr3xkpWB0gNQJ7pTqA67B9RvKnetHBovSxQHPppHBdEX8YM36VperdX1N/YYWp7NlQ11FO+GiaqtYs8UWbF/6A6kM6FiFVqMiDEiZmgBCKo08C0lytYgUZphGbGt2MYdPk/QCdoUK6pO3kGrMGsZwq2HewIoiDlfOCC8KXPyYcJz0QIJICuVHBDiw5sias2vY2TVwZA0YhDVrBANbTAcc47RGni/STnMM0i2ShjR5wMSXdYFJbxib13oI5twEaH71JqsDkV23tLHmktHW1tFLamovGW1p2ba/1rO+LxLpW+9xr++LRvvWg/UT5z6hL4NqthjLu2trV1UYzTioi6wKmsGrs1e6XJXEPtBH3eIG98ppT7c7N+1J+xhS84wdzACzg3n8NBOl0z+b8XGCaOUkrIn24faJ9pn2W9tn2+fan2tXtbfHYsTWPegdHMRwisba6wS8WMwEHPcC4zV457yslsFwCcNROrJIJhPnBMX5xhVDE17St+WdCPH2DcTQ9XzEuCI1cukx1ZQ2Zc6MzkekSalY+/I+H8pvgW8ZIsd5vtFE0/LRxDak4XwHrz5cRbt/NmBA+zDp/ons2bc7rFajpa9IA4ld5x1IRKJOCWqDTkFbgzi5NehtUYOjC62oRpx66fbsacSn6dZ4gtxbKftVT2f5xpn9zGkcX+ygs1rr8XGUCrT7SQnupCMScVBOF+sEc5CZYTLUGCqGiUZFafyY2QMTew7umdkzu+fEnrk983sW9qgSoxOjaH50YRR9bhQmRg+O0gAj4Z/wH/TP+BVx6xErOm6FCSuJKdk9o36H1erwj+7hG9uJ1WvMixCnpP6VKalLeOzNnPyfr2GZWbNaiZJzfnd5O5st8E5I2DNEgnkDxzmv0L/QINE7vG69D1u7YRomWjv6+ssqVkXsrthQuHo45rJHVpU7+/t77pR7h/59Q0dZY7nNVt5Y1rHhOnHxL7Tv2yx+QVx6nzR+g1r8LKvxa1mFToPjQxwppkNFgL2cPdTs8rWFbIWhVp+7KWjndiOVWrv0fqq++ufaBqG4vKgoYBebQKNSuBQqvecgXmeFSnCRGRUaQ55juvGKfuUU7b52Mp1kcJzjCgnTzkkLz1tGaC9un+iEVaedZ5wo7DzrPOdkRSd5xRoThcOF6NZCYCwGy3MW1sb0QfJEH5T1RfrmcSzJOQstfX2WQicXGSYBI+1pygsYU/NyU9PyxFw60JA0Yj9qnPUTo4+V40lWxPDibbgla/L1cz+laOMe2r5vpWjjHRltbKJo4wMcRFyfF1rCP/PKCzOG9UJPsCdYojQ0ZoGKJDnRTEDF0n9kR5kSXug9d5DGDybKhLmR+cxp2qPIEK5N7N5aoP0BTSDgdA6TlYh0igzoGQ8UntGAqBnSHNGwJUynoRP1Mp0LnWihE4Y6gfFoOjs1HoYrSpJAoqqqKBVIpMvBmQA91VgvX/GsjmZyc/DLQrnMHaKUKfAk9IBWvMyg9yZjXm9LEoP9JrenqRe+mRt8/NXirXG0reqJOWq8lvvwxdXIF3dJgQH2q8VNm1pbNjXb7c2bWltHmop/+xeMtEAQ/uMZHJm8JAhvBtpDttHVa8YKK+NLv8NXd0EQ3khj7Ea5LkH80ib4XKLh9TD8IQz3hJ8Ko6+FIez1JEfDsDoMLJmUD4fZP4TfCKOn6ex8MrwljBD+UNxOwLeFcFgmyvWveOAJz/Me9FUP3OyBUc8+D1rtAc5TXJK0e8DjtSf/4gHWQ7qA7ixM/psH+FkP3OaBGzyg0HtKPMgTDL7aBP/RBF9tgpubYF8TjDXB6iaobgLO3gS6JvhLE7DPNcHPm/D/2wS3N4FC01TchJqiGs1AIj4cn4iz4xYQLU7LixZWK+qhbUh/h/6M/kU996IeEnoQ9U6S14lC2/EonI2ei6JwNB5FMwMQHogPoLhFHx0YiOotcZ5bR9IAXfjW5PKKKan+E3mWlXpJY63Utky7h8azm5ClzqMQ/jMltw/JRWGp/otPheRy1so5VPoYkMIEczpMyEQJUsP8ikEcmpfs6S/1+l/iv7PIpgs2xN08snIqdXFjfdjY83m5Ob5hS9wFpD3+TF5xBk3+Cw5vcbD7js6juxz//czEWv9AV1MBq+HLeJYXIq2dZbdtkxviXRdcfmOPgf3wW9llGponXS3nSUn/UBuzJtU9RKaHW2l3bYnUXXu8FSZIsUvusW3l+VaRXd4FRP1a+s78FF0/mYQoKj9/160rG04s772t2tZfXd2/rSq0bSASGdi2pM8vAPLMWnkG3MQkmS0YMRxm/ih5lFoS1N/X1dX+MzrhuZ+2NlSQ5usZz62U9fY5D+/xSImRByonJ6emaOb/AlasdeKNxR4vfrEYncGHs8VsohicxSAWO4vRgV0g7nLuGt91YNcdu87senHX2V0qcuKOXcfxCwxxKqErXnms8nQlK7IQZuMsqi3eVcmylbuKa/kr9Nu3X0Fw4VqSL1021j01LW35aVKcnU4byEzfZk2YrkjjsoSECSMMD9mZFAPKE225KJE2cdbW1FDNdovNzObnMFa4QbIbxN/AwPAXcs6ijTzO2itD1Y5mjRAaSPZXGFkeKdTD3xqnCJLT69/DcNkRrgwVYeAwTNMb3ybH2yXre7VeD5dIT8elXMY3pVwGcpAWLDgsagGptCpWKFErkcGIIBCEJhlOHiINW9jraZZu1orXkswHPsAdr+LNoRKE5/FnlrCFRlbSc46YsHxvVDKdzI2naNa0lOyR+zu8KiIbdh/LFpClb9X+QwVqFSyp4FHVGypUoUqqEK+Ct1XA/lAFin0qUHVoZ0shXBovRcc7YEELpR1abUcpW11P7qDq3NFpQkQylmp4JPwNlLtBRobLR3Ny8hHKlEUqWPnmamfVqsKGuhpLzcw6XsMWcoibvd/DYfjwG50AfXUOIdBrq6urs/Hsvdk32Q14kQrC9c2O+KXNLMs5eS079dq1AiFd8FbP7Ctrb6wSOQ239JtltXY+XYuppffaLuYy5pcdAobY7cwUrcpMkp5xjCWkKgBJKvl43meQULr2oHZGO6s9oZ3TzmsXtCqtVqEgXN2JjU5mCiamDk7NTM1OnZiam5qfWphSJSYnJtHE5MHJmcn5yYVJviwcCSfCE+GD4ZmwYqLvYB+KO4840XEnTDgPOmec7NRkuM/ndPr6wpNTivpWshz1OVBdxuorQ/UMQZDc6ZNXyclH7SuvyqfA7T6Cyd39vZ32ZVUea9uqbmc2fP9/OYObL54fvMMeGZYr1RoeA/llBZ88FL/4al6V6OMRPMGOW7HdJbGam2ln1jHbmHtOY19OsEoxbbgYxMG1FgOzhsptZI03RQlMJwyHw5YJi0IUtWEtelEL85WA7aUJh+xMdCY6Gz0RnYvORxeiymYm65Vihj6w5IAsvLYyGq3U8hbeuYlAiHYgYX4ehJAIgcakGWBjNsxkJOsmsNkeLdOT8TGBd362JDPPRHJUJxQV8bVVkY0Jny+xMRIc7ggpTpBYK4sG6Lgca7/pCJMkFGnZaPW4WsOOR7FtPCJowCM8EeyrLXG1rKupXx9zFtckqzFkX4ouDawYaX890FphsZS3BXytIZst2Lq0WgqsmVRfF/pAzon35GbEbZGEAKTcgxIkJ75AcuJChGs7BRdmp8JTEzefMg++chPXv2Cn8O+y9whlMt73k+PZ5T1c6H7JKfxFcgrvacVfEzOPDx+ewgFTW1b/1i8Uaqlvq1fOHxAt4C0SU1pproUv0/5dBW+o4FcqaFSBH9tzLbXlxJBrS7U5VlwazpE5eNK2+39oudHIJ7fXD0m3+6ez1B8eZaiNrsZxR5uMA5uZHcwVzLunaf5XpLEdz2wl9aHEhuENExtmNty6YXbD3IbnNqg2bCD5/pNjY+3tqyRygAD+3NWu0tJ9CXFYnBBnxFvFWXFOVJZR9CjyTv4Yj0OAfmf/sf4X+7mWc/1wrB/C/fH+I2TWX3SdcyHGVeZKuNiEC+L7hvYd2XdsH3dg3/F9iEz7o3hsKHYkdizGHadcAKzI97v2xWL7XP28qCicJrf2hXglCpd3TMhMb3K5INVxdZ5WdZNxObphc7PQtIiTn4BuTLexf3Q1BzW72zZEiV6Bu3VdpHpd3He3tIZP6fWu4soWlzsWLNzU62qpLH6QVzl7VrXQinvJ8IZBu2dkZE2xlLxO3LFGqYDfaPjF+VSpx4AjhE5/Z7TEUdPpD3ZFiorDXUuHUBmOGeoF4QDhQJksrXYaDGVVpc1dJlf1Uq1a8e2cdnaauualxLbWwn9PoT6Dowe8ZQ6navoxuY7oZhowQtpwmiZLrHROScHUkNhBR7sLyxQQVsQVqEwHVoVOp7CyieaysgQZUESoedmA4pQ8rGfIMNcvM7syk1Ceac0ZS/wyRohTnDc2EKxa3VRW1ry6KjQQ87BT+PT7Bd5GX6DeJRhc9T5fo7cAvi8hys04RP9t965ud2DNocHBS9f43D17+6AZ29IfV2/uCVX2bq6s3NJXVdm7dakgNZuImA7Zfvjxl/YnzmhM8KEJuKdM8IgJfmQC9gsmuMoE+02QNEGLCSpMwJAez8LkWRP80gS3mOAKE/SYgIgve5UqeE8FT6ngYRX8QAXXqD6vQpeogBvARsfrSFZiTKmqLEr+TQV/UsETKrhJBXtUh1WoStWW6gB9xgGPOuBHDrjW8UUH4lJNoKyj0p501BUlX3W860BPOoBQBaEUUVCbA6odwOV0hVq91pyWUMm0pfumx+jgzXjuXG+IEPrIAfW0MXVyKj03TAaHP2WPKFz5STpDZbj6qXpCifVjmbZ0XXMzczH8MNHXXVeR/M9uuLf7V92IvaMbPt8Ne7phtBvC3UPdyN4N+m54oRueJh+Bb3TDLfT9Td0w0A3+bsAfUHRD98iFxHXs304GsZ5ofr4Z3d0Mm5t3N6NkMxQ3B5uRthn+0gz/3gx3NT/RjG5s/kozKmquaEYaMpSVSLwyCIqbBr86eM8gu2cQ+ge3DiL7YGgQ6QbhzUF4fhDuHnxyEFUMgmaweBBpB/tGR7OKrldqmRHDSNlIYmR4hM88nRiZGbl1ZHZkbuS5kfkRnWjoi/Ql+limz4CxMZmNh+SQfdx+jNRlnfazdnbIfocd4dM2UTukHdeSoizfclwLYa1UpuUOaGFku1Sl3T7Cf1SZNot3TM7jyQwZxtrtmY77cbKPcrryxzN8UTmd+SQ/8z+v65rz67q5+y6d5fmUdd02ZDTWtCbKFKiA1SpK47FaU9mufqWaL1Lp2zc3Fqs4vE9/jDfpr/X6X3+Cii471N/q6WquxDiccysA6YJ1sdLWXREeFE6tOrB+dGdMpWKXKoU/YoP+A7mgS3RTJbtcxySYAz9hggTIRP3so6nOxUS1sdkNITe4HTTLtlAE4aJ4ETprPGdEBxzHHShaZHQ4jEVRrr1RpWonhlqvb1xmqOmIKG0Qp37UQGaRl3UdpgnEPbn0gvR0g9R2mMXv9ixS8nKkf1qvP3138i290spz/Kr9wxEF0pnf1uFIRVPlgyulD6Gpwirb7+Wh8TU6j+4HL82qNU6Fjg3uuuyzXUWizssr/R++kbLWJAZZn+b/68Wx537m96eo56pm2jDyc3q9FMk4mCRhqt3U2lK/dev69SaTej+5nfcI4Wo44DjmQGcdkHCA6HA6wg4MaOrP1CP9GTWE1cfViKHtUizl75tIV/74XMqGieySYLVjUz2pANZvclQr1th37FhD7qPdK5P4pQkXUvnODHGfTFaKn56vIAg1DY0EqpAWUE8GhKZ7dRsVbtqAjt/5uJR6pmgIbZmQ5Rk5ZFmcat3iU5gLC9UmtaL0HzodFETcisJ7v0XaeJX8d9ZpLarI1gY9CuQ1+NyHMf7XBY1UKizKCmBewgHMjzlSWkKBiIM0hPo+/1in3M17gChIu3W6l/G9UC4Ij9yLN8UjGPP0SuQMtIZEen7eYRqZNczJU3JPbz3hvWJZG5UXnjBznFmMgBhxRl6MsH3xyFBkPHI6wjnxAzpD+4HIe8h8xgbjtjO2F20sQ6isFmzIIZIm0dYTZhDJfNOCGYODEx1opgMiNnNHh9kW4Ur7SGIxJtfqS3ObhzLwdIo2smVm27MKTOepL+V0JprT3YsrkxKzKtKunlNSejSvNTHVtFiA8eXrKXyp5DXwOSGLe2y6JPhXuTdxSOvSrxV0+sU3FIGKrwnCV1N4MYWTghQv7jtFKkVMB1EpOBkoYQtUxE7p9XayCAFLX8E9BchfAAUBS7gj3jHUwcbpjMCEZcGCOgIWS6CDrawl4KQyL/9M6dnlwKs20wu9fFBwWQiWDTqYbIJmMEbLTDV19YVapUmpL2yor7U23rRG4E0szx/+aYw060jhmBNMcq30HvE9UXwP3q3aUF5YU+nVKXQunUoIVNcUtVzgU2pcvBbFfnylzLO7VkYj7PYUSynBJZvlWhDB16uZKQlfpzIlBF/XaxFKEPbBIQt7hodzOMTSntEi4pbp4ZyWPZKAcCKeIOmPRELLWzhnL4mQmpclP6TgaDozhyJPoSzH3p9qDIXmOO7jy9vXhaNSF040NNwRVNxHrtHj9uo2t6eFTO22et1t1XbYklfmOCTAxvDqhtLUAIqjbk30TVL4gEs/dgQli9PwVziibWRiDzMRonrqxtEP0YvibFnMAOWEGYCqK6eZAahCS2142dypZ8V7jyTS8zIaWXmLp/LYivOyGOgGeT709WBJNmkxNX1urfh3ksDAh0zPIsvIfURrmLFTchcRUXoMCKIBuhOGEwZ03AAnBJgTIM1h1gEGoaODdAvlWKDcbiE6Hjk1nSK5+7SdQh+xB3L6gzZF9o+1tY3tj0Qv2dbauu2SaNm6vpqavnVl8iNUYkPzUsrQiNjQtGYuyvaCYHdtQ3e5WFDRVVvbHSyAcnVRtc9XTfp7pMcPn8Fm55eC8Gy6puqR8VAVs4oZYq49Rb93kFmFV72FNVOzI4q0zzVqe9YM15lB0WeGBjMEzGBusVGq03BLvOV4CztBrHywxWZrCbJrempq1hBs1NjYswLLjmSHCFDNSeCnTNGKLFtpYEQunC2PeEdagxy09JBYWSJWRGqLeOAKOZXKGqkOGqoOdfNatphj+c98y08yRdgy2eqKj0me9VbJysvoaX/sQENpvLXezGs4O4eUppqmZnv3NXU0caRhL3jtNmqh3C8QvSSKsV6g67D48zSgkvqJpVmLMLP7lDxiUUaz9/aD9hn7rP2Efc4+b1+wq+z2oiKavXf6wqF4CC2YYcEHx32Q8B30zfjYkNnnM4dWahRMzVTUyG3EK09TZDUQp5qdJAifMyGxeL9GmHhuO20f9u27/LIq2kD8+dzSBQxrgLUV0N7hdF8SqeUXSbo8ZK7tr0wvtCVK/xx6L4QeCj0VQneH4J9CcDAEu0MwFILWEHChh869kDDZk4oQvB2C10LweAjuDwErnTclj4aAvzoE9SHwhiAUixWTy3N9Z0FBp8PRnOic6ERsZ3Nns6acqYO36uDlOjhZ91gduqsOdtdBfx1U1rXWIaEOFuh7vyBvw/fqoKUOquqwja4GF/zVBX9MEbLe7YI9LhhwQSshZAXRBW+5gPuTC9g5F9znAh5/oNkFQRe4yk/RKns7o5FshMwql6biyJ+aTp+SJHPHp2gBXqpDpqrtlK8jXYinCpoZ/0t7mtIsLBZZeCmbUj8VQGR6pttZNIfdr0avR3y4VKHWK79Fc8FXKoSqLx1UIGRASs2hu0Ll358ycNhiKeMXr6tVLl1NiVsuU2hVPPqmqNW79a5Q8eq1gw66+j8sKui6wE4HohVs2aHe/ivKOLWP1yGxbtWA/06JzaV/cCCbO/cZwp3LXHK/28AHSGk4jAAhKolWEeQBRy2v8e/z6BH+GR7dzWOPAFfysI+HRr6XRzxR1VAVN5+S6G9JMv3+cDEUpx0SUU7MsLpTKSsMbog1yboyNLLK5j1QppIs1vz58wZOHP7+YO+3tuuVeoV+8xcu21lrK11ap9fD04FKndGybtTZPzToVSM2kWW7wa3hrcnq6kEPpy3T8+6u5LoaGzYPBrvfsr6jwOOya5BS8X7OKAq+Ppek+4ujzLZThGcfR1cC7bBP1+ZmwyfCc+H58EJYEw6HQiRmTRgtBZZZB4QdcQdyWByWFTiwiFXNjBbkdA5jC8CvSGsml7pTHcI3ILEwuWHb5qFSWoDejIHvA6SFMTx9xaVRA5tqAYYGgVXotGqZu+y+FHfZuKgFhdaoYSWdjBRm01IWtySzTkK5UdKCmHAHELIMReFMAMTAsQA6Qg6UPTpKAG2UVTnIDhDyB/7GstLVKVgmfcuPIK46T+NF6quX5k/8vulNbKpN4bTqkc7ynnyEdohyVy0ezSWt2lW3qd2TwmhlbZsb88CZVGPYItf+SJ95LfbEW5i7Tsmd5mFof9CIUG9vG22m2NrJ2A32MnvCPmyfsCvEF40gGsPGIeO48YCRx6/m20BsAxPTCUznTOeJzrnO+c6FTkVz6hk30zmLT893cuQVshvbOjvbjHZOteFf8b83hC+wBl9gFRPOBsDp4t90TvVPrv3JVzxwvmv7iZgM5QX4mz+xKZqq/VWNrCrvyS/xPbi85XZpROqpBZ8ApMxX+zKpIKSKf87Y+rq8+t7i51cqA87JRb9Mz1mAaWHWwuZE76NmuMAMejN8aIbXzfBLM/zY/DMzutkMLeYB8z7z1WYubIZ/0DcxYHrYDP9khsNm2GWGHjPUm8GLgZOvhazkvfUKFbyrgj9nMtX9KgipWgiPAbyjgldVcLeKEBmwu1XQTDongtgWzoggispSeK8U7il9qBQdLr25FO0thVBpS+lAKasvhVdL3y1FT5bC7lJIlkKwNFaKSm01Nd0TEpAQ6+F4/en6M/Xn6jmiHYiO2+CM7aztnI0N2+I2NNcNR0g+N96NfPW27m5bvY+rXJ2qC1fmhUbT8h+poyzj67DzG8vjtslNV2YYbzI57xWQn9wuxq+QOPuI6f5DapWuqq3PL2vClMTb6ozuAwP5bWMXS/vs19iwR/M7yOYD/Z6KtckW0jJGSFSFuniva+310dyesTMvSX1msIMwMu7PDbIyfIAmOtmJ7+nTlHmKJdEW00SqxwmXUOYHv38V6WkaYlkcloRXxVchtklYtUpoYrnKfnLZW1e47GPSTPNH0f+YZHtORu6MebQ+5+P225tP9TOWYe/p/zhmP3RMjtaelSrMkNCKS6+TEI2kyBdfENA1+J58WQKR//m+wlvxi8z1SvGm6HH8RiYzCesE6ehqpPQpvfIoCOk2i5vERuh+kcxDApmOfLHxbCMnigLEy+hEATshPIejI8EpIK1ogg5CUIEaewWTSeht5OxbfibPSrpoBjF3Qi2j9zGVO+qahxICKw68SumkT01qnhMEHsqbgKUJJq2aW/wLzbL/mGbZ9TTLvihn2deSLDvieTXcnMEXu4WS4Ddl5oRrScrpEMmo95EEehPJqHukjDo90SLPhnNpjvAw5VGYZE6dolOwbmYc2k+aGcZMRNJOGgGMdMJjewfjnnWjJOM2uIfdE24u68mwG5nGCa+RwQwYtTkYIzQzxhPGBSM7S2ahYEGeiEp0ANOR6MBh+FzHQgfrNhs7OoxmN1e+8RGJG+S+0tLyFAlOtuHJzvWu2HD+UQmJlX2QKY8fI999ZaVz34ObstIW1z+UmWd9QubQGV3OjZHMJ74go5pwO/ZWX5/MrNtkhkF36mCKQXfpimUcGbV5LBhoYpI4rUkJT7Sfm0r3rq5ldjGXMs+dZi7Gl3Oa3k7dzHa8jDtXx6pJj8JPD4ZmQigUaiTzidENG4rI0l4kVu+MMtNl05HpxPTE9MHpmWklOcxOn5iem56fXphWnuiGRPdENzrYPdM9232ie657vnuhWzlLWo8SUUR6jaRe5QMiHBHhhDgnLojsdPdOQqyxs3ua57eSTL5nJWINmYwK/8ERU97Q4sosG8vQRq7aWP50olKWeFJaVzKNluwcJ6vIZ9/ozafVOMSq1Q17IrXXEvGxAoW+Z++GVaUqrUB5OPrrfDZzTVnVeFjg78lpPDspviyKL5t8rUECRnzelqDNGmwpLyp3CIKjvKjIXywIxX4wKznW0hoIrnaRgUWNsqwt3hvSCTi8KA96V5V56g28fqeAKrF1fZvupD+iUCpbyjL9MoYpZ0gTylUPkwmukz47K8qCXXS5Gwo6Omrex9CiIEzVqVmxAMIFRwqOF7DhgnjB6YIzBdyBmjM1KFwTr0G+gpqaAh8b6iXrR1qDQ9nrN0YXrqBZwuWpZHNGVeu8QnArO3Z/dvOPSqhxVeyp1SttrI6v3VMVu6WXyr5x/OWPNmVPiIbyfHupXAu/omJ9RXi9XaF388A6Nkfbdpchlmq8td53qZR7/vA17NIfEYQHqIv6TwFhX794raz5l+HoX8/sYZ49RVX0CHV6+8ndPaFYNbmo+pn6W+uRob6sHtXXd5Ez6jZxxDmCRkboRR8R/xSD/xuDp2Pw3RjcFoNNMVDFCmN9MTa2u00cdg6Hh1kt0wZtE23AtEXwA3uwbabtRNtcGzfUBrOEqeagOINvK24Y/w9i2+5hjt+28k1FuVCovTSmVdDoTUUPU5mKwCe4sbIE/T6ubyurXStrVo4Vzns7PS1EXJ5dLTKCs9Y21Nti/9Qn6/p99sHaLF2/v+WQ4+ex21TnUdegmwODfm9nMYZ1RNpP4/AGbc3jZbK4X/vsHnkIOIihgyCcpffSPInTd8txeg0zyHy7Q2BEkh4nLZlMH8URSjqVmKCJdOtEiBjU2dCJ0FxoPrQQUoVCFRXlZMGbmFkbUJAd7ov3EYqPA0pYUEJYGVcOKY8ojyn5RAKOMHCcAVufEgeHCWWfjW9sfQQvZSOFgPkmMpeEWFrBxk9JPqxQwMp1afp4kvARP0Nxx3sUd5gl3PGsoLTu+NE2HPsjcetj8JS0EA/r9Q/jvyMfR0psMLEYl7CmAnjyNZmX4DM6j+67+C+tQxIcWIid1D54/P6XBmHwoXP/RWh7fzEI3HcG4bZBuGEQdg/C1kFYPQj8YEFJctDqSA4W25NnB+E38v9gsyXvHIQv0w9rB+2DaHDjxpcmYZK8V45/2CT+YZPA3zoJ103C6OS+SaTom4QK/An8sybxz3qDfvjVRHFh8vFJYGcn4Uv48zdOgnqyaBJNjrW2UsGULlJvOhlTqWK0H/IrQXHMOYbmuua7ULgLxC5nFzoWgxlCMOmM3RE7Hjsb47XhIIjBoeAdQbZF4s05FuSGggeC54LsgeAR/Op08EyQZ8e6YsFgrGuMc2tHYWkUuFFrIPnMKLCjVm/y3lHgvzAKiqtH4WL8Vuvo6lFURT82WmBLnhmFU/gD+EOKJnxmNyGDJOUxdw4ZZGhMViwYJ6nHUI5ygRTz08GJsTSqqgnL3Hbj+P8NhbJIh1N9TiHS/JTKY5LzGfRsqV0J/lo+Bi/XZrKZ1Hvkpj2JD8kqV+KtbKVYeunKR/Oh8UoAelFKdbLrlq5CCClE/1f2yknR/d8J4TMjL0taBzd+0ywrHVCDsJts5QTZyrUEN3sIrqYvIzKu3i31CV7Na/giS+tGs8weaZvsQAp0Ywen9vA65D28QQ88KJicelwtjneGT1ZXNzaWUXdRHg7X1ZXgoJZKyIol4ZJ4CVtSopUlvO5jWRMBydq0fCjJhqbolSTDIPH0LEfC6UtszC2Qe4zEXPtcRhcbEJf+M7dAt/Qf5MJdP0Ub5HeL4sUz4lIQ2KVFKPttBsP+VqVwKkg/MHnQu/RLT+td1dCYjvF0lDdsD3PmZGnprl2EEfOkFSEr0dI6acJfqZfcV0N07n97XLRC7zHrHVYkWp3WIeu4lcNRndOEBkTTAROaMwF9pR0fenEInR2CsqFZIjtzxxBihsDGxG+No8R8HMLxePxInD2AD8hqIjRiJisX2PGIRCJ20uncvbtK0jWfpFcyN9SQRbGm08Hh9pQ8nXz4RBc6rxPBYyEX+lNHi4B/DmsSl/6Wq4q89DpZk6t30ZVJiOIFl4vsJ4sal7rPnoU/bM+qJNJ1ezS1eo/qXYvfIpt8Dd3zWcHjKnIiQQk29j+atY9/T3Wt6x4mvAEPGrxeg0EReCiTt7/P5xPItVbkiN5KFeV8ZqhlY92ufPWnrOgZrotetL6ubXyqtm56rK1u3c4auHlpo2fjQG3twEaPe+NAXd3AxsHMF32OczQMN7VtrCssrNvY1rS2voR9Dq0RvO2RSLtHEDzk0UsxtPS9PmCC2NwPM9+RFHGF8ldLwV0Kpa+wwJposRTDdnKntllDphbTAHZzJnjXBK+Y4BrT500/MrE7TMB1m6DRBOUmMK0qWxVZhYascMB63IrKV1mtq8rZhn5aIhkeGkbD5GJVV7eTi9WQdbFklD1FcZxUOEpVUrMVbFfsIs2FaMQyL9+xZLMWZIvW/lvx+vqy1at7HZJsrWPD+I7yNT8YkWRrv7F0oQEZKNvzr7+89Jwqt2dGqQhdLS69LYqgR4qSlhJtocXIIwWVqrXYSwRPk1GSqnUdGNAZMfpa+ppacXdmje5WqOFdOZgh/Wk3ZM1kridKMPlTmZV8MNg7hCOZVjjdeqb1XCvp/xB5OMIf41G4N95LRjR7e/lWkYsMnpLZiiK56bWxXN7R/+m85sr5NRQ6bykBSj4uzwZ/P09NYek7kozGH6VU2x/ezU21McBsAhPzDNzAaBnd/SyrVzNhfAdGI8QY4V+Y8uw94y4sdLkKC92wuqisrKjQ7U7bbyPGZpczR+HLD2OI1p6ITj2/E8w7gd8JOwuT8FoS7ko+kXw+yd6Y/EoSWZK+JOKSkNzqHwQLhnAEnxGY7N0I1o2g3AgbN/onwYLx2CRoJ4mdGCspqSKPvnBYbtvFMWbiB9qnt0L5VlBvhRb11oqt6Pdb/2srenYr3LD19q13bWXxW69thW9s/eHWZ7f+YSt3w1YIb4XSrcDqtoIWbR0Tp6A3PDU0he6YOj6F5sfAOwbWMVCOgfaED0QfrBZ9Th+aoM8TvmHfczgKxmfCPpb0/SLRDhOEmslpD9tZragFQsx0Tsu20tGrqTEfafT1jU3x7NXkl49/Fj77CPYmHfh5GdXWmKAFy7H04MWUVFRJZ7LkhsUpIlM9vl0mEKY58u1jY2nuJjI3RF7XksL/m2Njacmz2jHp1v+4zt/aFRi1VgRlrGIFmif/CnkUq8KfZSlYq+RzvJVwnDIvUJ/zYc4o0nJwtt+W8Ds6OhMlCiXCtkHj2jKxzTPwzS6NEilZfev1n9nnsnAClcX+bkWjxbxbVr6+ilc6g+3BQpXokr3SeGaIaTytl1hOPdQXDSUCr1YpAHi1U4lDS61YoLK4NIhXOEWksjvdokavL9PpC72/kO0Nov0x3XI/7PQppp3ifcAwBYP5ajex+BUVdP7LH/1+9evV6MpqCFRDtRgNd8W7iEbaRBS6xGhU7DoPFZzcm5ffnPcxhHDK84Xh6W4ZdP21Uk+L/PArIeRwbGvkgSsijTHhyoBYfVnvSo0xKxHHHW3eV9d6TS2v4fDHVZb65lhx77X1+V0x2FaPyrMDUk3zIuZ7pzMVTcbI9OKrOISQRA67Pp5d1ZyxK8U4qWvC8DEjMEaD8Tkja5gdgnlKDWsX43Amfi6OxLgTo7vjEro7RtAd2I0E25Fy5kcQxKazxTIl4tT2sSwyxE9X0PzUNIip4ub7vsRINLKeeID1kaqN2AM4qlvLXC2hosJQzFPWWu2A9Z+ssR5CAjyJTX3zn8JDMRfJn9SubSotbVpb44v5zSZ/zO9tJhXP2OLR83PDEo3cvdS/VuNtvpXZy1zJ3ACxU8xV+FIeJfnjBw6pt4N+u6SMS6r3q0gjdkYZV0OIgxAVxiWGu4CwJifu7o1Ge5mjhqORo4mjw0cPHp05euvRE0fnjj53dOGoziAeuuMQShgOlR2aPcTCIWC5/1/b9cA2cZ3x7905jvOHOHGIHZI4PpNASELOdv44IS6Q2MEJCTNJnARCAoljm9jE8QX7khRGNZYxiU2UVhWquqqbUIU2WtHW0LQwxlbaorTbOq2rUDsxVEUTQtUGW9dSVk1d2PfOF3JQtq6TdqfP3+9973vf++v37t2f98TlYo8YEA+Jx8QT4jVRk6Eyl5qZa+ZbZuaimcjb6NItdBmGk97TsbouuuZd7LcMxGpoMlw0zBtUWgNZBjpOx2wc1h3UMRd18zpGq0NZK2lGeqmVzIhml0HX2qozuMziTGq958s3WZRL2tAWc/dyaxdd1V26l5ZsOfd9/fz1d8J98F1o1YOXYbnnm2j719rtNq8yr9xlUy5jVNb0yKV73gD7cXoKubO4bksOXm60Kz+PfuCetjkkJYWT97QtVqtJC5tnXltgtJh1uWZLUcFacx7rZDN2ZDEubKq/lrrn99zqkvKfZmXNShclpKNkVZquUJdTmJte9qZGbcSZh2kgVV2s1mQZsS+pk/uSChiEAEzAydn8fJ9vNW1jHF0otymHrpxKt0/ohJRcgDVrpAdVw8N+v54OxtrR0Q1U2Q2ddP8v+3E32eomWveQ+zE3W6i1m+zYj9iJxb7R/i37Y3aVYCec1m23u7Wcih+nN1Tp4mf8/csrJp8+LY3MNdKWtnRf5MUp4VILUH77/uU59/+wFzLBbh6HhGrlqz3MSJqaURNV+rrHNhe1bWk30iqNR6S+469arde8/rP/8oMdU+4q3cl68qm8id9PGDbVjDWcrlUl167i1Klk9d0J/nU27Z9/+IoOhtyk616ZFq4MZ5G36Qqtd+dVV6Tr+Q7YOltZuWmT42fSWiPFWFF50N7epIWtwAhAXqJbgEJTes35xdfA0kn64mtg0ktPsbu73cmF/xXv5Or0S/ell66Q7n04SC7X7B1avzinXL8zVrs4nzT30flkX0Lz3tJ857ep6ooUDSlHRiyGmi6Ho6tGr09yAxnLNDt4vtGcmWlu5HmHOXNhf5r67NJc5yw1cfas9PE1kZ4zwOGRH64Y0j70GVfIfkRvFV36/lufUX65JnAA4E4De5OlqwdoJH1IhmOfulOAgZ3oH2Jv3vVZPH7HnoLvkXzUOwWNSOuQipGsSALSTtndIHNB5vuQNsm4VeZDMg/KnJIbabvCXafAlUj17DAw5CQ8R16EvcwusCLtxtQ+wnwATmKBR8gYTCKtRnmEOYrDjAU60N2APEKmIRvl65GOIm2QaSVSEKkFyY3USHVQP4jkZkpgK7WDvJ4xw242BLUYVz7q7GKOo/8HMMQ0oe7fYYA1ggfdo/AJDGCc+cy3QSDXYBf7SxhB+QCbi3E0Y35zwcVEYRTtuZGWo98w8zTkqlLAgDwfqRjlJrTxKDuHs/cxjP8oNKMsHW2nI6/B+Leh7TrkG9FdhzpGOW87UWcrDlZpjEbCO9kjsAPl/Ug0XBfNK+oPYjlWIS+mYdCWnu0EHVnAeN/FifE1qMT8V9PwyLUYf69cDxsUdbIaqRZpXFFHlFfL3CvXcx/SHqS999WnoHDzSNsUbWMXklnRjiYU7Wcxnj0K3Cq1j1OwBakLySKH36Hw5+V224y0Hsklp7FYlinbXokiTkpR2b9fjmePwo+WSbvMQwq5krxkZTJ/UAIDUAl1iOixFs85poC5xJ5RHU7JSommfKj+InVWw2t+nzabHsqozbiR+adlB7KsWnV2UfbTOe05s7q23NLcY8uP5Yn6Ir1Vv1//C0M0n8s/s2L7ioMrzqy4XuApeKbgQsF8wUJhReGewuOFC0WHiy4bG43njB8VHzNlmZpM+01vc2quj/uVecp8aWXxykMrL5WoS5wliZLbpctLt5Q+Uzq3qmHVzKqrq9esfrIMyh4uO1F2Y411zYk1C+Ut5TPlb1Tsrzhf8XFldqWz8o21LWvfqequepXP5p/gb1uqLTOWdy0fWwetJ6yf20ZsV6pLq5+v0dcM1zxdy9R2175ae6uusy5S97ZdY/9L/e2GvnU9jT9yRBwfPvTGBudGfVNn83En7zzm/MR1sqWl5alN592HWs+13d58sL2vI70jsSX0DbcnyzO39XLn9s6Pu652H/X29TzUa+291ffstivb+/pDOzIHdAN/HBwc/HDn57sODA0OX/L1jHT7s/0nA22BM8EtwS92T40eCGWGZsLZ4at7/jH2RKRnvCG6IfqRMD/xZCw7diguxufFE5Ntk4Gpq9P7H+7Zd3z/kW8WyH3r+0wP1BAO6BOnbLBAPwDzA3UJjknUtwL/Q4v9pl8OQX8z0JXEDKRCVMYsXgxPylil0EkBOzwpY7VCngrN8I6MNaDF/3kSp0EZKZJxBuiJS8aZkE/6ZbxMoZ8l67BgoOkke2VMcM5zWcaL6aRYpZCngYFcpfjOHViO+FOacxUdeeaYdBkT0DPvypiBLOa6jFlwMrdkrFLopECEtctYrZCnwgz7rIw1UKwqlXEaeLDfT+IMWKt6XMaZYFVdkPEyhX6WQidbYT/nbtp0NO+qGzJmFHKVQp4GRapbMs5WyCU7LmFiXyw8GhK557hqq83Gedo8nEuITQgxnxgWojzXHIlwkkaciwXjwdhUMMBzbiEqcoFgPDwaDQa4kX2c1xcNCKjpEsbHJ6NhvxQ4zm2O+nmPLzo53iqIobC/Ozg6GfHFanhrtc3hbfa0OBSeDpvdZq2uHbLaHH3BWBzDc0nFTi9nc4QE0S9Epzgbb+Xr6h3jvrGgIO7mI+GRapRU2xrW1SlscXJMXDjO+TDdo+G4GIxhUsWYLxAc98XGOGH3l/J6n9sZm/QHuY5pIergPGG/EPHFOY8QcnDeyeho1bQgcK6QEHaERHGi0WKZnp7mo6GoH8PzfmFcIY0nywal/FhsqcC/8/8q8Jefn30xcfOVv51+K3H9wosO7uU/v/bK6bcc3JvvXzj/2g1lkVd1eF0T/qpNva6qNpzcCjjX2AcxCOMVQQhEnGE8h1QNVrDhyYEH2pA4STOGuvTXh3phRFGcRXP4T4/gySlsxCVXEHkQ+RT+BiRNtxSGxhGQfKl+VPLlYARTwYEXbUfRLcg2aazjeE6iNIy9y1LMNI7NyP1o2SOFmkS9VvQTMQ1Utxst0/XGIugbw8ttHvNUjXlyYCzNGKYF0YNDOlDLjkT1a2FIKgsH9Em5icvxc/dY7ESbnIRCkh2/pDMlyagWj+NoPfqOY3xjaIfq7EZpBK2NoI2kDrXVAOtQ98Hp4u7LE4dSWg4+ubxHJbcopTNZqqJUW7S0x6UQYygTMOavrtf/7O9E1ySmKIgaHTAtyRyS1bCUd5q+uOQWMO0OqWZpHY5ClaQtSJZpWYWlMhPxnIBGHKUs6E9PHrVDUv0m4+clNP5vdOP3tJukLo+5jSWeOrP81PwreS8cOfXz1400JacfniMvHKHoN4Ov2+YSiOj4Jh0LX6DdBxxNsalouUmMBUwxV7lpIhowRZ2FprCv3DQaDJiCKPP7AiYfyvq7yk3begOmXpR5uwKmLpRtaSk3tbcFTG0oc7cETC0oczXnmJxI2oqs3oyK9N7UCnUvqYDetApNL1vB9PZ4zxF4WU9SyDnyeMe51DvdHQlN50CCHE6s8tLfpq4dCfXhBPTuGNh+mpCj/d999FFwGjsSRu/2xHFjf0fiIAIwntaDs7+yEiqlgyAgSdcDGc6Z/gU6ihhCZW5kc3RyZWFtCmVuZG9iago2IDAgb2JqCjw8Ci9Bc2NlbnQgODAwIC9DYXBIZWlnaHQgNzAwIC9EZXNjZW50IC0yMDAgL0ZsYWdzIDQgL0ZvbnRCQm94IFsgMCAtMjAwIDEwMDUgODAxIF0gL0ZvbnRGaWxlMiA1IDAgUiAKICAvRm9udE5hbWUgL0FBQUFBQStOYW51bUdvdGhpYyAvSXRhbGljQW5nbGUgMCAvTWlzc2luZ1dpZHRoIDk0MCAvU3RlbVYgODcgL1R5cGUgL0ZvbnREZXNjcmlwdG9yCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9CYXNlRm9udCAvQUFBQUFBK05hbnVtR290aGljIC9GaXJzdENoYXIgMCAvRm9udERlc2NyaXB0b3IgNiAwIFIgL0xhc3RDaGFyIDIxNCAvTmFtZSAvRjIrMCAvU3VidHlwZSAvVHJ1ZVR5cGUgCiAgL1RvVW5pY29kZSA0IDAgUiAvVHlwZSAvRm9udCAvV2lkdGhzIFsgMjgwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgCiAgOTQwIDg2NCAyODAgNDI0IDQzMCA2MDYgNjA2IDEwOTAgNzI3IDMwMyAKICAzNjMgMzYzIDYwNiA2NTQgMzAzIDM2MyAzMDMgMzc1IDYwNiA2MDYgCiAgNjA2IDYwNiA2MDYgNjA2IDYwNiA2MDYgNjA2IDYwNiAzMDMgMzAzIAogIDU0NyA2NTQgNTQ3IDU0NSA4NzIgNzI3IDYwNiA2NzIgNzI3IDU3NiAKICA1MDMgNzk3IDcyNyAyNDIgMzYzIDY0MSA0ODQgOTY5IDcyNyA3ODcgCiAgNTc3IDc4NyA2MjIgNTQ1IDU0NSA3MjcgNjY2IDEwMjkgNjY2IDY2NiAKICA1NDUgMzYzIDk2NiAzNjMgNjU0IDU0NSAyNDIgNTQ1IDYwNiA0ODQgCiAgNjA2IDU0NSAzNjMgNjA2IDYwNiAyNDIgMjY5IDUyMCAyNDIgOTA4IAogIDYwNiA2MDYgNjA2IDYwNiAzNjMgNDI0IDM2MyA2MDYgNDg0IDg0OCAKICA1MTAgNDY0IDQ4NCAzMDMgMjQyIDMwMyA2NTQgOTQwIDk0MCA5NDAgCiAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgCiAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgCiAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIAogIDk0MCA5NDAgOTQwIDk0MCA5NDAgOTQwIDk0MCA5NDAgMjkwIDk0MCAKICA5NDAgOTQwIDk0MCA5NDAgOTQwIF0KPj4KZW5kb2JqCjggMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25lIC9QYWdlcyAxMCAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjA3MDM0ODExKzAwJzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjA3MDM0ODExKzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKFllIFNlb25naG8gfCBSZXN1bWUgZHJhZnQpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0NvdW50IDEgL0tpZHMgWyAzIDAgUiBdIC9UeXBlIC9QYWdlcwo+PgplbmRvYmoKMTEgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTM0NQo+PgpzdHJlYW0KR2F0PStiQXU/LCZBNzxaayVIZ2Jab2JUKStLJFduOVxHX0FgYWZRTm5OdD4vOFFkPEQsY202MnI6MCJQNWFpMnUuQTlpTy9mJ0E5N2VjTytAKi4+Plg1aEhga2A1YjheOU00OiMuSixLaWIzOiIoUEBwaUFCJjU0JnQ/MCFPVi5zUVJRdWYkYVcuY1pDUWdVIjtZJDVPMztQbUAkblpNMkk8Qy5sbkFAWXFEND5MKS47JGdWSyxJI0gwOEErbjplbTNSSz4mMEBBJ2wsZmtRaCctNjJjXyZJcypKMF44L1JjJTozJj07UDBocjA/SiM1K1QsbGdgOlQxKl89J2R1O0VeYU02NUFuUy9ZLGVTXDFSXyIhVllqVytob1xFY0xRODYuW2kwKmQ3Yjo3WCZxPCliS25mJWg8NDtScl1WRGVqR1cpciE7QV42YG1cdSFtOTM6XV5aV2VRUiNgVzYtMzM/XzZBJ11DbG9jWDxWRzgwVTJsKD0tXm06XWVZIV9mTU1vWVsuUCNPUFZHWTEqIUdiSW89OD8/VUg6cDJsKG4iaicxNGEnVkw3QCttaEtUMl0tOEJtT0Jea0lGLSEqMkBDNlhwUURFa2xdTyMwO20jUltzVWs6IlBTJWAnWmhXR2RDLHNkaWMxYV46IzFmS1haS00ic0ZrTyhtbkVJNVRxNypcajQsXUV1bzVZXD0xbD03aVJLUS1zMF5TOCx1M0EzSTctOT9kSTlURjdmKUIrIXNjS047L2kwJCw5PytkYXVuK2JCLG9QOEo1YFtLbmFDUFJSTF9kcjZPanIlU2ROVS9ZTCZ1IXJLSnRqPGhuJ3BNczBVNDdtLWwvQy9XXDQxKVlnSVtRTTpoV0xYO0wyLipoLkJXW1hucmcsT2lKVDBTZmxFWDxDX2EjJE5uPEA9J0F1Oz9dUE41cVlZM2dgKTQ3cU5fKzcldWlpcyxNKitWZFcyMTxRXiRCZHMpcFxBPyFHJ2cxW29cbUg8bFVXMDdnQlFbTWdHQks5JjBiMUFOSFBITCpLW2oicyxRWydbKylXJ1BnSWRaY1kwa0tWPk8xYC4zRS5gYkRvXUg1QFBxcmBfLFsnUHMxYV1mMUZOVldxS2whWTQ6M0hOPVAjMW5FU2VkRFdkS2RWOzEjVk84N1g1OFxsSGlaPCYmI2kqRDZsRS8yLFw8QWIxTUhcO2tfT2E4RyppTiRGZUgtKFY7bWZsUGZUJj05LiJnIUg5VF1oJDNCOCpSKldpKWliPl5FS0VtXGVWSnAiYUFsaGJcZWNwKzVuNFRVaVtfWUVYVD9IUiJ1ai85MC9bO1I3TTpeKmZLZmZCZVgqL1JWUHEzbz9rTWg5VUtcWzg4KiNaRGQ/ND1RUF41PyNVKC9lY3FXYVtgI2E+QkU/c0BGQ0dyPldzZDAxOypRUiYpYSZuXnJVcCFETkx1PHMhOG5lcVhbNCZiIWlmKGtcWScuWjcldT4vSEVMLVBbTy84ZkQ0KSprVU9CVUZVKDU7T04kPj4jaEQhKXVsb0BPdF9bM3MvYy1KS0REWSxYSmQsajMnZWBoQG9eVGtXTE1JZWVTalNjaXI9cFcjOWJCLTdgZiVucjZtXjBZKUZxIyMzbkkyQEJQRzBVb1BOIisoTXJKPzJPMzJoYE4mNy8xY0ldIy1vLVNoRkNCSDYoQ0UtSVxfbFElcWAvOywscy90KDdgVlBRJzZuL0FKX2otLTc6SC5VbixeUEhYKC8jVypEXSpIK25gI144JHVgZURlSE1fYkAwOFdfciIicXEuK1x+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDEyCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTA0IDAwMDAwIG4gCjAwMDAwMDAyMTEgMDAwMDAgbiAKMDAwMDAwMDQxNiAwMDAwMCBuIAowMDAwMDAxNjk2IDAwMDAwIG4gCjAwMDAwNDMwNzAgMDAwMDAgbiAKMDAwMDA0MzI4NiAwMDAwMCBuIAowMDAwMDQ0Mzg2IDAwMDAwIG4gCjAwMDAwNDQ0NTUgMDAwMDAgbiAKMDAwMDA0NDczMyAwMDAwMCBuIAowMDAwMDQ0NzkzIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDRiMWUyYjQ1MGI0NzllYTc3NTg5ZjkzODY4NTA1Yzc2Pjw0YjFlMmI0NTBiNDc5ZWE3NzU4OWY5Mzg2ODUwNWM3Nj5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gOSAwIFIKL1Jvb3QgOCAwIFIKL1NpemUgMTIKPj4Kc3RhcnR4cmVmCjQ2MjMwCiUlRU9GCg==", "en": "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kyAbN4xfwOisG3P4Ar5/+IKwtH540bBu6yI+uRgZp+fi2JZF/uQi2rhl68RpjO+d/PA996CewPBiYHxi8aHA5PDiHVBAgdNu1DNZV4fq1A+GAtZq73sB3/P/BF172NNlbmRzdHJlYW0KZW5kb2JqCjYgMCBvYmoKPDwKL0FzY2VudCA4MDAgL0NhcEhlaWdodCA3MDAgL0Rlc2NlbnQgLTIwMCAvRmxhZ3MgNCAvRm9udEJCb3ggWyAwIC0yMDAgMTAwNSA4MDEgXSAvRm9udEZpbGUyIDUgMCBSIAogIC9Gb250TmFtZSAvQUFBQUFBK05hbnVtR290aGljIC9JdGFsaWNBbmdsZSAwIC9NaXNzaW5nV2lkdGggOTQwIC9TdGVtViA4NyAvVHlwZSAvRm9udERlc2NyaXB0b3IKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0Jhc2VGb250IC9BQUFBQUErTmFudW1Hb3RoaWMgL0ZpcnN0Q2hhciAwIC9Gb250RGVzY3JpcHRvciA2IDAgUiAvTGFzdENoYXIgMTI3IC9OYW1lIC9GMiswIC9TdWJ0eXBlIC9UcnVlVHlwZSAKICAvVG9Vbmljb2RlIDQgMCBSIC9UeXBlIC9Gb250IC9XaWR0aHMgWyAyODAgODY0IDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgCiAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIAogIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAyODAgMjgwIDI4MCAKICAyODAgMjgwIDI4MCA0MjQgNDMwIDYwNiA2MDYgMTA5MCA3MjcgMzAzIAogIDM2MyAzNjMgNjA2IDY1NCAzMDMgMzYzIDMwMyAzNzUgNjA2IDYwNiAKICA2MDYgNjA2IDYwNiA2MDYgNjA2IDYwNiA2MDYgNjA2IDMwMyAzMDMgCiAgNTQ3IDY1NCA1NDcgNTQ1IDg3MiA3MjcgNjA2IDY3MiA3MjcgNTc2IAogIDUwMyA3OTcgNzI3IDI0MiAzNjMgNjQxIDQ4NCA5NjkgNzI3IDc4NyAKICA1NzcgNzg3IDYyMiA1NDUgNTQ1IDcyNyA2NjYgMTAyOSA2NjYgNjY2IAogIDU0NSAzNjMgOTY2IDM2MyA2NTQgNTQ1IDI0MiA1NDUgNjA2IDQ4NCAKICA2MDYgNTQ1IDM2MyA2MDYgNjA2IDI0MiAyNjkgNTIwIDI0MiA5MDggCiAgNjA2IDYwNiA2MDYgNjA2IDM2MyA0MjQgMzYzIDYwNiA0ODQgODQ4IAogIDUxMCA0NjQgNDg0IDMwMyAyNDIgMzAzIDY1NCA5NDAgXQo+PgplbmRvYmoKOCAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDEwIDAgUiAvVHlwZSAvQ2F0YWxvZwo+PgplbmRvYmoKOSAwIG9iago8PAovQXV0aG9yIChhbm9ueW1vdXMpIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEyMDcwMzQ4MTErMDAnMDAnKSAvQ3JlYXRvciAoYW5vbnltb3VzKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEyMDcwMzQ4MTErMDAnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIFwob3BlbnNvdXJjZVwpKSAKICAvU3ViamVjdCAodW5zcGVjaWZpZWQpIC9UaXRsZSAoWWUgU2VvbmdobyB8IFJlc3VtZSBkcmFmdCkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iagoxMCAwIG9iago8PAovQ291bnQgMSAvS2lkcyBbIDMgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxMzAwCj4+CnN0cmVhbQpHYXRVMz8jU0ZmJ1JlPDJcNTAwNDktJk1BNUVxTEclNCxfJTZTWzhvWDFTalEwVSNyVlJNZiRJb3VITy8raW8mUC46LS9vcDBjMzBGM18+ak5cKXNUWWM/UysiOEkzRTJdaldVQ21gR19FWGBnMzZnLj1LJG85YEJjaV8vbUQyXDBzMzFmSCoqbSF0J2EmZF00MTRnVldKOnRrRklII2g+UWxtOWpoZD4+WUdpNDM2XCRaVixnPklhdT0hZWY+Wy9WdSFHMD9QJT9qKCZmbGdLN1hxaT4oZ0dFOzMjbmNHJEwnb21lSSFCdDFNUUIpPUAqLiJKKFM9LzRZOCgxWztbM2ZALWViJVtFXDpJYytvaFVIKUhZZ3JtQFs0MydbdTA9OmEzaSpcUlUqbSk/SVdlaz9ZOFE+cyF0IV8tQjFEOWZ0Uk1iWHIjJ2FdWTJ1UGBDLTpNNmxnZz49cjgxQkcnb2JqMEtfUj1TTVApLkpVN2dgNWYyaTltaltOc21OOTNuQkQ4bVkwYG0tXytZRkVFbE9YPEAhdS8vNWVHJEQ4QWpEMFllVEYqYktYY1tPUlBsIms9aSpMaVYrOGgpbyw/bFg7M2h0Lzs4IU42VCJuOk1PV3FkOyJyWzlfVyEhPlkjLDxmXEwtbmNwZi0nMyE4XF4ldDRsTj8iK3FpUy9jcUhiajpPMTZRakVaWCEidUtpX1RpVUdcP0YpXGZuYC1OcjFsM2p0YHNiX15Hb2FMYioicHQiWmlnRTJXO0tNVW5TRlgwTi03LGRIQmZyKDcxTGlpQWohJUZKJExMTy1KKEBnL0pLRS4jdT5bbFVDQjcwbiVfR25GRV9pYSFMPC1yPl5va003clddUTlNPjlANU8nIXVjXGEjIzBuI0VlYEZiYmhqYHEvWzdRISdXSjg3KDUhdDYmQSRbMEdtZzZjYDZNXF04JjdUYSRWRiMzcmlDUjMqTT9sTFpBPG8rdXNSY1pEMlozIS1VN1dsITo7LnFMPUZkMEIpMDRjJFEmP2YzUWtuOlIwJlNGUVBUOUhhMzU0NkppbVBxZWledXNkO2NVZihKXT9OTV1HNl40LT90WixdMj9LNlI9bTcyUUE3WypOVTIxQTBvb0pPLDpXQE1ALWJAaEhGajxyKj9iK0ZZTzZCMk1PZVw/YUtjc2pEJ01pZjpYVTg/cEpqKlByVlg2T11DRixBNiMwaGFCXk5JVDE5P05GcGcnTVA4bURnaUJiQU9dXmkqaEVaYFJnWEImLiclQmwidW0uSSM2WmhDWjc2ZVFtW2pCX289ZzouOThYYkdEZFVPMDU3X0NKSWpWaylpNzFZNlYpJTgmcmszJWs/O2IsSjklKlxdP0IpTV00dUMoXTpSTWg2OHVOXyhIb1QhQFRkKldzJD02ZmByNXNqYDBzOyhYPUUnXW4jRFZRKD4tcUg7K09DNS5RUGZ0cHE5QD9TLmdiajFFaDRXKnRCc0ciUiI9Tls3bzU2Pyc1TGhaUiZ0akBhb3MpRkE0aTkydSxTS007bCVyLXE/Vmc8M2w7YllfPi4zUnRcMUlbXj4oPDRRLSg9UW0pZy1BcigzLyY2YyNkPVEtKGpNLkJSLUNfPDJuTFA4QzBXLysqam5CPW9QR0NZI1tAME9SKEk1KDo9U1NRbS9uOF9TU1VuNlYkO050QiNOVFJfUy8uP3A/SkxTTFpOV2xoWEBiUiYoXU8hXFlsOURbYjFbYn4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgMTIKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDQgMDAwMDAgbiAKMDAwMDAwMDIxMSAwMDAwMCBuIAowMDAwMDAwNDE2IDAwMDAwIG4gCjAwMDAwMDExNjkgMDAwMDAgbiAKMDAwMDAxNTQxMiAwMDAwMCBuIAowMDAwMDE1NjI4IDAwMDAwIG4gCjAwMDAwMTYzNTMgMDAwMDAgbiAKMDAwMDAxNjQyMiAwMDAwMCBuIAowMDAwMDE2NzAwIDAwMDAwIG4gCjAwMDAwMTY3NjAgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8ZWY3ZGRmMjhlNGFkMmUxYjliY2UxODQwZTUxMmFjZjc+PGVmN2RkZjI4ZTRhZDJlMWI5YmNlMTg0MGU1MTJhY2Y3Pl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA5IDAgUgovUm9vdCA4IDAgUgovU2l6ZSAxMgo+PgpzdGFydHhyZWYKMTgxNTIKJSVFT0YK"};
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
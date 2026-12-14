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

          {/* 캐릭터 본체 */}
          <g className={isSleeping ? "" : "animate-hero-breathe"}>
            {/* 파란 백팩 */}
            <path
              d="M156 132C171 132 181 143 181 160C181 174 173 184 160 184H150V132H156Z"
              fill="url(#hoodieBlue)"
              stroke="#0F172A"
              strokeWidth="2.5"
            />
            <path
              d="M167 142C172 146 174 154 173 166"
              stroke="#93C5FD"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* 앉은 다리 & 신발 */}
            <path
              d="M72 184C60 184 52 191 52 199C52 204 58 207 68 207H154C164 207 170 203 170 197C170 189 160 184 146 184H72Z"
              fill="#1E294B"
              stroke="#0F172A"
              strokeWidth="2.5"
            />
            <ellipse
              cx="116"
              cy="197"
              rx="18"
              ry="10"
              fill="#27355E"
              stroke="#0F172A"
              strokeWidth="2.2"
            />

            {/* 상체 화이트 & 블루 후드 */}
            <path
              d="M94 134C94 126 105 122 126 122C147 122 158 128 158 140V182C158 186 153 188 145 188H102C95 188 92 184 92 178L94 134Z"
              fill="#F8FAFC"
              stroke="#0F172A"
              strokeWidth="2.5"
            />
            <path
              d="M100 130C106 138 118 141 132 140C146 139 156 134 159 127C162 121 153 117 140 118H108C100 118 96 124 100 130Z"
              fill="url(#hoodieBlue)"
              stroke="#0F172A"
              strokeWidth="2.3"
            />
            <path
              d="M117 139V174M128 140V174"
              stroke="#60A5FA"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {isSleeping ? (
              /* 수면 모션: 팔을 모으고 고개를 숙여 잠든 자세 */
              <g>
                <path
                  d="M96 156C106 150 134 150 144 158C149 162 146 171 136 171H102C93 171 91 161 96 156Z"
                  fill="#F1F5F9"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                />
                <g transform="translate(-4, 14) rotate(-8 125 100)">
                  <path
                    d="M84 94C84 74 102 62 126 62C148 62 162 75 162 96C162 118 148 130 123 130C98 130 84 117 84 94Z"
                    fill="url(#skinGrad)"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M94 104C97 108 103 108 106 104"
                    stroke="#0F172A"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M122 104C125 108 131 108 134 104"
                    stroke="#0F172A"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <ellipse cx="95" cy="112" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.65" />
                  <ellipse cx="132" cy="112" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.65" />
                  <circle cx="113" cy="115" r="2.2" fill="#B45309" />

                  <path
                    d="M78 96C75 76 84 56 104 47C98 46 92 47 86 50C93 41 107 37 123 38C146 39 167 53 173 74C178 89 175 105 166 114C164 103 160 95 154 91C150 96 144 98 137 96C132 89 125 85 117 86C112 93 105 96 97 95C91 90 85 91 78 96Z"
                    fill="url(#hairGrad)"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M106 39C128 36 154 50 160 79"
                    stroke="#F8FAFC"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M106 39C128 36 154 50 160 79"
                    stroke="#0F172A"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx="159"
                    cy="95"
                    rx="13"
                    ry="16"
                    fill="url(#headsetCup)"
                    stroke="#0F172A"
                    strokeWidth="2.4"
                  />
                </g>
              </g>
            ) : isEating ? (
              /* 식사 모션 (12:00~13:00, 17:00~18:00): 행복한 웃음 + 밥그릇 & 젓가락질 */
              <g>
                {/* 얼굴 */}
                <path
                  d="M84 94C84 74 102 62 126 62C148 62 162 75 162 96C162 118 148 130 123 130C98 130 84 117 84 94Z"
                  fill="url(#skinGrad)"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                />

                {/* 기분 좋게 휘어진 반달 웃음 눈 */}
                <path
                  d="M93 103C96 98 102 98 105 103"
                  stroke="#0F172A"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M121 103C124 98 130 98 133 103"
                  stroke="#0F172A"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                {/* 발그레한 볼터치 & 맛있게 먹는 입 */}
                <ellipse cx="94" cy="111" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.72" />
                <ellipse cx="132" cy="111" rx="5.5" ry="3" fill="#FDA4AF" opacity="0.72" />
                <ellipse
                  cx="113"
                  cy="115"
                  rx="4.2"
                  ry="3.2"
                  fill="#F43F5E"
                  stroke="#0F172A"
                  strokeWidth="1.6"
                />

                {/* 헤어스타일 */}
                <path
                  d="M78 96C75 76 84 56 104 47C98 46 92 47 86 50C93 41 107 37 123 38C146 39 167 53 173 74C178 89 175 105 166 114C164 103 160 95 154 91C150 96 144 98 137 96C132 89 125 85 117 86C112 93 105 96 97 95C91 90 85 91 78 96Z"
                  fill="url(#hairGrad)"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M84 68C87 60 94 54 102 52"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* 흰색 오버이어 헤드셋 */}
                <path
                  d="M106 39C128 36 154 50 160 79"
                  stroke="#F8FAFC"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M106 39C128 36 154 50 160 79"
                  stroke="#0F172A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="159"
                  cy="95"
                  rx="13"
                  ry="16"
                  fill="url(#headsetCup)"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                />
                <ellipse
                  cx="156"
                  cy="95"
                  rx="7.5"
                  ry="10"
                  fill="#E2E8F0"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />

                {/* 왼손으로 받쳐 든 따끈한 밥그릇 */}
                <g>
                  {/* 고봉 흰쌀밥 */}
                  <path
                    d="M81 144C84 133 112 133 115 144Z"
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth="2.2"
                  />
                  {/* 밥그릇 본체 */}
                  <path
                    d="M78 144H118C117 156 109 162 98 162C87 162 79 156 78 144Z"
                    fill="url(#riceBowlGrad)"
                    stroke="#0F172A"
                    strokeWidth="2.3"
                  />
                  <path d="M81 149H115" stroke="#3B82F6" strokeWidth="2.2" />
                  {/* 모락모락 김 애니메이션 */}
                  <path
                    d="M90 130C88 125 92 121 90 116"
                    stroke="#E2E8F0"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                  <path
                    d="M105 129C103 124 107 120 105 115"
                    stroke="#E2E8F0"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                  {/* 왼손 */}
                  <ellipse
                    cx="85"
                    cy="155"
                    rx="7"
                    ry="5.5"
                    fill="url(#skinGrad)"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                </g>

                {/* 오른팔 & 젓가락질 애니메이션 */}
                <g className="animate-eat-chopsticks">
                  <path
                    d="M140 140C150 143 151 154 139 156L127 155"
                    fill="#F8FAFC"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* 젓가락 */}
                  <line
                    x1="128"
                    y1="152"
                    x2="101"
                    y2="137"
                    stroke="#D97706"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="127"
                    y1="156"
                    x2="100"
                    y2="142"
                    stroke="#B45309"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {/* 오른손 */}
                  <circle
                    cx="127"
                    cy="154"
                    r="6"
                    fill="url(#skinGrad)"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                </g>
              </g>
            ) : (
              /* 평상시 코딩 모션 */
              <g>
                {/* 오른팔 및 손 */}
                <path
                  d="M140 140C151 142 156 153 152 164C148 172 135 173 118 171"
                  fill="#F8FAFC"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="113"
                  cy="170"
                  rx="8"
                  ry="6"
                  fill="url(#skinGrad)"
                  stroke="#0F172A"
                  strokeWidth="2"
                />

                {/* 얼굴 */}
                <path
                  d="M84 94C84 74 102 62 126 62C148 62 162 75 162 96C162 118 148 130 123 130C98 130 84 117 84 94Z"
                  fill="url(#skinGrad)"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                />

                {/* 깜빡이는 큰 눈 */}
                <g className="animate-hero-blink" style={{ transformOrigin: "114px 102px" }}>
                  <rect x="94" y="94" width="10" height="15" rx="5" fill="#0F172A" />
                  <circle cx="97" cy="98" r="2.2" fill="#FFFFFF" />
                  <rect x="122" y="94" width="10" height="15" rx="5" fill="#0F172A" />
                  <circle cx="125" cy="98" r="2.2" fill="#FFFFFF" />
                </g>

                {/* 볼터치 & 미소 */}
                <ellipse cx="94" cy="112" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.6" />
                <ellipse cx="132" cy="112" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.6" />
                <path
                  d="M110 114C112 116.5 116 116.5 118 114"
                  stroke="#9A3412"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* 헤어스타일 */}
                <path
                  d="M78 96C75 76 84 56 104 47C98 46 92 47 86 50C93 41 107 37 123 38C146 39 167 53 173 74C178 89 175 105 166 114C164 103 160 95 154 91C150 96 144 98 137 96C132 89 125 85 117 86C112 93 105 96 97 95C91 90 85 91 78 96Z"
                  fill="url(#hairGrad)"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M84 68C87 60 94 54 102 52"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <ellipse cx="114" cy="54" rx="5" ry="2.5" fill="#6366F1" opacity="0.55" />
                <ellipse cx="127" cy="55" rx="4" ry="2" fill="#6366F1" opacity="0.45" />

                {/* 흰색 오버이어 헤드셋 */}
                <path
                  d="M106 39C128 36 154 50 160 79"
                  stroke="#F8FAFC"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M106 39C128 36 154 50 160 79"
                  stroke="#0F172A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="159"
                  cy="95"
                  rx="13"
                  ry="16"
                  fill="url(#headsetCup)"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                />
                <ellipse
                  cx="156"
                  cy="95"
                  rx="7.5"
                  ry="10"
                  fill="#E2E8F0"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {/* 노트북 (식사 중일 때는 덮어서 옆에 내려둔 상태, 코딩/수면 중일 때는 펼쳐진 상태) */}
            {isEating ? (
              <g>
                {/* 덮어서 책상 바닥에 내려둔 슬림 노트북 */}
                <rect
                  x="26"
                  y="181"
                  width="66"
                  height="6"
                  rx="3"
                  fill="#3B4D7A"
                  stroke="#0F172A"
                  strokeWidth="2.2"
                />
                <rect
                  x="24"
                  y="187"
                  width="70"
                  height="5"
                  rx="2.5"
                  fill="#94A3B8"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
                <line
                  x1="32"
                  y1="183.5"
                  x2="86"
                  y2="183.5"
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                <rect
                  x="44"
                  y="183"
                  width="82"
                  height="6"
                  rx="3"
                  fill="#94A3B8"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
                <path
                  d="M34 140C34 136 37 134 41 134H105C109 134 112 136 113 140L118 183H40L34 140Z"
                  fill="url(#laptopLid)"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                />
                <path
                  d="M39 137H106"
                  stroke="#E2E8F0"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* 노트북 화면 코드 심볼 </> */}
                <path
                  d="M64 153L56 159L64 165M88 153L96 159L88 165M79 151L73 167"
                  stroke={isSleeping ? "#64748B" : "#E0F2FE"}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}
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
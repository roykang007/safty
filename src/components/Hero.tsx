import React, { useState, useEffect } from "react";
import { ActiveTab } from "../types";
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  Bookmark, 
  Calendar, 
  Rss, 
  ExternalLink,
  Flame,
  Award,
  Video,
  X,
  Plus
} from "lucide-react";

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
}

// Slideware configuration
const SLIDES = [
  {
    id: 1,
    title: "대한스마트안전협회",
    subtitle: "미래 안전을 선도하는 혁신",
    description: "4차 산업 IoT 융합 기술을 통한 완벽한 스마트 입체 재해 차단망 구축",
    tag: "KSSA VISION",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "드론 정찰 실시간 관제 시스템",
    subtitle: "취약구역 공중 입체 진단 및 검측",
    description: "눈에 보이지 않는 타워크레인 및 대규모 현장의 추락 사각지대 지능형 스캔",
    tag: "DRONE TECH",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "작업자 안심 웨어러블 워치",
    subtitle: "생체 생존율 극대화 모니터링",
    description: "밀폐지대 내 실시간 유해가스 농도 전송 및 심박수 저하 원격 자동 SOS",
    tag: "IOT SENSOR",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "AI 지능형 비전 서버 연동",
    subtitle: "실시간 화재 및 안전장구 이탈 방지",
    description: "오검출률 0.01% 이하의 딥러닝 모듈이 실시간 상황을 포착하여 예방 제어",
    tag: "AI CCTV",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop"
  }
];

// Mock Document Index for Live Search
const SEARCH_DATABASE = [
  {
    title: "중대재해법 확대 시행령 제45조 안전보건 대행 가이드라인",
    category: "사업지침서",
    tab: ActiveTab.Business,
    snippet: "상시 근로자 규모별 준수 핵심 의무 조항 심사 요강과 스마트 기기 가이드 제공"
  },
  {
    title: "스마트 가스다중센서 규격 수량 성능인증 합격 기준표",
    category: "인증장비",
    tab: ActiveTab.Solutions,
    snippet: "실시간 유해가스 오검출 범위 및 인증서가 입찰 가점에 미치는 필수 궤적 분석"
  },
  {
    title: "자이로 탑계 스마트 헬멧 추락 센서 안전인증 가이드",
    category: "인증장비",
    tab: ActiveTab.Solutions,
    snippet: "스마트 헬멧 자이로 주파수 2.4GHz 무선 적합성 및 갱신 대행 요강 수록"
  },
  {
    title: "2026년도 소규모 고위험 위험 작업장 무상 컨설팅 사전 접수서",
    category: "회원가입",
    tab: ActiveTab.Membership,
    snippet: "KSSA 행정 자문위원회 주관 무상 정밀 실사 진단 및 국비 지원 예산 편성 신청"
  },
  {
    title: "스마트 안전 보급 확산 포럼 및 창립 발기인 총회록",
    category: "알림마당",
    tab: ActiveTab.Community,
    snippet: "초대 회장 인사말 및 300여 얼라이언스 연합 대표 정량 지표 데이터 보고"
  },
  {
    title: "협회 신임 정회원사 및 특별기업 회원 자격 안내",
    category: "회원가입",
    tab: ActiveTab.Membership,
    snippet: "스마트 기기 규격 시험 심사 수수료 최대 35% 감면 혜택 및 연판 뉴스 보도 지원"
  },
  {
    title: "AI 지능형 다차원 폐쇄회로(CCTV) 현장 검측 표준",
    category: "인증장비",
    tab: ActiveTab.Solutions,
    snippet: "딥러닝 기반 낙상, 화재, 안전모 미착용 실시간 통제 인터페이스 규정"
  },
  {
    title: "스마트 UWB 중장비 협착 방지 접근 센싱 가이드",
    category: "인증장비",
    tab: ActiveTab.Solutions,
    snippet: "크레인, 포크레인, 지게차 정밀 원격 자동 정지 및 제어 반경 수립 요강"
  }
];

const RECOMMENDED_TAGS = ["스마트안전", "자격증", "안전교육", "이재용공동", "스스마붕인"];

// Newsroom mockup articles representing the real reference image
const NEWSROOM_ARTICLES = [
  {
    id: 1,
    category: "보도자료",
    title: "제1회 일본인 유학생 한국 기업 탐방 프로그램(한일 커리어로)",
    date: "2026-05-28",
    content: "한일 커리어로(1기), 첫 글로벌 인재 교류 프로그램 개최 - [삼성·한화] 첨단 제조 현장에서 한국 대기업의 글로벌 경쟁력 확인 · [넷마블·네이버] 글로벌 K-IT 클라우드 및 안전 가상화 훈련 가동 견학 수록"
  },
  {
    id: 2,
    category: "보도자료",
    title: "2026년 6월 전망 기업경기동향조사(BSI)",
    date: "2026-05-27",
    content: "제조 및 일반 대기업군 중대재해처벌법 대비 스마트 인프라 안전 가구 투자 지수 상승 국면 진단. 스마트 IoT 기기 갱신 선임률이 상승 가시화되었습니다."
  },
  {
    id: 3,
    category: "보도자료",
    title: "2026 한경협 경영자 제주하계포럼 개최 예고",
    date: "2026-05-26",
    content: "초대형 시공 얼라이언스 및 안전 기술인 400여 명 초청 미래 신성장 동력 및 ESG 안전관리 디지털 가이드라인 연대 구축 비전 합의 식순 배포."
  },
  {
    id: 4,
    category: "보도자료",
    title: "한경협, 한국회계기준원 공동 2026 ESG포럼 개최",
    date: "2026-05-26",
    content: "지속가능경영 실사 규범과 기후 공공 공시 의무화에 따른 스마트 예방 설비 감가상각 가산 혜택 및 협회 공식 권장 실사례 등기 공유 보고서 포함."
  }
];

// Photo Gallery thumbnail URLs (Unsplash)
const GALLERY_ITEMS = [
  {
    id: 101,
    title: "KSSA 국가 스마트안전 우수기자재 실증 심의회",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
    desc: "학계 위원 및 대기업 시공 주체들이 스마트 장치의 상호 전파 호환 규격 및 오검출 억제율 수치를 심의 조사하고 있습니다."
  },
  {
    id: 102,
    title: "대한 스마트 건설 시공사 현장 얼라이언스 조인식",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    desc: "300여 연합사 네트워크 주관, 스마트 기술의 현장 적용성 극대화 및 표준 데이터 인터페이스 공유 협약을 공표하였습니다."
  },
  {
    id: 103,
    title: "안전보건공단 매칭 영세작업장 무상 보증 포럼",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    desc: "소규모 취약 제조사 및 영세 토목 건설인들을 위한 무상 장비 지원 매칭과 컨설팅 우선 수임 갱신 기회에 대해 안내하는 워크숍입니다."
  },
  {
    id: 104,
    title: "스마트 웨어러블 헬멧 자이로 모듈 고도화 기술 분석",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    desc: "안전에 직결되는 센서 주파수 대여 호환 테스트를 연구 개발단에서 첨단 계치 분석기를 가동해 전수 평가하는 실사 세션입니다."
  },
  {
    id: 105,
    title: "KSSA 연합 우수인력 실무 가이단 교육 수료식",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    desc: "중대재해처벌법 전격 극복을 위해 현장에 직 배정되는 국가 자격 기술인 역량 강화 코스 영예의 합격단 단체 기념 컷입니다."
  },
  {
    id: 106,
    title: "고용노동부 인가 미래 스마트 안전 보급 심포지엄",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80",
    desc: "국회 및 관청 입법 실무자, 스마트 기기 제조사 대표단이 모여 대외 무상 국비 보조 수임 확장에 관한 입법 건의를 나눴습니다."
  }
];

export default function Hero({ setActiveTab }: HeroProps) {
  // Slider states
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<typeof SEARCH_DATABASE>([]);

  // Newsroom/Gallery Lightbox & Pagination
  const [selectedPhoto, setSelectedPhoto] = useState<typeof GALLERY_ITEMS[0] | null>(null);
  const [selectedNews, setSelectedNews] = useState<typeof NEWSROOM_ARTICLES[0] | null>(null);
  const [galleryPage, setGalleryPage] = useState(0); // 0 or 1 for toggling photos if needed

  // Autoplay slider effect
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  // Execution search algorithm
  const triggerSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }
    const filtered = SEARCH_DATABASE.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.snippet.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
    setIsSearching(true);
  };

  const handleTagClick = (tag: string) => {
    triggerSearch(tag);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setIsSearching(false);
    setSearchResults([]);
  };

  const handleResultClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Gallery Pagination calculation
  const totalGalleryPages = Math.ceil(GALLERY_ITEMS.length / 3);
  const visibleGalleryItems = GALLERY_ITEMS.slice(galleryPage * 3, (galleryPage + 1) * 3);

  return (
    <div className="w-full bg-slate-950 text-white font-sans">
      
      {/* 1. Main Hero Panel Container: Comprehensive Search & Slideware */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT PANEL: Comprehensive Search Box (통합검색) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-950 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[380px]">
            {/* Visual shine */}
            <div className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-3 right-4 flex items-center gap-1.5 opacity-30 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
              <span className="font-mono text-[9px] tracking-widest text-white uppercase font-bold">KSSA SEARCH ENGINE</span>
            </div>

            <div className="relative z-10 space-y-6">
              {/* Title & Slogan */}
              <div>
                <span className="text-teal-200 text-xs font-mono font-bold tracking-widest block mb-1">
                  Growing Together
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                  <span>통합검색</span>
                  <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </h3>
                <p className="text-teal-200/70 text-xs sm:text-[13px] mt-1.5 leading-relaxed font-sans">
                  인증 제품 품목, 고용부 공문 세칙, 중대재해 컨설팅 등 협회 인가 정보 데이터베이스를 일치 스캔합니다.
                </p>
              </div>

              {/* Dynamic Interactive Input Field */}
              <div className="space-y-3">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-emerald-300">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => triggerSearch(e.target.value)}
                    placeholder="검색어를 입력하세요."
                    className="w-full bg-white text-slate-900 placeholder-slate-400 rounded-full py-3.5 pl-10 pr-12 text-sm font-semibold border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all shadow-inner"
                  />
                  {searchQuery && (
                    <button
                      onClick={handleClearSearch}
                      className="absolute inset-y-0 right-14 flex items-center px-2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  )}
                  <button
                    onClick={() => triggerSearch(searchQuery)}
                    className="absolute right-1.5 top-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-full px-4 py-2 text-2xs sm:text-xs font-black tracking-wide uppercase transition-all shadow-md focus:outline-none"
                  >
                    search
                  </button>
                </div>

                {/* Recommended keywords as tag group */}
                <div className="space-y-2 select-none">
                  <span className="text-[11px] text-teal-100 font-bold block">
                    추천검색어
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {RECOMMENDED_TAGS.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className={`text-[10.5px] font-medium px-3 py-1 rounded-full border transition-all ${
                          searchQuery === tag
                            ? "bg-yellow-400 text-slate-950 border-yellow-400 font-bold"
                            : "bg-emerald-950/40 text-teal-100 border-teal-600/30 hover:border-teal-400 hover:bg-emerald-950/80"
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Matches Overlay Panel */}
            <div className="mt-4 relative z-15">
              {isSearching ? (
                <div className="bg-white/95 text-slate-900 rounded-xl p-4.5 shadow-xl border border-teal-400 max-h-[190px] overflow-y-auto space-y-3 animate-fade-in divide-y divide-slate-100">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-slate-500 font-bold text-3xs tracking-widest font-mono uppercase">
                      MATCHING RESULTS ({searchResults.length})
                    </span>
                    <button 
                      onClick={handleClearSearch}
                      className="text-emerald-700 text-3xs font-black hover:underline"
                    >
                      CLEAR
                    </button>
                  </div>
                  {searchResults.map((result, index) => (
                    <div 
                      key={index} 
                      onClick={() => handleResultClick(result.tab)}
                      className="pt-2.5 first:pt-0 group/result cursor-pointer hover:bg-emerald-50/50 p-1.5 rounded transition-colors"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black px-1.5 py-0.5 rounded leading-none shrink-0 scale-90">
                          {result.category}
                        </span>
                        <h5 className="font-extrabold text-[12px] text-slate-950 truncate group-hover/result:text-emerald-700 transition-colors">
                          {result.title}
                        </h5>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed truncate mt-0.5 min-w-0">
                        {result.snippet}
                      </p>
                    </div>
                  ))}
                  {searchResults.length === 0 && (
                    <p className="text-center text-xs text-slate-400 py-4 font-medium">검색어와 부합하는 세부 데이터가 없습니다.</p>
                  )}
                </div>
              ) : (
                <div className="text-[10px] text-teal-200/50 font-mono flex items-center justify-between">
                  <span>© KSSA ICT 검색 관제 모듈 활성화</span>
                  <span>v1.26 Stable</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: Highly Polished Slideware (슬라이드소개란) */}
          <div 
            className="lg:col-span-8 bg-slate-900 rounded-2xl relative overflow-hidden flex flex-col justify-between shadow-2xl border border-slate-800 min-h-[380px]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Sliding Image Background */}
            <div className="absolute inset-0 z-0">
              {SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  style={{ backgroundImage: `url(${slide.image})` }}
                  className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
                    idx === currentSlide ? "opacity-85 sm:opacity-90 scale-100 relative" : "opacity-0 scale-110 pointer-events-none"
                  }`}
                />
              ))}
              {/* Overlay Vignette: Rich deep shadowing on the left for crisp contrast under text, completely transparent on the right for full image visibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/40 to-transparent z-1" />
            </div>

            {/* Dynamic Slider Overlay Text & Content */}
            <div className="relative z-10 p-6 sm:p-9 flex flex-col justify-between h-full max-w-xl bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent">
              {/* Top tag & Auto label */}
              <div>
                <span className="bg-blue-600 text-white font-mono text-[10px] font-black px-2.5 py-1 rounded inline-block uppercase tracking-wider mb-4 animate-pulse">
                  {SLIDES[currentSlide].tag}
                </span>
                <span className="text-blue-400 text-xs font-mono font-bold block mb-1">
                  KSSA SMART SOLUTIONS
                </span>
                
                {/* Hero Slide headings */}
                <h2 className="text-2.5xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight uppercase select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]">
                  {SLIDES[currentSlide].title}
                </h2>
                <p className="text-blue-200 font-bold text-sm sm:text-base mt-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  {SLIDES[currentSlide].subtitle}
                </p>
                <p className="text-slate-100 text-xs sm:text-sm mt-3 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-medium">
                  {SLIDES[currentSlide].description}
                </p>
              </div>

              {/* Action and manual arrows in bottom bar */}
              <div className="pt-8 flex items-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab(ActiveTab.Solutions);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-[12.5px] px-5 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow-lg shadow-blue-500/20"
                >
                  <span>인증 장비 확인</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => {
                    setActiveTab(ActiveTab.Membership);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-slate-950/80 border border-slate-700 hover:border-slate-500 text-slate-200 font-bold text-[12.5px] px-4 py-3 rounded-xl transition-colors shrink-0"
                >
                  회원사 신청
                </button>
              </div>
            </div>

            {/* Indicators & Prev/Next Manual Arrows */}
            <div className="absolute right-4 bottom-4 z-20 flex items-center gap-3.5 bg-slate-950/80 backdrop-blur-md px-3.5 py-2 rounded-full border border-slate-800">
              
              {/* Bullet Dots */}
              <div className="flex gap-1.5">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentSlide 
                        ? "bg-blue-400 w-4" 
                        : "bg-slate-600 hover:bg-slate-400"
                    }`}
                    title={`Slide ${idx + 1}`}
                  />
                ))}
              </div>

              <span className="w-px h-3.5 bg-slate-800" />

              {/* Text indicator */}
              <span className="font-mono text-[10.5px] font-bold text-slate-400">
                0{currentSlide + 1} / 0{SLIDES.length}
              </span>

              <span className="w-px h-3.5 bg-slate-800" />

              {/* Prev / Next Controls */}
              <div className="flex gap-1">
                <button 
                  onClick={handlePrevSlide}
                  className="w-6.5 h-6.5 rounded-full bg-slate-900 border border-slate-700 hover:border-slate-500 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="이전 슬라이드"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={handleNextSlide}
                  className="w-6.5 h-6.5 rounded-full bg-slate-900 border border-slate-700 hover:border-slate-500 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="다음 슬라이드"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Newsroom and Photo Gallery Sections (Mockup representation) */}
      <section className="bg-slate-100 text-slate-900 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* NEWSROOM SEGMENT (Left - 7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-7.5 border border-slate-20s shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-150 mb-5.5">
                  <h3 className="text-xl font-extrabold text-slate-950 font-sans tracking-tight flex items-center gap-2">
                    <Rss className="w-5 h-5 text-blue-600" />
                    <span>Newsroom</span>
                  </h3>
                  
                  {/* Plus Trigger Button */}
                  <button 
                    onClick={() => {
                      setActiveTab(ActiveTab.Community);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                    title="전체 소식 더보기"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* News bullet lines */}
                <div className="space-y-3">
                  {NEWSROOM_ARTICLES.map((article) => (
                    <div 
                      key={article.id}
                      onClick={() => setSelectedNews(article)}
                      className="p-3.5 rounded-xl border border-slate-150 hover:border-blue-400 bg-slate-50/50 hover:bg-white cursor-pointer transition-all flex items-center justify-between gap-4 font-sans select-none"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="bg-blue-900/10 text-blue-800 text-[9.5px] font-black px-2 py-0.5 rounded border border-blue-500/10 shrink-0">
                            {article.category}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono leading-none">
                            KSSA Press Center
                          </span>
                        </div>
                        <h4 className="font-extrabold text-xs sm:text-[13.5px] text-slate-900 truncate hover:text-blue-600 transition-colors">
                          {article.title}
                        </h4>
                      </div>
                      
                      <span className="text-[10px] sm:text-xs text-slate-400 font-mono tracking-tight shrink-0">
                        {article.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-150 flex items-center justify-between text-2xs text-slate-400 font-mono">
                <span>※ 제목을 선택하면 보도 기사 전단을 읽어보실 수 있습니다.</span>
                <span>사무 배포 총괄실</span>
              </div>
            </div>

            {/* PHOTO GALLERY SEGMENT (Right - 5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7.5 border border-slate-20s shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-150 mb-5.5">
                  <h3 className="text-xl font-extrabold text-slate-950 font-sans tracking-tight flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-600" />
                    <span>Photo Gallery</span>
                  </h3>
                  
                  {/* Small paginator for pictures */}
                  <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    <button
                      onClick={() => setGalleryPage((prev) => Math.max(0, prev - 1))}
                      disabled={galleryPage === 0}
                      className={`w-6.5 h-6.5 rounded-md flex items-center justify-center transition-colors ${
                        galleryPage === 0 
                          ? "text-slate-300 cursor-not-allowed" 
                          : "text-slate-650 hover:bg-white hover:shadow-xs"
                      }`}
                      title="이전 사진 그룹"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[9.5px] font-mono px-1 text-slate-500 font-bold">
                      {galleryPage + 1}/{totalGalleryPages}
                    </span>
                    <button
                      onClick={() => setGalleryPage((prev) => Math.min(totalGalleryPages - 1, prev + 1))}
                      disabled={galleryPage === totalGalleryPages - 1}
                      className={`w-6.5 h-6.5 rounded-md flex items-center justify-center transition-colors ${
                        galleryPage === totalGalleryPages - 1 
                          ? "text-slate-300 cursor-not-allowed" 
                          : "text-slate-650 hover:bg-white hover:shadow-xs"
                      }`}
                      title="다음 사진 그룹"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 3 columns photo template */}
                <div className="grid grid-cols-3 gap-3">
                  {visibleGalleryItems.map((photo) => (
                    <div 
                      key={photo.id}
                      onClick={() => setSelectedPhoto(photo)}
                      className="group/photo cursor-pointer relative rounded-xl overflow-hidden aspect-video border border-slate-200 bg-slate-100 transition-all shadow-2xs hover:shadow-md hover:border-emerald-400 select-none/gallery"
                    >
                      <img 
                        src={photo.image} 
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/photo:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-end p-2">
                        <span className="text-[10px] text-white font-bold leading-tight line-clamp-1 truncate block w-full">
                          {photo.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-slate-500 text-[11px] leading-relaxed mt-4 bg-emerald-50/50 p-3 rounded-lg border border-emerald-100/50">
                  📷 <strong>KSSA 현장 실적:</strong> 본 사진들은 자문위원 훈련 세션 및 시공사 스마트 무재해 실무 조평 전단 검인 경력 기록입니다.
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-150 flex items-center justify-between text-3xs text-slate-400 font-mono">
                <span>클릭하면 상세 인가 해설과 원본 확대</span>
                <span>대한 스마트 연구원</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. LIGHTBOX POPUP MODALS FOR NEWSROOM & PHOTO GALLERY */}
      {/* 3A. News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-up relative">
            
            {/* Modal Hero Header */}
            <div className="bg-slate-900 text-white p-5">
              <span className="bg-blue-600 text-white text-[9px] font-black tracking-widest px-2.5 py-1 rounded uppercase mb-1.5 inline-block">
                {selectedNews.category}
              </span>
              <h4 className="text-base sm:text-lg font-black leading-snug">
                {selectedNews.title}
              </h4>
              <p className="text-2xs text-slate-400 font-mono mt-1">
                게시 발행일: {selectedNews.date} · KSSA 공식 기획처공문
              </p>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 space-y-4 max-h-[300px] overflow-y-auto text-xs sm:text-sm leading-relaxed text-slate-700">
              <p className="whitespace-pre-line font-medium text-slate-800">
                {selectedNews.content}
              </p>
              
              <div className="bg-blue-50 border border-blue-100 p-3.5 rounded-xl text-3xs sm:text-2xs text-slate-500 space-y-1">
                <p>• 사단법인 대한스마트안전협회는 관련 법률 준수를 전제로 공공 보도자료의 가감 없는 대행 공유 및 배포를 지원합니다.</p>
                <p>• 원본의 추가 검측 자료 및 수량 지원 현황을 보시려면 '공식 아람마당' 탭으로 전환해 주십시오.</p>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="bg-slate-50 p-4 border-t border-slate-150 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  setSelectedNews(null);
                  setActiveTab(ActiveTab.Community);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors"
              >
                상세공문 뷰어 가기
              </button>
              <button
                onClick={() => setSelectedNews(null)}
                className="bg-slate-200 hover:bg-slate-350 text-slate-700 font-bold text-xs px-4 py-2 rounded-lg transition-colors"
              >
                닫기
              </button>
            </div>

            <button 
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 3B. Photo Gallery Detail Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl animate-scale-up relative">
            
            <div className="relative aspect-video w-full bg-black">
              <img 
                src={selectedPhoto.image} 
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded inline-block">
                KSSA PHOTO RECORD
              </span>
            </div>

            <div className="p-5.5 space-y-3">
              <h4 className="text-base sm:text-lg font-extrabold text-white">
                {selectedPhoto.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-350 leading-relaxed font-sans">
                {selectedPhoto.desc}
              </p>
              
              <div className="pt-2 flex items-center justify-between text-3xs font-mono text-slate-500 border-t border-slate-800">
                <span>인가 촬영 등록 기장: 제2026-GALLERY호</span>
                <span>무단 전용 금지</span>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="bg-slate-955 p-3.5 border-t border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4.5 py-2 rounded-xl transition-colors shrink-0"
              >
                확인 및 닫기
              </button>
            </div>

            <button 
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-1.5 rounded-full transition-colors z-20"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

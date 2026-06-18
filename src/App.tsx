/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ActiveTab } from "./types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import BusinessSection from "./components/BusinessSection";
import SolutionsSection from "./components/SolutionsSection";
import MembershipSection from "./components/MembershipSection";
import CommunitySection from "./components/CommunitySection";
import Footer from "./components/Footer";
import { 
  ArrowRight, 
  Landmark, 
  BadgeCheck, 
  FileText, 
  MonitorCheck,
  Award,
  Users2,
  Youtube,
  BookOpen,
  Instagram,
  HeartHandshake,
  X,
  Send,
  CheckCircle2,
  Play,
  Pause,
  ChevronRight,
  ShieldCheck,
  FileCheck
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.Home);

  // Quick Menu Modal Controller
  // "license" | "youtube" | "blog" | "instagram" | "suggestion" | null
  const [activeQuickModal, setActiveQuickModal] = useState<string | null>(null);

  // Quick Menu Sub-states
  // 1. License Check States
  const [licenseQuery, setLicenseQuery] = useState("");
  const [searchedLicense, setSearchedLicense] = useState<boolean>(false);
  const [certifiedResult, setCertifiedResult] = useState<{
    company: string;
    level: string;
    serial: string;
    date: string;
    valid: boolean;
  } | null>(null);

  const handleLicenseSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseQuery.trim()) return;
    
    // Interactive search simulating verified smart safety grade-A rosters
    const query = licenseQuery.toLowerCase().trim();
    if (query.includes("솔텍") || query.includes("스마트") || query.includes("현대") || query.includes("삼성") || query.includes("113")) {
      setCertifiedResult({
        company: licenseQuery,
        level: "스마트안전기자재 S등급 (최우수)",
        serial: "KSSA-CERT-2026-098",
        date: "2026년 03월 10일 발급 (유효기간 3년)",
        valid: true
      });
    } else {
      setCertifiedResult({
        company: licenseQuery,
        level: "스마트안전기자재 일반인증사",
        serial: "KSSA-CERT-2026-241",
        date: "2026년 05월 19일 발급 (유효기간 2년)",
        valid: true
      });
    }
    setSearchedLicense(true);
  };

  // 2. YouTube Video Simulated State
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(34); // simulated seconds

  // 3. Suggestion Desk States
  const [suggestionForm, setSuggestionForm] = useState({
    name: "",
    email: "",
    category: "제안", // 제안 | 건의 | 신고
    message: ""
  });
  const [submittedSuggestions, setSubmittedSuggestions] = useState<Array<any>>([]);
  const [showSuggestionSuccess, setShowSuggestionSuccess] = useState(false);
  const [suggestionReceiptId, setSuggestionReceiptId] = useState("");

  const handleSuggestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestionForm.name || !suggestionForm.message) {
      alert("필수 항목을 기입해 주십시오.");
      return;
    }

    const receipt = `KSSA-SUG-${Math.floor(100000 + Math.random() * 900000)}`;
    const newSug = {
      ...suggestionForm,
      id: Date.now(),
      receiptId: receipt,
      date: new Date().toLocaleDateString()
    };

    setSubmittedSuggestions([newSug, ...submittedSuggestions]);
    setSuggestionReceiptId(receipt);
    setShowSuggestionSuccess(true);
    setSuggestionForm({ name: "", email: "", category: "제안", message: "" });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between selection:bg-blue-500 selection:text-white relative">
      
      {/* Sticky Global Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Tab Routing Layout */}
      <main className="flex-1">
        {activeTab === ActiveTab.Home && (
          <div className="animate-fade-in space-y-0">
            {/* Interactive Hero & Stats */}
            <Hero setActiveTab={setActiveTab} />

            {/* Quick-Access Bento Grid (Home Preview Segment) */}
            <section className="py-16 md:py-24 bg-white text-slate-900 border-b border-slate-150">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                  <div>
                    <span className="text-blue-600 font-bold font-mono uppercase tracking-widest text-xs block mb-2">
                      KSSA Quick Dashboard
                    </span>
                    <h2 className="text-2.5xl sm:text-4xl font-extrabold tracking-tight text-slate-955 font-sans">
                      스마트 안전 기술 추진 핵심 지침서
                    </h2>
                  </div>
                  <p className="text-slate-550 text-xs sm:text-sm max-w-md leading-relaxed font-sans">
                    중대재해처벌법 전격 대응을 위한 스마트 안전장비의 고용노동부 인증 기준을 신속 확인하고 지원 항목을 사전 매칭해 보실 수 있습니다.
                  </p>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Item 1: Executive Callout (8 Cols) */}
                  <div className="md:col-span-8 bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-md">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.1),transparent_50%)]" />
                    
                    <div className="space-y-4 relative z-10">
                      <div className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-400/20 px-3 py-1 rounded-md text-[10.5px] text-blue-400 font-bold font-mono">
                        <Landmark className="w-3.5 h-3.5" />
                        <span>KSSA 공식 성명 제안</span>
                      </div>
                      
                      <h3 className="text-xl sm:text-2.5xl font-extrabold tracking-tight leading-snug">
                        "아날로그식 재해 감시설비의 한계, <br />
                        센서·인공지능 결합만이 영세 근로자를 살릴 구제책입니다."
                      </h3>
                      
                      <p className="text-slate-400 text-xs sm:text-[13.5px] leading-relaxed max-w-2xl font-sans font-normal">
                        중대재해처벌법 시행령 제45조 가이드에 근거하여, 스마트 검측 네트워크는 단순 사후 기록을 넘어 일촉즉발의 화재, 낙상, 가스 검출 및 UWB 중장비 협착 등을 기체화해 원격 사전 차단하는 전파 지능형 예방 플랫폼으로 거듭나야 합니다.
                      </p>
                    </div>

                    <div className="pt-8 border-t border-slate-800 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 text-xs sm:text-sm">
                      <span className="font-extrabold text-slate-200 font-sans">
                        초대 협회장 안홍기 · 행정 자문위원단 수임록
                      </span>
                      <button 
                        onClick={() => setActiveTab(ActiveTab.About)}
                        className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 group whitespace-nowrap text-xs md:text-sm"
                      >
                        <span>CEO 인사말 더 깊이 읽기</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>

                  {/* Item 2: Serious Accident Punishment Law summary (4 Cols) */}
                  <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-orange-600 flex items-center justify-center mb-5 shrink-0">
                        <BadgeCheck className="w-5.5 h-5.5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 font-sans">
                        중대재해처벌법 정 정합 가이드
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans mb-4">
                        상시 근로자 규모별 법안 확대에 따른 공정 핵심 의무 조항을 심사하며 스마트 IOT 설비 설치 유무가 안전 보건 수립에 주는 핵심 감액 혜택 정리를 공급합니다.
                      </p>
                    </div>
                    <button 
                      onClick={() => setActiveTab(ActiveTab.Business)}
                      className="text-slate-900 hover:text-blue-600 font-bold flex items-center gap-1 group text-xs sm:text-sm"
                    >
                      <span>수임 추진사업 뷰어</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Item 3: Quick Certified Product Showcase (4 Cols) */}
                  <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-5 shrink-0">
                        <MonitorCheck className="w-5.5 h-5.5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 font-sans">
                        성능 인증 장비 라인업
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans mb-4">
                        자이로 스마트헬멧, 가스다중센스, AI CCTV 등 호환 평가에 합격한 대표 첨단 기자재들의 규격 및 실증 도입 효율표를 원스톱 확인하세요.
                      </p>
                    </div>
                    <button 
                      onClick={() => setActiveTab(ActiveTab.Solutions)}
                      className="text-slate-900 hover:text-blue-600 font-bold flex items-center gap-1 group text-xs sm:text-sm"
                    >
                      <span>장비 라이브 카탈로그</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Item 4: Apply for corporate networking (8 Cols) */}
                  <div className="md:col-span-8 bg-slate-950 text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-slate-800 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="space-y-3 relative z-10">
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight font-sans">
                        자사 현장의 디지털 전환 첫걸음, <br />
                        KSSA 협회 회원사 합류 및 무상 컨설팅 심의회
                      </h3>
                      
                      <p className="text-slate-400 text-xs sm:text-[13px] leading-relaxed max-w-2xl font-sans">
                        현재까지 현대건설, 삼성물산 등 일류 건설망 및 원격 계측 IOT 주역 300여 개 공급 기업들이 협력 얼라이언스를 맺고 표준 데이터 인터페이스를 공유하고 있습니다. 소규모 전파 취약 공사장 무료 피드백 트랙도 활발히 제공하오니 지금 참여해 보세요.
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-900 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 text-xs">
                      <span className="text-slate-500 font-sans">
                        ※ 정회원 승인 시 협회 가입 증서 수여 및 전파 성능평가 수수료 감면 대상 등록
                      </span>
                      
                      <button 
                        onClick={() => setActiveTab(ActiveTab.Membership)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg flex items-center gap-1.5 self-start sm:self-center tracking-wide shadow-lg shadow-blue-500/10 transition-colors"
                      >
                        <span>실시간 가입서 전탁문 작성</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </section>
          </div>
        )}

        {activeTab === ActiveTab.About && <AboutSection />}
        {activeTab === ActiveTab.Business && <BusinessSection />}
        {activeTab === ActiveTab.Solutions && <SolutionsSection />}
        {activeTab === ActiveTab.Membership && <MembershipSection />}
        {activeTab === ActiveTab.Community && <CommunitySection />}
      </main>

      {/* 3. VERTICAL QUICK MENU (우측 끝 세로 퀵메뉴) */}
      <aside className="fixed right-3.5 top-1/4 z-40 flex flex-col items-center gap-2 max-w-xs select-none">
        {/* Rounded Capsule Container */}
        <div className="bg-white/95 border border-slate-200/80 rounded-2xl shadow-2xl p-3 flex flex-col items-center gap-3.5 backdrop-blur-md">
          
          {/* Item 1: 자격증 (Certified License search popup launcher) */}
          <button
            onClick={() => setActiveQuickModal(activeQuickModal === "license" ? null : "license")}
            className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
              activeQuickModal === "license" 
                ? "bg-blue-600 text-white" 
                : "bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-600"
            }`}
            title="자격증 검증 시스템"
          >
            <Award className="w-5.5 h-5.5 stroke-[2]" />
            <span className="text-[8.5px] font-extrabold leading-none">자격증</span>
          </button>

          {/* Item 2: 회원서비스 (Direct subscription path link) */}
          <button
            onClick={() => {
              setActiveTab(ActiveTab.Membership);
              window.scrollTo({ top: 0, behavior: "smooth" });
              setActiveQuickModal(null);
            }}
            className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
              activeTab === ActiveTab.Membership
                ? "bg-blue-100 text-blue-600 border border-blue-200"
                : "bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-blue-600"
            }`}
            title="회원가입 서비스"
          >
            <Users2 className="w-5.5 h-5.5 stroke-[2]" />
            <span className="text-[8.5px] font-extrabold leading-none">회원서비스</span>
          </button>

          {/* Item 3: YouTube Simulated Channel */}
          <button
            onClick={() => setActiveQuickModal(activeQuickModal === "youtube" ? null : "youtube")}
            className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
              activeQuickModal === "youtube" 
                ? "bg-red-600 text-white" 
                : "bg-slate-50 hover:bg-slate-100 text-red-600 hover:bg-red-50"
            }`}
            title="유튜브 비디오 보기"
          >
            <Youtube className="w-5.5 h-5.5 stroke-[2]" />
            <span className="text-[8.5px] font-extrabold leading-none text-slate-600">YouTube</span>
          </button>

          {/* Item 4: Naver Blog style launcher */}
          <button
            onClick={() => setActiveQuickModal(activeQuickModal === "blog" ? null : "blog")}
            className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
              activeQuickModal === "blog" 
                ? "bg-emerald-600 text-white" 
                : "bg-slate-50 hover:bg-slate-100 text-emerald-600 hover:bg-emerald-50"
            }`}
            title="KSSA 기술 블로그"
          >
            <BookOpen className="w-5.5 h-5.5 stroke-[2]" />
            <span className="text-[8.5px] font-extrabold leading-none text-slate-600">블로그</span>
          </button>

          {/* Item 5: Instagram style launcher */}
          <button
            onClick={() => setActiveQuickModal(activeQuickModal === "instagram" ? null : "instagram")}
            className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
              activeQuickModal === "instagram" 
                ? "bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white" 
                : "bg-slate-50 hover:bg-slate-100 text-purple-600 hover:bg-purple-50"
            }`}
            title="인스타그램 활동 일지"
          >
            <Instagram className="w-5.5 h-5.5 stroke-[2]" />
            <span className="text-[8.5px] font-extrabold leading-none text-slate-600">Instagram</span>
          </button>

          {/* Item 6 (BOTTOM BLOCK): 제안/건의함 (Vertically styled solid green button) */}
          <button
            onClick={() => setActiveQuickModal(activeQuickModal === "suggestion" ? null : "suggestion")}
            className={`w-11 py-2 px-1 rounded-xl flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
              activeQuickModal === "suggestion"
                ? "bg-slate-900 text-white shadow-inner"
                : "bg-emerald-700 text-white hover:bg-emerald-800 shadow-md shadow-emerald-700/10"
            }`}
            title="제안 및 건의 의견 데스크"
          >
            <HeartHandshake className="w-4 h-4 text-yellow-300 animate-bounce" />
            <div className="flex flex-col text-[8.5px] font-black tracking-tight text-center leading-tight [writing-mode:vertical-rl] select-none uppercase py-0.5 whitespace-nowrap">
              제안/건의함
            </div>
          </button>

        </div>
      </aside>

      {/* 4. MODALS HOSTED BY PERSISTENT STICKY QUICK MENU */}
      
      {/* 4A. LICENSE CHECK POPUP */}
      {activeQuickModal === "license" && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-up relative">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-850 p-5.5 text-white">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-300" />
                <h4 className="font-extrabold text-lg tracking-tight font-sans">KSSA 공식 자격증 검증 데스크</h4>
              </div>
              <p className="text-blue-100 text-xs mt-1 font-sans">
                자사 혹은 파트너사의 기인증 부여 여부를 실시간 검색해 보세요.
              </p>
            </div>

            <div className="p-6 space-y-4">
              <form onSubmit={handleLicenseSearch} className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">회사명 또는 사업자고유번호 입력 *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={licenseQuery}
                    onChange={(e) => setLicenseQuery(e.target.value)}
                    placeholder="예) (주)스마트솔텍 또는 113"
                    className="flex-1 bg-slate-50 border border-slate-250 rounded-lg p-2.5 text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 text-white font-bold text-xs px-4.5 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer shrink-0"
                  >
                    검색
                  </button>
                </div>
              </form>

              {/* Dynamic Certificate Outputs */}
              {searchedLicense && certifiedResult && (
                <div className="p-4 bg-slate-50 rounded-xl border border-blue-100 space-y-3.5 animate-fade-in text-xs font-sans relative overflow-hidden">
                  <div className="absolute right-2 bottom-2 text-slate-200 select-none opacity-40">
                    <CheckCircle2 className="w-16 h-16 stroke-[1]" />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 bg-blue-50 text-[9px] font-black px-2 py-0.5 rounded leading-none border border-blue-200 uppercase tracking-widest font-mono">
                      KSSA CERTIFIED
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">No.{certifiedResult.serial}</span>
                  </div>

                  <div className="space-y-1.5 relative z-10">
                    <p className="text-slate-550 block text-[10px] uppercase font-bold tracking-wider">검인 대상 상호명</p>
                    <p className="font-extrabold text-base text-slate-900">{certifiedResult.company}</p>
                    
                    <p className="text-slate-550 block text-[10px] uppercase font-bold tracking-wider pt-1">인증 등급 분류</p>
                    <p className="font-extrabold text-xs text-blue-800">{certifiedResult.level}</p>

                    <p className="text-slate-450 text-[10.5px] mt-1 pr-6">
                      • {certifiedResult.date}에 발급되어 현재 <strong>자격 유효(VALID)</strong> 상태로 등록 및 인가 보건 안전망 효력이 완벽 유지되고 있습니다.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-150 flex justify-end gap-2 text-xs">
              {searchedLicense && (
                <button
                  onClick={() => {
                    setSearchedLicense(false);
                    setLicenseQuery("");
                    setCertifiedResult(null);
                  }}
                  className="text-slate-500 hover:text-slate-800 font-bold px-3 transition-colors text-xs"
                >
                  다시 검색
                </button>
              )}
              <button
                onClick={() => setActiveQuickModal(null)}
                className="bg-slate-900 text-white font-bold px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                닫기
              </button>
            </div>

            <button
              onClick={() => setActiveQuickModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 4B. YOUTUBE CHANNEL MODAL */}
      {activeQuickModal === "youtube" && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-up relative font-sans">
            <div className="bg-red-600 p-5.5 text-white flex items-center gap-2">
              <Youtube className="w-7 h-7 text-white" />
              <div>
                <h4 className="font-extrabold text-lg tracking-tight">KSSA 스마트 안전 홍보 비디오 연판</h4>
                <p className="text-red-100 text-xs font-medium">조회수 12.4만회 · KSSA 안전 연구교육원</p>
              </div>
            </div>

            {/* Simulated Live Player Canvas */}
            <div className="relative aspect-video bg-black flex flex-col justify-between p-4 text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_60%)]" />
              
              {/* Drone Camera overlay simulation */}
              <div className="absolute inset-x-0 inset-y-0 p-4 flex flex-col justify-between font-mono text-[9px] opacity-75">
                <div className="flex justify-between items-start">
                  <span>REC ● 01:21:05</span>
                  <span>UAV CH. A08</span>
                </div>
                <div className="text-center text-xs tracking-widest text-emerald-400 uppercase font-bold animate-pulse">
                  스마트 드론 자율 정찰 관제 중
                </div>
                <div className="flex justify-between items-end">
                  <span>LAT: 35.1795° N</span>
                  <span>LNG: 129.0756° E</span>
                </div>
              </div>

              {/* Top info */}
              <div className="relative z-10 flex justify-between text-xs">
                <span className="bg-black/60 px-2 py-1 rounded">제3섹터: 고위험 추락 사각지대 지형 스캐닝</span>
                <span className="text-red-500 font-bold">&#9679; LIVE</span>
              </div>

              {/* Center Play Button Overlay */}
              <div className="relative z-10 flex justify-center items-center">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-14 h-14 rounded-full bg-red-600/90 text-white flex items-center justify-center hover:bg-red-700 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-600/20 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                </button>
              </div>

              {/* Player UI controls */}
              <div className="relative z-10 space-y-2 bg-black/40 backdrop-blur-xs p-2 rounded-lg">
                <div className="h-1 bg-slate-700 rounded-full overflow-hidden w-full relative">
                  <div 
                    className="absolute inset-y-0 left-0 bg-red-600 transition-all duration-300"
                    style={{ width: `${(currentTime / 80) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-300">
                  <div className="flex items-center gap-3">
                    <span>{`00:${currentTime}`} / 01:20</span>
                    <span className="font-bold text-red-400">자막 버퍼 완료</span>
                  </div>
                  <span>HD 1080p</span>
                </div>
              </div>
            </div>

            <div className="p-5.5 space-y-2 text-xs text-slate-650">
              <p className="font-extrabold text-slate-800">
                [KSSA 기획] 스마트 사각지대 및 웨어러블 유기 매칭 훈련 실무
              </p>
              <p className="font-sans leading-relaxed">
                현재 전국 120여 개 메이저 건설 소장에 배포되어 기기 호환성 주파수 정밀 검측의 가이드가 되고 있는 정식 자문 위원 연방 자료 필름입니다. 
              </p>
            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-150 flex justify-end gap-2 font-sans">
              <button
                onClick={() => {
                  setActiveQuickModal(null);
                  setActiveTab(ActiveTab.Community);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4.5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                동영상 연합자료실 가기
              </button>
              <button
                onClick={() => setActiveQuickModal(null)}
                className="bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-lg hover:bg-slate-300 transition-colors"
              >
                닫기
              </button>
            </div>

            <button
              onClick={() => setActiveQuickModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 4C. KSSA BLOG DRAWER */}
      {activeQuickModal === "blog" && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-up relative font-sans">
            <div className="bg-emerald-600 p-5.5 text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-white" />
              <div>
                <h4 className="font-extrabold text-lg tracking-tight">KSSA ICT 스마트 안전 기술블로그</h4>
                <p className="text-emerald-100 text-xs">최신 ICT 주파수 가이단 및 중대재해 정보 수록</p>
              </div>
            </div>

            <div className="p-5.5 space-y-4 max-h-[320px] overflow-y-auto divide-y divide-slate-150">
              
              {/* Blog 1 */}
              <div className="first:pt-0 pt-3 space-y-1 text-xs">
                <span className="text-emerald-700 font-mono text-[9px] font-black block">TECH GUIDE · 2026-06-12</span>
                <h5 className="font-extrabold text-[13.5px] text-slate-950 hover:text-emerald-700 transition-colors">
                  UWB 초광대역 근접 센서 연동 시 최적의 안전 궤적 반경 산정 요령
                </h5>
                <p className="text-slate-550 leading-relaxed pr-2">
                  포크레인 회전축 및 지게차 후진 감속 전파가 현장의 물림 협착 사고를 방지하기 위해서는 최적의 3.5M 감지 구간 설정 및 자이로 정밀 적합 필수가 중요합니다...
                </p>
              </div>

              {/* Blog 2 */}
              <div className="pt-3 space-y-1 text-xs">
                <span className="text-emerald-700 font-mono text-[9px] font-black block">POLICY UPDATE · 2026-06-03</span>
                <h5 className="font-extrabold text-[13.5px] text-slate-950 hover:text-emerald-700 transition-colors">
                  고물가 시대 영세 소규모 고위험 사업장 무상 보조기기 매칭 합격 노하우
                </h5>
                <p className="text-slate-550 leading-relaxed pr-2">
                  안전보건공단에서 제공하는 2026년도 상반기 스마트기기 국비 무상 보조 사업의 자격 매칭 및 KSSA 정회원 가입에 따른 추천서 등기 수취 요강집 배포...
                </p>
              </div>

              {/* Blog 3 */}
              <div className="pt-3 space-y-1 text-xs">
                <span className="text-emerald-700 font-mono text-[9px] font-black block">STANDARD INTERFACE · 2026-05-20</span>
                <h5 className="font-extrabold text-[13.5px] text-slate-950 hover:text-emerald-700 transition-colors">
                  밀폐공간 일산화탄소/가스 감지 센싱 웨어러블 다중 밴드 운용
                </h5>
                <p className="text-slate-550 leading-relaxed pr-2">
                  공사장 사각지대 지형과 무선 전파가 투과하기 힘든 콘크리트 암벽 지대에서 블루투스 메쉬(Mesh) 그물망 인터페이스 규격을 수립한 정밀 해설지 요강 정보...
                </p>
              </div>

            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-150 flex justify-end gap-2 text-xs">
              <button
                onClick={() => setActiveQuickModal(null)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                확인 및 닫기
              </button>
            </div>

            <button
              onClick={() => setActiveQuickModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 4D. KSSA INSTAGRAM MODAL */}
      {activeQuickModal === "instagram" && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-slate-200 animate-slide-up relative font-sans">
            
            <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 p-5.5 text-white">
              <div className="flex items-center gap-2">
                <Instagram className="w-6 h-6 text-white" />
                <h4 className="font-extrabold text-base tracking-tight">KSSA 공식 인스타그램 피드</h4>
              </div>
              <p className="text-white/80 text-[11px] font-mono">@korea_smart_safety_association</p>
            </div>

            {/* Simulated Instagram photo grid */}
            <div className="p-4 grid grid-cols-3 gap-1.5 bg-slate-50">
              
              {/* Photo 1 */}
              <div className="aspect-square bg-slate-200 rounded border relative overflow-hidden group/insta">
                <img 
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=150&q=80" 
                  alt="Insta" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/insta:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                  ❤️ 321
                </div>
              </div>

              {/* Photo 2 */}
              <div className="aspect-square bg-slate-200 rounded border relative overflow-hidden group/insta">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=150&q=80" 
                  alt="Insta" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/insta:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                  ❤️ 543
                </div>
              </div>

              {/* Photo 3 */}
              <div className="aspect-square bg-slate-200 rounded border relative overflow-hidden group/insta">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=150&q=80" 
                  alt="Insta" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/insta:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                  ❤️ 412
                </div>
              </div>

              {/* Photo 4 */}
              <div className="aspect-square bg-slate-200 rounded border relative overflow-hidden group/insta">
                <img 
                  src="https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=150&q=80" 
                  alt="Insta" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/insta:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                  ❤️ 628
                </div>
              </div>

              {/* Photo 5 */}
              <div className="aspect-square bg-slate-200 rounded border relative overflow-hidden group/insta">
                <img 
                  src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=150&q=80" 
                  alt="Insta" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/insta:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                  ❤️ 721
                </div>
              </div>

              {/* Photo 6 */}
              <div className="aspect-square bg-slate-200 rounded border relative overflow-hidden group/insta">
                <img 
                  src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=150&q=80" 
                  alt="Insta" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/insta:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold">
                  ❤️ 489
                </div>
              </div>

            </div>

            <p className="p-4 text-[11px] text-slate-500 text-center leading-relaxed font-semibold bg-white border-t">
              📢 <strong>#대한스마트안전협회 #KSSA #중대재해예방</strong> <br />
              지속 가능한 쾌적 사업장 인프라 공유 캠페인 진행 중!
            </p>

            <div className="p-3.5 bg-slate-50 border-t flex justify-center text-xs">
              <button
                onClick={() => setActiveQuickModal(null)}
                className="bg-slate-900 text-white font-bold px-4.5 py-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                닫기
              </button>
            </div>

            <button
              onClick={() => setActiveQuickModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 4E. 제안 및 건의 의견 데스크 (SUGGESTION/DRAWER MODAL) */}
      {activeQuickModal === "suggestion" && (
        <div className="fixed inset-y-0 right-0 w-full sm:max-w-md bg-white text-slate-900 z-50 shadow-2.5xl border-l border-slate-200 flex flex-col justify-between font-sans animate-slide-left">
          
          {/* Header */}
          <div className="p-5.5 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-yellow-300" />
              <div>
                <h4 className="font-extrabold text-base tracking-tight">KSSA 제안 및 건의 데스크</h4>
                <p className="text-[10px] text-slate-400 font-mono">KSSA SUGGESTION INTELLIGENCE</p>
              </div>
            </div>
            
            <button
              onClick={() => {
                setActiveQuickModal(null);
                setShowSuggestionSuccess(false);
              }}
              className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core Body Container */}
          <div className="flex-1 p-6 overflow-y-auto space-y-5">
            {!showSuggestionSuccess ? (
              <form onSubmit={handleSuggestionSubmit} className="space-y-4 text-xs">
                <p className="text-slate-500 text-[12px] leading-relaxed">
                  스마트 안전 기기 호환 전파의 애로사항이나 중대재해 컨설팅 피드백 개선방안 및 협회 주요 운영 정책에 관한 무기명 혹은 기명 제안 의견을 보내주시면 실무 위원회 검토 후 이메일 답변을 드립니다.
                </p>

                {/* Name */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1">성함 / 기관명 *</label>
                  <input
                    type="text"
                    required
                    value={suggestionForm.name}
                    onChange={(e) => setSuggestionForm({ ...suggestionForm, name: e.target.value })}
                    placeholder="예) 홍길동 대리 또는 (주)가온테크"
                    className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-emerald-600 focus:outline-none focus:border-transparent transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1">대표 이메일 주소 *</label>
                  <input
                    type="email"
                    required
                    value={suggestionForm.email}
                    onChange={(e) => setSuggestionForm({ ...suggestionForm, email: e.target.value })}
                    placeholder="예) safety@gaontec.com"
                    className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-emerald-600 focus:outline-none focus:border-transparent transition-all"
                  />
                </div>

                {/* Category selector */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1">의견 분류 파트 *</label>
                  <select
                    value={suggestionForm.category}
                    onChange={(e) => setSuggestionForm({ ...suggestionForm, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-emerald-600 focus:outline-none"
                  >
                    <option value="제안">협회 혜택 및 동맹 확대 제안</option>
                    <option value="건의">웹 플랫폼 또는 스마트 규격 자문 건의</option>
                    <option value="신고">전파 미인증 불량 스마트 기기 제보 및 모니터링</option>
                  </select>
                </div>

                {/* Content Message */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1">의견 기배 제안 내용 *</label>
                  <textarea
                    rows={4}
                    required
                    value={suggestionForm.message}
                    onChange={(e) => setSuggestionForm({ ...suggestionForm, message: e.target.value })}
                    placeholder="구체적인 실무 지원 혜택 범위 건의나 오검출 방지 대책 관련 수용안을 서술해 주십시오."
                    className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 text-xs focus:bg-white focus:ring-1 focus:ring-emerald-600 focus:outline-none resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold tracking-wide rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-700/10 active:scale-98"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>KSSA 건의 제안서 최종 전송</span>
                </button>
              </form>
            ) : (
              // Suggestions success layout representation
              <div className="text-center py-8 space-y-5 animate-fade-in text-xs font-sans">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                
                <div className="space-y-1">
                  <h5 className="font-extrabold text-slate-900 text-lg">제안서 접수 등록증 발급</h5>
                  <p className="text-slate-500 leading-relaxed">
                    작성해 주신 의견 제안 안건이 사무 기획 처우 시스템에 공식 등록되었습니다.
                  </p>
                </div>

                {/* Verification Printable Stamp */}
                <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 font-mono text-left space-y-2 max-w-xs mx-auto text-slate-650">
                  <div className="flex items-center gap-2 pb-1.5 border-b border-slate-150 justify-between">
                    <span className="font-bold text-slate-800 text-3xs">KSSA OPINION FILING</span>
                    <span className="text-[9px] bg-slate-200 px-1 py-0.5 rounded text-slate-700 font-bold uppercase">SECURED</span>
                  </div>
                  <p>• <strong>접수 번호:</strong> {suggestionReceiptId}</p>
                  <p>• <strong>심의 위원:</strong> 기술자문 연대 총합본소</p>
                  <p>• <strong>답변 예정:</strong> 48시간 이내 기재 메일로 회신</p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => setShowSuggestionSuccess(false)}
                    className="text-emerald-700 font-bold hover:underline"
                  >
                    새로운 건의 서식 열기
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer closing indicators */}
          <div className="bg-slate-50 p-4 border-t border-slate-200 text-center text-[10px] text-slate-400 font-mono">
            <span>대한스마트안전협회 비공개 소식통 · MOEL-2021-39</span>
          </div>

        </div>
      )}

      {/* Corporate Detailed Global Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}

import React, { useState } from "react";
import { NOTICES, GENERAL_FAQ } from "../data";
import { Notice, FAQ } from "../types";
import { HelpCircle, ChevronRight, ChevronDown, CheckCircle, Search, HelpCircle as HelpIcon, Send, Megaphone, Newspaper } from "lucide-react";

export default function CommunitySection() {
  const [activeTab, setActiveTab] = useState<"notices" | "faq">("notices");
  const [expandedNoticeId, setExpandedNoticeId] = useState<number | null>(null);
  const [expandedFaqId, setExpandedFaqId] = useState<number | null>(null);

  // Q&A board states
  const [userQuestions, setUserQuestions] = useState<FAQ[]>([
    {
      id: 1001,
      category: "인증",
      question: "웨어러블 센서 무선 규격 심의 진행 소요 기간은 며칠 정도인가요?",
      answer: "일반적으로 서류 접수 및 도식성 전도 테스트를 포함하여 약 3주(21일)의 수임 전파 기일이 소비됩니다. 회원사는 긴급 심의 선임 신청 시 최대 10일까지 프로세스를 단축할 수 있습니다."
    }
  ]);
  const [newQuestionText, setNewQuestionText] = useState<string>("");
  const [newQuestionCategory, setNewQuestionCategory] = useState<"인증" | "가입" | "컨설팅">("인증");
  const [noticeSearch, setNoticeSearch] = useState<string>("");

  const handleNoticeClick = (id: number) => {
    setExpandedNoticeId(expandedNoticeId === id ? null : id);
  };

  const handleFaqClick = (id: number) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  const submitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const newQ: FAQ = {
      id: Date.now(),
      category: newQuestionCategory,
      question: newQuestionText,
      answer: `[KSSA 대기답변] 문의하신 질문이 접수되었습니다. 사무국 담당자 배정 및 관련 세부 규격집({${newQuestionCategory}} 파트) 검토 후, 기재해주신 당사 공용 이메일로 24시간 내 전문 의견서와 인증서 갱신 표준을 정리해 드립니다.`
    };

    setUserQuestions([newQ, ...userQuestions]);
    setNewQuestionText("");
    setExpandedFaqId(newQ.id); // auto-expand newly added question
    setActiveTab("faq"); // open FAQ/QA tab
  };

  // Filter Notices
  const filteredNotices = NOTICES.filter((notice) => 
    notice.title.toLowerCase().includes(noticeSearch.toLowerCase()) ||
    notice.content.toLowerCase().includes(noticeSearch.toLowerCase())
  );

  return (
    <section className="py-16 md:py-24 bg-white text-slate-900 border-b border-slate-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold font-mono uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 mb-2">
            <Megaphone className="w-4.5 h-4.5 text-blue-500" />
            KSSA Press Center
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            공식 알림마당 & 참여 센터
          </h2>
          <p className="mt-2 text-slate-500 text-sm md:text-base leading-relaxed">
            협회가 발령한 고용부 표준 공문사항, 최신 스마트 안전 관련 보도 기사 및 양방향 참여 질의응답을 열람하세요.
          </p>
        </div>

        {/* Local Tab Selector */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-100 p-1 rounded-xl inline-flex">
            <button
              onClick={() => setActiveTab("notices")}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wide transition-all ${
                activeTab === "notices" 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              공지 & 보도자료 ({filteredNotices.length})
            </button>
            <button
              onClick={() => setActiveTab("faq")}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wide transition-all ${
                activeTab === "faq" 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              자주 하는 질문 & 실시간 Q&A ({GENERAL_FAQ.length + userQuestions.length})
            </button>
          </div>
        </div>

        {/* Tab Content 1: Notices Board */}
        {activeTab === "notices" && (
          <div className="space-y-4 animate-fade-in">
            {/* Search Input */}
            <div className="max-w-md mx-auto mb-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={noticeSearch}
                onChange={(e) => setNoticeSearch(e.target.value)}
                placeholder="공지 대외 공문 또는 보도 본문 검색"
                className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all font-sans"
              />
            </div>

            {/* List */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs divide-y divide-slate-100 bg-slate-50/25">
              {filteredNotices.map((notice) => {
                const isExpanded = expandedNoticeId === notice.id;
                return (
                  <div key={notice.id} className="transition-colors hover:bg-slate-50 font-sans">
                    {/* Notice Row */}
                    <div 
                      onClick={() => handleNoticeClick(notice.id)}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      <div className="flex-1 min-w-0 pr-4">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                            notice.category === "공지" 
                              ? "bg-red-50 text-red-600 border border-red-100" 
                              : notice.category === "보도" 
                              ? "bg-blue-50 text-blue-600 border border-blue-100" 
                              : "bg-slate-100 text-slate-600"
                          }`}>
                            {notice.category}
                          </span>
                          <span className="text-slate-450 text-[11px] font-mono">
                            {notice.date} · {notice.author}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs sm:text-[14.5px] mt-2 text-slate-900 group-hover:text-blue-600 truncate">
                          {notice.title}
                        </h4>
                      </div>
                      
                      <div className="flex sm:block justify-end items-center shrink-0">
                        <span className="text-[11px] text-slate-400 font-mono hidden sm:inline mr-4">
                          조회 {notice.clicks}
                        </span>
                        <div className={`p-1.5 rounded-full ${isExpanded ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-400"}`}>
                          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {/* Expanded notice content */}
                    {isExpanded && (
                      <div className="px-5.5 pb-6 pt-1 text-xs sm:text-[13.5px] text-slate-650 leading-relaxed bg-white border-t border-slate-100 animate-slide-down">
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 inline-block w-full mb-4.5 text-[11px] text-slate-500 font-mono">
                          (사)대한스마트안전협회(KSSA) 기획정책실 배포물입니다. 무단 배포를 환영합니다.
                        </div>
                        <p className="whitespace-pre-line leading-relaxed font-sans">{notice.content}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredNotices.length === 0 && (
                <p className="text-center text-xs text-slate-400 py-12">검색 키워드에 부합하는 게시물이 존재하지 않습니다.</p>
              )}
            </div>
          </div>
        )}

        {/* Tab Content 2: Q&A Board & FAQs */}
        {activeTab === "faq" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            
            {/* Left Q&A submit form */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5.5 md:p-7 shrink-0 border border-slate-950 shadow-md">
              <span className="bg-blue-500/10 border border-blue-400/20 px-2.5 py-1 rounded text-blue-400 text-2xs uppercase tracking-widest font-bold inline-block mb-3.5 font-mono">
                KSSA Q&A Service
              </span>
              <h3 className="font-extrabold text-lg md:text-xl text-white font-sans leading-snug mb-1.5">
                스마트안전 규격 신속 질의함
              </h3>
              <p className="text-slate-400 text-[11.5px] leading-relaxed mb-5 font-sans">
                각종 전파 호환성 성능 유효 인증서 혹은 정부 공사장 보조금 신청 준비 과정과 
                관련해 궁금하신 세칙을 질문해 주시면 사무국에서 실시간 대답을 조율 배포합니다.
              </p>

              <form onSubmit={submitQuestion} className="space-y-4 text-xs font-sans">
                {/* Category selection */}
                <div>
                  <label className="text-slate-300 font-bold block mb-1">문의 유형 카테고리</label>
                  <select
                    value={newQuestionCategory}
                    onChange={(e) => setNewQuestionCategory(e.target.value as "인증" | "가입" | "컨설팅")}
                    className="w-full bg-slate-955 border border-slate-800 rounded-lg p-2.5 focus:ring-1 focus:ring-blue-500 text-slate-200 focus:outline-none"
                  >
                    <option value="인증">스마트 기기 규격 성능 인증 파트</option>
                    <option value="가입">정/준회원 연회비 및 가입 절차 파트</option>
                    <option value="컨설팅">중대재해 무상 현장 컨설팅 자문 파트</option>
                  </select>
                </div>

                {/* Textarea */}
                <div>
                  <label className="text-slate-300 font-bold block mb-1">질문 기재 내용</label>
                  <textarea
                    rows={4}
                    required
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    placeholder="건설/제조 기기의 오검출 범위 및 인증서가 입찰에 미치는 효력 범위를 물어보세요."
                    className="w-full bg-slate-955 border border-slate-800 rounded-lg p-2.5 focus:ring-1 focus:ring-blue-500 text-slate-200 text-xs focus:outline-none resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold tracking-wide transition-all hover:shadow-lg hover:shadow-blue-600/10 active:scale-98 flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>실시간 질의 질문 등록 전송</span>
                </button>
              </form>
            </div>

            {/* Right FAQs & user questions list */}
            <div className="lg:col-span-7 space-y-3.5">
              <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase block font-mono">
                자주 하는 질문 (FAQ) 및 실시간 참여 게시판
              </span>

              {/* Merge user questions and general faq */}
              <div className="space-y-3">
                {/* User Qs list */}
                {userQuestions.map((q) => {
                  const isExpanded = expandedFaqId === q.id;
                  return (
                    <div 
                      key={q.id} 
                      className={`border rounded-xl transition-all ${
                        isExpanded ? "bg-blue-50/45 border-blue-400/40" : "bg-white border-slate-200 hover:border-slate-350"
                      }`}
                    >
                      <div 
                        onClick={() => handleFaqClick(q.id)}
                        className="p-4 flex items-center justify-between gap-4 cursor-pointer select-none font-sans"
                      >
                        <div className="flex-1 min-w-0 flex items-center gap-2.5">
                          <span className="bg-emerald-500 text-white text-[9.5px] font-black px-1.5 py-0.5 rounded scale-95 uppercase animate-pulse">
                            New Q&A
                          </span>
                          <p className="font-bold text-xs sm:text-[13.5px] text-slate-900 truncate">
                            {q.question}
                          </p>
                        </div>
                        <div className={`p-1 rounded-full ${isExpanded ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-450"}`}>
                          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="p-4 border-t border-slate-150-dot text-xs sm:text-[13px] text-slate-700 leading-relaxed font-sans bg-white rounded-b-xl animate-fade-in">
                          <div className="font-semibold text-blue-600 mb-1.5 flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                            <span>KSSA 협회 사무국 공식 답변</span>
                          </div>
                          <p>{q.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* General Standard FAQ list */}
                {GENERAL_FAQ.map((faq) => {
                  const isExpanded = expandedFaqId === faq.id;
                  return (
                    <div 
                      key={faq.id} 
                      className={`border rounded-xl transition-all ${
                        isExpanded ? "bg-slate-50 border-slate-350" : "bg-white border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div 
                        onClick={() => handleFaqClick(faq.id)}
                        className="p-4 flex items-center justify-between gap-4 cursor-pointer select-none font-sans"
                      >
                        <div className="flex-1 min-w-0 flex items-center gap-2.5">
                          <span className="bg-slate-100 text-slate-650 text-[10px] font-bold px-1.5 py-0.5 rounded border">
                            {faq.category}
                          </span>
                          <p className="font-bold text-xs sm:text-[13.5px] text-slate-900 truncate">
                            {faq.question}
                          </p>
                        </div>
                        <div className={`p-1 rounded-full ${isExpanded ? "bg-slate-200 text-slate-700" : "bg-slate-100 text-slate-400"}`}>
                          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="p-4 border-t border-slate-100 text-xs sm:text-[13px] text-slate-650 leading-relaxed font-sans bg-white rounded-b-xl animate-fade-in">
                          <p className="font-semibold text-blue-600 mb-1.5">A. 답변 안내</p>
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

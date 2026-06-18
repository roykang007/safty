import React, { useState } from "react";
import { GREETINGS, MISSION_VISION, MILESTONES, ORGANIZATIONS, OFFICE_CONTACT } from "../data";
import { Award, Target, Compass, Users2, Calendar, FileText, CheckCircle, ArrowRight } from "lucide-react";

export default function AboutSection() {
  const [currentSubTab, setCurrentSubTab] = useState<"greeting" | "vision" | "org" | "history">("greeting");
  const [selectedHistoryYear, setSelectedHistoryYear] = useState<number | null>(null);

  // Group milestones by year
  const years = Array.from(new Set(MILESTONES.map((m) => m.year))).sort((a, b) => b - a);
  const filteredMilestones = selectedHistoryYear 
    ? MILESTONES.filter((m) => m.year === selectedHistoryYear) 
    : MILESTONES;

  return (
    <section className="py-16 md:py-24 bg-white text-slate-900 border-b border-slate-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-blue-600 font-bold font-mono uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 mb-2">
            <Users2 className="w-4.5 h-4.5 text-blue-500" />
            About Association
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            협회 안내 및 비전
          </h2>
          <p className="mt-2 text-slate-500 text-sm md:text-base leading-relaxed">
            (사)대한스마트안전협회의 설립 취지, 집행 조직력, 발자취와 핵심 지표를 전해 드립니다.
          </p>
        </div>

        {/* Section Local Tabs */}
        <div className="flex justify-center border-b border-slate-200 mb-12 overflow-x-auto scroller-none">
          <div className="flex space-x-1 sm:space-x-4 p-0.5" role="tablist">
            <button
              onClick={() => setCurrentSubTab("greeting")}
              className={`px-5 py-3 text-sm font-semibold whitespace-nowrap rounded-t-lg transition-all ${
                currentSubTab === "greeting"
                  ? "border-b-2 border-blue-600 text-blue-600 font-bold bg-blue-50/50"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              회장 인사말
            </button>
            <button
              onClick={() => setCurrentSubTab("vision")}
              className={`px-5 py-3 text-sm font-semibold whitespace-nowrap rounded-t-lg transition-all ${
                currentSubTab === "vision"
                  ? "border-b-2 border-blue-600 text-blue-600 font-bold bg-blue-50/50"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              설립목적 & 비전
            </button>
            <button
              onClick={() => setCurrentSubTab("org")}
              className={`px-5 py-3 text-sm font-semibold whitespace-nowrap rounded-t-lg transition-all ${
                currentSubTab === "org"
                  ? "border-b-2 border-blue-600 text-blue-600 font-bold bg-blue-50/50"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              조직 및 구성
            </button>
            <button
              onClick={() => setCurrentSubTab("history")}
              className={`px-5 py-3 text-sm font-semibold whitespace-nowrap rounded-t-lg transition-all ${
                currentSubTab === "history"
                  ? "border-b-2 border-blue-600 text-blue-600 font-bold bg-blue-50/50"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              협회 연혁 (Milestones)
            </button>
          </div>
        </div>

        {/* Tab 1: Greeting */}
        {currentSubTab === "greeting" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch animate-fade-in">
            {/* Left Column: Portrait & Title */}
            <div className="lg:col-span-4 flex flex-col justify-between bg-slate-900 text-white rounded-2xl p-6.5 relative overflow-hidden shadow-lg shadow-slate-900/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.15),transparent_60%)]" />
              
              <div>
                <span className="text-blue-400 font-mono text-[10px] uppercase tracking-wider font-semibold">
                  President Message
                </span>
                <div className="mt-4 border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                    근로자의 안전은 <br />
                    어떠한 가치보다 존엄합니다
                  </h3>
                </div>
              </div>

              {/* CEO Symbolic Avatar (Professional stylized canvas vector block) */}
              <div className="my-8 flex justify-center">
                <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-slate-850 via-slate-800 to-slate-700 flex items-center justify-center border-3 border-blue-500/30 p-2 shadow-inner">
                  <span className="text-5xl font-serif text-slate-400">安</span>
                  <div className="absolute bottom-1 right-1 bg-blue-600 text-white p-1.5 rounded-full border border-slate-900">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[11px] text-slate-400 font-mono leading-none mb-1">
                  KOREA SMART SAFETY ASSOCIATION
                </p>
                <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5 pt-0.5">
                  초대회장 <span className="text-base text-blue-300">{OFFICE_CONTACT.president}</span>
                </p>
              </div>
            </div>

            {/* Right Column: Greetings letter */}
            <div className="lg:col-span-8 flex flex-col justify-center space-y-5 px-0 md:px-4">
              <div className="space-y-2">
                <span className="text-blue-600 font-bold text-sm tracking-wide block">인사말</span>
                <h3 className="text-lg md:text-2.5xl font-extrabold text-slate-950 font-sans leading-snug">
                  {GREETINGS.title} <br className="hidden sm:inline" /> {GREETINGS.subtitle}
                </h3>
              </div>
              
              <div className="space-y-4 text-slate-600 text-xs sm:text-sm md:text-[14.5px] leading-relaxed font-sans">
                {GREETINGS.contentParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-150 flex justify-end">
                <div className="text-right">
                  <p className="text-xs text-slate-500">사단법인 설립 법정 인가 기구</p>
                  <p className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                    {GREETINGS.signName} <span className="font-serif ml-1.5">(직인생략)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Mission & Vision */}
        {currentSubTab === "vision" && (
          <div className="space-y-12 animate-fade-in">
            {/* Top Mission Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Mission */}
              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 md:p-8 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-5 shrink-0 text-blue-600">
                  <Target className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                  <span>{MISSION_VISION.mission.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-650 leading-relaxed flex-1">
                  {MISSION_VISION.mission.desc}
                </p>
              </div>

              {/* Vision */}
              <div className="bg-blue-900/98 text-white rounded-2xl p-6 md:p-8 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
                <div className="w-12 h-12 rounded-xl bg-blue-800 flex items-center justify-center mb-5 shrink-0 text-blue-400">
                  <Compass className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                  {MISSION_VISION.vision.title}
                </h3>
                <p className="text-xs sm:text-sm text-blue-200 font-semibold mb-4 leading-relaxed">
                  {MISSION_VISION.vision.desc}
                </p>
                
                {/* Vision list */}
                <ul className="space-y-2 mt-auto text-xs sm:text-[13px] text-slate-200">
                  {MISSION_VISION.vision.goals.map((goal, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="w-4 h-4 rounded-full bg-blue-800/80 text-blue-300 font-mono text-[9px] flex items-center justify-center font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Core Values */}
            <div>
              <h4 className="text-center font-bold text-xs uppercase tracking-wider text-slate-400 mb-6">
                KSSA 3대 경영 핵심 공생 가치
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MISSION_VISION.values.map((val) => (
                  <div key={val.name} className="border border-slate-150 rounded-xl p-5.5 hover:shadow-md transition-shadow">
                    <span className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-md mb-3 ${val.color}`}>
                      {val.name}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Organization Grid */}
        {currentSubTab === "org" && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5.5 text-center text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              (사)대한스마트안전협회는 회장단 산하 특별 연구원 및 직무 연수원, 
              공정성 검증 기획단을 독립 편성하여 전문적인 신뢰성 검인 업무를 전담하고 있습니다. 
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ORGANIZATIONS.map((org, index) => (
                <div key={org.dept} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-1.5 h-6 rounded-full bg-blue-600" />
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                        {org.dept}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans mb-4">
                      {org.description}
                    </p>
                  </div>
                  
                  {/* Member Badge grid */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {org.members.map((mem, mi) => (
                      <span key={mi} className="bg-slate-100 text-slate-700 text-[10px] md:text-xs px-2.5 py-1.5 rounded-md font-medium tracking-tight">
                        {mem}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Interactive Timeline (History) */}
        {currentSubTab === "history" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            
            {/* Year filter left side */}
            <div className="lg:col-span-3 space-y-2 lg:sticky lg:top-36 bg-slate-50 p-4 rounded-xl border border-slate-150">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2 font-mono">
                Filter Year
              </span>
              <button
                onClick={() => setSelectedHistoryYear(null)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-between transition-all ${
                  selectedHistoryYear === null 
                    ? "bg-slate-900 text-white" 
                    : "text-slate-600 hover:bg-slate-200"
                }`}
              >
                <span>전체 보기</span>
                <span className="text-[10px] bg-slate-200 text-slate-800 px-1.5 py-0.2 rounded-full font-bold">
                  {MILESTONES.length}
                </span>
              </button>
              {years.map((yr) => {
                const count = MILESTONES.filter((m) => m.year === yr).length;
                return (
                  <button
                    key={yr}
                    onClick={() => setSelectedHistoryYear(yr)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-between transition-all ${
                      selectedHistoryYear === yr 
                        ? "bg-blue-600 text-white" 
                        : "text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    <span>{yr}년</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      selectedHistoryYear === yr ? "bg-blue-800 text-blue-200" : "bg-slate-200 text-slate-800"
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Vertical Milestones Timeline Grid */}
            <div className="lg:col-span-9 relative border-l border-slate-200 pl-4 sm:pl-6 space-y-6 ml-2">
              {filteredMilestones.map((milestone, idx) => (
                <div key={milestone.id} className="relative group animate-fade-in">
                  
                  {/* Timeline bullet dot */}
                  <span className="absolute -left-9.5 sm:-left-11.5 top-1.5 w-4.5 h-4.5 rounded-full bg-white border-3 border-blue-600 ring-4 ring-blue-50 group-hover:bg-blue-600 group-hover:scale-105 transition-all duration-200" />
                  
                  <div className="bg-slate-50/60 hover:bg-slate-50 border border-slate-150 rounded-xl p-5 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-blue-600 text-base md:text-lg">
                          {milestone.year}
                        </span>
                        <span className="bg-slate-200/80 text-slate-700 font-mono text-[10px] px-2 py-0.5 rounded-md font-extrabold tracking-widest leading-none">
                          {milestone.month}
                        </span>
                      </div>
                    </div>
                    
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                      {milestone.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans mt-1.5">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
              
              {filteredMilestones.length === 0 && (
                <p className="text-center text-xs text-slate-400 py-10">이력 정보가 존재하지 않습니다.</p>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

import React, { useState } from "react";
import { BUSINESS_PILLARS } from "../data";
import { ShieldAlert, FileSpreadsheet, GraduationCap, Award, CheckSquare, ChevronRight, Calculator, HelpCircle } from "lucide-react";

export default function BusinessSection() {
  const [activePillarId, setActivePillarId] = useState<string>("p1");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldAlert": return <ShieldAlert className="w-5 md:w-6 h-5 md:h-6" />;
      case "FileSpreadsheet": return <FileSpreadsheet className="w-5 md:w-6 h-5 md:h-6" />;
      case "GraduationCap": return <GraduationCap className="w-5 md:w-6 h-5 md:h-6" />;
      case "Award": return <Award className="w-5 md:w-6 h-5 md:h-6" />;
      default: return <CheckSquare className="w-5 md:w-6 h-5 md:h-6" />;
    }
  };

  const steps = [
    { nr: "01", title: "무상 사전 신청", desc: "고위험 산업 현장 혹은 시공처에서 신청 수임" },
    { nr: "02", title: "지자체/정부 매칭", desc: "중대재해처벌법 적용 위험군 분석 및 보조금 신청 대행" },
    { nr: "03", title: "스마트 기기 선별", desc: "CCTV, 센서, 밴드류 맞춤 표준 하드웨어 매칭 설계" },
    { nr: "04", title: "현장 전파 검증", desc: "자체 인증 전문가 파견을 통한 오작동 최소화 정밀 가동 테스트" },
    { nr: "05", title: "직무 가독 교육", desc: "안전담당자 및 고령 근로자 스마트 플랫폼 모바일 정밀 수임 교육" }
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50 text-slate-900 border-b border-slate-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold font-mono uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 mb-2">
            <ShieldAlert className="w-4.5 h-4.5 text-blue-500 animate-bounce" />
            Our Core Businesses
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            협회 주요 사업 및 추진 정책
          </h2>
          <p className="mt-2 text-slate-500 text-sm md:text-base leading-relaxed">
            KSSA는 현장 밀착형 실무 가이드라인 수립부터 정부 정책 및 스마트 장비 호환 대행까지 광범위한 리스크 관리를 수행합니다.
          </p>
        </div>

        {/* Business 4 Pillars: Flex-grid left/right style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Left: Interactive list selector */}
          <div className="lg:col-span-5 space-y-3.5">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">
              Business Domains
            </span>
            {BUSINESS_PILLARS.map((p) => {
              const active = p.id === activePillarId;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePillarId(p.id)}
                  className={`w-full text-left p-4.5 rounded-xl border transition-all duration-200 flex items-start gap-4 ${
                    active 
                      ? "bg-slate-900 text-white border-slate-950 shadow-md shadow-slate-900/10 scale-102" 
                      : "bg-white text-slate-700 hover:text-slate-950 border-slate-200 hover:border-slate-350"
                  }`}
                >
                  <div className={`p-2 rounded-lg ${active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                    {getIcon(p.iconName)}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-[14.5px] leading-tight">
                      {p.title}
                    </h4>
                    <span className={`block font-mono text-[9.5px] tracking-wide mt-1 uppercase ${active ? "text-blue-400" : "text-slate-400"}`}>
                      {p.titleEn}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Content details panel */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6.5 md:p-8 shrink-0 shadow-xs animate-fade-in mini-dashboard relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full blur-2xl pointer-events-none" />
            
            {(() => {
              const currentPillar = BUSINESS_PILLARS.find((p) => p.id === activePillarId);
              if (!currentPillar) return null;
              return (
                <div className="space-y-6">
                  {/* Title and Badge */}
                  <div>
                    <span className="bg-blue-50 text-blue-600 font-mono text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded inline-block mb-3">
                      {currentPillar.titleEn}
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-slate-950 leading-tight">
                      {currentPillar.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-[13.5px] mt-2.5 leading-relaxed font-sans">
                      {currentPillar.description}
                    </p>
                  </div>

                  {/* Bullet specifics card list */}
                  <div className="space-y-3">
                    <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase block font-mono">
                      주요 세부 직무 프로세스
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentPillar.details.map((detail, idx) => (
                        <div key={idx} className="flex gap-3 items-start p-3 bg-slate-50 border border-slate-150 rounded-xl hover:border-blue-200 transition-colors">
                          <div className="w-5 h-5 rounded-full bg-blue-600 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </div>
                          <span className="text-xs sm:text-[13px] text-slate-700 font-medium leading-relaxed font-sans">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

        </div>

        {/* 5 Step Funding Process Banner */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.1),transparent_50%)]" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Title left side */}
            <div className="lg:col-span-4 space-y-4">
              <span className="bg-blue-500/10 border border-blue-400/20 px-3 py-1 rounded-full text-blue-400 text-2xs uppercase tracking-widest font-bold inline-block">
                KSSA Public Support Track
              </span>
              <h3 className="text-xl md:text-2.5xl font-extrabold tracking-tight leading-tight">
                소규모 사업장 대상 <br />
                스마트 안전장비 국비 무상 매칭
              </h3>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                재정 상태 및 스마트 관리 인스트럭터가 취약한 영세 공사장에 대해, 자문위원의 원스텝 지원 사업을 공익 제공합니다.
              </p>
            </div>

            {/* Steps line right side */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-5 gap-4 items-stretch relative">
              {steps.map((st, sidx) => (
                <div key={st.nr} className="bg-slate-900 border border-slate-800 rounded-xl p-4.5 hover:border-slate-700 transition-all flex flex-col justify-between relative group">
                  <div>
                    <span className="text-base font-black font-mono text-blue-500 block mb-2 group-hover:scale-110 transition-transform origin-left">
                      {st.nr}
                    </span>
                    <h4 className="font-bold text-xs sm:text-[13px] mb-1.5 leading-snug">
                      {st.title}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 leading-snug">
                      {st.desc}
                    </p>
                  </div>
                  {sidx < 4 && (
                    <ChevronRight className="hidden sm:block absolute top-1/2 -right-3 h-5 w-5 text-slate-700 -translate-y-1/2 z-20 pointer-events-none stroke-[2.5]" />
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

import React, { useState } from "react";
import { SAFETY_PRODUCTS } from "../data";
import { SafetyProduct } from "../types";
import { Info, Check, Filter, Search, ShieldCheck, HeartPulse, Hammer, Calculator, HelpCircle, ArrowRight } from "lucide-react";

export default function SolutionsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<SafetyProduct | null>(SAFETY_PRODUCTS[0]);

  // Simulator State
  const [costSize, setCostSize] = useState<string>("medium"); // small, medium, large
  const [workersCount, setWorkersCount] = useState<number>(30);
  const [subsidyEligible, setSubsidyEligible] = useState<boolean>(true);
  const [calculatorCalculated, setCalculatorCalculated] = useState<boolean>(false);
  const [calculatedResults, setCalculatedResults] = useState<{
    reductionRate: number;
    subsidyCover: number;
    recommendedDevices: string[];
    riskScore: string;
  } | null>(null);

  // Filter Products
  const filteredProducts = SAFETY_PRODUCTS.filter((product) => {
    const categoryMatches = selectedCategory === "all" || product.category === selectedCategory;
    const searchMatches = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatches && searchMatches;
  });

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple calculation rule
    let baseReduction = 65;
    if (costSize === "small") baseReduction += 12;
    if (workersCount > 50) baseReduction += 5;

    let subsidyPercent = 50;
    if (costSize === "small" && subsidyEligible) subsidyPercent = 75;
    else if (costSize === "medium" && subsidyEligible) subsidyPercent = 50;
    else if (!subsidyEligible) subsidyPercent = 0;

    let devices: string[] = [];
    if (costSize === "small") {
      devices = ["AI 지능형 스마트 안전모", "유해 가스 누출 4종 센서"];
    } else if (costSize === "medium") {
      devices = ["AI 지능형 스마트 안전모", "유해 가스 누출 4종 센서", "AI 지능형 행동분석 CCTV"];
    } else {
      devices = ["AI 지능형 스마트 안전모", "유해 가스 누출 4종 센서", "AI 지능형 행동분석 CCTV", "UWB 중장비 접근 회피 시스템"];
    }

    let rScore = "중간 위험 현장 (Medium Risk)";
    if (workersCount > 100) rScore = "고위험 산업 현장 (High Risk)";
    else if (workersCount < 20) rScore = "경미 위험 현장 (Low Risk)";

    setCalculatedResults({
      reductionRate: Math.min(baseReduction, 92),
      subsidyCover: subsidyPercent,
      recommendedDevices: devices,
      riskScore: rScore
    });
    setCalculatorCalculated(true);
  };

  return (
    <section className="py-16 md:py-24 bg-white text-slate-900 border-b border-slate-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold font-mono uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 mb-2">
            <ShieldCheck className="w-4.5 h-4.5 text-blue-500" />
            Certified Smart Safety Hardware
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            공식 인증 스마트 세이프티 기기
          </h2>
          <p className="mt-2 text-slate-500 text-sm md:text-base leading-relaxed">
            KSSA 성능 테스트 및 호환 인터페이스 통합 기준을 최고 성적으로 통과한 우수 장비들을 소개합니다.
          </p>
        </div>

        {/* Layout Grid: Products Showcase (Left/Right Panel) */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Products List & Filter Selector */}
            <div className="lg:col-span-5 space-y-5">
              {/* Filter controls */}
              <div className="bg-slate-50 border border-slate-200 p-4.5 rounded-2xl space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="인증 모델명, 장비 키워드 검색"
                    className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 bg-white border border-slate-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                
                {/* Category Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    { val: "all", label: "전체 제품" },
                    { val: "wearable", label: "웨어러블" },
                    { val: "iot", label: "IoT 센서" },
                    { val: "ai", label: "AI 판독" },
                    { val: "heavy-machine", label: "중장비" },
                  ].map((tag) => (
                    <button
                      key={tag.val}
                      onClick={() => setSelectedCategory(tag.val)}
                      className={`text-[11px] font-bold px-3 py-2 rounded-md border transition-all ${
                        selectedCategory === tag.val 
                          ? "bg-blue-600 text-white border-blue-600" 
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-350"
                      }`}
                    >
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtered List cards */}
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {filteredProducts.map((p) => {
                  const isFocused = selectedProduct?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProduct(p)}
                      className={`p-4 rounded-xl border cursor-pointer select-none transition-all ${
                        isFocused 
                          ? "bg-slate-900 text-white border-slate-950 shadow-md shadow-slate-900/10" 
                          : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-2">
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded leading-none ${
                          isFocused ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-650"
                        }`}>
                          {p.categoryName}
                        </span>
                        
                        {/* Rating stars */}
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span 
                              key={i} 
                              className={`text-xs ${i < p.popularity ? "text-amber-400" : "text-slate-200"}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <h4 className="font-bold text-xs sm:text-[13.5px] mt-2 group-hover:text-blue-500 leading-tight">
                        {p.name}
                      </h4>
                      <p className={`text-[11px] mt-1.5 truncate leading-relaxed ${
                        isFocused ? "text-slate-400" : "text-slate-500"
                      }`}>
                        {p.description}
                      </p>
                    </div>
                  );
                })}

                {filteredProducts.length === 0 && (
                  <p className="text-center text-xs text-slate-400 py-10 bg-slate-50 border border-dashed rounded-lg">
                    검색 결과에 부합하는 인증 모델이 없습니다.
                  </p>
                )}
              </div>
            </div>

            {/* Right Detailed focused panel */}
            <div className="lg:col-span-7 bg-slate-900 text-white border border-slate-950 rounded-2xl p-6 md:p-8 shrink-0 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[440px]">
              {selectedProduct ? (
                <div className="space-y-6">
                  {/* Category and Name */}
                  <div className="border-b border-slate-800 pb-4.5">
                    <span 
                      className="text-[10px] uppercase font-bold tracking-widest font-mono text-blue-400 block mb-1"
                    >
                      {selectedProduct.categoryName} · KSSA-Approved Safety-Shield
                    </span>
                    <h3 className="text-lg sm:text-2xl font-black tracking-tight leading-snug">
                      {selectedProduct.name}
                    </h3>
                    <p className="p-3 bg-slate-950/60 border border-slate-850 text-slate-450 rounded-xl text-xs sm:text-[13px] mt-3.5 leading-relaxed font-sans">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* Features & Specs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] text-slate-400 tracking-wider uppercase block font-mono font-bold mb-2">
                        핵심 예방 기술 기능
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-350">
                        {selectedProduct.features.map((feat, fi) => (
                          <li key={fi} className="flex gap-2 items-start">
                            <span className="text-blue-500 font-extrabold mt-0.5">✓</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 tracking-wider uppercase block font-mono font-bold mb-2">
                        성능 품질 상세 규격
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-350">
                        {selectedProduct.specs.map((spec, si) => (
                          <li key={si} className="flex gap-2 items-start">
                            <span className="text-emerald-500 font-extrabold mt-0.5">•</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* ROI Value */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950 to-indigo-950/65 border border-blue-900/30">
                    <span className="text-[10.5px] font-bold text-blue-400 block mb-1">
                      KSSA 자문단 분석: 현장 도입 실증 기여도
                    </span>
                    <p className="text-xs sm:text-[13px] font-sans leading-relaxed text-slate-250 font-medium">
                      "{selectedProduct.roiText}"
                    </p>
                  </div>

                </div>
              ) : (
                <p className="text-center text-xs text-slate-400 my-auto">장비를 누르면 세부 호환성 정보가 여기에 보입니다.</p>
              )}
            </div>

          </div>
        </div>

        {/* Dynamic ROI Simulator Section */}
        <div id="sim-section" className="bg-slate-50 border border-slate-200 rounded-2xl p-6.5 md:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Input form */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md text-[11px] font-bold mb-3.5">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>KSSA 모의 무료 진단</span>
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900 leading-snug">
                  스마트 안전 기기 <br />
                  도입 가성비 모의 시뮬레이터
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed font-sans">
                  현장 공정 규모 및 복지 매칭 지점을 산정해 위험도 종합 결과 대입 및 
                  정부 보조 매칭 %를 원스톱 사전 계산해 봅니다.
                </p>
              </div>

              {/* Form Input fields */}
              <form onSubmit={handleSimulate} className="space-y-4">
                {/* Cost Size */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    공사/현장 자금 규모 및 형태
                  </label>
                  <select
                    value={costSize}
                    onChange={(e) => setCostSize(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-semibold"
                  >
                    <option value="small">50억 미만 소규모 산업단지 · 종합건설</option>
                    <option value="medium">50억 이상 ~ 300억 미만 일반 지식산업 공정</option>
                    <option value="large">300억 이상 고도화 초고층 및 인프라 특화 SOC</option>
                  </select>
                </div>

                {/* Workers slider */}
                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1.5">
                    <span>상시 투입 근로 인원 규모</span>
                    <span className="text-blue-600 font-mono text-sm">{workersCount}명 대우</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="300"
                    step="5"
                    value={workersCount}
                    onChange={(e) => setWorkersCount(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                    <span>5명</span>
                    <span>300명 이상</span>
                  </div>
                </div>

                {/* Eligibility switch */}
                <div className="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">정부 안전투자 보조금 매칭 신청</span>
                    <span className="text-[10px] text-slate-400">기준 미달 시 세제 혜택 유발 포함</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={subsidyEligible}
                    onChange={(e) => setSubsidyEligible(e.target.checked)}
                    className="w-4.5 h-4.5 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-md shadow-slate-900/10 active:scale-98"
                >
                  종합 분석 및 표준 장비 진단하기
                </button>
              </form>
            </div>

            {/* Simulated report right side */}
            <div className="lg:col-span-7 bg-slate-900 text-white border border-slate-950 rounded-2xl p-6 md:p-8 shrink-0 flex flex-col justify-between shadow-lg relative min-h-[380px]">
              {calculatorCalculated && calculatedResults ? (
                <div className="space-y-6 animate-fade-in relative z-10">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-[10px] text-blue-400 font-mono uppercase tracking-widest font-black block mb-0.5">
                      KSSA Estimator Report
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold tracking-tight text-white leading-none">
                      우수 안전 기지 종합 시뮬레이션 진단서
                    </h4>
                  </div>

                  {/* Results grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* ACCIDENT REDUCTION */}
                    <div className="p-4 rounded-xl bg-slate-955 border border-slate-850">
                      <span className="text-[10.5px] text-slate-500 block mb-1">안전사고 감축 예측치</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3.5xl font-black tracking-tight text-emerald-400">{calculatedResults.reductionRate}%</span>
                        <span className="text-[9.5px] text-emerald-500 font-bold">DOWN</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">
                        동종 공정 스마트 세이프 센서망 대입 데이터 기초
                      </p>
                    </div>

                    {/* RECOVERY SUBSIDY */}
                    <div className="p-4 rounded-xl bg-slate-955 border border-slate-850">
                      <span className="text-[10.5px] text-slate-500 block mb-1">가용 국비 예산 비율</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3.5xl font-black tracking-tight text-blue-400">{calculatedResults.subsidyCover}%</span>
                        <span className="text-[9.5px] text-blue-500 font-bold">MATCH</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {calculatedResults.subsidyCover > 0 ? "소규모 보조금 가용 지원 충족" : "일반 세제 감면 혜택 가용"}
                      </p>
                    </div>
                  </div>

                  {/* RECOMMENDED HARDWARE */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block font-mono">
                      현장 규모 맞춤 필수 스마트 안전기기 가이드
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {calculatedResults.recommendedDevices.map((device, idx) => (
                        <span 
                          key={idx} 
                          className="bg-slate-800 text-slate-200 text-xs px-3 py-2 rounded-lg font-medium border border-slate-750"
                        >
                          ✔ {device}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* FOOTER COMMENT */}
                  <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-[10.5px] text-slate-400">
                    <span className="font-bold text-amber-500">
                      {calculatedResults.riskScore}
                    </span>
                    <span>*본 결과는 자체 모의 평가치로 최선 설계안을 제시합니다.</span>
                  </div>

                </div>
              ) : (
                <div className="my-auto text-center space-y-4 relative z-10 p-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center mx-auto text-slate-400 border border-slate-700">
                    <Calculator className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-200 font-bold text-sm">입력 전 상태입니다.</p>
                    <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                      왼쪽 폼에 자사 현장 매칭 지표를 수임 입력하고 '종합 분석하기' 버튼을 누르면 스마트 검토 보고서가 여기에 수집 노출됩니다.
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

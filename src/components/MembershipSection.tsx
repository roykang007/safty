import React, { useState } from "react";
import { OFFICE_CONTACT } from "../data";
import { Users2, CheckCircle2, FileText, Send, Building2, Landmark, ShieldCheck } from "lucide-react";

export default function MembershipSection() {
  const [formData, setFormData] = useState({
    companyName: "",
    ceoName: "",
    bizType: "supplier", // supplier (공급), builder (건설), safety (컨설팅)
    phone: "",
    email: "",
    tier: "regular", // regular (정회원), corporate (특별기업), associate (준회원)
    remarks: "",
    termsAgreed: false
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.ceoName || !formData.phone || !formData.email) {
      alert("필수 입력 항목을 기입해 주십시오.");
      return;
    }
    if (!formData.termsAgreed) {
      alert("개인정보 수집 및 가입 약관에 대해 동의가 필요합니다.");
      return;
    }
    setIsSubmitted(true);
  };

  const benefits = [
    { title: "고용부 인가 정체성 학술대회 우선 초청", desc: "매분기 개최되는 국회·고용부 관련 주요 공청회 및 미래 스마트 안전 보급 포럼 VIP 지정석 선점" },
    { title: "스마트 기기 규격 시험 및 심사 수수료 감면", desc: "KSSA 자체 장비 성능 평가 및 갱신 인증 심의 진행 시 최고 35% 할인 우선 등급 부여" },
    { title: "정부 지원 무상 매칭 및 신속 가이드라인 공유", desc: "매월 발송되는 신종 중대재해처벌법 판례 분석 리포트 및 소규모 사업장 무상 컨설팅 우선 수임 갱신" },
    { title: "협회 공식 사이트 및 언론 보도 연합 홍보 지원", desc: "자사 우수 스마트 안전 시공 실사례 및 인증 장치 홍보 문안을 대외 뉴스 및 협회보에 연판 수록 송출" }
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50 text-slate-900 border-b border-slate-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold font-mono uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 mb-2">
            <Building2 className="w-4.5 h-4.5 text-blue-500" />
            Join KSSA Networking
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            협회 회원사 가입 안내
          </h2>
          <p className="mt-2 text-slate-500 text-sm md:text-base leading-relaxed">
            대한민국의 산업 안전의 현대화를 선도하는 300여 연합사 네트워크에 합류하여 최상의 신뢰 가치를 유치하세요.
          </p>
        </div>

        {/* Benefits & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Benefits and Categories */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Membership categories */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-lg sm:text-xl font-sans text-slate-950 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                회원 자격 구분 및 대상 종류
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Regular */}
                <div className="bg-white border border-slate-200/80 p-4.5 rounded-xl text-center space-y-2">
                  <span className="text-blue-600 bg-blue-50 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded inline-block">
                    정회원 (Regular)
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    스마트 가스 센서, 웨어러블, 스마트 관제 등 <strong>소프트웨어·하드웨어 개발 및 제조 공급사</strong>
                  </p>
                </div>

                {/* Corporate */}
                <div className="bg-white border border-slate-200/80 p-4.5 rounded-xl text-center space-y-2">
                  <span className="text-indigo-600 bg-indigo-50 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded inline-block">
                    기업특별회원
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    첨단 예방 기기를 도입하여 현장에 시공 장착하는 <strong>종합 건설사 및 대형 공작 법인</strong>
                  </p>
                </div>

                {/* Associate */}
                <div className="bg-white border border-slate-200/80 p-4.5 rounded-xl text-center space-y-2">
                  <span className="text-emerald-600 bg-emerald-50 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded inline-block">
                    준회원 (Associate)
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    기타 스마트 안전 보급에 일조하는 <strong>학계 전문가, 건설안전기술사 및 유관 협동 조합</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit items list */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-lg sm:text-xl font-sans text-slate-950 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                KSSA 회원사 가입 시 4대 핵심 특권
              </h3>
              
              <div className="space-y-3">
                {benefits.map((ben, idx) => (
                  <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl hover:border-slate-350 transition-colors flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-mono text-xs font-semibold mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-[13.5px] text-slate-900 leading-tight">
                        {ben.title}
                      </h4>
                      <p className="text-slate-500 text-[11px] sm:text-xs mt-1.5 leading-relaxed font-sans">
                        {ben.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Join Application Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shrink-0 shadow-lg relative min-h-[440px] flex flex-col justify-center">
            
            {!isSubmitted ? (
              <div className="space-y-5 animate-fade-in">
                <div>
                  <h3 className="font-extrabold text-xl font-sans text-slate-950 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    온라인 신속 가입신청서 접수
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-[13px] mt-1.5 leading-relaxed">
                    자사 정보 및 희망 등급을 체크 입력하시면 협회 간사국 및 자문위원의 
                    서류 심사를 위한 기초 연락 통보가 기배정됩니다.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Company */}
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">회사명 (기관명) *</label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="예) (주)스마트솔텍"
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-xs sm:text-sm"
                      />
                    </div>

                    {/* CEO */}
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">대표자 성명 *</label>
                      <input
                        type="text"
                        required
                        value={formData.ceoName}
                        onChange={(e) => setFormData({ ...formData, ceoName: e.target.value })}
                        placeholder="예) 홍길동"
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Business category */}
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">주요 업종 구분 *</label>
                      <select
                        value={formData.bizType}
                        onChange={(e) => setFormData({ ...formData, bizType: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-xs sm:text-sm"
                      >
                        <option value="supplier">스마트 안전 장비 공급·개발사</option>
                        <option value="builder">건설 및 토목 시공 시공사</option>
                        <option value="safety">안전 진단 전문 자문 기관</option>
                      </select>
                    </div>

                    {/* Preferred Membership tier */}
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">희망 가입 유형 *</label>
                      <select
                        value={formData.tier}
                        onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-xs sm:text-sm"
                      >
                        <option value="regular">정회원 (공급사 등급)</option>
                        <option value="corporate">기업특별회원 (건설사 등급)</option>
                        <option value="associate">준회원 (개인기술사 등급)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">직무 연락처 *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="예) 010-1234-5678"
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-xs sm:text-sm"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-slate-700 font-bold block mb-1">대표 이메일 주소 *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="예) info@company.com"
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Remarks */}
                  <div>
                    <label className="text-slate-700 font-bold block mb-1">비고 및 주요 건의내용 (선택)</label>
                    <textarea
                      rows={3}
                      value={formData.remarks}
                      onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                      placeholder="제품 안내 혹은 현장 맞춤 컨설팅 무료 상담 여부 기술"
                      className="w-full bg-slate-50 border border-slate-250 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-xs resize-none"
                    />
                  </div>

                  {/* Agreement */}
                  <div className="flex items-start gap-2.5 p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                    <input
                      type="checkbox"
                      id="termsAgreed"
                      required
                      checked={formData.termsAgreed}
                      onChange={(e) => setFormData({ ...formData, termsAgreed: e.target.checked })}
                      className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 mt-0.5 cursor-pointer"
                    />
                    <label htmlFor="termsAgreed" className="text-[11px] text-slate-600 leading-snug cursor-pointer font-medium">
                      (필수) KSSA 정관 및 개인정보 취급 규방 동의. 가입 의도는 심의 연락 목적에 한정해 사용됩니다.
                    </label>
                  </div>

                  {/* Submission buttons */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold tracking-wider transition-all duration-350 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-98 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>온라인 가입 사전 청약서 전송</span>
                  </button>

                </form>
              </div>
            ) : (
              // Success Panel
              <div className="text-center space-y-5 animate-fade-in py-8 px-4 font-sans">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner border border-emerald-200">
                  <ShieldCheck className="w-8 h-8 stroke-[2.25]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-extrabold text-xl text-slate-900">가입 청약 접수 완료</h3>
                  <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                    <strong>{(formData.companyName)}</strong>의 신속 온라인 청약 자료가 협회 사무국 수임 시스템에 인가 가인 등록되었습니다. 
                  </p>
                </div>
                
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 inline-block text-left text-xs text-slate-600 space-y-1 md:w-5/6">
                  <p>• <strong>심사 배정:</strong> KSSA 사무총합 지원 실무 위원회</p>
                  <p>• <strong>도입 피드백:</strong> 작성해 주신 연락처 <strong>{formData.phone}</strong>로 24시간 내 전화 연락</p>
                  <p>• <strong>발송 등기서류:</strong> 정식 협회 가입 신청 서적 및 사업자 사본 전송 수집</p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        companyName: "",
                        ceoName: "",
                        bizType: "supplier",
                        phone: "",
                        email: "",
                        tier: "regular",
                        remarks: "",
                        termsAgreed: false
                      });
                    }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-850 hover:underline"
                  >
                    새로운 가입 신청서 작성하기
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

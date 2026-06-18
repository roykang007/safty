import React from "react";
import { OFFICE_CONTACT } from "../data";
import { ActiveTab } from "../types";
import { Shield, Landmark, ExternalLink, Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const links = [
    { value: ActiveTab.About, label: "협회 소개" },
    { value: ActiveTab.Business, label: "주요 추진 사업" },
    { value: ActiveTab.Solutions, label: "인증 스마트 장비" },
    { value: ActiveTab.Membership, label: "회원가입 신청" },
    { value: ActiveTab.Community, label: "알림마당 공문" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans text-xs border-t border-slate-900 pt-16 pb-8 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer: Logo, Quick Links, and Affiliations */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <Shield className="w-4.5 h-4.5 stroke-[2]" />
              </div>
              <span className="font-extrabold text-white text-base tracking-tight font-sans">
                (사)대한스마트안전협회
              </span>
            </div>
            
            <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
              본 협회는 고용노동부를 허가 부처로 둔 공익 사단법인으로서 현장의 생명 생존 확률을 고도화하기 위한 무선 IoT 장비, 스마트 안전 장구 가이드 제정 및 국비 무상 보조 결실 매개 사업을 전담합니다.
            </p>
            
            <div className="flex items-center gap-2 text-[10.5px] text-blue-400 font-medium font-mono">
              <Landmark className="w-3.5 h-3.5" />
              <span>고용노동부 인가 법인 제2021-39호</span>
            </div>
          </div>

          {/* Quick Nav Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono">
              Sitemap Navigation
            </h4>
            <ul className="space-y-2 text-slate-500">
              {links.map((ln) => (
                <li key={ln.value}>
                  <button
                    onClick={() => {
                      setActiveTab(ln.value);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {ln.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Government / Policy Links Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider font-mono">
              유관 정부 산하 웹 국유 배관망
            </h4>
            <ul className="space-y-2 text-slate-500 text-[11.5px]">
              <li>
                <a 
                  href="https://www.moel.go.kr" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>고용노동부 (MOEL)</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.kosha.or.kr" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>한국산업안전보건공단 (KOSHA)</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.molit.go.kr" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>국토교통부 (MOLIT)</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=228485" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1.5 text-blue-400/80 hover:text-blue-400 transition-colors"
                >
                  <span>중대재해 처벌 등에 관한 법률 (약칭: 중대재해처벌법)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower footer: Corporate Identification Information & Copyright */}
        <div className="pt-8 text-slate-600 leading-relaxed space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-start text-[11px] sm:text-xs">
            {/* Contact details */}
            <div className="lg:col-span-8 space-y-1.5 order-2 md:order-1 font-sans">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500 font-medium">
                <span>기관명: {OFFICE_CONTACT.name}</span>
                <span>대표자: {OFFICE_CONTACT.president} 회장</span>
                <span>고유번호/사업자등록번호: 113-82-41121</span>
              </div>
              
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-600 shrink-0" />
                  <span>주소: {OFFICE_CONTACT.address}</span>
                </span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-550 font-mono">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-600 shrink-0" />
                  <span>협회사무국 T. {OFFICE_CONTACT.realPhone}</span>
                </span>
                <span>F. {OFFICE_CONTACT.fax}</span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-600 shrink-0" />
                  <span>연구·인증수임 E. {OFFICE_CONTACT.email}</span>
                </span>
              </div>
            </div>

            {/* Design accreditation */}
            <div className="lg:col-span-4 text-left lg:text-right order-1 md:order-2 space-y-1 font-mono text-[10px] text-slate-500">
              <p>스마트 안전 가이드라인 보급 연대 주최</p>
              <p>사무 심의 인트라넷 연동 가동 완료</p>
              <p className="bg-slate-900 px-2.5 py-1 text-[9.5px] rounded inline-block text-slate-400 font-semibold border border-slate-800">
                고용노동부 인가 법인 ID: MOEL-2021-39
              </p>
            </div>
          </div>

          {/* Core copyright tagline */}
          <div className="pt-4 border-t border-slate-900/40 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[10.5px]">
            <p>
              © {currentYear} (사)대한스마트안전협회 (KSSA). All Rights Reserved. (웹플랫폼 리뉴얼 버전 2026)
            </p>
            <p className="text-[9.5px] text-slate-700 font-mono">
              Designed for modern high-reliability industrial operations in Korea.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}

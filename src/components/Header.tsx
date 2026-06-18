import React, { useState } from "react";
import { ActiveTab } from "../types";
import { OFFICE_CONTACT } from "../data";
import { Shield, Menu, X, Landmark, Activity } from "lucide-react";

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { value: ActiveTab.Home, label: "홈 (Home)" },
    { value: ActiveTab.About, label: "협회소개" },
    { value: ActiveTab.Business, label: "주요사업" },
    { value: ActiveTab.Solutions, label: "스마트장비" },
    { value: ActiveTab.Membership, label: "가입신청" },
    { value: ActiveTab.Community, label: "알림마당" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white transition-all duration-300">
      {/* Top Banner: Authentic Agency Badge */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-blue-900 px-4 py-1.5 text-center text-[11px] md:text-xs font-medium tracking-wide flex items-center justify-center gap-1.5 border-b border-blue-800/50">
        <Landmark className="w-3 md:w-3.5 h-3 md:h-3.5 text-blue-200" />
        <span>정부 고용노동부 인가 법인 (인가 제2021-39호)</span>
        <span className="opacity-40 font-mono">|</span>
        <span className="text-blue-100 hidden sm:inline">중대재해대비 원격 스마트 안전의 표준 리더</span>
        <span className="bg-emerald-500 text-white font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold ml-1.5 animate-pulse">LIVE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo Section */}
          <div 
            onClick={() => { setActiveTab(ActiveTab.Home); setMobileMenuOpen(false); }} 
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-all duration-300 border border-blue-400/30">
              <Shield className="w-5.5 h-5.5 text-white stroke-[2.25]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-extrabold text-sm sm:text-base tracking-tight leading-none text-white">
                  KSSA (사)대한스마트안전협회
                </span>
              </div>
              <span className="block font-mono text-[9px] text-slate-400 tracking-wider uppercase group-hover:text-blue-400 transition-colors">
                Korea Smart Safety Association
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {menuItems.map((item) => {
              const selected = activeTab === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`relative px-4 py-2 rounded-lg text-xs lg:text-sm font-medium transition-all duration-200 ${
                    selected 
                      ? "text-blue-400 font-semibold bg-slate-800/60" 
                      : "text-slate-300 hover:text-white hover:bg-slate-800/30"
                  }`}
                >
                  {item.label}
                  {selected && (
                    <span className="absolute bottom-0.5 left-4 right-4 h-0.75 bg-blue-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Contact Right Panel (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={`tel:${OFFICE_CONTACT.realPhone}`} 
              className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors py-1 px-2.5 rounded-md border border-slate-800 bg-slate-900"
            >
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span>사무국: <span className="font-semibold text-slate-200">{OFFICE_CONTACT.realPhone}</span></span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900/98 py-3 px-4 space-y-1.5 shadow-2xl block animate-fade-in">
          {menuItems.map((item) => {
            const selected = activeTab === item.value;
            return (
              <button
                key={item.value}
                onClick={() => {
                  setActiveTab(item.value);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium flex items-center justify-between transition-all ${
                  selected 
                    ? "bg-blue-600/15 text-blue-400 border-l-4 border-blue-500 pl-3" 
                    : "text-slate-300 hover:bg-slate-800/40 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {selected && <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />}
              </button>
            );
          })}
          
          <div className="pt-3 border-t border-slate-800 mt-2 text-[11px] text-slate-400 space-y-1 px-4">
            <p>☎ 대표전화: {OFFICE_CONTACT.realPhone}</p>
            <p>✉ 이메일: {OFFICE_CONTACT.email}</p>
          </div>
        </div>
      )}
    </header>
  );
}

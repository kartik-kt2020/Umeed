import React, { useState, useEffect } from 'react';
import { AlertTriangle, Lock, ArrowRight, Menu, X, ShieldAlert, Heart, Baby, Search } from 'lucide-react';

export default function Navbar({
  activeTab = 'home',
  setActiveTab,
  onOpenReportModal,
  onOpenSOSModal,
  onOpenPolicePortal,
  pendingCount = 0
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: "home", name: "Home", icon: Heart },
    { id: "browse", name: "Browse Cases", icon: Search },
    { id: "children", name: "Missing Children Portal", icon: Baby, badge: "AMBER Focus" },
    { id: "admin", name: "Admin & Mod", icon: Lock, count: pendingCount }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1F3A]/95 backdrop-blur-md py-2.5 shadow-xl border-b border-white/10'
          : 'bg-[#0B1F3A] py-3.5 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with exact user uploaded logo */}
          <button
            onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl bg-white p-0.5 shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform overflow-hidden border border-orange-200">
              <img src="/logo.jpg" alt="Umeed Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-poppins font-extrabold text-2xl tracking-tight text-white">
                  Umeed
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm">
                  उम्मीद • Hope
                </span>
              </div>
              <p className="text-[10px] text-slate-300 font-medium tracking-wider uppercase">
                Together, We Bring Them Home
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              const isChildren = link.id === 'children';

              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    if (link.id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 ${
                    isActive
                      ? isChildren
                        ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                        : 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                      : isChildren
                        ? 'text-rose-300 hover:text-rose-100 hover:bg-rose-500/20'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.name}</span>

                  {link.badge && (
                    <span className="ml-1 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-rose-500 text-white animate-pulse">
                      {link.badge}
                    </span>
                  )}

                  {link.count > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-900">
                      {link.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* SOS Emergency Trigger */}
            <button
              onClick={onOpenSOSModal}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md hover:shadow-red-600/40 transition-all animate-pulse"
              title="Emergency Helpline 112 & PCR Alert"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>SOS Alert</span>
            </button>

            {/* Moderator / Police Portal Shortcut */}
            <button
              onClick={onOpenPolicePortal}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border border-white/20 rounded-xl transition-all"
            >
              <Lock className="w-3.5 h-3.5 text-orange-400" />
              <span>Mod Portal</span>
            </button>

            {/* Report Missing Button */}
            <button
              onClick={onOpenReportModal}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl shadow-lg shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
            >
              <span>Report Missing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={onOpenSOSModal}
              className="px-2.5 py-1.5 bg-red-600 text-white rounded-lg text-xs font-bold animate-pulse"
            >
              SOS
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0B1F3A] border-t border-white/10 px-4 pt-4 pb-6 space-y-3">
          <div className="grid grid-cols-1 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                    if (link.id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center justify-between px-4 py-3 text-sm font-semibold rounded-xl text-left ${
                    isActive ? 'bg-orange-500 text-white' : 'bg-white/5 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </div>
                  {link.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-500 text-white rounded-full">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenPolicePortal(); }}
              className="w-full py-2.5 text-sm font-semibold text-center bg-white/10 text-white rounded-xl border border-white/20 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-orange-400" />
              <span>Admin & Police Portal</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenReportModal(); }}
              className="w-full py-2.5 text-sm font-bold text-center bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <span>Report a Missing Person</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

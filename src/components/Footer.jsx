import React from 'react';
import { Shield, PhoneCall, Mail, MapPin, ExternalLink, Heart } from 'lucide-react';

export default function Footer({ onOpenReportModal, onOpenPolicePortal, onOpenSOSModal }) {
  return (
    <footer className="bg-[#050D1A] text-slate-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand & Helplines */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-0.5 shadow-lg overflow-hidden border border-orange-200">
                <img src="/logo.jpg" alt="Umeed Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-poppins font-extrabold text-2xl text-white">
                  Umeed
                </span>
                <p className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">
                  Community-Driven Hope Platform
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Umeed ("Hope") is a community-driven technology platform designed to empower citizens, families, and authorities to report, locate, and reunite missing children and vulnerable individuals.
            </p>

            {/* Emergency Hotline Box */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-xs font-bold text-orange-400 flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>24/7 National Emergency Helplines</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs font-bold text-white">
                <a href="tel:1098" className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 text-center transition-colors">
                  1098 <span className="block text-[9px] font-normal text-slate-400">Childline</span>
                </a>
                <a href="tel:112" className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 text-center transition-colors">
                  112 <span className="block text-[9px] font-normal text-slate-400">Police SOS</span>
                </a>
                <a href="tel:14567" className="p-2 rounded-lg bg-white/5 hover:bg-orange-500/20 text-center transition-colors">
                  14567 <span className="block text-[9px] font-normal text-slate-400">Elderline</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Government & Welfare Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Welfare Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#authorities" className="hover:text-orange-400 transition-colors">Child Welfare Committees</a>
              </li>
              <li>
                <a href="#authorities" className="hover:text-orange-400 transition-colors">State Beat Patrol Network</a>
              </li>
              <li>
                <a href="#authorities" className="hover:text-orange-400 transition-colors">Emergency Response 112</a>
              </li>
              <li>
                <a href="#authorities" className="hover:text-orange-400 transition-colors">District Magistrate Nodes</a>
              </li>
              <li>
                <button onClick={onOpenPolicePortal} className="hover:text-orange-400 transition-colors text-left">
                  Moderator Portal Login
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={onOpenReportModal} className="hover:text-orange-400 transition-colors text-left">
                  Report Missing Person
                </button>
              </li>
              <li>
                <a href="#active-cases" className="hover:text-orange-400 transition-colors">Active Missing Cases</a>
              </li>
              <li>
                <a href="#community" className="hover:text-orange-400 transition-colors">Become a Citizen Guardian</a>
              </li>
              <li>
                <a href="#features" className="hover:text-orange-400 transition-colors">Missing Children Portal</a>
              </li>
              <li>
                <button onClick={onOpenSOSModal} className="text-red-400 hover:text-red-300 font-bold transition-colors text-left">
                  Emergency SOS Alert
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance & Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Safety & Disclaimer
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Umeed supports public search and sighting efforts. In emergency or immediate danger situations, please contact local law enforcement (112) or Childline (1098) directly.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-white">
                <Mail className="w-3.5 h-3.5 text-orange-400" />
                <span>help@umeed-hope.org</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-400" />
                <span>Community Care Center, New Delhi</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Umeed (उम्मीद). Together, We Bring Them Home. All Rights Reserved.</p>
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500 inline" /> for Community Safety & Hope
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

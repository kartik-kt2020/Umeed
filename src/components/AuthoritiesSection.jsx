import React from 'react';
import { Shield, Building2, Users, PhoneCall, Heart, Lock, CheckCircle2, Award } from 'lucide-react';
import { authoritiesData } from '../data/mockData';

export default function AuthoritiesSection({ onOpenPolicePortal }) {
  const iconMap = {
    Shield: Shield,
    Building2: Building2,
    Users: Users,
    PhoneCall: PhoneCall,
    Heart: Heart
  };

  return (
    <section id="authorities" className="py-24 bg-[#0B1F3A] text-white relative overflow-hidden">
      
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-blue-300 border border-white/15 text-xs font-semibold uppercase tracking-wider">
            <Shield className="w-4 h-4 text-blue-400" />
            <span>Multi-Agency Governance Matrix</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Institutional Support & Law Enforcement Synergy
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            Umeed acts as the single unified nerve-center connecting state police forces, child welfare bodies, district magistrates, and emergency response teams.
          </p>
        </div>

        {/* Agencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {authoritiesData.map((agency) => {
            const IconComponent = iconMap[agency.icon] || Shield;
            return (
              <div
                key={agency.name}
                className="glass-card-dark p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-orange-400 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {agency.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {agency.name}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {agency.role}
                </p>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Direct Node API Active
                  </span>
                  <span className="font-mono">Encrypted 256-bit</span>
                </div>
              </div>
            );
          })}

          {/* Special Portal Card */}
          <div className="glass-card-dark p-6 sm:p-8 rounded-3xl border-2 border-orange-500/40 bg-gradient-to-br from-blue-950 to-[#0B1F3A] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <Lock className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">
                  Restricted Access
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                Authorized Officer Portal
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                Dedicated interface for Police Superintendents, PCR Control Rooms, and CWC Officers to manage cases and access live AI match databases.
              </p>
            </div>

            <button
              onClick={onOpenPolicePortal}
              className="mt-6 w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Launch Police Portal Simulation
            </button>
          </div>
        </div>

        {/* Security & Compliance Badges Banner */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-wrap items-center justify-around gap-6 text-slate-300 text-xs font-medium">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>ISO 27001 Security Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-400" />
            <span>CCTNS Integration Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            <span>DPDP Act 2023 Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-orange-400" />
            <span>Multi-Factor OTP Guard</span>
          </div>
        </div>

      </div>
    </section>
  );
}

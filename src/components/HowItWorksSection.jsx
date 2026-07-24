import React from 'react';
import { FilePlus, Cpu, Send, HeartHandshake, ArrowRight, ShieldCheck } from 'lucide-react';
import { timelineSteps } from '../data/mockData';

export default function HowItWorksSection({ onOpenReportModal }) {
  const iconMap = {
    FilePlus: FilePlus,
    Cpu: Cpu,
    Send: Send,
    HeartHandshake: HeartHandshake
  };

  return (
    <section id="how-it-works" className="py-24 bg-[#0B1F3A] text-white relative overflow-hidden">
      
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-orange-400 border border-white/15 text-xs font-semibold uppercase tracking-wider">
            <span>Seamless Emergency Response Workflow</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Umeed Reunites Families in 4 Steps
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            From the moment a report is submitted, our automated AI and community dispatch system kicks into high gear.
          </p>
        </div>

        {/* 4-Step Horizontal Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-orange-500/80 via-blue-500/80 to-emerald-500/80 -translate-y-10 z-0"></div>

          {timelineSteps.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || FilePlus;
            return (
              <div
                key={step.step}
                className="glass-card-dark p-6 sm:p-8 relative z-10 border border-white/10 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group flex flex-col justify-between"
              >
                <div>
                  {/* Step Number & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-poppins font-extrabold text-xl flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
                      {step.step}
                    </div>

                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
                      {step.tag}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <IconComponent className="w-6 h-6 text-orange-400" />
                    <h3 className="text-xl font-bold text-white">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Bottom Step Status */}
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span>Phase {idx + 1} of 4</span>
                  <div className="w-2 h-2 rounded-full bg-orange-400 animate-ping"></div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Action Bar Below Timeline */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1 transition-all"
          >
            <span>Start a Verified Missing Person Report</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}

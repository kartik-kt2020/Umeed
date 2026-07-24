import React from 'react';
import { Scan, BellRing, Camera, ShieldAlert, CheckCircle2, Radio, ArrowUpRight } from 'lucide-react';
import { featuresData } from '../data/mockData';

export default function FeaturesSection({ onOpenPolicePortal, onOpenReportModal, onOpenSOSModal }) {
  
  const iconMap = {
    Scan: Scan,
    BellRing: BellRing,
    Camera: Camera,
    ShieldAlert: ShieldAlert,
    CheckCircle2: CheckCircle2,
    Radio: Radio
  };

  const handleCardClick = (id) => {
    if (id === 4) onOpenPolicePortal();
    else if (id === 6) onOpenSOSModal();
    else onOpenReportModal();
  };

  return (
    <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Background Ornaments */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 -right-20 w-80 h-80 bg-orange-200/40 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/5 text-blue-900 border border-blue-900/10 text-xs font-semibold uppercase tracking-wider">
            <span>Enterprise GovTech Architecture</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight">
            Powered by Next-Gen Technology & Public Synergy
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Umeed combines high-precision artificial intelligence with emergency dispatch networks to locate missing individuals in record time.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature) => {
            const IconComponent = iconMap[feature.icon] || Scan;
            return (
              <div
                key={feature.id}
                onClick={() => handleCardClick(feature.id)}
                className="gradient-border-card glass-card p-8 hover:-translate-y-2 transition-all duration-300 shadow-xl cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0B1F3A] to-blue-800 text-white flex items-center justify-center shadow-lg group-hover:from-orange-500 group-hover:to-amber-500 transition-all duration-300">
                      <IconComponent className="w-7 h-7 text-orange-400 group-hover:text-white transition-colors" />
                    </div>

                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-200">
                      {feature.badge}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-xl font-bold text-[#0B1F3A] mb-3 group-hover:text-orange-600 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0B1F3A] group-hover:text-orange-600">
                  <span>Explore Feature Capability</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { UserPlus, MapPin, Camera, Award, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { communityCards } from '../data/mockData';

export default function CommunitySection({ onOpenSightingModal, onOpenReportModal }) {
  const iconMap = {
    UserPlus: UserPlus,
    MapPin: MapPin,
    Camera: Camera,
    Award: Award
  };

  const handleCommunityAction = (title) => {
    if (title.includes('Sighting')) onOpenSightingModal(null);
    else onOpenReportModal();
  };

  return (
    <section id="community" className="py-24 bg-white relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-50/50 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4 text-emerald-600" />
            <span>Power of 58,000+ Active Citizens</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight">
            Community Volunteer Network
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Citizens are our strongest search force. Learn how everyday people contribute to reuniting missing children and elders across India.
          </p>
        </div>

        {/* 4 Community Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {communityCards.map((card) => {
            const IconComponent = iconMap[card.icon] || UserPlus;
            return (
              <div
                key={card.title}
                className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300 shadow-xl border border-slate-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {card.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#0B1F3A] mb-3 group-hover:text-orange-600 transition-colors">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Action CTA */}
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleCommunityAction(card.title)}
                    className="w-full py-2.5 px-4 bg-slate-100 hover:bg-[#0B1F3A] text-slate-800 hover:text-white font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 group-hover:bg-[#0B1F3A] group-hover:text-white"
                  >
                    <span>{card.action}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

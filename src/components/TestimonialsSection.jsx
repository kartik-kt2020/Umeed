import React from 'react';
import { Star, Quote, Heart, ShieldCheck, UserCheck } from 'lucide-react';
import { testimonialsData } from '../data/mockData';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-orange-700 border border-orange-500/20 text-xs font-semibold uppercase tracking-wider">
            <Heart className="w-4 h-4 text-orange-600 fill-orange-600" />
            <span>Stories of Hope & Reunion</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight">
            Voices from the Field & Reunited Families
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Real impact stories from parents, law enforcement commanders, and active community volunteers.
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.name}
              className="gradient-border-card glass-card p-8 rounded-3xl shadow-xl flex flex-col justify-between hover:-translate-y-2 transition-all duration-300 group"
            >
              <div>
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-orange-300 opacity-60" />
                </div>

                {/* Quote Text */}
                <p className="text-sm text-slate-700 italic leading-relaxed mb-6 font-normal">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Details with Circular Avatar */}
              <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-orange-500 shadow-md shrink-0"
                />

                <div className="overflow-hidden">
                  <h4 className="text-base font-bold text-[#0B1F3A] truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium truncate">
                    {item.role} • {item.location}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {item.tag}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

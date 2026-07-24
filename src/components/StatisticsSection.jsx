import React, { useState, useEffect, useRef } from 'react';
import { FileText, Heart, Users, Building2, TrendingUp, CheckCircle, Bell } from 'lucide-react';
import { statisticsData } from '../data/mockData';

export default function StatisticsSection() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      const newCounts = statisticsData.map(stat => {
        return Math.floor(stat.value * Math.min(progress, 1));
      });

      setCounts(newCounts);

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);
  };

  const icons = [FileText, Heart, Users, Building2];

  return (
    <section ref={sectionRef} className="relative py-16 bg-slate-900 text-white overflow-hidden border-y border-slate-800">
      
      {/* Background Accent Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px)] bg-[size:4rem_1px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Live Flash Ticker Banner */}
        <div className="mb-10 p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-emerald-500/10 border border-white/10 backdrop-blur-md flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-orange-500 text-white animate-bounce">
              <Bell className="w-4 h-4" />
            </span>
            <div className="text-xs sm:text-sm font-medium text-slate-200">
              <span className="font-bold text-orange-400">Live Impact Alert:</span> 7-year-old Aarav reuniting with parents in Delhi after 4-hour AI alert response!
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Verified 12 Mins Ago</span>
          </div>
        </div>

        {/* 4 Counter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {statisticsData.map((stat, idx) => {
            const IconComponent = icons[idx];
            return (
              <div
                key={stat.label}
                className="glass-card-dark p-6 sm:p-8 border border-white/10 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
              >
                {/* Top Corner Glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-orange-500/20 transition-colors"></div>

                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-blue-400 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  {stat.highlight && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {stat.highlight}
                    </span>
                  )}
                </div>

                <div className="font-poppins font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                  {counts[idx].toLocaleString()}
                  <span className="text-orange-400">{stat.suffix}</span>
                </div>

                <p className="text-sm font-medium text-slate-300 mt-2">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

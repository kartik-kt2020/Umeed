import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Users } from 'lucide-react';

export default function CTASection({ onOpenReportModal, onOpenSightingModal }) {
  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Blue & Navy Gradient Banner Card */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-blue-900 to-[#0B1F3A] p-10 sm:p-16 text-center text-white overflow-hidden shadow-2xl border border-white/20">
          
          {/* Radial Glow Blobs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-orange-400 border border-white/15 text-xs font-semibold uppercase tracking-wider">
              <Heart className="w-4 h-4 text-orange-400 fill-orange-400" />
              <span>Be the Hope Someone is Praying For</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-poppins tracking-tight">
              Every Minute Matters.
            </h2>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-200 font-normal leading-relaxed">
              Whether you are a parent reporting a missing child or a citizen uploading a sighting, your action today can save a life.
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenReportModal}
                className="w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-base"
              >
                <span>Join the Mission</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onOpenSightingModal(null)}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 backdrop-blur-md hover:-translate-y-1 transition-all text-base"
              >
                Submit Citizen Sighting
              </button>
            </div>

            {/* Security Assurance footer text */}
            <div className="pt-6 flex items-center justify-center gap-6 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Zero Spam & Verified Encryption
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-400" />
                National Citizen Network
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

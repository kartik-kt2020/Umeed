import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, Radio, Shield, CheckCircle2, PhoneCall } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EmergencySOSModal({ isOpen, onClose }) {
  const [countdown, setCountdown] = useState(5);
  const [sosDispatched, setSosDispatched] = useState(false);

  useEffect(() => {
    let timer;
    if (isOpen && countdown > 0 && !sosDispatched) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && !sosDispatched) {
      setSosDispatched(true);
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.5 } });
    }
    return () => clearInterval(timer);
  }, [isOpen, countdown, sosDispatched]);

  if (!isOpen) return null;

  const handleCancel = () => {
    setCountdown(5);
    setSosDispatched(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-red-950/90 backdrop-blur-lg overflow-y-auto">
      <div className="relative w-full max-w-md bg-slate-900 text-white rounded-3xl shadow-2xl border-2 border-red-500 overflow-hidden my-8 animate-pulse-ring">
        
        {/* Urgent Red Bar Header */}
        <div className="bg-red-600 p-6 text-center text-white relative">
          <button
            onClick={handleCancel}
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-black/20 hover:bg-black/40 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center mx-auto mb-2 animate-bounce">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <h3 className="font-poppins font-extrabold text-2xl tracking-tight">
            PRIORITY SOS BROADCAST
          </h3>
          <p className="text-xs text-red-100 font-semibold uppercase tracking-wider">
            National Emergency Dispatch System (112)
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 text-center space-y-6">
          
          {!sosDispatched ? (
            <>
              <div className="space-y-2">
                <p className="text-xs text-slate-300">
                  Broadcasting your live GPS coordinates, biometric vector token, and nearest PCR van alert in:
                </p>

                {/* Big Countdown Number */}
                <div className="font-poppins font-black text-6xl text-red-500 animate-ping" style={{ animationDuration: '1s' }}>
                  {countdown}
                </div>
                <span className="text-xs text-slate-400 font-mono">Seconds</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 text-left space-y-1">
                <div className="flex items-center justify-between">
                  <span>Targeted Radius:</span>
                  <span className="font-bold text-orange-400">10 km Geofence</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Control Room:</span>
                  <span className="font-bold text-emerald-400">State Police 112 Active</span>
                </div>
              </div>

              <button
                onClick={handleCancel}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-white/10"
              >
                Cancel Signal (False Alarm)
              </button>
            </>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h4 className="text-2xl font-extrabold font-poppins text-white">
                SOS SIGNAL DISPATCHED!
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed">
                Nearest PCR Van #14 has acknowledged your location. Stay on this line or call <strong>112</strong> immediately.
              </p>

              <div className="pt-2">
                <a
                  href="tel:112"
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Emergency 112 Now</span>
                </a>
              </div>

              <button
                onClick={handleCancel}
                className="w-full py-2.5 text-xs text-slate-400 hover:text-white"
              >
                Close Window
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

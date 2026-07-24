import React, { useState } from 'react';
import { X, MapPin, Calendar, User, Phone, ShieldCheck, Share2, MessageSquare, AlertTriangle, Send, Eye, EyeOff, CheckCircle2, Lock } from 'lucide-react';
import LeafletMap from './LeafletMap';

export default function CaseDetailModal({
  caseItem,
  onClose,
  onOpenSightingModal,
  onAddSightingTip
}) {
  const [showGuardianContact, setShowGuardianContact] = useState(false);
  const [tipText, setTipText] = useState('');
  const [tipLocation, setTipLocation] = useState('');
  const [tipUrgent, setTipUrgent] = useState(false);
  const [reporterName, setReporterName] = useState('');
  const [tipSuccessMsg, setTipSuccessMsg] = useState(false);
  const [flaggedCommentId, setFlaggedCommentId] = useState(null);

  if (!caseItem) return null;

  const isChild = caseItem.isChild || caseItem.category === 'Children' || parseInt(caseItem.age) < 18;
  const isFound = caseItem.status === 'Found';

  const handleShare = (platform) => {
    const text = `URGENT MISSING PERSON ALERT: ${caseItem.name}, ${caseItem.age} years old from ${caseItem.location}. If you have any information or sighting, report now on Umeed: https://umeed.org/case/${caseItem.id}`;
    if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    } else if (platform === 'sms') {
      window.open(`sms:?body=${encodeURIComponent(text)}`);
    } else if (platform === 'copy') {
      navigator.clipboard.writeText(text);
      alert('Case link copied to clipboard!');
    }
  };

  const handleTipSubmit = (e) => {
    e.preventDefault();
    if (!tipText.trim()) return;

    if (onAddSightingTip) {
      onAddSightingTip(caseItem.id, {
        reporterName: reporterName || 'Anonymous Citizen',
        description: tipText,
        locationName: tipLocation || caseItem.location,
        urgent: tipUrgent
      });
    }

    setTipText('');
    setTipLocation('');
    setReporterName('');
    setTipUrgent(false);
    setTipSuccessMsg(true);
    setTimeout(() => setTipSuccessMsg(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Top Header */}
        <div className={`p-4 sm:p-6 text-white flex items-center justify-between ${
          isFound ? 'bg-emerald-600' : isChild ? 'bg-gradient-to-r from-rose-900 via-crimson-900 to-rose-950' : 'bg-[#0B1F3A]'
        }`}>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
              isFound ? 'bg-white text-emerald-800' : isChild ? 'bg-rose-500 text-white animate-pulse' : 'bg-orange-500 text-white'
            }`}>
              {isFound ? '✓ Reunited Safely' : isChild ? '🚨 AMBER CHILD ALERT' : 'ACTIVE SEARCH'}
            </span>
            <span className="text-xs font-bold opacity-80">
              Case ID: {caseItem.id}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          
          {/* Main Grid: Photo + Personal Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Photo Column */}
            <div className="md:col-span-5 space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-900 aspect-[4/5]">
                <img
                  src={caseItem.photo}
                  alt={caseItem.name}
                  className="w-full h-full object-cover"
                />
                {isFound && (
                  <div className="absolute inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-center justify-center text-white text-center p-4">
                    <div>
                      <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-2" />
                      <h4 className="text-2xl font-black">Reunited!</h4>
                      <p className="text-xs text-emerald-200">This case has been closed safely.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Share Buttons */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">
                  Amplify Search Reach
                </p>
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleShare('whatsapp')}
                    className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={() => handleShare('sms')}
                    className="flex-1 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <span>SMS</span>
                  </button>
                  <button
                    onClick={() => handleShare('copy')}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            </div>

            {/* Info Column */}
            <div className="md:col-span-7 space-y-6">
              
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                  {caseItem.name}
                </h2>
                <p className="text-sm font-semibold text-slate-500 mt-1">
                  {caseItem.age} years old • {caseItem.gender} • Category: {caseItem.category || 'General'}
                </p>
              </div>

              {/* Specification Grid */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 font-medium block">Height / Weight:</span>
                  <span className="font-bold text-slate-800">{caseItem.height || 'N/A'} / {caseItem.weight || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block">Missing Since:</span>
                  <span className="font-bold text-slate-800">{caseItem.missingSince}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 font-medium block">Distinguishing Marks:</span>
                  <span className="font-bold text-slate-800">{caseItem.marks || 'None specified'}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 font-medium block">Clothing Last Worn:</span>
                  <span className="font-bold text-slate-800">{caseItem.clothes || 'Not described'}</span>
                </div>
              </div>

              {/* Last Seen Circumstances */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>Last Known Location & Circumstances</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed bg-orange-50/50 p-3.5 rounded-xl border border-orange-100 font-medium">
                  {caseItem.lastSeen}
                </p>
              </div>

              {/* Safe Masked Contact Section */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <div>
                      <h4 className="text-xs font-bold text-white">Guardian Safety Contact</h4>
                      <p className="text-[10px] text-slate-400">Masked for privacy and scam protection</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setShowGuardianContact(!showGuardianContact)}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 rounded-xl border border-white/20 flex items-center gap-1.5"
                  >
                    {showGuardianContact ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showGuardianContact ? 'Hide Phone' : 'Reveal Contact'}</span>
                  </button>
                </div>

                <div className="text-xs text-slate-300 space-y-1 pt-1 border-t border-slate-800">
                  <p><strong>Guardian:</strong> {caseItem.guardian?.name || 'Case Coordinator'}</p>
                  <p>
                    <strong>Phone:</strong>{' '}
                    <span className="font-mono text-orange-400 font-bold">
                      {showGuardianContact ? (caseItem.guardian?.phone || '+91 98765 43210') : (caseItem.guardian?.maskedPhone || '+91 9876X XXXXX')}
                    </span>
                  </p>
                </div>
              </div>

              {/* Primary Action Button */}
              {!isFound && (
                <button
                  onClick={() => { onClose(); onOpenSightingModal(caseItem); }}
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-orange-500/25 hover:scale-[1.01] transition-all text-center flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>I've Seen {caseItem.name} — Submit Location Sighting</span>
                </button>
              )}

            </div>
          </div>

          {/* Interactive Last Seen Map */}
          {caseItem.coordinates && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                <span>Last Seen Map Pin</span>
              </h3>
              <LeafletMap
                cases={[caseItem]}
                selectedCase={caseItem}
                height="280px"
                zoom={13}
              />
            </div>
          )}

          {/* Public Threaded Tip & Sighting Section */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Community Sightings & Public Tips ({caseItem.comments?.length || 0})
                </h3>
              </div>
              
              {isChild && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                  🛡️ Moderated Child Section
                </span>
              )}
            </div>

            {/* Post a Tip Form */}
            <form onSubmit={handleTipSubmit} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <p className="text-xs font-bold text-slate-700">Submit a Public Tip / Sighting Note</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Your Name (Optional)"
                  className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-orange-500"
                />
                <input
                  type="text"
                  value={tipLocation}
                  onChange={(e) => setTipLocation(e.target.value)}
                  placeholder="Location Spotted (e.g., Near Metro Station)"
                  className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <textarea
                value={tipText}
                onChange={(e) => setTipText(e.target.value)}
                placeholder="Describe what you saw, time, clothes, direction of movement..."
                rows={2}
                required
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-orange-500"
              />

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-rose-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tipUrgent}
                    onChange={(e) => setTipUrgent(e.target.checked)}
                    className="rounded text-rose-600 focus:ring-rose-500"
                  />
                  <span>Mark as Urgent Spotting</span>
                </label>

                <button
                  type="submit"
                  className="py-2 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Tip</span>
                </button>
              </div>

              {tipSuccessMsg && (
                <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Tip submitted successfully! {isChild ? 'Sent to moderation queue before public display.' : ''}</span>
                </div>
              )}
            </form>

            {/* Existing Threaded Comments */}
            <div className="space-y-3 pt-2">
              {(!caseItem.comments || caseItem.comments.length === 0) ? (
                <p className="text-xs text-slate-400 italic text-center py-4">
                  No public tips or sightings reported yet. Be the first to share details.
                </p>
              ) : (
                caseItem.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`p-4 rounded-2xl border text-xs space-y-2 ${
                      comment.status === 'Pending Review'
                        ? 'bg-amber-50/60 border-amber-200/80 text-slate-600'
                        : comment.urgent
                        ? 'bg-rose-50/50 border-rose-200 text-slate-800'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{comment.author}</span>
                        {comment.urgent && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-black bg-rose-600 text-white">
                            URGENT TIP
                          </span>
                        )}
                        {comment.status === 'Pending Review' && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-200 text-amber-900">
                            Pending Moderation
                          </span>
                        )}
                      </div>
                      
                      <span className="text-[10px] text-slate-400">
                        {new Date(comment.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <p className="text-slate-700 leading-relaxed font-medium">
                      "{comment.text}"
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span>📍 Spotted at: <strong>{comment.locationName || 'Unspecified location'}</strong></span>
                      
                      <button
                        onClick={() => setFlaggedCommentId(comment.id)}
                        className="hover:text-rose-600 underline"
                      >
                        {flaggedCommentId === comment.id ? 'Flagged for Review' : 'Report Abuse / False Tip'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

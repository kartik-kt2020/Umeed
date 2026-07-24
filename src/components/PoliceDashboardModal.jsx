import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, AlertTriangle, Eye, Lock, FileText, UserCheck, MessageSquare, Trash2, Heart, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PoliceDashboardModal({
  isOpen,
  onClose,
  cases = [],
  pendingCases = [],
  onMarkCaseFound,
  onApproveComment,
  onHideComment
}) {
  const [activeTab, setActiveTab] = useState('cases'); // 'cases', 'pending', 'tips'
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const triggerCelebration = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const handleFoundClick = (caseId) => {
    triggerCelebration();
    if (onMarkCaseFound) {
      onMarkCaseFound(caseId);
    }
  };

  const activeCasesList = cases.filter(c => c.status === 'Active');
  const reunitedCasesList = cases.filter(c => c.status === 'Found');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Top Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-navy-900 to-slate-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400 font-black shadow-md">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  Admin & Moderator Control Panel
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500 text-slate-900 uppercase">
                  Verified Portal
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Manage case statuses, approve pending child tips, and mark reunited families.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 px-6 pt-3 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cases')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'cases'
                ? 'bg-white border-blue-600 text-blue-900 shadow-xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Active Cases ({activeCasesList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('tips')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'tips'
                ? 'bg-white border-blue-600 text-blue-900 shadow-xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Moderation Queue</span>
            {pendingCases.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-amber-500 text-slate-900">
                {pendingCases.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('reunited')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'reunited'
                ? 'bg-white border-emerald-600 text-emerald-900 shadow-xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-emerald-600" />
            <span>Reunited Hall of Hope ({reunitedCasesList.length})</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto space-y-6">
          
          {/* TAB 1: Active Cases & Reunited Toggle */}
          {activeTab === 'cases' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-700">
                  Reviewing Active Missing Person Directory
                </p>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                {activeCasesList.length === 0 ? (
                  <p className="p-8 text-center text-xs text-slate-400 italic">No active missing cases currently listed.</p>
                ) : (
                  activeCasesList.map((item) => (
                    <div key={item.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <img src={item.photo} alt={item.name} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-slate-900 text-sm">{item.name}</h4>
                            <span className="text-xs text-slate-500 font-mono">({item.id})</span>
                            {item.isChild && (
                              <span className="px-2 py-0.2 rounded text-[10px] font-black bg-rose-100 text-rose-800">
                                Minor (&lt;18)
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600">
                            {item.age} yrs • {item.gender} • 📍 {item.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => handleFoundClick(item.id)}
                          className="py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Reunited / Found</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Moderation Queue */}
          {activeTab === 'tips' && (
            <div className="space-y-4">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Safety Protocol:</strong> Sighting tips submitted on missing children cases require administrator sign-off before appearing publicly on the case file.
                </p>
              </div>

              <div className="space-y-3">
                {pendingCases.length === 0 ? (
                  <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl text-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <h4 className="text-sm font-bold text-slate-800">Moderation Queue Clear!</h4>
                    <p className="text-xs text-slate-500">All public tips and new reports have been reviewed.</p>
                  </div>
                ) : (
                  pendingCases.map((item, idx) => (
                    <div key={idx} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-200 text-amber-900">
                          {item.type === 'TIP' ? 'Pending Child Sighting Tip' : 'New Report Listing'}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Case ID: {item.caseId || item.id}
                        </span>
                      </div>

                      {item.comment && (
                        <div className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                          <p><strong>Reporter:</strong> {item.comment.author}</p>
                          <p className="font-semibold text-slate-900 mt-1">"{item.comment.text}"</p>
                          <p className="text-[10px] text-slate-500 mt-1">📍 Spotted at: {item.comment.locationName}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          onClick={() => onHideComment && onHideComment(item.caseId, item.comment?.id)}
                          className="py-1.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Reject / Hide</span>
                        </button>
                        <button
                          onClick={() => onApproveComment && onApproveComment(item.caseId, item.comment?.id)}
                          className="py-1.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve Tip Publicly</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Reunited Cases */}
          {activeTab === 'reunited' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <span className="font-bold">Celebrating Reunited Families across the Umeed network!</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {reunitedCasesList.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-emerald-900/10 border border-emerald-300 flex items-center gap-3">
                    <img src={item.photo} alt={item.name} className="w-14 h-14 rounded-xl object-cover border border-emerald-400" />
                    <div>
                      <h4 className="font-black text-slate-900 text-sm">{item.name}</h4>
                      <p className="text-xs text-emerald-800 font-bold">✓ Reunited Safely</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Location: {item.city}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

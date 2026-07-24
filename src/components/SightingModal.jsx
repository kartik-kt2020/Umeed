import React, { useState } from 'react';
import { X, MapPin, Camera, Clock, User, Phone, CheckCircle2, AlertTriangle, Send } from 'lucide-react';
import LeafletMap from './LeafletMap';

export default function SightingModal({
  isOpen,
  onClose,
  selectedCase,
  onAddSightingTip
}) {
  const [locationName, setLocationName] = useState('');
  const [pinCoordinates, setPinCoordinates] = useState({ lat: 28.6139, lng: 77.2090 });
  const [dateTime, setDateTime] = useState(new Date().toISOString().slice(0, 16));
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [sightingPhoto, setSightingPhoto] = useState(null);
  const [isUrgent, setIsUrgent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSightingPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    if (onAddSightingTip && selectedCase) {
      onAddSightingTip(selectedCase.id, {
        reporterName: reporterName || 'Anonymous Citizen',
        reporterContact,
        description: `${description} ${reporterContact ? `(Contact: ${reporterContact})` : ''}`,
        locationName: locationName || selectedCase.location,
        photo: sightingPhoto,
        urgent: isUrgent
      });
    }

    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setLocationName('');
    setDescription('');
    setReporterName('');
    setReporterContact('');
    setSightingPhoto(null);
    setIsUrgent(false);
    onClose();
  };

  const isChildCase = selectedCase?.isChild || selectedCase?.category === 'Children' || parseInt(selectedCase?.age) < 18;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 to-navy-900 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-500 text-white">
                Public Sighting Report
              </span>
              {isChildCase && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white">
                  Child Protection Queue
                </span>
              )}
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">
              Report a Spotting / Location Sighting
            </h3>
            {selectedCase && (
              <p className="text-xs text-slate-300 mt-0.5">
                Target Case: <strong>{selectedCase.name}</strong> ({selectedCase.id})
              </p>
            )}
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-900">
                Sighting Report Received!
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Thank you for taking action. Your location data and description have been registered.
                {isChildCase ? ' Since this involves a child, your tip is queued for instant moderation.' : ' Your tip is now visible to guardians & coordinators.'}
              </p>
            </div>

            <button
              onClick={handleResetAndClose}
              className="py-3 px-8 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-lg"
            >
              Done & Return
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5 max-h-[75vh] overflow-y-auto">
            
            {/* Location & Address */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Where were they seen? *</label>
              <input
                type="text"
                required
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g. Near Metro Station Gate 2, CP Market, Bus Depot"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Interactive Map Pin Dropper */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                <span>Pin Exact Sighting Location on Map</span>
              </label>
              <LeafletMap
                interactivePin={true}
                pinLocation={pinCoordinates}
                onPinChange={(coords) => setPinCoordinates(coords)}
                height="180px"
                zoom={12}
              />
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Date & Time Spotted *</label>
                <input
                  type="datetime-local"
                  required
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Contact (Optional)</label>
                <input
                  type="text"
                  value={reporterContact}
                  onChange={(e) => setReporterContact(e.target.value)}
                  placeholder="Phone or Email for follow up"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sighting Description & Circumstances *</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe appearance, clothing, companions, direction of movement..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Photo Attachment & Urgent Check */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-200">
              <label className="cursor-pointer px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 flex items-center gap-1.5 w-full sm:w-auto justify-center">
                <Camera className="w-4 h-4 text-slate-500" />
                <span>{sightingPhoto ? 'Photo Attached ✓' : 'Attach Photo (Optional)'}</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>

              <label className="flex items-center gap-2 text-xs font-bold text-rose-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
                <span>Urgent Live Sighting</span>
              </label>
            </div>

            {/* Submit CTA */}
            <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="py-2.5 px-5 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-2.5 px-6 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Sighting Report</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { X, Upload, MapPin, User, Phone, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Camera, FileText } from 'lucide-react';
import LeafletMap from './LeafletMap';

export default function ReportMissingModal({
  isOpen,
  onClose,
  onAddMissingReport
}) {
  const [step, setStep] = useState(1);

  // Form State
  const [photo, setPhoto] = useState('https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [marks, setMarks] = useState('');
  
  const [city, setCity] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [clothes, setClothes] = useState('');
  const [description, setDescription] = useState('');
  const [pinCoordinates, setPinCoordinates] = useState({ lat: 28.6315, lng: 77.2167 });

  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [guardianAddress, setGuardianAddress] = useState('');

  const [submittedCaseId, setSubmittedCaseId] = useState(null);

  if (!isOpen) return null;

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFinalSubmit = () => {
    if (onAddMissingReport) {
      const newId = onAddMissingReport({
        name,
        age,
        gender,
        height,
        weight,
        marks,
        city: city || 'New Delhi',
        location: location || city || 'Connaught Place',
        coordinates: pinCoordinates,
        date,
        clothes,
        description,
        photo,
        guardianName,
        guardianPhone,
        guardianAddress
      });
      setSubmittedCaseId(newId);
      setStep(5);
    }
  };

  const handleResetAndClose = () => {
    setStep(1);
    setSubmittedCaseId(null);
    setName('');
    setAge('');
    setHeight('');
    setWeight('');
    setMarks('');
    setCity('');
    setLocation('');
    setClothes('');
    setDescription('');
    setGuardianName('');
    setGuardianPhone('');
    setGuardianAddress('');
    onClose();
  };

  const samplePhotos = [
    'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-6 bg-[#0B1F3A] text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-500 text-white">
                Step {step} of 5
              </span>
              <span className="text-xs text-slate-300">Official Missing Person Registration</span>
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">
              {step === 1 && "Upload Photo"}
              {step === 2 && "Personal Details"}
              {step === 3 && "Last Seen Location & Circumstances"}
              {step === 4 && "Guardian Contact Verification"}
              {step === 5 && "Registration Confirmed"}
            </h3>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-1.5">
          <div
            className="bg-gradient-to-r from-orange-500 to-amber-500 h-1.5 transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        {/* Body Content */}
        <div className="p-6 md:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* STEP 1: Photo Upload */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <p className="text-xs text-slate-600">
                  Upload a clear, recent portrait photo of the missing individual for instant AI matching and public identification cards.
                </p>
              </div>

              {/* Photo Box */}
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative w-44 h-52 rounded-2xl overflow-hidden border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center shadow-md">
                  {photo ? (
                    <img src={photo} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-12 h-12 text-slate-400" />
                  )}
                </div>

                <label className="cursor-pointer px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  <span>Choose Photo File</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>

                {/* Quick Sample Selector */}
                <div className="pt-2 text-center">
                  <p className="text-[11px] text-slate-400 mb-2">Or select a demo photo for testing:</p>
                  <div className="flex items-center gap-2 justify-center">
                    {samplePhotos.map((url, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPhoto(url)}
                        className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                          photo === url ? 'border-orange-500 scale-105 ring-2 ring-orange-500/30' : 'border-slate-200'
                        }`}
                      >
                        <img src={url} alt={`Sample ${idx}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Personal Info */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Age *</label>
                  <input
                    type="text"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g. 7 or 78"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Height</label>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g. 3'8&quot; (112 cm)"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Weight</label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 22 kg"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Distinguishing Marks</label>
                  <input
                    type="text"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    placeholder="e.g. Birthmark on neck, silver kada"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Missing Details & Interactive Map Pin Dropper */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City / Region *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. New Delhi, Mumbai, Bengaluru"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date Missing *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Clothes Worn Last</label>
                  <input
                    type="text"
                    value={clothes}
                    onChange={(e) => setClothes(e.target.value)}
                    placeholder="e.g. Blue graphic t-shirt, white sneakers"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Circumstances / Last Seen Note</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe where they were last seen and any direction of movement..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Interactive Map Pin Dropper */}
              <div className="space-y-1.5 pt-2">
                <label className="block text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>Drop Pin on Last-Seen Map Location</span>
                </label>
                <LeafletMap
                  interactivePin={true}
                  pinLocation={pinCoordinates}
                  onPinChange={(coords) => setPinCoordinates(coords)}
                  height="220px"
                  zoom={12}
                />
              </div>
            </div>
          )}

          {/* STEP 4: Guardian Details */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900 flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Privacy Assurance:</strong> Guardian phone numbers are strictly masked on the public portal (`+91 9876X XXXXX`) to protect your family from spam and extortion.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Guardian / Parent Name *</label>
                  <input
                    type="text"
                    required
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma (Father)"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    placeholder="e.g. +91 98712 34567"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Home Address / District</label>
                  <input
                    type="text"
                    value={guardianAddress}
                    onChange={(e) => setGuardianAddress(e.target.value)}
                    placeholder="e.g. Vasant Kunj, New Delhi"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Success Confirmation */}
          {step === 5 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900">
                  Missing Report Published!
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Case ID: <strong className="text-orange-600 font-mono text-sm">{submittedCaseId}</strong>
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 max-w-md mx-auto space-y-1 text-left">
                <p className="font-bold text-slate-900">What happens next?</p>
                <p>1. Broadcast sent to nearby citizen volunteers within 15 km.</p>
                <p>2. Case synced with active public directory & interactive map.</p>
                <p>3. Any sightings submitted will notify you and local authorities.</p>
              </div>

              <button
                onClick={handleResetAndClose}
                className="py-3 px-8 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-lg"
              >
                Close & View Directory
              </button>
            </div>
          )}

        </div>

        {/* Modal Footer Navigation */}
        {step < 5 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="py-2 px-4 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-300 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : <div />}

            {step < 4 ? (
              <button
                onClick={() => {
                  if (step === 2 && !name) return alert("Please enter the missing person's name.");
                  setStep(step + 1);
                }}
                className="py-2.5 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleFinalSubmit}
                className="py-2.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs rounded-xl shadow-lg flex items-center gap-1.5"
              >
                <span>Publish Missing Case</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

import React, { useEffect, useRef } from 'react';

export default function LeafletMap({
  cases = [],
  selectedCase = null,
  onSelectCase = null,
  interactivePin = false,
  pinLocation = null,
  onPinChange = null,
  height = "400px",
  center = [20.5937, 78.9629], // Default India center
  zoom = 5
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (typeof window === 'undefined' || !window.L) return;

    const L = window.L;

    // Initialize map if not already initialized
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: true,
        scrollWheelZoom: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      mapInstanceRef.current = map;

      // Handle map click for pin placement mode
      map.on('click', (e) => {
        if (interactivePin && onPinChange) {
          onPinChange({ lat: e.latlng.lat, lng: e.latlng.lng });
        }
      });
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // If in interactive pin mode
    if (interactivePin && pinLocation) {
      const pinIcon = L.divIcon({
        className: 'custom-pin-marker',
        html: `<div class="w-8 h-8 rounded-full bg-orange-600 border-2 border-white shadow-lg flex items-center justify-center text-white animate-bounce">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
      });

      const marker = L.marker([pinLocation.lat, pinLocation.lng], { icon: pinIcon }).addTo(map);
      markersRef.current.push(marker);
      map.setView([pinLocation.lat, pinLocation.lng], 12);
      return;
    }

    // Render case markers
    if (cases && cases.length > 0) {
      const bounds = L.latLngBounds();

      cases.forEach((item) => {
        if (!item.coordinates || !item.coordinates.lat || !item.coordinates.lng) return;

        const isChild = item.isChild || item.category === 'Children';
        const isFound = item.status === 'Found';

        let badgeBg = 'bg-blue-600';
        if (isFound) badgeBg = 'bg-emerald-600';
        else if (isChild) badgeBg = 'bg-rose-600';

        const customIcon = L.divIcon({
          className: 'custom-case-marker',
          html: `<div class="relative group cursor-pointer">
                  <div class="w-10 h-10 rounded-full border-2 ${isFound ? 'border-emerald-400 ring-2 ring-emerald-500/50' : isChild ? 'border-rose-400 ring-4 ring-rose-500/30' : 'border-blue-400'} shadow-xl overflow-hidden bg-slate-900 transition-transform duration-300 group-hover:scale-110">
                    <img src="${item.photo}" class="w-full h-full object-cover" alt="${item.name}" />
                  </div>
                  <div class="absolute -bottom-1 -right-1 ${badgeBg} text-white p-1 rounded-full text-[10px] shadow">
                    ${isChild ? '👶' : isFound ? '✓' : '📍'}
                  </div>
                 </div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20]
        });

        const marker = L.marker([item.coordinates.lat, item.coordinates.lng], { icon: customIcon }).addTo(map);

        const popupContent = document.createElement('div');
        popupContent.className = "p-1 font-sans text-left max-w-[220px]";
        popupContent.innerHTML = `
          <div class="flex items-center gap-2 mb-2">
            <img src="${item.photo}" class="w-12 h-12 rounded-lg object-cover border border-slate-200" />
            <div>
              <h4 class="font-bold text-slate-900 text-sm leading-tight">${item.name}</h4>
              <p class="text-xs text-slate-500 font-medium">${item.age} yrs • ${item.gender}</p>
              <span class="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-semibold ${isFound ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'}">
                ${item.status}
              </span>
            </div>
          </div>
          <p class="text-xs text-slate-600 mb-2 truncate">📍 ${item.location}</p>
          <button id="btn-view-${item.id}" class="w-full py-1.5 px-3 bg-gradient-to-r from-navy-900 to-blue-900 hover:from-blue-900 hover:to-indigo-900 text-white font-medium text-xs rounded-md shadow transition">
            View Full Case
          </button>
        `;

        popupContent.querySelector(`#btn-view-${item.id}`)?.addEventListener('click', (e) => {
          e.preventDefault();
          if (onSelectCase) onSelectCase(item);
        });

        marker.bindPopup(popupContent);
        bounds.extend([item.coordinates.lat, item.coordinates.lng]);
        markersRef.current.push(marker);
      });

      if (cases.length > 0 && bounds.isValid() && !selectedCase) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
      }
    }

    if (selectedCase && selectedCase.coordinates) {
      map.setView([selectedCase.coordinates.lat, selectedCase.coordinates.lng], 13);
    }
  }, [cases, selectedCase, interactivePin, pinLocation]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200/80 bg-slate-100">
      <div ref={mapContainerRef} style={{ height }} className="w-full z-10" />
      {interactivePin && (
        <div className="absolute top-3 left-3 z-[1000] bg-slate-900/90 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full shadow-lg border border-slate-700/50 flex items-center gap-2 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
          Click anywhere on map to set last-seen pin location
        </div>
      )}
    </div>
  );
}

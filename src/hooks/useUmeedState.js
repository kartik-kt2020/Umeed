import { useState, useEffect } from 'react';
import { initialCasesData } from '../data/mockData';

const LOCAL_STORAGE_KEY = 'umeed_missing_cases_v2';
const PENDING_MODERATION_KEY = 'umeed_pending_moderation_v2';

export function useUmeedState() {
  const [cases, setCases] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to parse cases from localStorage", e);
    }
    return initialCasesData;
  });

  const [pendingCases, setPendingCases] = useState(() => {
    try {
      const saved = localStorage.getItem(PENDING_MODERATION_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to parse pending moderation items", e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cases));
    } catch (e) {
      console.error("Failed to save cases to localStorage", e);
    }
  }, [cases]);

  useEffect(() => {
    try {
      localStorage.setItem(PENDING_MODERATION_KEY, JSON.stringify(pendingCases));
    } catch (e) {
      console.error("Failed to save pending moderation to localStorage", e);
    }
  }, [pendingCases]);

  // Add a new missing report
  const addMissingReport = (reportData) => {
    const newCaseId = `UM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const ageNum = parseInt(reportData.age) || 0;
    const isChild = ageNum < 18 || reportData.category === 'Children';

    const newCase = {
      id: newCaseId,
      name: reportData.name,
      category: isChild ? 'Children' : ageNum >= 60 ? 'Elderly' : 'Adult',
      age: reportData.age,
      gender: reportData.gender,
      missingSince: reportData.date || new Date().toISOString().split('T')[0],
      missingDays: 0,
      city: reportData.city || 'Unknown Location',
      location: reportData.location || reportData.city,
      coordinates: reportData.coordinates || { lat: 28.6139, lng: 77.2090 },
      lastSeen: reportData.description || 'Reported missing.',
      clothes: reportData.clothes || 'Not specified',
      height: reportData.height || 'Not specified',
      weight: reportData.weight || 'Not specified',
      marks: reportData.marks || 'None reported',
      status: 'Active',
      urgent: isChild,
      isChild,
      photo: reportData.photo || 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80',
      guardian: {
        name: reportData.guardianName || 'Guardian',
        phone: reportData.guardianPhone || '+91 98765 43210',
        maskedPhone: reportData.guardianPhone ? reportData.guardianPhone.substring(0, 7) + 'X XXXXX' : '+91 9876X XXXXX',
        address: reportData.guardianAddress || 'Confidential Address'
      },
      reportedBy: `Guardian (${reportData.guardianName || 'Family'})`,
      volunteersNotified: Math.floor(200 + Math.random() * 800),
      comments: []
    };

    // Immediately list in cases
    setCases(prev => [newCase, ...prev]);

    // Also add to pending cases log for moderation tracking
    setPendingCases(prev => [{
      type: 'CASE',
      id: newCaseId,
      data: newCase,
      createdAt: new Date().toISOString()
    }, ...prev]);

    return newCaseId;
  };

  // Add a sighting or tip to a case
  const addSightingTip = (caseId, sightingData) => {
    const targetCase = cases.find(c => c.id === caseId);
    const isChildCase = targetCase?.isChild || targetCase?.category === 'Children';

    const newComment = {
      id: `c-${Date.now()}`,
      author: sightingData.reporterName || 'Anonymous Citizen',
      text: sightingData.description,
      locationName: sightingData.locationName || 'Sighting Location',
      timestamp: new Date().toISOString(),
      photo: sightingData.photo || null,
      urgent: sightingData.urgent || false,
      // Sighting on child case goes into pending moderation state
      status: isChildCase ? 'Pending Review' : 'Approved'
    };

    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          comments: [newComment, ...(c.comments || [])]
        };
      }
      return c;
    }));

    if (isChildCase) {
      setPendingCases(prev => [{
        type: 'TIP',
        caseId,
        comment: newComment,
        createdAt: new Date().toISOString()
      }, ...prev]);
    }
  };

  // Moderator actions
  const markCaseFound = (caseId) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return { ...c, status: 'Found', urgent: false };
      }
      return c;
    }));
  };

  const approveComment = (caseId, commentId) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          comments: c.comments.map(cm => cm.id === commentId ? { ...cm, status: 'Approved' } : cm)
        };
      }
      return c;
    }));

    setPendingCases(prev => prev.filter(item => !(item.type === 'TIP' && item.comment?.id === commentId)));
  };

  const hideComment = (caseId, commentId) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          comments: c.comments.filter(cm => cm.id !== commentId)
        };
      }
      return c;
    }));

    setPendingCases(prev => prev.filter(item => !(item.type === 'TIP' && item.comment?.id === commentId)));
  };

  return {
    cases,
    pendingCases,
    addMissingReport,
    addSightingTip,
    markCaseFound,
    approveComment,
    hideComment
  };
}

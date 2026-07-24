import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatisticsSection from './components/StatisticsSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import ActiveCasesSection from './components/ActiveCasesSection';
import MissingChildrenPortal from './components/MissingChildrenPortal';
import CommunitySection from './components/CommunitySection';
import AuthoritiesSection from './components/AuthoritiesSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

// Modals
import ReportMissingModal from './components/ReportMissingModal';
import SightingModal from './components/SightingModal';
import PoliceDashboardModal from './components/PoliceDashboardModal';
import CaseDetailModal from './components/CaseDetailModal';
import EmergencySOSModal from './components/EmergencySOSModal';

// State hook
import { useUmeedState } from './hooks/useUmeedState';

export default function App() {
  const {
    cases,
    pendingCases,
    addMissingReport,
    addSightingTip,
    markCaseFound,
    approveComment,
    hideComment
  } = useUmeedState();

  const [activeTab, setActiveTab] = useState('home'); // 'home', 'browse', 'children', 'admin'
  
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [sightingModalOpen, setSightingModalOpen] = useState(false);
  const [policePortalOpen, setPolicePortalOpen] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  
  const [selectedCase, setSelectedCase] = useState(null);
  const [sightingTargetCase, setSightingTargetCase] = useState(null);

  const handleOpenSightingModal = (caseItem = null) => {
    setSightingTargetCase(caseItem || cases[0]);
    setSightingModalOpen(true);
  };

  const scrollToActiveCases = () => {
    setActiveTab('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* Sticky Navbar with Umeed logo */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReportModal={() => setReportModalOpen(true)}
        onOpenSOSModal={() => setSosModalOpen(true)}
        onOpenPolicePortal={() => setPolicePortalOpen(true)}
        pendingCount={pendingCases.length}
      />

      {/* Main View Router */}
      {activeTab === 'home' && (
        <main>
          {/* Hero Section */}
          <HeroSection
            onOpenReportModal={() => setReportModalOpen(true)}
            onOpenSightingModal={handleOpenSightingModal}
            onScrollToActiveCases={scrollToActiveCases}
          />

          {/* Statistics Section */}
          <StatisticsSection />

          {/* Active Cases Grid & Map Toggle Section */}
          <ActiveCasesSection
            cases={cases}
            onSelectCase={(c) => setSelectedCase(c)}
            onOpenSightingModal={handleOpenSightingModal}
          />

          {/* Features Section */}
          <FeaturesSection
            onOpenPolicePortal={() => setPolicePortalOpen(true)}
            onOpenReportModal={() => setReportModalOpen(true)}
            onOpenSOSModal={() => setSosModalOpen(true)}
          />

          {/* How It Works Timeline */}
          <HowItWorksSection
            onOpenReportModal={() => setReportModalOpen(true)}
          />

          {/* Community Section */}
          <CommunitySection
            onOpenSightingModal={handleOpenSightingModal}
            onOpenReportModal={() => setReportModalOpen(true)}
          />

          {/* Authorities & Police Integration */}
          <AuthoritiesSection
            onOpenPolicePortal={() => setPolicePortalOpen(true)}
          />

          {/* Testimonials */}
          <TestimonialsSection />

          {/* CTA Section */}
          <CTASection
            onOpenReportModal={() => setReportModalOpen(true)}
            onOpenSightingModal={() => handleOpenSightingModal(null)}
          />
        </main>
      )}

      {activeTab === 'browse' && (
        <main className="pt-20">
          <ActiveCasesSection
            cases={cases}
            onSelectCase={(c) => setSelectedCase(c)}
            onOpenSightingModal={handleOpenSightingModal}
          />
        </main>
      )}

      {activeTab === 'children' && (
        <main>
          <MissingChildrenPortal
            cases={cases}
            onSelectCase={(c) => setSelectedCase(c)}
            onOpenSightingModal={handleOpenSightingModal}
            onOpenReportModal={() => setReportModalOpen(true)}
          />
        </main>
      )}

      {activeTab === 'admin' && (
        <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200">
            <h2 className="text-2xl font-black mb-4">Admin & Moderator Workspace</h2>
            <p className="text-slate-600 text-xs mb-6">Access full moderation panel to review pending case reports, approve sighting tips, and mark reunited families.</p>
            <button
              onClick={() => setPolicePortalOpen(true)}
              className="px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-lg hover:bg-slate-800"
            >
              Open Moderator Portal Window
            </button>
          </div>
        </main>
      )}

      {/* Footer */}
      <Footer
        onOpenReportModal={() => setReportModalOpen(true)}
        onOpenPolicePortal={() => setPolicePortalOpen(true)}
        onOpenSOSModal={() => setSosModalOpen(true)}
      />

      {/* Interactive Modals */}
      <ReportMissingModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        onAddMissingReport={addMissingReport}
      />

      <SightingModal
        isOpen={sightingModalOpen}
        onClose={() => setSightingModalOpen(false)}
        selectedCase={sightingTargetCase}
        onAddSightingTip={addSightingTip}
      />

      <PoliceDashboardModal
        isOpen={policePortalOpen}
        onClose={() => setPolicePortalOpen(false)}
        cases={cases}
        pendingCases={pendingCases}
        onMarkCaseFound={markCaseFound}
        onApproveComment={approveComment}
        onHideComment={hideComment}
      />

      <CaseDetailModal
        caseItem={selectedCase}
        onClose={() => setSelectedCase(null)}
        onOpenSightingModal={handleOpenSightingModal}
        onAddSightingTip={addSightingTip}
      />

      <EmergencySOSModal
        isOpen={sosModalOpen}
        onClose={() => setSosModalOpen(false)}
      />

    </div>
  );
}

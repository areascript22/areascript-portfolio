"use client";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { StackSection } from './components/StackSection';
import { LabBanner } from './components/LabBanner';
import { RoadmapStrip } from './components/RoadmapStrip';
import { FooterSection } from './components/FooterSection';
import { ModalState, StudioModal } from './components/StudioModal';
import { CaseStudy } from './data/studioData';

export default function App() {
  const [modal, setModal] = useState<ModalState>({ type: 'closed' });
  const [contactSubject, setContactSubject] = useState('');

  const handleCloseModal = useCallback(() => {
    setModal({ type: 'closed' });
  }, []);

  const handleSelectProject = useCallback((project: CaseStudy) => {
    setModal({ type: 'case-study', project });
  }, []);

  const handleOpenAbout = useCallback(() => {
    setModal({ type: 'about' });
  }, []);

  const handleOpenLab = useCallback(() => {
    setModal({ type: 'lab' });
  }, []);

  const handleNavigateContact = useCallback((subject?: string) => {
    if (subject) {
      setContactSubject(subject);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      }
    }, 450);
  }, []);

  return (
    <div className="min-h-screen bg-[#08090C] text-white selection:bg-[#2B7FFF]/30 selection:text-white">
      <Navbar onContactClick={() => handleNavigateContact()} />

      <main>
        <HeroSection onOpenAbout={handleOpenAbout} />
        <CaseStudiesSection onSelectProject={handleSelectProject} />
        <StackSection />
        <LabBanner onOpenLab={handleOpenLab} />
        <RoadmapStrip />
      </main>

      <FooterSection prefillSubject={contactSubject} />

      <StudioModal
        modal={modal}
        onClose={handleCloseModal}
        onNavigateContact={handleNavigateContact}
      />
    </div>
  );
}

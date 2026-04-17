'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VideoHero from './components/VideoHero';
import StickyCTA from './components/StickyCTA';
import MarqueeStrip from './components/MarqueeStrip';
import MasonryTimeline from './components/MasonryTimeline';
import StatsRow from './components/StatsRow';
import EventTypesBento from './components/EventTypesBento';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import EnquiryModal from './components/EnquiryModal';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'date' | 'lookbook'>('date');

  const openDateModal = () => {
    setModalMode('date');
    setModalOpen(true);
  };

  const openLookbookModal = () => {
    setModalMode('lookbook');
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen" style={{ background: 'var(--cream)' }}>
      {/* Navigation */}
      <Header onCheckDate={openDateModal} />

      {/* Sticky CTA bar (appears after hero) */}
      <StickyCTA onCheckDate={openDateModal} />

      {/* 1. Hero — full-screen video */}
      <VideoHero onCheckDate={openDateModal} />

      {/* 2. Marquee strip */}
      <MarqueeStrip />

      {/* 3. Masonry timeline — dawn to dark */}
      <MasonryTimeline />

      {/* 4. Stats row */}
      <StatsRow />

      {/* 5. Event types bento */}
      <EventTypesBento />

      {/* 6. Testimonials + press */}
      <Testimonials />

      {/* 7. Final CTA section */}
      <FinalCTA onCheckDate={openDateModal} onLookbook={openLookbookModal} />

      {/* Footer */}
      <Footer />

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        mode={modalMode}
      />
    </main>
  );
}
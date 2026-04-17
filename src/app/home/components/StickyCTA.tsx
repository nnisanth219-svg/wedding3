'use client';
import React, { useEffect, useState } from 'react';

interface StickyCTAProps {
  onCheckDate: () => void;
}

export default function StickyCTA({ onCheckDate }: StickyCTAProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('hero');
      if (!hero) return;
      setVisible(window.scrollY > hero.offsetHeight * 0.85);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`sticky-cta fixed top-0 left-0 right-0 z-50 ${visible ? 'visible' : ''}`}
      style={{
        background: 'rgba(31,41,55,0.96)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(244,63,94,0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center justify-between gap-4">
        <p
          className="font-serif-display text-lg hidden sm:block"
          style={{ color: 'rgba(250,250,249,0.85)' }}
        >
          Is your preferred date available?
        </p>
        <p
          className="text-xs font-light hidden md:block"
          style={{ color: 'rgba(244,63,94,0.6)' }}
        >
          Select dates open for 2026 & 2027
        </p>
        <button
          onClick={onCheckDate}
          className="shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase px-6 py-2.5 rounded-full ml-auto hover:shadow-[0_0_20px_rgba(244,63,94,0.35)] transition-shadow duration-300 whitespace-nowrap"
        >
          Reserve Your Date
        </button>
      </div>
    </div>
  );
}
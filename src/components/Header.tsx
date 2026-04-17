'use client';
import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface HeaderProps {
  onCheckDate: () => void;
}

export default function Header({ onCheckDate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(31,41,55,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(244,63,94,0.12)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <AppLogo
            text="Aether"
            iconName="SunIcon"
            size={26}
            className="text-coral"
          />
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-10 text-xs font-medium tracking-widest uppercase">
          {['Spaces', 'Gatherings', 'Collection', 'Stories'].map((item) => (
            <a
              key={item}
              href="#"
              className="transition-colors duration-300"
              style={{ color: scrolled ? 'rgba(250,250,249,0.65)' : 'rgba(250,250,249,0.8)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F43F5E')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = scrolled
                  ? 'rgba(250,250,249,0.65)'
                  : 'rgba(250,250,249,0.8)')
              }
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <button
          onClick={onCheckDate}
          className="shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase px-6 py-2.5 rounded-full transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(244,63,94,0.4)]"
        >
          Reserve Your Date
        </button>
      </div>
    </header>
  );
}
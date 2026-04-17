'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface FinalCTAProps {
  onCheckDate: () => void;
  onLookbook: () => void;
}

export default function FinalCTA({ onCheckDate, onLookbook }: FinalCTAProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 px-4 md:px-10 overflow-hidden"
      id="contact">
      
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1510076857177-4cba7a4560f5?q=80&w=1600&auto=format&fit=crop"
        alt="Evening celebration in elegant venue with ambient lighting and atmosphere"
        className="absolute inset-0 w-full h-full object-cover block"
        style={{ filter: 'brightness(0.4) saturate(0.75)', zIndex: 0 }}
      />
      

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
          'linear-gradient(to bottom, rgba(55,48,163,0.65) 0%, rgba(31,41,55,0.9) 100%)'
        }} />
      

      {/* Grain */}
      <div className="grain-overlay" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto text-center">
        <div className="tag-pill mb-8 reveal" style={{ margin: '0 auto 2rem' }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#F43F5E' }} />
          Your Date Awaits
        </div>

        <h2
          className="font-serif-display text-5xl md:text-7xl tracking-tight mb-6 reveal reveal-delay-1"
          style={{ color: '#FAFAF9' }}>
          
          The space is ready.
          <br />
          <span className="italic" style={{ color: '#FB7185' }}>
            Will you be?
          </span>
        </h2>

        <p
          className="text-base md:text-lg font-light leading-relaxed max-w-lg mx-auto mb-12 reveal reveal-delay-2"
          style={{ color: 'rgba(250,250,249,0.7)' }}>
          
          We curate a select number of events each season to preserve what makes
          Aether exceptional. Discover if your date remains available.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal reveal-delay-3">
          <button
            onClick={onCheckDate}
            className="shimmer-btn text-charcoal font-semibold text-sm tracking-widest uppercase px-10 py-4 rounded-full hover:shadow-[0_0_40px_rgba(244,63,94,0.45)] transition-shadow duration-300 w-full sm:w-auto">
            
            Reserve Your Date
          </button>
          <button
            onClick={onLookbook}
            className="font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-full border transition-all duration-300 w-full sm:w-auto"
            style={{
              color: '#FAFAF9',
              borderColor: 'rgba(250,250,249,0.25)',
              background: 'rgba(250,250,249,0.05)'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(244,63,94,0.4)';
              (e.currentTarget as HTMLButtonElement).style.color = '#FB7185';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(250,250,249,0.25)';
              (e.currentTarget as HTMLButtonElement).style.color = '#FAFAF9';
            }}>
            
            Download Inspiration Guide
          </button>
        </div>

        <p
          className="mt-8 text-xs font-light reveal reveal-delay-4"
          style={{ color: 'rgba(250,250,249,0.35)', letterSpacing: '0.06em' }}>
          
          No commitment needed · Replies within one business day
        </p>
      </div>
    </section>);

}
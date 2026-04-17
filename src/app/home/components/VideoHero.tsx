'use client';
import React, { useRef, useEffect } from 'react';

interface VideoHeroProps {
  onCheckDate: () => void;
}

export default function VideoHero({ onCheckDate }: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden" id="hero">
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop"
        style={{ filter: 'brightness(0.7)' }}
      >
        {/* Fallback to poster if no video */}
      </video>

      {/* Atmospheric gradient layers */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(31,41,55,0.4) 0%, rgba(55,48,163,0.12) 40%, rgba(31,41,55,0.8) 100%)',
        }}
      />

      {/* Grain */}
      <div className="grain-overlay" />

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
        {/* Tag */}
        <div
          className="tag-pill mb-10 headline-materialise"
          style={{ animationDelay: '4.8s' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#F43F5E' }}
          />
          Private Estate · Hudson Valley
        </div>

        {/* Headline */}
        <h1
          className="font-serif-display text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight headline-materialise"
          style={{ color: '#FAFAF9', maxWidth: '900px' }}
        >
          Moments That
          <br />
          <span className="italic" style={{ color: '#FB7185', opacity: 0.95 }}>
            Take Your Breath Away
          </span>
        </h1>

        {/* Subline */}
        <p
          className="sub-materialise mt-8 text-base md:text-lg font-light leading-relaxed max-w-xl"
          style={{ color: 'rgba(250,250,249,0.75)' }}
        >
          Where contemporary design meets natural beauty. An intimate venue
          for celebrations that deserve something extraordinary.
        </p>

        {/* CTAs */}
        <div className="cta-materialise flex flex-col sm:flex-row gap-4 mt-12">
          <button
            onClick={onCheckDate}
            className="shimmer-btn text-charcoal font-semibold text-sm tracking-widest uppercase px-10 py-4 rounded-full hover:shadow-[0_0_32px_rgba(244,63,94,0.45)] transition-shadow duration-300"
          >
            Reserve Your Date
          </button>
          <button
            className="font-medium text-sm tracking-widest uppercase px-10 py-4 rounded-full border transition-all duration-300"
            style={{
              color: '#FAFAF9',
              borderColor: 'rgba(250,250,249,0.25)',
              background: 'rgba(250,250,249,0.05)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                'rgba(244,63,94,0.5)';
              (e.currentTarget as HTMLButtonElement).style.color = '#FB7185';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                'rgba(250,250,249,0.25)';
              (e.currentTarget as HTMLButtonElement).style.color = '#FAFAF9';
            }}
          >
            Explore Spaces
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 z-20 flex flex-col items-center gap-2 cta-materialise"
        style={{ transform: 'translateX(-50%)' }}
      >
        <span
          className="text-xs tracking-widest uppercase font-medium"
          style={{ color: 'rgba(250,250,249,0.45)' }}
        >
          Discover
        </span>
        <div
          className="w-px h-10 rounded-full"
          style={{
            background:
              'linear-gradient(to bottom, rgba(244,63,94,0.5), transparent)',
          }}
        />
      </div>
    </section>
  );
}
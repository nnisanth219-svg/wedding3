'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
  {
    quote:
      'The moment our guests arrived, we knew we had chosen perfectly. The space needed nothing extra — the architecture, the gardens, the light, they created everything we imagined and more.',
    name: 'Elena & Marcus',
    role: 'Married at Aether, September 2025',
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    avatarAlt: 'Portrait of Elena, a bride who celebrated at Aether venue',
    bg:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    bgAlt: 'Elegant wedding ceremony in modern venue space with natural light',
  },
  {
    quote:
      'Our leadership team has experienced venues worldwide. Within the first hour here, every laptop closed naturally. The space commands a presence that demands your full attention.',
    name: 'David Chen',
    role: 'CEO, Vertex Collective',
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    avatarAlt: 'Professional headshot of David Chen, CEO at Vertex Collective',
    bg:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    bgAlt: 'Corporate team gathering in sophisticated modern venue',
  },
  {
    quote:
      'We brought together sixty guests from three continents for our anniversary. Every person mentioned the same thing leaving: "This was unlike anywhere we have ever been." That is the only compliment that counts.',
    name: 'Amara Williams',
    role: 'Anniversary Celebration, November 2025',
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    avatarAlt: 'Portrait of Amara Williams, celebrating her anniversary at Aether',
    bg:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=800&auto=format&fit=crop",
    bgAlt: 'Evening celebration with string lights and elegant decor',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );
    ref?.current?.querySelectorAll('.reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 md:px-10"
      style={{ background: 'var(--cream-dim)' }}
      id="stories">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="tag-pill mb-5">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#F43F5E' }} />
            Guest Experiences
          </div>
          <h2
            className="font-serif-display text-4xl md:text-6xl tracking-tight"
            style={{ color: 'var(--indigo)' }}>
            The space
            <br />
            <span className="italic">speaks volumes.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials?.map((t, idx) => (
            <div
              key={t?.name}
              className="relative overflow-hidden rounded-4xl group cursor-pointer"
              style={{ minHeight: '420px' }}
            >
              {/* Background */}
              <img
                src={t?.bg}
                alt={t?.bgAlt}
                className="absolute inset-0 w-full h-full object-cover block"
                style={{
                  filter: 'brightness(0.45) saturate(0.7)',
                  zIndex: 0
                }}
              />

              {/* Gradient */}
              <div
                className="absolute inset-0 z-10"
                style={{
                  background:
                    'linear-gradient(to top, rgba(31,41,55,0.92) 0%, rgba(30,27,75,0.35) 60%, transparent 100%)',
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 p-7 flex flex-col justify-end">
                {/* Quote mark */}
                <div
                className="font-serif-display text-6xl leading-none mb-3"
                style={{ color: 'rgba(244,63,94,0.4)' }}>
                
                  "
                </div>
                <p
                className="font-serif-display text-lg leading-snug mb-6"
                style={{ color: '#FAFAF9' }}>
                
                  {t?.quote}
                </p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                  className="w-10 h-10 rounded-full overflow-hidden border-2 flex-shrink-0"
                  style={{ borderColor: 'rgba(244,63,94,0.4)' }}>
                  
                    <AppImage
                    src={t?.avatar}
                    alt={t?.avatarAlt}
                    width={40}
                    height={40}
                    className="object-cover w-full h-full" />
                  
                  </div>
                  <div>
                    <p
                    className="text-sm font-medium"
                    style={{ color: '#FAFAF9' }}>
                    
                      {t?.name}
                    </p>
                    <p
                    className="text-xs font-light"
                    style={{ color: 'rgba(244,63,94,0.7)' }}>
                    
                      {t?.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hover coral shimmer */}
              <div
              className="absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                'linear-gradient(to top, rgba(244,63,94,0.08) 0%, transparent 50%)'
              }} />
            
            </div>
          ))}
        </div>

        {/* Press strip */}
        <div
          className="mt-14 pt-10 border-t"
          style={{ borderColor: 'rgba(55,48,163,0.1)' }}>
          
          <p
            className="text-center text-xs font-medium tracking-widest uppercase mb-6"
            style={{ color: 'var(--charcoal-light)' }}>
            
            Featured in
          </p>
          <div className="flex items-center justify-center flex-wrap gap-8 md:gap-14">
            {[
            'Architectural Digest',
            'New York Times Style',
            'Vogue Living',
            'Wallpaper*',
            'Elite Traveler']?.
            map((pub) =>
            <span
              key={pub}
              className="font-serif-display text-base md:text-lg tracking-tight opacity-40 hover:opacity-70 transition-opacity duration-300 cursor-default"
              style={{ color: 'var(--indigo)' }}>
              
                {pub}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>);

}
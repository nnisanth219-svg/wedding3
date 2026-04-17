'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface BentoItem {
  type: string;
  headline: string;
  desc: string;
  icon: string;
  src: string;
  alt: string;
  span: string;
  stat: string;
  statLabel: string;
}

const items: BentoItem[] = [
{
  type: 'Weddings',
  headline: 'Begin forever\nin style.',
  desc: 'From intimate ceremonies to grand celebrations for 180, our spaces adapt to your vision. Every wedding at Aether becomes a story worth telling.',
  icon: 'HeartIcon',
  src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
  alt: 'Elegant wedding celebration in modern venue space with natural light',
  span: 'col-span-2 row-span-2',
  stat: '150+',
  statLabel: 'Weddings celebrated'
},
{
  type: 'Corporate Events',
  headline: 'Where ideas flourish.',
  desc: 'Leave conventional behind. Find clarity, connection, and creativity in spaces designed to inspire.',
  icon: 'BriefcaseIcon',
  src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
  alt: 'Modern corporate gathering in light-filled architectural space',
  span: 'col-span-1 row-span-1',
  stat: '85+',
  statLabel: 'Events hosted'
},
{
  type: 'Milestones',
  headline: 'Mark what matters.',
  desc: 'Birthdays, anniversaries, reunions — the moments that define our lives deserve extraordinary settings.',
  icon: 'SparklesIcon',
  src: "https://images.unsplash.com/photo-1530023367847-a685933607b5?q=80&w=800&auto=format&fit=crop",
  alt: 'Elegant milestone celebration in refined venue atmosphere',
  span: 'col-span-1 row-span-1',
  stat: '96%',
  statLabel: 'Would recommend'
}];


export default function EventTypesBento() {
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
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 md:px-10"
      style={{ background: 'var(--indigo-deep)' }}
      id="events">
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="tag-pill mb-5" style={{ borderColor: 'rgba(244,63,94,0.25)', color: '#F43F5E' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#F43F5E' }} />
            What We Host
          </div>
          <h2
            className="font-serif-display text-4xl md:text-6xl tracking-tight leading-none"
            style={{ color: '#FAFAF9' }}>
            
            Every occasion
            <br />
            <span className="italic" style={{ color: '#FB7185' }}>
              deserves beauty.
            </span>
          </h2>
        </div>

        {/* Bento grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 280px)'
          }}>
          
          {items.map((item, idx) =>
          <div
            key={item.type}
            className={`bento-card group relative ${item.span}`}
            style={{ cursor: 'pointer' }}>
            
              {/* Background image */}
              <img
              src={item.src}
              alt={item.alt}
              className="absolute inset-0 w-full h-full object-cover block"
              style={{
                filter: 'brightness(0.55) saturate(0.8)',
                zIndex: 0
              }} />
            

              {/* Gradient overlay */}
              <div
              className="absolute inset-0 z-10"
              style={{
                background:
                'linear-gradient(135deg, rgba(30,27,75,0.85) 0%, rgba(31,41,55,0.4) 100%)',
                transition: 'opacity 0.5s ease'
              }} />
            

              {/* Content */}
              <div className="absolute inset-0 z-20 p-6 md:p-8 flex flex-col justify-between">
                {/* Top */}
                <div className="flex items-start justify-between">
                  <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
                  style={{
                    background: 'rgba(244,63,94,0.12)',
                    border: '1px solid rgba(244,63,94,0.25)',
                    color: '#F43F5E'
                  }}>
                  
                    <Icon
                    name={item.icon as 'HeartIcon'}
                    size={12}
                    variant="outline" />
                  
                    {item.type}
                  </div>
                  {/* Stat */}
                  <div className="text-right">
                    <p
                    className="font-serif-display text-2xl md:text-3xl"
                    style={{ color: '#F43F5E' }}>
                    
                      {item.stat}
                    </p>
                    <p
                    className="text-xs font-light"
                    style={{ color: 'rgba(250,250,249,0.5)' }}>
                    
                      {item.statLabel}
                    </p>
                  </div>
                </div>

                {/* Bottom */}
                <div>
                  <h3
                  className="font-serif-display text-2xl md:text-3xl leading-tight mb-2 whitespace-pre-line"
                  style={{ color: '#FAFAF9' }}>
                  
                    {item.headline}
                  </h3>
                  <p
                  className="text-sm font-light leading-relaxed max-w-sm"
                  style={{ color: 'rgba(250,250,249,0.6)' }}>
                  
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Hover shine */}
              <div
              className="absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                'linear-gradient(135deg, rgba(244,63,94,0.06) 0%, transparent 60%)'
              }} />
            
            </div>
          )}
        </div>
      </div>
    </section>);

}
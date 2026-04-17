'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface MasonryCard {
  src: string;
  alt: string;
  label: string;
  sublabel: string;
  tall?: boolean;
  wide?: boolean;
  period: 'dawn' | 'afternoon' | 'evening';
}

const cards: MasonryCard[] = [
// DAWN ROW
{
  src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop",
  alt: 'Soft morning light streaming through glass walls of modern venue space',
  label: 'Morning Light',
  sublabel: '6:00 am',
  tall: true,
  period: 'dawn'
},
{
  src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
  alt: 'Floral arrangements being prepared in natural morning light',
  label: 'Fresh Arrangements',
  sublabel: 'Preparation',
  period: 'dawn'
},
{
  src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
  alt: 'Elegant table setting with fine dining ware and floral centerpiece',
  label: 'Table Settings',
  sublabel: '8:30 am',
  period: 'dawn'
},
{
  src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=800&auto=format&fit=crop",
  alt: 'Candles and delicate details being placed for the occasion',
  label: 'Delicate Details',
  sublabel: 'The Details',
  period: 'dawn'
},
// AFTERNOON ROW
{
  src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
  alt: 'Wedding ceremony in garden venue with guests seated elegantly',
  label: 'Garden Vows',
  sublabel: '2:00 pm',
  tall: true,
  period: 'afternoon'
},
{
  src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop",
  alt: 'Celebration moment with confetti in beautiful afternoon light',
  label: 'Joy & Celebration',
  sublabel: 'The Ceremony',
  period: 'afternoon'
},
{
  src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
  alt: 'Corporate gathering in light-filled modern space',
  label: 'Inspired Meetings',
  sublabel: 'Corporate Retreat',
  period: 'afternoon'
},
{
  src: "https://images.unsplash.com/photo-1508219803418-5f1f89469b50?q=80&w=800&auto=format&fit=crop",
  alt: 'Couple dancing in elegant venue with natural light',
  label: 'First Dance',
  sublabel: '5:30 pm',
  period: 'afternoon'
},
// EVENING ROW
{
  src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop",
  alt: 'Evening reception with beautiful ambient string lighting',
  label: 'Evening Glow',
  sublabel: 'After Dark',
  tall: true,
  period: 'evening'
},
{
  src: "https://images.unsplash.com/photo-1504194921103-f8b80cadd5e4?q=80&w=800&auto=format&fit=crop",
  alt: 'Guests celebrating at evening reception with beautiful lighting',
  label: 'The Celebration',
  sublabel: 'Reception',
  period: 'evening'
},
{
  src: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?q=80&w=800&auto=format&fit=crop",
  alt: 'Couple celebrating with sparklers at evening wedding',
  label: 'Sparkler Send-Off',
  sublabel: 'The Send-Off',
  period: 'evening'
},
{
  src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
  alt: 'Romantic candlelit dinner setting at evening event',
  label: 'Evening Dining',
  sublabel: 'Into the Night',
  period: 'evening'
}];


const periodConfig = {
  dawn: {
    label: 'Morning',
    time: '6 am – Noon',
    tagColor: '#6366F1',
    borderColor: 'rgba(99,102,241,0.25)'
  },
  afternoon: {
    label: 'Afternoon',
    time: 'Noon – Dusk',
    tagColor: '#F43F5E',
    borderColor: 'rgba(244,63,94,0.3)'
  },
  evening: {
    label: 'Evening',
    time: 'Dusk – Midnight',
    tagColor: '#FB7185',
    borderColor: 'rgba(251,113,133,0.35)'
  }
};

const periodGroups: Array<'dawn' | 'afternoon' | 'evening'> = [
'dawn',
'afternoon',
'evening'];


export default function MasonryTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 px-4 md:px-10"
      style={{ background: 'var(--cream)' }}
      id="gallery">
      
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="tag-pill mb-6">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#F43F5E' }} />
            A Day at Aether
          </div>
          <h2
            className="font-serif-display text-4xl md:text-6xl tracking-tight mb-4"
            style={{ color: 'var(--indigo)' }}>
            
            Morning to Midnight
          </h2>
          <p
            className="text-base font-light leading-relaxed max-w-lg mx-auto"
            style={{ color: 'var(--charcoal-light)' }}>
            
            Each hour transforms the space in its own way. Journey through a day
            of celebrations — from first light to evening stars.
          </p>
        </div>

        {/* Period groups */}
        {periodGroups.map((period, groupIdx) => {
          const periodCards = cards.filter((c) => c.period === period);
          const cfg = periodConfig[period];

          return (
            <div key={period} className="mb-16 md:mb-20">
              {/* Period label */}
              <div
                className="flex items-center gap-4 mb-6">
                
                <div
                  className="h-px flex-1"
                  style={{ background: cfg.borderColor }} />
                
                <div
                  className="flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-xs font-medium tracking-widest uppercase"
                  style={{
                    color: cfg.tagColor,
                    borderColor: cfg.borderColor,
                    background: `rgba(74,25,66,0.04)`
                  }}>
                  
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: cfg.tagColor }} />
                  
                  {cfg.label}
                  <span
                    className="opacity-60"
                    style={{ color: cfg.tagColor }}>
                    
                    · {cfg.time}
                  </span>
                </div>
                <div
                  className="h-px flex-1"
                  style={{ background: cfg.borderColor }} />
                
              </div>

              {/* Masonry grid */}
              <div
                className="grid gap-4"
                style={{
                  gridTemplateColumns:
                  'repeat(3, 1fr)',
                  gridAutoRows: '240px'
                }}>
                
                {periodCards.map((card, idx) =>
                <div
                  key={card.label}
                  className={`masonry-card ${period}-card`}
                  style={{
                    gridRow: card.tall ? 'span 2' : 'span 1',
                    gridColumn: card.wide ? 'span 2' : 'span 1',
                    height: '100%'
                  }}>

                    <img
                    src={card.src}
                    alt={card.alt}
                    style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', zIndex: 0}} />
                  
                    <div className="card-overlay" />
                    <div className="card-label">
                      <p
                      className="text-xs font-medium tracking-widest uppercase mb-1"
                      style={{ color: 'rgba(244,63,94,0.85)' }}>
                      
                        {card.sublabel}
                      </p>
                      <p
                      className="font-serif-display text-xl leading-tight"
                      style={{ color: '#FAFAF9' }}>
                      
                        {card.label}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>);

        })}
      </div>
    </section>);

}
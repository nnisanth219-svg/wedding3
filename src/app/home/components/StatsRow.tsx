'use client';
import React, { useEffect, useRef } from 'react';

const stats = [
  { value: '6', unit: 'acres', label: 'Sculpted Grounds' },
  { value: '180', unit: 'guests', label: 'Seated Capacity' },
  { value: '12', unit: 'hrs', label: 'Exclusive Access' },
  { value: '2018', unit: '', label: 'Founded' },
];

export default function StatsRow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    ref?.current?.querySelectorAll('.reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-14 md:py-18 px-4 md:px-10 border-b"
      style={{
        background: 'var(--charcoal)',
        borderColor: 'rgba(244,63,94,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats?.map((s, idx) => (
          <div
            key={s?.label}
            className="text-center border-r last:border-r-0"
            style={{ borderColor: 'rgba(244,63,94,0.1)' }}
          >
            <p
              className="font-serif-display text-4xl md:text-5xl mb-1"
              style={{ color: '#F43F5E' }}
            >
              {s?.value}
              <span
                className="text-xl font-light ml-1"
                style={{ color: 'rgba(244,63,94,0.5)' }}
              >
                {s?.unit}
              </span>
            </p>
            <p
              className="text-xs font-medium tracking-widest uppercase"
              style={{ color: 'rgba(250,250,249,0.4)' }}
            >
              {s?.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
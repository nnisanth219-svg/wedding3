'use client';
import React from 'react';

const items = [
  'Intimate Ceremonies',
  '·',
  'Garden Receptions',
  '·',
  'Sunset Vows',
  '·',
  'Elegant Dining',
  '·',
  'Twilight Dancing',
  '·',
  'Modern Architecture',
  '·',
  'Natural Light',
  '·',
  'Unforgettable Moments',
  '·',
];

export default function MarqueeStrip() {
  const doubled = [...items, ...items];

  return (
    <div
      className="w-full overflow-hidden py-4 border-y"
      style={{
        background: 'var(--indigo)',
        borderColor: 'rgba(244,63,94,0.15)',
      }}
    >
      <div className="flex items-center whitespace-nowrap">
        <div className="marquee-track flex items-center gap-8">
          {doubled?.map((item, idx) => (
            <span
              key={idx}
              className="text-xs font-medium tracking-widest uppercase flex-shrink-0"
              style={{
                color: item === '·' ? 'rgba(244,63,94,0.4)' : 'rgba(250,250,249,0.75)',
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
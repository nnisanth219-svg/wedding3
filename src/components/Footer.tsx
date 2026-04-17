import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer
      className="border-t px-6 md:px-12 py-14"
      style={{ borderColor: 'rgba(244,63,94,0.15)', background: 'var(--charcoal)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: logo + tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <AppLogo
            text="Aether"
            iconName="SunIcon"
            size={22}
            className="text-coral"
          />
          <p className="text-xs font-light" style={{ color: 'rgba(244,63,94,0.5)', letterSpacing: '0.06em' }}>
            Spaces that inspire moments worth remembering.
          </p>
        </div>

        {/* Centre: links */}
        <div className="flex gap-6 md:gap-10 text-xs font-medium tracking-widest uppercase" style={{ color: 'rgba(250,250,249,0.4)' }}>
          {[
            { label: 'Spaces', href: '#' },
            { label: 'Gatherings', href: '#' },
            { label: 'Collection', href: '#' },
            { label: 'Contact', href: '#' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ]?.map((l) => (
            <a
              key={l?.label}
              href={l?.href}
              className="transition-colors duration-300"
              style={{ color: 'inherit' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F43F5E')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(250,250,249,0.4)')}
            >
              {l?.label}
            </a>
          ))}
        </div>

        {/* Right: social + copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
            {['Instagram', 'Pinterest', 'LinkedIn']?.map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs font-medium tracking-wider transition-colors duration-300"
                style={{ color: 'rgba(244,63,94,0.5)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F43F5E')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(244,63,94,0.5)')}
              >
                {s}
              </a>
            ))}
          </div>
          <p className="text-xs" style={{ color: 'rgba(250,250,249,0.25)', letterSpacing: '0.06em' }}>
            © 2026 Aether Collection
          </p>
        </div>
      </div>
    </footer>
  );
}
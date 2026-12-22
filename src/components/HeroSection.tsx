import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';

interface HeroSectionProps {
  onOpenAbout: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAbout }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[88vh] lg:min-h-[92vh] w-full flex items-center overflow-hidden border-b border-[#1F242D] bg-[#08090C]"
    >
      {/* Background visual layer */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={HERO_IMAGE}
            alt="Precision dark architectural geometry illuminated by a cool electric blue light beam"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center opacity-85"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0B1220] via-[#08090C] to-[#08090C]" />
        )}

        {/* Measured directional scrim ensuring strong WCAG contrast on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/82 to-[#08090C]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/55" />

        {/* Subtle architectural blueprint grid overlay */}
        <div className="absolute inset-0 arch-grid opacity-45 pointer-events-none" />

        {/* Restrained ambient electric glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full bg-[#2B7FFF]/12 blur-[140px] pointer-events-none"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.02em] text-[#38BDF8] mb-5">
            AreaScript · Independent Software Engineering Studio
          </p>

          <h1 className="font-display text-[clamp(2.4rem,4.9vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            Engineering Scalable Software &amp; Digital Systems.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-[1.65] text-slate-300 max-w-[60ch]">
            Designing and shipping cross-platform mobile applications, distributed backends, and cloud-ready platforms—engineered for clarity, durability, and real-world scale.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#2B7FFF] rounded-md hover:bg-[#3d8bff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white border border-white/25 bg-[#101218]/65 backdrop-blur-md rounded-md hover:bg-white/10 hover:border-white/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>About AreaScript</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom quiet architectural capability ledger */}
        <div className="mt-20 lg:mt-24 pt-7 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 max-w-5xl">
          <div>
            <p className="text-xs text-slate-400">Mobile Platforms</p>
            <p className="mt-1 font-display text-sm font-medium text-white">Flutter · iOS &amp; Android</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Web Architecture</p>
            <p className="mt-1 font-display text-sm font-medium text-white">Next.js · Angular</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Core Systems &amp; Data</p>
            <p className="mt-1 font-display text-sm font-medium text-white">Spring Boot · PostGIS</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Infrastructure</p>
            <p className="mt-1 font-display text-sm font-medium text-white">AWS · Docker · CI/CD</p>
          </div>
        </div>
      </div>
    </section>
  );
};

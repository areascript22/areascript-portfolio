import React from 'react';
import { ROADMAP_FOCUS } from '../data/studioData';

export const RoadmapStrip: React.FC = () => {
  return (
    <section
      aria-label="Certification and Engineering Roadmap"
      className="py-14 lg:py-16 bg-[#0B0D12] border-b border-[#1F242D]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 border-b border-[#1F242D]">
          <h2 className="font-display text-base font-semibold text-white">
            Certification &amp; Technical Roadmap
          </h2>
          <p className="text-xs text-slate-400">
            Active engineering study paths &amp; architecture priorities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1F242D]">
          {ROADMAP_FOCUS.map((item, idx) => (
            <div
              key={item.index}
              className={`py-6 md:py-7 ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                  ? 'md:px-8'
                  : 'md:pl-8'
              }`}
            >
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-mono-tech text-slate-500">{item.index}</span>
                <span className="text-[#38BDF8]">{item.stage}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { LAB_BANNER_IMAGE } from '../data/studioData';

interface LabBannerProps {
  onOpenLab: () => void;
}

export const LabBanner: React.FC<LabBannerProps> = ({ onOpenLab }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="lab"
      className="py-20 lg:py-24 bg-[#08090C] border-b border-[#1F242D]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-lg border border-[#1F242D] bg-[#0D1016] min-h-[300px] lg:min-h-[320px] flex items-center">
          {/* Background artwork */}
          <div className="absolute inset-0">
            {!imageError ? (
              <img
                src={LAB_BANNER_IMAGE}
                alt="Minimalist dark isometric 3D terrain wireframe fading into obsidian shadow"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-right opacity-90"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-[#0D1016] via-[#101828] to-[#08090C]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/88 to-[#08090C]/20" />
          </div>

          <div className="relative z-10 w-full p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#38BDF8] mb-3.5">
                <Gamepad2 className="w-4 h-4" />
                <span>The Lab · Indie Games &amp; Sandbox</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-white">
                Where engineering discipline began in play.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-slate-300">
                Before distributed backends and cloud platforms, AreaScript took shape publishing lightweight games to Google Play. The Lab remains our dedicated sandbox for past game builds, shader studies, and future indie hobby projects.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onOpenLab}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white border border-white/25 bg-[#101218]/75 backdrop-blur-md rounded-md hover:bg-white/10 hover:border-white/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span>Explore the Lab</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import {
  CaseStudy,
  LAB_BANNER_IMAGE,
  LAB_PROJECTS,
  STUDIO_EMAIL,
  STUDIO_PRINCIPLES
} from '../data/studioData';

export type ModalState =
  | { type: 'closed' }
  | { type: 'case-study'; project: CaseStudy }
  | { type: 'about' }
  | { type: 'lab' };

interface StudioModalProps {
  modal: ModalState;
  onClose: () => void;
  onNavigateContact: (subject?: string) => void;
}

export const StudioModal: React.FC<StudioModalProps> = ({
  modal,
  onClose,
  onNavigateContact
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [modal]);

  useEffect(() => {
    if (modal.type === 'closed') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal.type, onClose]);

  if (modal.type === 'closed') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={
        modal.type === 'case-study'
          ? `${modal.project.title} case study`
          : modal.type === 'about'
          ? 'About AreaScript'
          : 'The Lab and Indie Games'
      }
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-[#0D1016] border border-[#1F242D] rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0D1016]/95 backdrop-blur-md border-b border-[#1F242D]">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            {modal.type === 'case-study' && (
              <>
                <span className="font-mono-tech text-slate-300">{modal.project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.project.category}</span>
              </>
            )}
            {modal.type === 'about' && <span>Studio Profile · AreaScript</span>}
            {modal.type === 'lab' && <span>R&amp;D Sandbox · Indie Games</span>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {modal.type === 'case-study' && (
          <div>
            <div className="relative h-56 sm:h-72 w-full bg-[#08090C] overflow-hidden border-b border-[#1F242D]">
              {!imageError ? (
                <img
                  src={modal.project.image}
                  alt={modal.project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D1320] to-[#08090C] text-slate-400">
                  <Layers className="w-10 h-10 mb-3 text-[#38BDF8]" />
                  <span className="font-display text-lg text-white">{modal.project.title}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1016] via-[#0D1016]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {modal.project.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-300 max-w-2xl">
                  {modal.project.subtitle}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-10">
              <div>
                <h3 className="font-display text-sm font-semibold text-white mb-3">
                  System Overview
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-300 max-w-3xl">
                  {modal.project.overview}
                </p>
                <div className="mt-5 pt-4 border-t border-[#1F242D] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tech text-slate-400">
                  {modal.project.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                      <span className="text-slate-200">{tech}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-white mb-4">
                  Key Engineering Highlights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {modal.project.highlights.map((item) => (
                    <div key={item.heading} className="pt-4 border-t border-[#1F242D]">
                      <h4 className="font-display text-[15px] font-semibold text-white">
                        {item.heading}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-white mb-4">
                  Architecture Breakdown
                </h3>
                <div className="divide-y divide-[#1F242D] border-t border-b border-[#1F242D]">
                  {modal.project.architecture.map((row) => (
                    <div
                      key={row.layer}
                      className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                    >
                      <div className="md:col-span-3 font-display text-sm font-medium text-white">
                        {row.layer}
                      </div>
                      <div className="md:col-span-6 text-sm text-slate-400 leading-relaxed">
                        {row.summary}
                      </div>
                      <div className="md:col-span-3 font-mono-tech text-xs text-[#38BDF8] md:text-right">
                        {row.stack}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                <p className="text-sm text-slate-400">
                  Interested in the architecture behind {modal.project.title}?
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-slate-300 border border-[#1F242D] rounded-md hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateContact(`Inquiry regarding ${modal.project.title}`);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3b89ff] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Discuss This System</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'about' && (
          <div className="p-6 sm:p-10 space-y-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Built as an independent software engineering studio.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                AreaScript is the personal studio and engineering portfolio of a Software Engineer focused on shipping full-stack products—combining cross-platform mobile interfaces, resilient backend APIs, spatial databases, and cloud infrastructure.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                Rooted in early indie game development and Google Play publishing, the studio applies that same obsession with responsiveness, spatial clarity, and end-to-end execution to modern business software and AI-assisted platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#1F242D]">
              {STUDIO_PRINCIPLES.map((principle, idx) => (
                <div key={principle.title}>
                  <span className="font-mono-tech text-xs text-[#38BDF8]">0{idx + 1}</span>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#1F242D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-sm text-slate-400">
                Direct inquiries:{' '}
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="text-white hover:text-[#38BDF8] transition-colors font-mono-tech"
                >
                  {STUDIO_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateContact('Project or engineering opportunity');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3b89ff] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {modal.type === 'lab' && (
          <div>
            <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b border-[#1F242D] bg-[#08090C]">
              {!imageError ? (
                <img
                  src={LAB_BANNER_IMAGE}
                  alt="Isometric dark 3D geometric terrain grid fading into obsidian shadow"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#08090C]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D1016]/95 via-[#0D1016]/70 to-[#0D1016]/25" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white">
                  The Lab &amp; Indie Games
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl">
                  Where AreaScript started—a sandbox reserved for real-time experiments, early Play Store releases, and future hobby game projects.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="divide-y divide-[#1F242D] border-b border-[#1F242D]">
                {LAB_PROJECTS.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-3">
                      <span className="font-mono-tech text-xs text-[#38BDF8]">
                        {item.phase}
                      </span>
                    </div>
                    <div className="md:col-span-6">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                    <div className="md:col-span-3 text-xs font-mono-tech text-slate-400 md:text-right">
                      {item.engine}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-medium text-white border border-[#1F242D] rounded-md hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
                >
                  Back to Portfolio
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

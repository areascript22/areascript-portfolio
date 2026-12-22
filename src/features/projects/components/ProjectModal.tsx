"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Modal, ModalHeader } from "@/components/ui/Modal";
import type { CaseStudy } from "../types";

interface ProjectModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onNavigateContact: (subject?: string) => void;
}

export function ProjectModal({ project, onClose, onNavigateContact }: ProjectModalProps) {
  return (
    <Modal open={project !== null} onClose={onClose} ariaLabel={project ? `${project.title} case study` : "Case study"}>
      {project && (
        <>
          <ModalHeader
            label={
              <>
                <span className="font-mono-tech text-slate-300">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </>
            }
            onClose={onClose}
          />
          <div>
            <div className="relative h-56 sm:h-72 w-full bg-[#08090C] overflow-hidden border-b border-[#1F242D]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1016] via-[#0D1016]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-300 max-w-2xl">{project.subtitle}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-10">
              <div>
                <h3 className="font-display text-sm font-semibold text-white mb-3">System Overview</h3>
                <p className="text-[15px] leading-relaxed text-slate-300 max-w-3xl">{project.overview}</p>
                <div className="mt-5 pt-4 border-t border-[#1F242D] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tech text-slate-400">
                  {project.techStack.map((tech, idx) => (
                    <span key={tech} className="contents">
                      {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                      <span className="text-slate-200">{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-white mb-4">Key Engineering Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {project.highlights.map((item) => (
                    <div key={item.heading} className="pt-4 border-t border-[#1F242D]">
                      <h4 className="font-display text-[15px] font-semibold text-white">{item.heading}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-white mb-4">Architecture Breakdown</h3>
                <div className="divide-y divide-[#1F242D] border-t border-b border-[#1F242D]">
                  {project.architecture.map((row) => (
                    <div key={row.layer} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                      <div className="md:col-span-3 font-display text-sm font-medium text-white">{row.layer}</div>
                      <div className="md:col-span-6 text-sm text-slate-400 leading-relaxed">{row.summary}</div>
                      <div className="md:col-span-3 font-mono-tech text-xs text-[#38BDF8] md:text-right">{row.stack}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                <p className="text-sm text-slate-400">Interested in the architecture behind {project.title}?</p>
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
                      onNavigateContact(`Inquiry regarding ${project.title}`);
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
        </>
      )}
    </Modal>
  );
}



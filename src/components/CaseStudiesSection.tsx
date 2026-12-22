import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/studioData';

interface CaseStudiesSectionProps {
  onSelectProject: (project: CaseStudy) => void;
}

const CaseStudyCard: React.FC<{
  project: CaseStudy;
  onSelect: (project: CaseStudy) => void;
}> = ({ project, onSelect }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={`group flex flex-col h-full bg-[#101218] border border-[#1F242D] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#2B7FFF]/60 ${
        project.colSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
      }`}
    >
      {/* Media frame */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} architecture`}
        className="relative w-full h-64 sm:h-72 lg:h-[340px] bg-[#0B0D12] overflow-hidden border-b border-[#1F242D] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
      >
        {!imageError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#08090C] text-slate-400">
            <Layers className="w-10 h-10 mb-3 text-[#38BDF8]" />
            <span className="font-display text-lg text-white">{project.title}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101218]/65 via-transparent to-transparent pointer-events-none" />
      </button>

      {/* Card content */}
      <div className="flex flex-col flex-1 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
          <span>
            <span className="font-mono-tech text-slate-300">{project.index}</span>
            <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
            <span>{project.category}</span>
          </span>
          <span className="text-[#38BDF8] whitespace-nowrap shrink-0">
            {project.statusText}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-[15px] leading-[1.65] text-slate-300 max-w-[58ch]">
          {project.description}
        </p>

        {/* Clean architectural metadata stack (zero pill enclosures) */}
        <div className="mt-6 pt-5 border-t border-[#1F242D] flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono-tech text-slate-400">
          {project.techStack.map((tech, idx) => (
            <React.Fragment key={tech}>
              {idx > 0 && <span aria-hidden="true" className="text-slate-600">/</span>}
              <span className="text-slate-200">{tech}</span>
            </React.Fragment>
          ))}
        </div>

        <div className="mt-auto pt-7 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
          >
            <span>Explore Case Study</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectProject
}) => {
  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-[#08090C] border-b border-[#1F242D]">
      {/* Subtle ambient glow behind featured showcase */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#2B7FFF]/8 blur-[150px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8] mb-3">
              Featured Case Studies
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
              End-to-end systems engineered for production.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-md">
            Select either project to inspect the full architecture layers, client boundaries, and backend infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {CASE_STUDIES.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { CASE_STUDIES } from "../data/projects";
import type { CaseStudy, CaseStudyCopy } from "../types";
import { PlayStoreIcon } from "./PlayStoreIcon";
import { ProjectModal } from "./ProjectModal";

function ProjectCard({
  project,
  onSelect,
}: {
  project: CaseStudy;
  onSelect: (project: CaseStudy) => void;
}) {
  const t = useTranslations("Projects");
  const c = t.raw(`items.${project.id}`) as CaseStudyCopy;

  return (
    <article
      className={`group flex flex-col h-full bg-[#101218] border border-[#1F242D] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#2B7FFF]/60 ${
        project.colSpan === "wide" ? "lg:col-span-7" : "lg:col-span-5"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={t("inspectAria", { title: c.title })}
        className="relative w-full h-64 sm:h-72 lg:h-[340px] bg-[#0B0D12] overflow-hidden border-b border-[#1F242D] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
      >
        <Image
          src={project.image}
          alt={c.imageAlt}
          fill
          sizes={project.colSpan === "wide" ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
          className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101218]/65 via-transparent to-transparent pointer-events-none" />
      </button>

      <div className="flex flex-col flex-1 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
          <span>
            <span className="font-mono-tech text-slate-300">{c.index}</span>
            <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
            <span>{c.category}</span>
          </span>
          <span className="text-[#38BDF8] whitespace-nowrap shrink-0">{c.statusText}</span>
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          {c.title}
        </h3>
        <p className="mt-3 text-[15px] leading-[1.65] text-slate-300 max-w-[58ch]">{c.description}</p>

        <div className="mt-6 pt-5 border-t border-[#1F242D] flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono-tech text-slate-400">
          {project.techStack.map((tech, idx) => (
            <span key={tech} className="contents">
              {idx > 0 && <span aria-hidden="true" className="text-slate-600">/</span>}
              <span className="text-slate-200">{tech}</span>
            </span>
          ))}
        </div>

        <div className="mt-auto pt-7 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
          >
            <span>{t("explore")}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          {project.storeLinks?.[0] && (
            <a
              href={project.storeLinks[0].url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("store.open", { app: t(`store.${project.storeLinks[0].id}`) })}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white border border-[#1F242D] hover:border-[#2B7FFF]/60 rounded-md px-3 py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <PlayStoreIcon className="w-4 h-4 text-[#38BDF8]" />
              <span>{t("store.playStore")}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const t = useTranslations("Projects");
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const handleNavigateContact = (subject?: string) => {
    if (typeof window === "undefined") return;
    if (subject) {
      window.dispatchEvent(new CustomEvent("contact:prefill", { detail: subject }));
    }
    const target = document.getElementById("contact");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      (document.getElementById("contact-name") as HTMLInputElement | null)?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <>
      <section id="projects" className="relative py-24 lg:py-32 bg-[#08090C] border-b border-[#1F242D]">
        <div
          aria-hidden="true"
          className="absolute top-16 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#2B7FFF]/8 blur-[150px] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#38BDF8] mb-3">{t("eyebrow")}</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                {t("title")}
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-md">{t("lead")}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {CASE_STUDIES.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelected} />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} onNavigateContact={handleNavigateContact} />
    </>
  );
}
"use client";

import { useState } from "react";
import { Cloud, Database, Globe, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { STACK_PILLARS } from "../data/stack";
import type { StackFilter, StackPillar, StackPillarCopy } from "../types";

const FILTER_OPTIONS: { key: StackFilter; labelKey: string }[] = [
  { key: "all", labelKey: "filters.all" },
  { key: "client", labelKey: "filters.client" },
  { key: "backend", labelKey: "filters.backend" },
  { key: "cloud", labelKey: "filters.cloud" },
];

function PillarIcon({ iconKey }: { iconKey: StackPillar["iconKey"] }) {
  const iconClass = "w-5 h-5 text-[#38BDF8]";
  switch (iconKey) {
    case "mobile":
      return <Smartphone className={iconClass} />;
    case "web":
      return <Globe className={iconClass} />;
    case "backend":
      return <Database className={iconClass} />;
    case "cloud":
      return <Cloud className={iconClass} />;
  }
}

export function StackSection() {
  const t = useTranslations("Stack");
  const [filter, setFilter] = useState<StackFilter>("all");

  const visiblePillars =
    filter === "all" ? STACK_PILLARS : STACK_PILLARS.filter((pillar) => pillar.category === filter);

  return (
    <section id="stack" className="py-24 lg:py-32 bg-[#0B0D12] border-b border-[#1F242D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8] mb-3">{t("eyebrow")}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
              {t("title")}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t("filters.aria")}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#101218] border border-[#1F242D] rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isActive ? "bg-[#2B7FFF] text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t(option.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {visiblePillars.map((pillar) => {
            const c = t.raw(`pillars.${pillar.id}`) as StackPillarCopy;
            const spanClass =
              filter === "all" ? pillar.span : visiblePillars.length === 1 ? "lg:col-span-12" : "lg:col-span-6";

            return (
              <div
                key={pillar.id}
                className={`${spanClass} flex flex-col bg-[#101218] border border-[#1F242D] rounded-lg p-7 sm:p-9 transition-colors duration-200 hover:border-[#2B7FFF]/45`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-md bg-[#08090C] border border-[#1F242D] flex items-center justify-center shrink-0">
                    <PillarIcon iconKey={pillar.iconKey} />
                  </div>
                  <span className="font-mono-tech text-xs text-slate-500">{c.index}</span>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-slate-400">{c.focus}</p>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-slate-300 max-w-[60ch]">{c.description}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#1F242D] grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-slate-500 mb-2.5">{t("labels.coreTech")}</p>
                    <p className="font-mono-tech text-xs sm:text-[13px] leading-relaxed text-slate-200">
                      {c.technologies.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-2.5">{t("labels.focus")}</p>
                    <ul className="space-y-1.5 text-sm text-slate-400">
                      {c.practices.map((practice) => (
                        <li key={practice}>{practice}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
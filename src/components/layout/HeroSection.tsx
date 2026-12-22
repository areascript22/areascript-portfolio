"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { IMAGES } from "@/lib/constants";
import { Modal, ModalHeader } from "@/components/ui/Modal";
import type { StudioPrinciple } from "@/features/lab";

export function HeroSection() {
  const t = useTranslations("Hero");
  const tCommon = useTranslations("Common");
  const principles = useTranslations("Lab").raw("principles") as StudioPrinciple[];
  const [aboutOpen, setAboutOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section id="home" className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#08090C]">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.hero}
            alt="Minimalist dark 3D geometric grid lines fading into obsidian space"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/88 to-[#08090C]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/35" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-32">
          <p className="text-sm font-medium tracking-wide text-[#38BDF8] mb-6">{t("eyebrow")}</p>

          <h1 className="max-w-4xl font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] tracking-[-0.03em] text-white">
            {t("titleLine1")}
            <br />
            <span className="text-slate-300">{t("titleLine2")}</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base sm:text-lg leading-[1.7] text-slate-300">{t("subtitle")}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate("projects")}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3b89ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
            >
              <span>{t("primaryCta")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-slate-200 border border-[#1F242D] rounded-md hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
            >
              {t("secondaryCta")}
            </button>
          </div>

          <div className="mt-14 pt-7 border-t border-[#1F242D]/80 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl">
            <div>
              <p className="text-xs text-slate-400">{t("stats.focusLabel")}</p>
              <p className="mt-1 font-display text-sm font-medium text-white">{t("stats.focusValue")}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">{t("stats.coreLabel")}</p>
              <p className="mt-1 font-display text-sm font-medium text-white">{t("stats.coreValue")}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">{t("stats.infraLabel")}</p>
              <p className="mt-1 font-display text-sm font-medium text-white">{t("stats.infraValue")}</p>
            </div>
          </div>
        </div>
      </section>

      <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} ariaLabel={t("secondaryCta")}>
        <ModalHeader label={<span>{t("aboutLabel")}</span>} onClose={() => setAboutOpen(false)} closeLabel={tCommon("close")} />
        <div className="p-6 sm:p-10 space-y-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300">{t("aboutBody1")}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{t("aboutBody2")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#1F242D]">
            {principles.map((principle, idx) => (
              <div key={principle.title}>
                <span className="font-mono-tech text-xs text-[#38BDF8]">0{idx + 1}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-white">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{principle.body}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                setAboutOpen(false);
                setTimeout(() => handleNavigate("contact"), 260);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3b89ff] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t("aboutCta")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
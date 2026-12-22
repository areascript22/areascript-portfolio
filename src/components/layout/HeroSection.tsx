"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { IMAGES, STUDIO_EMAIL } from "@/lib/constants";
import { STUDIO_PRINCIPLES } from "@/features/lab/data/lab";
import { Modal, ModalHeader } from "@/components/ui/Modal";
import { navigateToContact } from "@/lib/contact";

export function HeroSection() {
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <>
      <section
        id="top"
        className="relative min-h-[88vh] lg:min-h-[92vh] w-full flex items-center overflow-hidden border-b border-[#1F242D] bg-[#08090C]"
      >
        <div className="absolute inset-0">
          <Image
            src={IMAGES.hero}
            alt="Precision dark architectural geometry illuminated by a cool electric blue light beam"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/82 to-[#08090C]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/55" />
          <div className="absolute inset-0 arch-grid opacity-45 pointer-events-none" />
          <div
            aria-hidden="true"
            className="absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full bg-[#2B7FFF]/12 blur-[140px] pointer-events-none"
          />
        </div>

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
                onClick={() => setAboutOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white border border-white/25 bg-[#101218]/65 backdrop-blur-md rounded-md hover:bg-white/10 hover:border-white/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span>About AreaScript</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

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

      <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} ariaLabel="About AreaScript">
        <ModalHeader label={<span>Studio Profile · AreaScript</span>} onClose={() => setAboutOpen(false)} />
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
                <h3 className="mt-2 font-display text-base font-semibold text-white">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{principle.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#1F242D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-sm text-slate-400">
              Direct inquiries:{" "}
              <a href={`mailto:${STUDIO_EMAIL}`} className="text-white hover:text-[#38BDF8] transition-colors font-mono-tech">
                {STUDIO_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setAboutOpen(false);
                navigateToContact("Project or engineering opportunity");
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3b89ff] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

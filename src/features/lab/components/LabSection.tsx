"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Gamepad2 } from "lucide-react";
import { IMAGES } from "@/lib/constants";
import { Modal, ModalHeader } from "@/components/ui/Modal";
import { LAB_PROJECTS } from "../data/lab";

export function LabSection() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section id="lab" className="py-20 lg:py-24 bg-[#08090C] border-b border-[#1F242D]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-lg border border-[#1F242D] bg-[#0D1016] min-h-[300px] lg:min-h-[320px] flex items-center">
            <div className="absolute inset-0">
              <Image
                src={IMAGES.labBanner}
                alt="Minimalist dark isometric 3D terrain wireframe fading into obsidian shadow"
                fill
                sizes="(min-width: 1024px) 1200px, 100vw"
                className="object-cover object-right opacity-90"
              />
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
                  onClick={() => setOpen(true)}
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

      <Modal open={open} onClose={() => setOpen(false)} ariaLabel="The Lab and Indie Games">
        <ModalHeader label={<span>R&amp;D Sandbox · Indie Games</span>} onClose={() => setOpen(false)} />
        <div>
          <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b border-[#1F242D] bg-[#08090C]">
            <Image
              src={IMAGES.labBanner}
              alt="Isometric dark 3D geometric terrain grid fading into obsidian shadow"
              fill
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D1016]/95 via-[#0D1016]/70 to-[#0D1016]/25" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white">The Lab &amp; Indie Games</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl">
                Where AreaScript started—a sandbox reserved for real-time experiments, early Play Store releases, and future hobby game projects.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="divide-y divide-[#1F242D] border-b border-[#1F242D]">
              {LAB_PROJECTS.map((item) => (
                <div key={item.id} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                  <div className="md:col-span-3">
                    <span className="font-mono-tech text-xs text-[#38BDF8]">{item.phase}</span>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
                  </div>
                  <div className="md:col-span-3 text-xs font-mono-tech text-slate-400 md:text-right">{item.engine}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-5 py-2.5 text-sm font-medium text-white border border-[#1F242D] rounded-md hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
              >
                Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

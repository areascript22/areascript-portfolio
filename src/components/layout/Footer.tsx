import { useTranslations } from "next-intl";
import { AreaScriptLogo } from "@/components/layout/AreaScriptLogo";
import { ContactSection } from "@/features/contact";

export function Footer() {
  const t = useTranslations("Layout.footer");
  return (
    <footer id="contact" className="relative bg-[#08090C] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full bg-[#2B7FFF]/10 blur-[150px] pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <ContactSection />
        <div className="mt-20 pt-8 border-t border-[#1F242D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">
          <AreaScriptLogo className="scale-90 origin-left opacity-90" />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#projects" className="hover:text-slate-300 transition-colors">{t("projects")}</a>
            <a href="#stack" className="hover:text-slate-300 transition-colors">{t("stack")}</a>
            <a href="#lab" className="hover:text-slate-300 transition-colors">{t("lab")}</a>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>{t("rights")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
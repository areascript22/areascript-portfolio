"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { AreaScriptLogo } from "./AreaScriptLogo";
import { navigateToContact } from "@/lib/contact";

const NAV_ITEMS = [
  { key: "projects", href: "#projects" },
  { key: "stack", href: "#stack" },
  { key: "lab", href: "#lab" },
  { key: "contact", href: "#contact" },
] as const;

export function Navbar() {
  const t = useTranslations("Layout");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleContact = () => {
    setMenuOpen(false);
    navigateToContact();
  };

  const switchLocale = (next: "es" | "en") => {
    router.replace(pathname, { locale: next });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "glass-nav border-b border-[#1F242D]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
          aria-label={t("brandAria")}
        >
          <AreaScriptLogo />
        </a>

        <nav aria-label={t("nav.primary")} className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#38BDF8] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            aria-label={t("langSwitcher.label")}
            className="hidden md:inline-flex items-center rounded-md border border-[#1F242D] bg-[#101218]/70 p-0.5 text-xs font-mono-tech"
          >
            {(["es", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                aria-pressed={locale === l}
                className={`px-2.5 py-1.5 rounded transition-colors ${
                  locale === l
                    ? "bg-[#2B7FFF] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {t(`langSwitcher.${l}`)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleContact}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#08090C] bg-white rounded-md hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {t("cta")}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t("menuClose") : t("menuOpen")}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-200 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#1F242D] bg-[#08090C]/98 backdrop-blur-lg">
          <nav aria-label={t("nav.mobile")} className="px-6 py-5 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-slate-200 hover:text-white border-b border-[#1F242D]/60 last:border-b-0 transition-colors"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-4">
              <span className="text-xs text-slate-500 mr-1">{t("langSwitcher.label")}</span>
              {(["es", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLocale(l)}
                  aria-pressed={locale === l}
                  className={`px-3 py-1.5 rounded text-xs font-mono-tech border transition-colors ${
                    locale === l
                      ? "bg-[#2B7FFF] text-white border-[#2B7FFF]"
                      : "text-slate-400 border-[#1F242D] hover:text-white"
                  }`}
                >
                  {t(`langSwitcher.${l}`)}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleContact}
              className="mt-4 w-full py-3 px-4 text-sm font-medium text-[#08090C] bg-white rounded-md hover:bg-slate-200 transition-colors"
            >
              {t("cta")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
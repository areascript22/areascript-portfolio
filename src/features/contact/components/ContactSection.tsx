"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { STUDIO_EMAIL } from "@/lib/constants";
import { CONTACT_CHANNELS } from "../data/contact";

export function ContactSection() {
  const t = useTranslations("Contact");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const subject = (e as CustomEvent<string>).detail;
      if (typeof subject === "string" && subject) {
        setMessage((prev) => (prev.trim() ? prev : `${subject}\n\n`));
        setSubmitted(false);
      }
    };
    window.addEventListener("contact:prefill", handler as EventListener);
    return () => window.removeEventListener("contact:prefill", handler as EventListener);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError(t("form.errorRequired"));
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError(t("form.errorEmail"));
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-6">
        <p className="text-sm font-medium text-[#38BDF8] mb-3">{t("eyebrow")}</p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
          {t("title")}
        </h2>
        <p className="mt-5 text-[15px] sm:text-base leading-[1.65] text-slate-300 max-w-lg">{t("description")}</p>

        <div className="mt-8 pt-7 border-t border-[#1F242D] flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="inline-flex items-center gap-2.5 text-sm sm:text-base font-mono-tech text-white hover:text-[#38BDF8] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
            <span>{STUDIO_EMAIL}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 border border-[#1F242D] rounded-md hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {copied ? (<><Check className="w-3.5 h-3.5 text-[#38BDF8]" /><span>{t("copied")}</span></>) : (<><Copy className="w-3.5 h-3.5" /><span>{t("copyEmail")}</span></>)}
          </button>
        </div>

        <div className="mt-6 flex items-center gap-6 text-sm text-slate-400">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.labelKey}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>{t(`channels.${channel.labelKey}`)}</span>
              {channel.external && <ArrowUpRight className="w-3.5 h-3.5" />}
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="bg-[#101218] border border-[#1F242D] rounded-lg p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 space-y-4">
              <div className="w-10 h-10 rounded-md bg-[#2B7FFF]/15 border border-[#2B7FFF]/40 flex items-center justify-center text-[#38BDF8]">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{t("form.successTitle")}</h3>
              <p className="text-sm leading-relaxed text-slate-300 max-w-md">{t("form.successBody", { name: name.trim() })}</p>
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`${t("form.subjectPrefix")} — ${name.trim()}`)}&body=${encodeURIComponent(`${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3d8bff] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t("form.openEmail")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setName(""); setEmail(""); setMessage(""); }}
                  className="px-4 py-2.5 text-sm font-medium text-slate-300 border border-[#1F242D] rounded-md hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {t("form.newMessage")}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-2">{t("form.name")}</label>
                  <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("form.namePlaceholder")} className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#08090C] border border-[#1F242D] rounded-md focus:outline-none focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] transition-colors" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-2">{t("form.email")}</label>
                  <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("form.emailPlaceholder")} className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#08090C] border border-[#1F242D] rounded-md focus:outline-none focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] transition-colors" />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-2">{t("form.message")}</label>
                <textarea id="contact-message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t("form.messagePlaceholder")} className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#08090C] border border-[#1F242D] rounded-md resize-y focus:outline-none focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] transition-colors" />
              </div>
              {error && <p role="alert" className="text-xs text-sky-300">{error}</p>}
              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-xs text-slate-500">{t("form.directReply", { email: STUDIO_EMAIL })}</span>
                <button type="submit" className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#08090C] bg-white rounded-md hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]">
                  {t("form.submit")}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
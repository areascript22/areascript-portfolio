import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { STUDIO_EMAIL } from '../data/studioData';
import { AreaScriptLogo } from './AreaScriptLogo';

interface FooterSectionProps {
  prefillSubject?: string;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ prefillSubject = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setMessage((prev) => (prev.trim() ? prev : `${prefillSubject}\n\n`));
      setSubmitted(false);
    }
  }, [prefillSubject]);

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
      setError('Please complete your name, email address, and project message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="relative bg-[#08090C] overflow-hidden">
      {/* Subtle bottom horizon ambient glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full bg-[#2B7FFF]/10 blur-[150px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: CTA headline & direct links */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#38BDF8] mb-3">
              Contact AreaScript
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              Have a project or opportunity in mind?
            </h2>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.65] text-slate-300 max-w-lg">
              Open to software engineering roles, technical architecture collaborations, and selected full-stack product engagements.
            </p>

            {/* Direct email control */}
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
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-6 text-sm text-slate-400">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#projects"
                className="hover:text-white transition-colors"
              >
                Case Studies
              </a>
            </div>
          </div>

          {/* Right column: Minimal validated inquiry form */}
          <div className="lg:col-span-6">
            <div className="bg-[#101218] border border-[#1F242D] rounded-lg p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <div className="w-10 h-10 rounded-md bg-[#2B7FFF]/15 border border-[#2B7FFF]/40 flex items-center justify-center text-[#38BDF8]">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Message drafted for AreaScript.
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300 max-w-md">
                    Thanks, {name.trim()}. Because this portfolio runs client-side without a mail relay, you can send your note directly via your email client below.
                  </p>
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                        `AreaScript Inquiry — ${name.trim()}`
                      )}&body=${encodeURIComponent(
                        `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2B7FFF] rounded-md hover:bg-[#3d8bff] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open in Email App</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-slate-300 border border-[#1F242D] rounded-md hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#08090C] border border-[#1F242D] rounded-md focus:outline-none focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#08090C] border border-[#1F242D] rounded-md focus:outline-none focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Project or Inquiry
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe the product, engineering challenge, or role..."
                      className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 bg-[#08090C] border border-[#1F242D] rounded-md resize-y focus:outline-none focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] transition-colors"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-sky-300">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-500">
                      Direct reply via {STUDIO_EMAIL}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#08090C] bg-white rounded-md hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal footer bar */}
        <div className="mt-20 pt-8 border-t border-[#1F242D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">
          <AreaScriptLogo className="scale-90 origin-left opacity-90" />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#projects" className="hover:text-slate-300 transition-colors">
              Projects
            </a>
            <a href="#stack" className="hover:text-slate-300 transition-colors">
              Stack
            </a>
            <a href="#lab" className="hover:text-slate-300 transition-colors">
              Lab
            </a>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span>© 2026 AreaScript</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

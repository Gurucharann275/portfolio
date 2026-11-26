import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

function isConfiguredUrl(value: string): boolean {
  return value.startsWith('http://') || value.startsWith('https://');
}

export function Contact() {
  const { profile, contact } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const hasValidLinkedin = isConfiguredUrl(profile.linkedinUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-[#22222A] bg-[#121216] p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-emerald-500/15 via-cyan-500/10 to-transparent blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                // Get in Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
                {contact.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {contact.subheading}
              </p>
              {contact.ctaNote && (
                <p className="mt-2 font-mono text-xs text-zinc-500">{contact.ctaNote}</p>
              )}
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex flex-col gap-2 rounded-2xl border border-[#22222A] bg-[#09090B] p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Direct Email
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F4F6] transition-colors hover:text-emerald-400 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-emerald-400" />
                    <span className="break-all">{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#22222A] bg-[#121216] px-3 py-1.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#22222A] bg-[#09090B] px-4 py-3.5 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-emerald-500/45 hover:text-emerald-300"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-emerald-400" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>

                {hasValidLinkedin ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[#22222A] bg-[#09090B] px-4 py-3.5 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-cyan-500/45 hover:text-cyan-300"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-cyan-400" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                  </a>
                ) : (
                  <div
                    className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-dashed border-[#22222A] bg-[#09090B]/70 px-4 py-3.5 text-sm text-zinc-400"
                    title={`${profile.linkedinUrl} — update linkedinUrl in src/data/portfolioData.ts`}
                  >
                    <span className="inline-flex shrink-0 items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-cyan-400/70" />
                      <span>LinkedIn</span>
                    </span>
                    <span className="truncate font-mono text-[10px] text-zinc-500">
                      {profile.linkedinUrl}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

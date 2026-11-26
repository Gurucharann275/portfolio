import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#22222A]/80 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle radial ambient glow + grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.22]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-500/15 via-cyan-500/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {profile.availability}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#22222A] bg-[#121216] px-3 py-1 font-mono text-xs text-zinc-400">
                {profile.versionTag}
              </span>
            </div>

            <p className="mb-3 font-mono text-sm text-cyan-400">
              {profile.name} <span className="text-zinc-500">/</span> @{profile.handle}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-[#F4F4F6] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#09090B] transition-all hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#22222A] bg-[#121216] px-4 py-3 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[#22222A] bg-[#121216] px-4 py-3 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#22222A] bg-[#121216]/60 px-3.5 py-3 text-sm text-zinc-400 transition-colors hover:border-zinc-700 hover:text-[#F4F4F6]"
                aria-label="Send email"
                title={`Email ${profile.email}`}
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="w-full overflow-hidden rounded-2xl border border-[#22222A] bg-[#121216]/95 shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between border-b border-[#22222A] bg-[#0d0d11] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{profile.brandDomain} — zsh</span>
                </div>
              </div>

              <div className="p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="flex items-center gap-2 text-zinc-400">
                  <span className="text-emerald-400">$</span>
                  <span className="text-[#F4F4F6]">{profile.heroTerminalLines.command}</span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap break-words text-cyan-300/90">
                  <code>{profile.heroTerminalLines.output.join('\n')}</code>
                </pre>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[#22222A] border-t border-[#22222A] bg-[#0e0e13] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {profile.highlights.map((item) => (
                  <div key={item.label} className="px-4 py-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#F4F4F6]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Terminal, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = PORTFOLIO_DATA;

  return (
    <header className="sticky top-0 z-50 border-b border-[#22222A]/80 bg-[#09090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={`${profile.name} home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22222A] bg-[#121216] font-mono text-xs font-semibold tracking-wider text-emerald-400 transition-colors group-hover:border-emerald-500/50 group-hover:text-emerald-300">
            {profile.monogram}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-semibold tracking-tight text-[#F4F4F6]">
              {profile.brandDomain}
            </span>
            <span className="hidden rounded-full border border-[#22222A] bg-[#121216] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400 sm:inline-flex">
              {profile.versionTag}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {profile.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-[#121216] hover:text-[#F4F4F6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#22222A] bg-[#121216] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-[#F4F4F6] md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#22222A] bg-[#09090B] md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-[#22222A] bg-[#121216] px-3 py-2 font-mono text-xs text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>{profile.versionTag}</span>
              </div>
              {profile.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-[#121216] hover:text-emerald-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

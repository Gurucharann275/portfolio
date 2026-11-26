import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  const { profile, footer } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#22222A]/80 bg-[#09090B] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="font-mono text-xs font-semibold text-emerald-400">
            {profile.monogram} / {profile.brandDomain}
          </span>
          <span className="text-xs text-zinc-500">
            © {year} {profile.name}. {footer.tagline}
          </span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#22222A] bg-[#121216] px-3 py-1.5 font-mono text-xs text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-[#F4F4F6]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}

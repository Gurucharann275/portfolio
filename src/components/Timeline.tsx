import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA, type Milestone } from '../data/portfolioData';

const MILESTONE_ICON: Record<Milestone['type'], typeof Trophy> = {
  Hackathon: Trophy,
  Competition: Award,
  Education: GraduationCap,
  Internship: Briefcase,
};

export function Timeline() {
  const { milestones } = PORTFOLIO_DATA;

  return (
    <section id="timeline" className="border-b border-[#22222A]/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            // Journey
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Milestones &amp; Timeline ({milestones.length})
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
            {milestones.length === 0
              ? 'Nil — 0 milestones or work entries listed.'
              : 'Key milestones and academic foundations.'}
          </p>
        </div>

        {milestones.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#22222A] bg-[#121216]/60 p-10 text-center">
            <p className="font-mono text-sm font-medium text-[#F4F4F6]">0 Milestones — Nil</p>
          </div>
        ) : (
          <div className="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-[#22222A] sm:before:left-[23px]">
            {milestones.map((milestone, index) => {
              const Icon = MILESTONE_ICON[milestone.type];
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="relative pl-12 sm:pl-16"
                >
                  <div className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#22222A] bg-[#121216] text-cyan-400 shadow-lg sm:h-12 sm:w-12">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  <div className="rounded-2xl border border-[#22222A] bg-[#121216] p-5 transition-colors hover:border-emerald-500/35 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                          {milestone.type}
                        </span>
                        <span className="font-mono text-xs text-zinc-400">
                          {milestone.organization}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-medium text-cyan-300">
                        {milestone.period}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-[#F4F4F6]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {milestone.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {milestone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#22222A] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

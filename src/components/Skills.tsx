import { motion } from 'framer-motion';
import { Code2, Smartphone, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolioData';

const SKILL_ICONS: Record<SkillCategory['iconName'], typeof Smartphone> = {
  smartphone: Smartphone,
  code: Code2,
  sparkles: Sparkles,
  terminal: Terminal,
};

export function Skills() {
  const { skillCategories } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="border-b border-[#22222A]/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            // Tech Stack
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Technical Skills ({skillCategories.length})
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
            {skillCategories.length === 0
              ? 'Nil — 0 skill categories listed.'
              : 'Tools, languages, and environments.'}
          </p>
        </div>

        {skillCategories.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#22222A] bg-[#121216]/60 p-10 text-center">
            <p className="font-mono text-sm font-medium text-[#F4F4F6]">0 Skills — Nil</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {skillCategories.map((category, index) => {
              const Icon = SKILL_ICONS[category.iconName];
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-2xl border border-[#22222A] bg-[#121216] p-6 transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#22222A] bg-[#09090B] text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F4F4F6]">{category.title}</h3>
                      <p className="mt-0.5 text-xs text-zinc-400">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#22222A] bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                      >
                        {skill}
                      </span>
                    ))}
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

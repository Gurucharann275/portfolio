import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Cpu, FolderGit2, Layers, Smartphone } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectFilter,
} from '../data/portfolioData';

const CATEGORY_ICON: Record<ProjectCategory, typeof Smartphone> = {
  Mobile: Smartphone,
  AI: Layers,
  Systems: Cpu,
};

export function Projects() {
  const { projects, projectFilters } = PORTFOLIO_DATA;
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section id="projects" className="border-b border-[#22222A]/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Featured Projects ({projects.length})
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              {projects.length === 0
                ? 'Nil — 0 projects currently listed.'
                : 'Selected builds and engineering experiments.'}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#22222A] bg-[#121216] p-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/40'
                      : 'text-zinc-400 hover:text-[#F4F4F6]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#22222A] bg-[#121216]/60 p-10 text-center">
            <p className="font-mono text-sm font-medium text-[#F4F4F6]">0 Projects — Nil</p>
          </div>
        ) : (
          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const CategoryIcon = CATEGORY_ICON[project.category];
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="group flex flex-col justify-between rounded-2xl border border-[#22222A] bg-[#121216] p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300">
                          <CategoryIcon className="h-3 w-3" />
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-500">
                          {project.status} · {project.year}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#F4F4F6] transition-colors group-hover:text-emerald-300">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#22222A]/80 pt-4 text-xs text-zinc-400">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#22222A] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center gap-3 border-t border-[#22222A]/80 pt-4">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:text-emerald-400"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            <span>Source</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

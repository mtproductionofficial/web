import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, Project } from '../data/studioData';
import { ProjectCard } from '../components/ProjectCard';
import { Film, Filter } from 'lucide-react';
import { Reveal, MOTION_TOKENS } from '../components/MotionSystem';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'IN PROGRESS' | 'COMING SOON'>('ALL');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'ALL') return true;
    return p.status === filter;
  });

  return (
    <div className="pt-28 pb-20 bg-[#090909] text-white">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
                <Film className="w-3.5 h-3.5" />
                <span>OFFICIAL PRODUCTION SLATE</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
                PROJECTS & <span className="text-[#FFD700]">PORTFOLIO</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="text-sm sm:text-base font-poppins text-zinc-400">
                The studio's production slate spans multi-episode series, documentary features, commercial advertising, and narrative short films.
              </p>
            </Reveal>
          </div>

          {/* Status Filter Tabs */}
          <Reveal delay={0.2} direction="down">
            <div className="flex items-center gap-2 bg-[#141414] p-1.5 border border-white/10 self-start md:self-end">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-montserrat text-zinc-400 uppercase tracking-widest px-2">
                <Filter className="w-3 h-3 text-[#FFD700]" />
                <span>FILTER:</span>
              </span>
              {(['ALL', 'IN PROGRESS', 'COMING SOON'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-montserrat tracking-wider uppercase font-semibold hover-lift active:scale-95 transition-all cursor-pointer ${
                    filter === tab
                      ? 'bg-[#FFD700] text-black shadow-[0_0_15px_rgba(255,215,0,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects Grid with AnimatePresence */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: MOTION_TOKENS.ease.cinematic }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Production Slate Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Reveal>
          <div className="p-6 bg-black/60 border border-white/10 text-xs text-zinc-400 font-poppins flex flex-col sm:flex-row items-center justify-between gap-4 hover-lift">
            <div>
              <strong className="text-white font-montserrat tracking-wider uppercase block sm:inline">
                DISTRIBUTION & FESTIVAL RIGHTS:
              </strong>{' '}
              All screenplays, masters, and distribution materials are safeguarded under MT Production copyright.
            </div>
            <a
              href="mailto:warriorsonu2@gmail.com?subject=MT%20Production%20Distribution%20Inquiry"
              className="text-[#FFD700] hover:underline font-montserrat uppercase font-semibold tracking-wider whitespace-nowrap"
            >
              ACQUISITIONS DESK →
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
};


import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, Camera, Clapperboard, Film, Sparkles, Layers, Sliders } from 'lucide-react';
import { STUDIO_INFO, MILESTONES, PHILOSOPHY, GEAR_AND_WORKFLOW } from '../data/studioData';
import { Reveal, AnimatedCounter, MOTION_TOKENS } from '../components/MotionSystem';

export const About: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#090909] text-white">
      {/* Editorial Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
                <span>STUDIO DOSSIER</span>
                <span>•</span>
                <span>EST. 2024</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
                CRAFTING <span className="text-[#E50914]">CINEMA</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="text-xl sm:text-2xl font-montserrat text-zinc-200 font-light leading-relaxed">
                "{PHILOSOPHY.leadStatement}"
              </p>
            </Reveal>
          </div>

          {/* Studio Badge with Gold Border Accent */}
          <Reveal delay={0.2} direction="down">
            <div className="p-6 bg-[#141414] border-2 border-[#FFD700]/60 max-w-xs w-full space-y-2 shadow-[0_0_30px_rgba(255,215,0,0.15)] hover-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#FFD700] font-bold">FOUNDED 2024</span>
                <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
              </div>
              <div className="text-3xl font-bebas tracking-wider text-white">
                MT PRODUCTION
              </div>
              <p className="text-xs text-zinc-400 font-poppins">
                Operating out of state-of-the-art camera suites and finishing environments.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Narrative & 4 Key Counters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <h2 className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#FFD700] rounded-full" />
                <span>THE PRODUCTION HOUSE STORY</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg text-zinc-300 font-poppins leading-relaxed">
                {PHILOSOPHY.coreNarrative}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-sm text-zinc-400 font-poppins leading-relaxed">
                Whether conceptualizing multi-episode cinematic series or cutting-edge 60-second broadcast commercials, our philosophy remains anchored in visual integrity and unrelenting fidelity to story.
              </p>
            </Reveal>
          </div>

          {/* 4 Key Counters with AnimatedCounter */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <Reveal delay={0.05}>
              <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/40 hover-lift transition-all">
                <div className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider">
                  <AnimatedCounter value={3} suffix="+ Years" duration={1} />
                </div>
                <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold mt-1">
                  Experience
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Documented industry background</div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/40 hover-lift transition-all">
                <div className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider">
                  <AnimatedCounter value={15} suffix="+ Projects" duration={1.2} />
                </div>
                <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold mt-1">
                  Completed Projects
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Commercial & feature cuts</div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/40 hover-lift transition-all">
                <div className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider">
                  <AnimatedCounter value={150} suffix="+ Clients" duration={1.4} />
                </div>
                <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold mt-1">
                  Happy Clients
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Corporate & commercial slate</div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/40 hover-lift transition-all">
                <div className="text-4xl sm:text-5xl font-bebas text-zinc-300 tracking-wider">
                  <AnimatedCounter value={0} suffix=" Won" duration={0.8} />
                </div>
                <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold mt-1">
                  Awards Won
                </div>
                <div className="text-[11px] text-zinc-500 mt-1">Initialized • Festival slate active</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Studio Philosophy Callout per dossier */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Reveal>
          <div className="p-8 sm:p-12 bg-gradient-to-r from-black via-[#141414] to-black border-l-4 border-l-[#FFD700] border-y border-r border-white/10 relative overflow-hidden">
            <div className="space-y-4 max-w-4xl">
              <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#FFD700] font-bold">
                STUDIO PHILOSOPHY
              </span>
              <h3 className="text-3xl sm:text-5xl font-bebas tracking-wide text-white">
                "{PHILOSOPHY.quote}"
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-poppins italic leading-relaxed">
                "{PHILOSOPHY.subtext}"
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Milestone Timeline (2022, 2023, 2024) with Animated Line Draw */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/10">
        <div className="space-y-12">
          <Reveal>
            <div className="space-y-2">
              <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-bold">
                HISTORICAL PROGRESSION
              </span>
              <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
                STUDIO <span className="text-[#FFD700]">MILESTONES</span>
              </h2>
            </div>
          </Reveal>

          {/* Animated Horizontal Timeline Progression Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: MOTION_TOKENS.ease.cinematic }}
            className="hidden md:block h-[2px] bg-gradient-to-r from-[#FFD700] via-[#E50914] to-[#FFD700] origin-left shadow-[0_0_10px_rgba(255,215,0,0.5)]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {MILESTONES.map((item, index) => (
              <Reveal key={item.year} delay={index * 0.1}>
                <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/50 hover-lift transition-all duration-300 space-y-4 relative group h-full">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider">
                      {item.year}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      PHASE 0{index + 1}
                    </span>
                  </div>
                  <h4 className="text-xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 font-poppins leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Gear & Production Workflow per Dossier Page 5 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/10">
        <div className="space-y-10">
          <Reveal>
            <div className="space-y-2">
              <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-bold">
                HARDWARE & CALIBRATION PIPELINE
              </span>
              <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
                STUDIO GEAR & <span className="text-[#E50914]">PRODUCTION WORKFLOW</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Reveal delay={0.05}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-3 hover-lift h-full">
                <div className="flex items-center gap-2 text-[#FFD700]">
                  <Camera className="w-5 h-5" />
                  <h4 className="text-xs font-montserrat tracking-widest uppercase font-bold text-white">
                    CAMERA SYSTEMS
                  </h4>
                </div>
                <p className="text-xs text-zinc-300 font-poppins leading-relaxed">
                  {GEAR_AND_WORKFLOW.cameraSystems}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-3 hover-lift h-full">
                <div className="flex items-center gap-2 text-[#FFD700]">
                  <Film className="w-5 h-5" />
                  <h4 className="text-xs font-montserrat tracking-widest uppercase font-bold text-white">
                    OPTICS & GLASS
                  </h4>
                </div>
                <p className="text-xs text-zinc-300 font-poppins leading-relaxed">
                  {GEAR_AND_WORKFLOW.opticsAndGlass}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-3 hover-lift h-full">
                <div className="flex items-center gap-2 text-[#FFD700]">
                  <Layers className="w-5 h-5" />
                  <h4 className="text-xs font-montserrat tracking-widest uppercase font-bold text-white">
                    LIGHTING & GRIP
                  </h4>
                </div>
                <p className="text-xs text-zinc-300 font-poppins leading-relaxed">
                  {GEAR_AND_WORKFLOW.lightingAndGrip}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-3 hover-lift h-full">
                <div className="flex items-center gap-2 text-[#FFD700]">
                  <Sliders className="w-5 h-5" />
                  <h4 className="text-xs font-montserrat tracking-widest uppercase font-bold text-white">
                    EDITORIAL & SOUND
                  </h4>
                </div>
                <p className="text-xs text-zinc-300 font-poppins leading-relaxed">
                  {GEAR_AND_WORKFLOW.editorialAndSound}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Link to Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Reveal>
          <div className="p-8 bg-[#141414] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 hover-lift">
            <div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                INTERESTED IN COLLABORATING ON OUR NEXT PRODUCTION?
              </h3>
              <p className="text-xs text-zinc-400 font-poppins">
                Direct discussions with our creative directors and production team.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase active:scale-95 transition-all shrink-0"
            >
              DISPATCH INQUIRY
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
};


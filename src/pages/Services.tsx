import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, GEAR_AND_WORKFLOW } from '../data/studioData';
import { Film, Tv, Compass, Sparkles, SlidersHorizontal, Camera, Check, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/MotionSystem';

const iconMap: Record<string, React.ReactNode> = {
  Film: <Film className="w-6 h-6 text-[#FFD700]" />,
  Tv: <Tv className="w-6 h-6 text-[#FFD700]" />,
  Compass: <Compass className="w-6 h-6 text-[#FFD700]" />,
  Sparkles: <Sparkles className="w-6 h-6 text-[#FFD700]" />,
  SlidersHorizontal: <SlidersHorizontal className="w-6 h-6 text-[#FFD700]" />,
  Camera: <Camera className="w-6 h-6 text-[#FFD700]" />,
};

export const Services: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#090909] text-white">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="space-y-4 max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
              <span>FULL-LIFECYCLE PIPELINE</span>
              <span>•</span>
              <span>6 CAPABILITIES</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
              STUDIO <span className="text-[#E50914]">SERVICES</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-base sm:text-lg font-poppins text-zinc-300 leading-relaxed">
              MT Production delivers comprehensive cinematic capabilities spanning development, principal photography, visual effects compositing, and final master finishing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Varied Editorial Service Compositions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {SERVICES.map((srv, index) => {
          const isEven = index % 2 === 0;
          return (
            <Reveal key={srv.id} delay={index * 0.08}>
              <div
                className={`p-8 sm:p-12 bg-[#141414] border border-white/10 hover:border-[#FFD700]/50 hover-lift transition-all duration-300 relative overflow-hidden group ${
                  isEven ? 'lg:border-l-4 lg:border-l-[#FFD700]' : 'lg:border-r-4 lg:border-r-[#E50914]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Overview */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-black/60 border border-white/10 group-hover:border-[#FFD700]/40 transition-colors">
                        {iconMap[srv.icon] || <Film className="w-6 h-6 text-[#FFD700]" />}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-[#FFD700] font-bold tracking-widest">
                          CAPABILITY {srv.number}
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors">
                          {srv.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-zinc-300 font-poppins leading-relaxed">
                      {srv.description}
                    </p>

                    <div className="pt-2">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-montserrat font-bold tracking-widest text-[#FFD700] hover:text-yellow-300 uppercase transition-colors"
                      >
                        <span>BOOK PRODUCTION CONSULTATION</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Specs & Deliverables */}
                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-black/40 p-6 border border-white/5">
                    {/* Technical Highlights */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-montserrat tracking-[0.2em] uppercase text-zinc-400 font-bold border-b border-white/10 pb-1.5">
                        Technical Highlights
                      </h3>
                      <ul className="space-y-2 text-xs font-poppins text-zinc-300">
                        {srv.technicalHighlights.map((tech, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#FFD700] shrink-0 mt-0.5" />
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-montserrat tracking-[0.2em] uppercase text-zinc-400 font-bold border-b border-white/10 pb-1.5">
                        Key Deliverables
                      </h3>
                      <ul className="space-y-2 text-xs font-poppins text-zinc-300">
                        {srv.deliverables.map((del, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-[#E50914] rounded-full shrink-0 mt-1.5" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Studio Gear & Production Workflow per Dossier Page 5 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/10">
        <Reveal>
          <div className="p-8 sm:p-10 bg-black/60 border border-white/10 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#FFD700] font-bold">
                STUDIO GEAR & PRODUCTION WORKFLOW
              </span>
              <h2 className="text-3xl sm:text-5xl font-bebas tracking-wide text-white">
                INDUSTRY-STANDARD HARDWARE ARCHITECTURE
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-poppins">
              <div className="space-y-2 p-4 bg-[#141414] border border-white/5 hover-lift">
                <span className="font-montserrat tracking-wider uppercase font-bold text-white block">
                  Camera Systems:
                </span>
                <p className="text-zinc-300">{GEAR_AND_WORKFLOW.cameraSystems}</p>
              </div>
              <div className="space-y-2 p-4 bg-[#141414] border border-white/5 hover-lift">
                <span className="font-montserrat tracking-wider uppercase font-bold text-white block">
                  Optics & Glass:
                </span>
                <p className="text-zinc-300">{GEAR_AND_WORKFLOW.opticsAndGlass}</p>
              </div>
              <div className="space-y-2 p-4 bg-[#141414] border border-white/5 hover-lift">
                <span className="font-montserrat tracking-wider uppercase font-bold text-white block">
                  Lighting & Grip:
                </span>
                <p className="text-zinc-300">{GEAR_AND_WORKFLOW.lightingAndGrip}</p>
              </div>
              <div className="space-y-2 p-4 bg-[#141414] border border-white/5 hover-lift">
                <span className="font-montserrat tracking-wider uppercase font-bold text-white block">
                  Editorial & Sound:
                </span>
                <p className="text-zinc-300">{GEAR_AND_WORKFLOW.editorialAndSound}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};


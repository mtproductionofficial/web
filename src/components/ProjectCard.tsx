import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../data/studioData';
import { ArrowUpRight, Film, Sparkles, X } from 'lucide-react';
import { MOTION_TOKENS } from './MotionSystem';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [imageError, setImageError] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <>
      <div
        onClick={() => setModalOpen(true)}
        className="group relative h-[420px] sm:h-[480px] bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between hover-lift"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setModalOpen(true);
          }
        }}
        aria-label={`View production details for ${project.title}`}
      >
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          {!imageError ? (
            <img
              src={project.image}
              alt={project.title}
              onError={() => setImageError(true)}
              loading="lazy"
              className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-30 opacity-80"
            />
          ) : (
            /* Fallback Card per dossier specification */
            <div className={`w-full h-full bg-gradient-to-br ${project.fallbackGradient} flex flex-col items-center justify-center p-6 text-center relative overflow-hidden`}>
              <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />
              {/* Gold circular MT monogram blur */}
              <div className="w-24 h-24 rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 flex items-center justify-center shadow-[0_0_40px_rgba(255,215,0,0.3)] mb-4">
                <span className="font-bebas text-3xl tracking-widest text-[#FFD700]">MT.</span>
              </div>
              <span className="px-3 py-1 bg-[#FFD700]/20 border border-[#FFD700]/60 text-[#FFD700] text-[10px] font-montserrat tracking-[0.25em] uppercase font-bold">
                IMAGE COMING SOON
              </span>
            </div>
          )}
        </div>

        {/* Cinematic Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors duration-500 z-10 pointer-events-none" />

        {/* Top Meta Bar */}
        <div className="relative z-20 p-5 sm:p-6 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-400 font-semibold tracking-wider">
              {project.numericId}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-xs font-montserrat text-zinc-300 uppercase tracking-widest font-medium">
              {project.format}
            </span>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-black/60 backdrop-blur-md border border-white/10">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: project.statusColor }}
            />
            <span
              className="text-[10px] font-montserrat font-bold tracking-widest uppercase"
              style={{ color: project.statusColor }}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Bottom Content / Hover Synopsis Reveal */}
        <div className="relative z-20 p-5 sm:p-6 transition-all duration-500 flex flex-col justify-end space-y-3">
          <div>
            <h3 className="text-3xl sm:text-4xl font-bebas tracking-wider text-white group-hover:text-[#FFD700] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-zinc-400 font-montserrat italic line-clamp-1 group-hover:text-zinc-300">
              "{project.tagline}"
            </p>
          </div>

          {/* Synopsis Reveal on Hover */}
          <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
            <p className="text-xs text-zinc-300 leading-relaxed font-poppins pt-2 border-t border-white/10">
              {project.synopsis}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-3">
              {project.specs.map((spec, i) => (
                <span
                  key={i}
                  className="text-[10px] font-montserrat tracking-wider bg-white/10 text-zinc-300 px-2 py-0.5"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs font-montserrat tracking-wider text-[#FFD700] opacity-80 group-hover:opacity-100">
            <span className="text-[11px] font-bold uppercase">VIEW PRODUCTION FILE</span>
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Project Detail Modal with AnimatePresence */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
              className="bg-[#141414] border border-white/20 max-w-2xl w-full p-6 sm:p-8 space-y-6 text-white relative shadow-2xl overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#FFD700] font-bold">
                    PROJECT FILE {project.numericId}
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-xs font-montserrat uppercase tracking-widest text-zinc-300">
                    {project.format}
                  </span>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-black/60 border border-white/10 ml-auto mr-8">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: project.statusColor }}
                    />
                    <span
                      className="text-[10px] font-montserrat font-bold tracking-wider uppercase"
                      style={{ color: project.statusColor }}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white">
                  {project.title}
                </h2>
                <p className="text-xs font-montserrat tracking-wider text-[#FFD700] uppercase">
                  "{project.tagline}"
                </p>
              </div>

              {/* Media Banner */}
              <div className="relative h-60 w-full overflow-hidden border border-white/10 bg-black">
                {!imageError ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-500 font-montserrat text-xs tracking-widest">
                    [MT PRODUCTION CINEMATIC ARCHIVE]
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Synopsis and Narrative */}
              <div className="space-y-4">
                <h4 className="text-xs font-montserrat tracking-[0.2em] uppercase text-zinc-400 font-bold border-b border-white/10 pb-2">
                  Production Synopsis
                </h4>
                <p className="text-sm text-zinc-200 leading-relaxed font-poppins">
                  {project.synopsis}
                </p>
              </div>

              {/* Technical Camera & Optics Highlights */}
              <div className="space-y-3 bg-black/50 p-4 border border-white/10">
                <h4 className="text-xs font-montserrat tracking-[0.2em] uppercase text-[#FFD700] font-bold flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" />
                  <span>Technical Specifications & Capture Pipeline</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {project.specs.map((spec, i) => (
                    <div
                      key={i}
                      className="text-xs font-montserrat bg-white/5 border border-white/5 p-2 text-zinc-300"
                    >
                      <span className="block text-[10px] text-zinc-500 uppercase">SPEC 0{i + 1}</span>
                      <span className="font-semibold">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`mailto:warriorsonu2@gmail.com?subject=MT%20Production%20Inquiry%20-%20${project.title}&body=Hello%20MT%20Production%20Team%2C%0A%0AI%20am%20interested%20in%20discussing%20the%20${project.title}%20production...`}
                  className="flex-1 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black text-center font-montserrat font-bold text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all"
                >
                  INQUIRE REGARDING PRODUCTION
                </a>
                <button
                  onClick={() => setModalOpen(false)}
                  className="py-3 px-6 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Operative } from '../data/studioData';
import { X, ChevronLeft, ChevronRight, Mail, Film, Wrench, Quote, Sparkles } from 'lucide-react';
import { MOTION_TOKENS } from './MotionSystem';

interface OperativeModalProps {
  operative: Operative | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  currentIndex?: number;
  totalCount?: number;
}

export const OperativeModal: React.FC<OperativeModalProps> = ({
  operative,
  onClose,
  onNavigate,
  currentIndex = 0,
  totalCount = 5,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [operative?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onNavigate) {
        onNavigate('prev');
      } else if (e.key === 'ArrowRight' && onNavigate) {
        onNavigate('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNavigate]);

  return (
    <AnimatePresence>
      {operative && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="operative-modal-heading"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
            className="bg-[#0e0e0e] border border-white/15 max-w-4xl w-full text-white relative shadow-[0_20px_60px_rgba(0,0,0,0.95)] overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="bg-[#090909] border-b border-white/10 px-5 sm:px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono tracking-[0.25em] text-[#FFD700] uppercase font-semibold">
                  MT PRODUCTION
                </span>
                <span className="text-zinc-600 text-xs hidden sm:inline" aria-hidden="true">·</span>
                <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
                  CREATIVE PROFILE {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {onNavigate && (
                  <div className="flex items-center gap-1 mr-2">
                    <button
                      onClick={() => onNavigate('prev')}
                      className="p-1.5 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/10 transition-colors text-zinc-300 cursor-pointer"
                      aria-label="Previous team member (Left arrow)"
                      title="Previous (Left arrow)"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onNavigate('next')}
                      className="p-1.5 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/10 transition-colors text-zinc-300 cursor-pointer"
                      aria-label="Next team member (Right arrow)"
                      title="Next (Right arrow)"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 max-h-[82vh] overflow-y-auto">
              {/* Left Column: Portrait & Direct Quote */}
              <div className="md:col-span-5 bg-black/40 border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* Portrait Frame */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-zinc-950 group">
                    {!imgError ? (
                      <img
                        src={operative.portrait}
                        alt={`${operative.name} portrait`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top filter grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-zinc-900">
                        <div className="w-14 h-14 rounded-full border border-[#FFD700]/40 flex items-center justify-center text-[#FFD700] font-bebas text-2xl mb-2">
                          {operative.name.slice(0, 2)}
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                          MT PRODUCTION
                        </span>
                      </div>
                    )}

                    {/* Gradient Scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    {/* Bottom Status / Division */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-300">
                      <span className="bg-black/70 px-2 py-0.5 border border-white/10 text-[#FFD700]">
                        {operative.department}
                      </span>
                      <span className="bg-black/70 px-2 py-0.5 border border-white/10 text-zinc-300 uppercase">
                        {operative.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Statement Quote */}
                {operative.quote && (
                  <div className="p-3.5 bg-white/[0.03] border border-white/10 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#FFD700] uppercase font-semibold">
                      <Quote className="w-3 h-3" />
                      <span>DIRECTOR'S NOTE</span>
                    </div>
                    <p className="text-xs text-zinc-300 font-montserrat italic leading-relaxed">
                      "{operative.quote}"
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Bio, Credits, Arsenal & Contact */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
                {/* Header Info */}
                <div className="space-y-1.5 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <span className="text-[#FFD700] font-medium">{operative.codeNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>AKA "{operative.codename}"</span>
                  </div>

                  <h3 id="operative-modal-heading" className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-tight">
                    {operative.name}
                  </h3>

                  <p className="text-xs sm:text-sm font-montserrat tracking-wider uppercase text-zinc-300">
                    {operative.designation}
                  </p>
                </div>

                {/* Biography */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono tracking-[0.2em] text-[#FFD700] uppercase block font-semibold">
                    PROFILE & ROLE
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-poppins">
                    {operative.bio}
                  </p>
                </div>

                {/* Core Disciplines / Skills */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono tracking-[0.2em] text-[#FFD700] uppercase block font-semibold">
                    DISCIPLINES & SPECIALIZATIONS
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-montserrat text-zinc-300">
                    {operative.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 text-xs tracking-wider uppercase text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Film Attachments & Credits */}
                {operative.credits && operative.credits.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] text-[#FFD700] uppercase font-semibold">
                      <Film className="w-3.5 h-3.5" />
                      <span>NOTABLE CREDITS</span>
                    </div>
                    <div className="space-y-1.5">
                      {operative.credits.map((credit, i) => (
                        <div
                          key={i}
                          className="px-3 py-2 bg-black/40 border border-white/5 text-xs font-mono text-zinc-300 flex items-center justify-between"
                        >
                          <span className="truncate">{credit}</span>
                          <span className="text-zinc-600 ml-2">0{i + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tools / Arsenal */}
                {operative.tools && operative.tools.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] text-[#FFD700] uppercase font-semibold">
                      <Wrench className="w-3.5 h-3.5" />
                      <span>PRODUCTION SUITE & GEAR</span>
                    </div>
                    <div className="text-xs font-mono text-zinc-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                      {operative.tools.map((tool, i) => (
                        <span key={i} className="flex items-center gap-2">
                          <span>{tool}</span>
                          {i < operative.tools.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-600">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Action Strip */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] font-montserrat text-zinc-400">
                    Direct inquiries routed to MT Production Desk
                  </span>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <a
                      href={`mailto:warriorsonu2@gmail.com?subject=${encodeURIComponent(
                        `MT Production Inquiry - ${operative.name} (${operative.codename})`
                      )}&body=${encodeURIComponent(
                        `Hello MT Production Team,\n\nI am contacting your team regarding collaboration with ${operative.name} (${operative.designation})...\n\nScope of Project:\n`
                      )}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>INQUIRE WITH {operative.name.toUpperCase()}</span>
                    </a>
                    <button
                      onClick={onClose}
                      className="px-4 py-2.5 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

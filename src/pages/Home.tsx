import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Film,
  Sparkles,
  Video,
  Play,
  Pause,
  Award,
  Eye,
  CheckCircle2,
  Copy,
  Check,
  Clock,
  Camera,
  Sliders,
  Layers,
  ChevronLeft,
  ChevronRight,
  Send,
  Terminal,
  Activity,
  Clapperboard,
  SlidersHorizontal,
  Workflow,
  ShieldCheck,
} from 'lucide-react';
import { STUDIO_INFO, PROJECTS, SERVICES, OPERATIVES, PHILOSOPHY, GEAR_AND_WORKFLOW } from '../data/studioData';
import { ProjectCard } from '../components/ProjectCard';
import { OperativeModal } from '../components/OperativeModal';
import { Operative } from '../data/studioData';
import { Reveal, AnimatedCounter, MOTION_TOKENS, usePrefersReducedMotion } from '../components/MotionSystem';
import { HeroVideoBackground } from '../components/HeroVideoBackground';
import { HERO_VIDEOS } from '../config/heroVideos';

export const Home: React.FC = () => {
  const [selectedOperative, setSelectedOperative] = useState<Operative | null>(null);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'ALL' | 'FEATURE' | 'SHORT'>('ALL');
  const [activePhilosophyTab, setActivePhilosophyTab] = useState<'VISION' | 'TECH' | 'DISTRIBUTION'>('VISION');
  const [serviceFilter, setServiceFilter] = useState<string>('ALL');

  // Cinematic Auto-Hiding Hero Content System (starts hidden; auto-hides after 10s)
  const [isContentVisible, setIsContentVisible] = useState<boolean>(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastInteractionTimeRef = useRef<number>(0);

  const resetHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = setTimeout(() => {
      setIsContentVisible(false);
    }, 10000);
  }, []);

  const revealContent = useCallback(() => {
    setIsContentVisible(true);
    resetHideTimer();
  }, [resetHideTimer]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-hero-controls]') || target.closest('header') || target.closest('nav')) {
        return;
      }
      const now = Date.now();
      if (now - lastInteractionTimeRef.current > 250) {
        lastInteractionTimeRef.current = now;
        revealContent();
      }
    },
    [revealContent]
  );

  const handleHeroClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-hero-controls]') || target.closest('header') || target.closest('nav')) {
        return;
      }
      if (isContentVisible && (target.closest('button') || target.closest('a'))) {
        resetHideTimer();
        return;
      }
      revealContent();
    },
    [isContentVisible, resetHideTimer, revealContent]
  );

  const handleHeroTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-hero-controls]') || target.closest('header') || target.closest('nav')) {
        return;
      }
      if (isContentVisible && (target.closest('button') || target.closest('a'))) {
        resetHideTimer();
        return;
      }
      revealContent();
    },
    [isContentVisible, resetHideTimer, revealContent]
  );

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handlePrevVideo = () => {
    setSelectedVideoIndex((prev) => (prev - 1 + HERO_VIDEOS.length) % HERO_VIDEOS.length);
  };

  const handleNextVideo = () => {
    setSelectedVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  const prefersReduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 800], [0, 120]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects-slate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${STUDIO_INFO.primaryEmail}`;
    }
  };

  // Filter projects for the slate
  const filteredProjects = PROJECTS.filter((proj) => {
    if (projectFilter === 'ALL') return true;
    if (projectFilter === 'FEATURE') return proj.format.toLowerCase().includes('feature') || proj.format.toLowerCase().includes('documentary');
    if (projectFilter === 'SHORT') return proj.format.toLowerCase().includes('short') || proj.format.toLowerCase().includes('commercial');
    return true;
  });

  // Filter services
  const filteredServices = SERVICES.filter((srv) => {
    if (serviceFilter === 'ALL') return true;
    if (serviceFilter === 'PRODUCTION') return srv.title.includes('Direction') || srv.title.includes('Film Production');
    if (serviceFilter === 'POST') return srv.title.includes('Post-Production') || srv.title.includes('Concept');
    if (serviceFilter === 'CINE_VFX') return srv.title.includes('Cinematography') || srv.title.includes('VFX');
    return true;
  });

  return (
    <div className="relative bg-[#090909] text-white overflow-hidden selection:bg-[#FFD700] selection:text-black">
      {/* Toast Notification */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-8 right-8 z-50 bg-black border border-[#FFD700] text-[#FFD700] px-4 py-3 shadow-[0_0_30px_rgba(255,215,0,0.3)] flex items-center gap-2 font-montserrat text-xs tracking-wider uppercase font-bold"
          >
            <Check className="w-4 h-4 text-[#FFD700]" />
            <span>Studio Dispatch Email Copied</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          HERO SECTION (PRESERVED AS REQUESTED)
          - Background video /hero.mp4 with fallbacks & overlays
          - Fluid Bebas Neue headline: STORIES BEYOND IMAGINATION
          - Subheadline: Creating cinematic experiences that inspire generations.
          - CTA: EXPLORE PROJECTS
          - Animated SCROLL indicator
         ========================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onClick={handleHeroClick}
        onTouchEnd={handleHeroTouchEnd}
        className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden cursor-default"
      >
        {/* Background Video & Fallback Canvas */}
        <motion.div
          style={{ y: prefersReduced ? 0 : heroParallax }}
          className="absolute inset-0 z-0 bg-black overflow-hidden pointer-events-none"
        >
          {/* Hero Video Background Player */}
          <HeroVideoBackground
            selectedIndex={selectedVideoIndex}
            isPlaying={isPlaying}
            onPlayStateChange={setIsPlaying}
            prefersReducedMotion={prefersReduced}
          />

          {/* Overlay 1: Vertical dark vignette gradient per dossier specs */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 50%, rgba(9,9,9,1) 100%)',
            }}
          />

          {/* Overlay 2: Stardust particle / film-grain layer */}
          <div className="absolute inset-0 film-grain opacity-40 mix-blend-overlay" />
          
          {/* Subtle Crimson & Amber ambient lights */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#E50914]/15 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-[140px]" />
        </motion.div>

        {/* Top spacer */}
        <div className="relative z-10 pt-12 sm:pt-20" />

        {/* Hero Center Text Stage: Pure Opacity Fade Auto-Hiding Content Group */}
        <motion.div
          initial={false}
          animate={{
            opacity: isContentVisible ? 1 : 0,
          }}
          transition={{
            duration: prefersReduced ? 0.05 : 0.6,
            ease: 'easeInOut',
          }}
          aria-hidden={!isContentVisible}
          className={`relative z-10 max-w-6xl mx-auto text-center px-4 space-y-6 transition-[pointer-events] ${
            isContentVisible ? 'pointer-events-auto' : 'pointer-events-none select-none'
          }`}
        >
          {/* Studio Tag & Est Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#FFD700]/40 bg-black/60 backdrop-blur-md mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
            <span className="text-[11px] font-montserrat tracking-[0.3em] uppercase text-[#FFD700] font-semibold">
              MT PRODUCTION • EST. 2024
            </span>
          </div>

          {/* Main Headline: STORIES BEYOND IMAGINATION with fluid clamp & stroke style */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bebas tracking-wide uppercase leading-none select-none">
            <span className="block text-stroke-white opacity-90 hover:opacity-100 transition-opacity">
              STORIES
            </span>
            <span className="block text-white text-glow-gold">
              BEYOND IMAGINATION
            </span>
          </h1>

          {/* Restrained Gold Accent Divider */}
          <div className="w-20 h-[1.5px] bg-[#FFD700] mx-auto shadow-[0_0_12px_rgba(255,215,0,0.6)]" />

          {/* Subheadline */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg font-montserrat tracking-[0.25em] text-[#AAAAAA] uppercase font-medium">
            Creating cinematic experiences that inspire generations.
          </p>

          {/* Action CTAs */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={scrollToProjects}
              tabIndex={isContentVisible ? 0 : -1}
              className="w-full sm:w-auto px-8 py-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-[0.25em] uppercase hover-lift active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(255,215,0,0.35)] flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>EXPLORE PROJECTS</span>
              <ArrowDown className="w-4 h-4 transform group-hover:translate-y-1 transition-transform" />
            </button>

            <Link
              to="/contact"
              tabIndex={isContentVisible ? 0 : -1}
              className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-[#FFD700] bg-black/40 backdrop-blur-sm text-white hover:text-[#FFD700] font-montserrat font-semibold text-xs tracking-[0.25em] uppercase hover-lift active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>STUDIO INQUIRIES</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Bottom spacer to maintain balanced vertical positioning */}
        <div className="relative z-10 pb-8 sm:pb-12" />

        {/* Manual Video Navigation (Left/Right Arrows), Slot Manager, and Play/Pause Controls */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          data-hero-controls="true"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-30 flex items-center gap-1.5 sm:gap-2"
        >
          {/* Previous Video Arrow Button (Left) */}
          <button
            onClick={handlePrevVideo}
            type="button"
            aria-label="Previous background video"
            title="Previous video"
            className="group flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 hover:border-[#FFD700] text-[#FFD700] transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.6)] cursor-pointer hover:shadow-[0_0_20px_rgba(255,215,0,0.25)] active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 text-[#FFD700] transition-transform group-hover:-translate-x-0.5" />
          </button>

          {/* Next Video Arrow Button (Right) */}
          <button
            onClick={handleNextVideo}
            type="button"
            aria-label="Next background video"
            title="Next video"
            className="group flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 hover:border-[#FFD700] text-[#FFD700] transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.6)] cursor-pointer hover:shadow-[0_0_20px_rgba(255,215,0,0.25)] active:scale-95"
          >
            <ChevronRight className="w-4 h-4 text-[#FFD700] transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* Existing Play/Pause Video Toggle Button */}
          <button
            onClick={togglePlayPause}
            type="button"
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            title={isPlaying ? 'Pause video' : 'Play video'}
            className="group flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/20 hover:border-[#FFD700] text-[#FFD700] transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.6)] cursor-pointer hover:shadow-[0_0_20px_rgba(255,215,0,0.25)] active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
            ) : (
              <Play className="w-4 h-4 fill-current translate-x-0.5 transition-transform group-hover:scale-110" />
            )}
          </button>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 2 (REDESIGNED): CINEMATIC PROLOGUE & STUDIO TELEMETRY
         ========================================================================= */}
      <section className="relative py-24 sm:py-32 border-t border-white/10 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Editorial Studio Narrative & Interactive Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#E50914]/50 bg-black/60 text-[#E50914] text-xs font-mono tracking-widest uppercase">
                    <span className="w-2 h-2 bg-[#E50914] rounded-full animate-ping" />
                    <span>PRODUCTION HOUSE PROLOGUE</span>
                  </div>
                  <span className="px-2.5 py-1 border border-[#FFD700]/40 text-[#FFD700] text-[11px] font-mono">
                    EST. 2024
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bebas tracking-wide text-white leading-none">
                  CRAFTING <span className="text-[#E50914]">CINEMA</span> BEYOND BOUNDARIES
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <blockquote className="border-l-2 border-[#FFD700] pl-5 py-1 text-base sm:text-xl font-montserrat text-zinc-200 font-medium leading-relaxed italic bg-white/2">
                  "{PHILOSOPHY.leadStatement}"
                </blockquote>
              </Reveal>

              {/* Interactive Studio Pillar Tabs */}
              <Reveal delay={0.2}>
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                    <button
                      onClick={() => setActivePhilosophyTab('VISION')}
                      className={`text-xs font-montserrat tracking-widest uppercase font-semibold transition-colors cursor-pointer pb-2 relative ${
                        activePhilosophyTab === 'VISION' ? 'text-[#FFD700]' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <span>01 // VISION & SOUL</span>
                      {activePhilosophyTab === 'VISION' && (
                        <motion.div layoutId="phil-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFD700]" />
                      )}
                    </button>

                    <button
                      onClick={() => setActivePhilosophyTab('TECH')}
                      className={`text-xs font-montserrat tracking-widest uppercase font-semibold transition-colors cursor-pointer pb-2 relative ml-4 ${
                        activePhilosophyTab === 'TECH' ? 'text-[#FFD700]' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <span>02 // OPTICAL ETHOS</span>
                      {activePhilosophyTab === 'TECH' && (
                        <motion.div layoutId="phil-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFD700]" />
                      )}
                    </button>

                    <button
                      onClick={() => setActivePhilosophyTab('DISTRIBUTION')}
                      className={`text-xs font-montserrat tracking-widest uppercase font-semibold transition-colors cursor-pointer pb-2 relative ml-4 ${
                        activePhilosophyTab === 'DISTRIBUTION' ? 'text-[#FFD700]' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <span>03 // THEATRICAL PIPELINE</span>
                      {activePhilosophyTab === 'DISTRIBUTION' && (
                        <motion.div layoutId="phil-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFD700]" />
                      )}
                    </button>
                  </div>

                  <div className="text-sm text-zinc-300 font-poppins leading-relaxed bg-[#141414] p-5 border border-white/5">
                    {activePhilosophyTab === 'VISION' && (
                      <p>{PHILOSOPHY.coreNarrative}</p>
                    )}
                    {activePhilosophyTab === 'TECH' && (
                      <p>
                        Every frame is captured on state-of-the-art camera systems ({GEAR_AND_WORKFLOW.cameraSystems}) paired with legendary cinema glass ({GEAR_AND_WORKFLOW.opticsAndGlass}), finished natively in an ACES color-managed pipeline for maximum dynamic range and theatrical brilliance.
                      </p>
                    )}
                    {activePhilosophyTab === 'DISTRIBUTION' && (
                      <p>
                        From initial concept architecture to final 4K DCP theatrical mastering and multi-channel surround sound, MT Production delivers projects calibrated for festival premieres, global theatrical releases, and modern 4K streaming platforms.
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-xs font-montserrat font-bold tracking-[0.25em] text-[#FFD700] hover:text-yellow-300 transition-colors uppercase group hover-lift"
                  >
                    <span>READ FULL STUDIO DOSSIER & ARCHIVE</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Column: High-Impact Telemetry Counters & Active Slate Radar */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Reveal delay={0.06}>
                  <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 relative overflow-hidden group hover-lift transition-all shadow-lg">
                    <div className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider mb-1">
                      <AnimatedCounter value={3} suffix="+ Years" duration={1} />
                    </div>
                    <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold">
                      Production Experience
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 font-mono">
                      Continuous studio momentum
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 relative overflow-hidden group hover-lift transition-all shadow-lg">
                    <div className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider mb-1">
                      <AnimatedCounter value={15} suffix="+ Films" duration={1.2} />
                    </div>
                    <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold">
                      Completed Projects
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 font-mono">
                      Theatrical, independent & ads
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 relative overflow-hidden group hover-lift transition-all shadow-lg">
                    <div className="text-4xl sm:text-5xl font-bebas text-[#FFD700] tracking-wider mb-1">
                      <AnimatedCounter value={150} suffix="+ Brands" duration={1.4} />
                    </div>
                    <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold">
                      Happy Clients
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 font-mono">
                      Corporate & agency network
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.24}>
                  <div className="p-6 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 relative overflow-hidden group hover-lift transition-all shadow-lg">
                    <div className="text-4xl sm:text-5xl font-bebas text-zinc-300 tracking-wider mb-1">
                      <AnimatedCounter value={0} suffix=" Won" duration={0.8} />
                    </div>
                    <div className="text-xs font-montserrat tracking-widest uppercase text-white font-semibold">
                      Festival Awards
                    </div>
                    <div className="text-[11px] text-[#FFD700] mt-1 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-pulse" />
                      In active festival cycle
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Real-time Studio Production Radar Box */}
              <Reveal delay={0.3}>
                <div className="p-5 bg-black/80 border border-white/15 text-xs font-mono space-y-2.5">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="flex items-center gap-2 text-white font-bold">
                      <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>LIVE STUDIO RADAR:</span>
                    </span>
                    <span className="text-emerald-400 font-bold">ON SET // 24 FPS</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-300 pt-1 border-t border-white/10">
                    <span>ACTIVE PRODUCTION SLATE:</span>
                    <span className="text-[#FFD700] font-bold">WARRIORS • SHARP DART</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>FORMAT: ARRI ALEXA MINI LF</span>
                    <span>COLOR: ACES 2065-1</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 (REDESIGNED): PRODUCTION SLATE / FEATURE RELEASES
         ========================================================================= */}
      <section id="projects-slate" className="relative py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header & Filter Controls */}
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FFD700] rounded-full animate-ping" />
                  <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-semibold">
                    THEATRICAL & ACTIVE RELEASES
                  </span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
                  SELECTED <span className="text-[#FFD700]">PROJECTS</span>
                </h2>
                <p className="text-xs sm:text-sm font-poppins text-zinc-400 max-w-xl">
                  Each film produced by MT Production is forged with uncompromising cinematic grammar, raw emotional stakes, and large-format visual spectacle.
                </p>
              </div>

              {/* Filter Tabs & Link */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center bg-[#141414] p-1 border border-white/10">
                  <button
                    onClick={() => setProjectFilter('ALL')}
                    className={`px-3 py-1.5 text-xs font-montserrat tracking-wider uppercase font-semibold cursor-pointer transition-all ${
                      projectFilter === 'ALL'
                        ? 'bg-[#FFD700] text-black font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    ALL SLATE (4)
                  </button>
                  <button
                    onClick={() => setProjectFilter('FEATURE')}
                    className={`px-3 py-1.5 text-xs font-montserrat tracking-wider uppercase font-semibold cursor-pointer transition-all ${
                      projectFilter === 'FEATURE'
                        ? 'bg-[#FFD700] text-black font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    FEATURES (2)
                  </button>
                  <button
                    onClick={() => setProjectFilter('SHORT')}
                    className={`px-3 py-1.5 text-xs font-montserrat tracking-wider uppercase font-semibold cursor-pointer transition-all ${
                      projectFilter === 'SHORT'
                        ? 'bg-[#FFD700] text-black font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    SHORTS & ADS (2)
                  </button>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/20 text-xs font-montserrat tracking-widest uppercase text-zinc-300 font-bold hover-lift transition-all"
                >
                  <span>FULL ARCHIVE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Filtered Projects Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Theatrical Spec Ribbon below Projects */}
          <Reveal delay={0.2}>
            <div className="p-4 bg-[#141414] border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-2 text-zinc-300">
                <Clapperboard className="w-4 h-4 text-[#FFD700]" />
                <span>4 DOCUMENTED RELEASES • 100% 4K DCP THEATRICAL MASTERED</span>
              </span>
              <span className="text-[#FFD700] font-semibold">
                ANAMORPHIC 2.39:1 • DOLBY ATMOS 7.1 READY
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 (REDESIGNED): STUDIO CAPABILITIES & HARDWARE ECOSYSTEM
         ========================================================================= */}
      <section className="relative py-24 sm:py-32 bg-[#0c0c0c] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
              <div className="max-w-3xl space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#E50914] rounded-full" />
                  <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-semibold">
                    END-TO-END CAPABILITIES
                  </span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
                  STUDIO <span className="text-[#E50914]">SERVICES</span>
                </h2>
                <p className="text-xs sm:text-sm font-poppins text-zinc-400">
                  Full-lifecycle cinematic infrastructure spanning conceptual development, principal photography, VFX compositing, and theatrical finishing.
                </p>
              </div>

              {/* Quick Discipline Filter */}
              <div className="flex items-center gap-2 bg-[#141414] p-1 border border-white/10 text-xs font-montserrat uppercase font-semibold">
                <button
                  onClick={() => setServiceFilter('ALL')}
                  className={`px-3 py-1.5 cursor-pointer transition-all ${
                    serviceFilter === 'ALL' ? 'bg-[#E50914] text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  ALL (6)
                </button>
                <button
                  onClick={() => setServiceFilter('PRODUCTION')}
                  className={`px-3 py-1.5 cursor-pointer transition-all ${
                    serviceFilter === 'PRODUCTION' ? 'bg-[#E50914] text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  PRODUCTION
                </button>
                <button
                  onClick={() => setServiceFilter('POST')}
                  className={`px-3 py-1.5 cursor-pointer transition-all ${
                    serviceFilter === 'POST' ? 'bg-[#E50914] text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  POST & SOUND
                </button>
              </div>
            </div>
          </Reveal>

          {/* Services 6-Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((srv, index) => (
              <Reveal key={srv.id} delay={index * 0.05}>
                <div className="p-7 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 hover-lift transition-all duration-300 flex flex-col justify-between group h-full relative overflow-hidden shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#FFD700] font-bold tracking-widest">
                        SERVICE // {srv.number}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase px-2 py-0.5 border border-white/10 group-hover:text-white transition-colors">
                        4K MASTERING
                      </span>
                    </div>

                    <h3 className="text-3xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors leading-tight">
                      {srv.title}
                    </h3>

                    <p className="text-xs text-zinc-400 font-poppins leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6 space-y-4">
                    <div>
                      <div className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 font-bold mb-2">
                        TECHNICAL HIGHLIGHTS:
                      </div>
                      <ul className="text-xs text-zinc-300 space-y-1.5 font-poppins">
                        {srv.technicalHighlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#FFD700] rounded-full shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <a
                        href={`mailto:${STUDIO_INFO.primaryEmail}?subject=Service%20Inquiry%20-%20${encodeURIComponent(srv.title)}&body=Hello%20MT%20Production%2C%0A%0AI%20would%20like%20to%20inquire%20about%20engaging%20your%20services%20for%20${encodeURIComponent(srv.title)}...`}
                        className="text-xs font-montserrat tracking-widest uppercase font-bold text-[#FFD700] hover:underline flex items-center gap-1"
                      >
                        <span>INQUIRE SCOPE</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[10px] font-mono text-zinc-600">DELIVERABLES INCLUDED</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Integrated Studio Hardware Ribbon */}
          <Reveal delay={0.15}>
            <div className="p-6 bg-black border border-white/15 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-montserrat tracking-widest uppercase font-bold text-[#FFD700] flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#FFD700]" />
                  <span>STUDIO GEAR INVENTORY & FACILITY PIPELINE</span>
                </span>
                <Link
                  to="/services"
                  className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  <span>FULL HARDWARE MATRIX</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs font-mono text-zinc-300">
                <div className="bg-[#141414] p-3 border border-white/5">
                  <span className="text-zinc-500 block text-[10px] uppercase">CAMERA SYSTEMS</span>
                  <span className="text-white font-semibold">{GEAR_AND_WORKFLOW.cameraSystems}</span>
                </div>
                <div className="bg-[#141414] p-3 border border-white/5">
                  <span className="text-zinc-500 block text-[10px] uppercase">GLASS & OPTICS</span>
                  <span className="text-white font-semibold">{GEAR_AND_WORKFLOW.opticsAndGlass}</span>
                </div>
                <div className="bg-[#141414] p-3 border border-white/5">
                  <span className="text-zinc-500 block text-[10px] uppercase">POST & FINISHING</span>
                  <span className="text-white font-semibold">{GEAR_AND_WORKFLOW.editorialAndSound}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 (REDESIGNED): THE SYNDICATE TALENT PREVIEW
         ========================================================================= */}
      <section className="relative py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FFD700] rounded-full animate-ping" />
                  <span className="text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-semibold">
                    THE CREATIVE COLLECTIVE
                  </span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
                  THE <span className="text-[#FFD700]">SYNDICATE</span>
                </h2>
                <p className="text-xs sm:text-sm font-poppins text-zinc-400 max-w-xl">
                  "A collective of visionaries, architects, and storytellers. No faces, just the raw creative force driving MT Production forward."
                </p>
              </div>

              <Link
                to="/team"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black text-xs font-montserrat tracking-widest uppercase font-bold hover-lift transition-colors shadow-[0_0_20px_rgba(255,215,0,0.25)]"
              >
                <span>OPEN COMPLETE SYNDICATE ARCHIVE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* 5 Operatives Interactive Cards Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {OPERATIVES.map((op, index) => (
              <Reveal key={op.id} delay={index * 0.05}>
                <div
                  onClick={() => setSelectedOperative(op)}
                  className="bg-[#141414] border border-white/10 hover:border-[#FFD700] p-5 cursor-pointer transition-all duration-300 group flex flex-col justify-between h-[360px] hover-lift active:scale-98 relative overflow-hidden shadow-xl"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setSelectedOperative(op);
                  }}
                  aria-label={`Inspect operative dossier for ${op.name}`}
                >
                  {/* Subtle portrait background with high-contrast grayscale grading */}
                  <div className="absolute inset-0 z-0 overflow-hidden bg-black">
                    <img
                      src={op.portrait}
                      alt={op.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top filter grayscale contrast-125 opacity-30 group-hover:scale-105 group-hover:opacity-20 transition-all duration-700"
                    />
                    <div className="absolute inset-0 film-grain opacity-30 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/40 pointer-events-none" />
                  </div>

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>{op.codeNumber.replace('OPERATIVE ', 'OP ')}</span>
                      <span
                        className="text-[9px] font-mono font-bold px-1.5 py-0.5 border border-white/10 uppercase"
                        style={{ color: op.statusColor }}
                      >
                        ● {op.status}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono text-[#FFD700] tracking-wider font-semibold">
                      "{op.codename}"
                    </div>

                    <h3 className="text-3xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors leading-none">
                      {op.name}
                    </h3>

                    <p className="text-[11px] font-montserrat text-zinc-300 uppercase tracking-wider line-clamp-1 font-semibold">
                      {op.designation}
                    </p>
                  </div>

                  <div className="relative z-10 space-y-3 pt-4 border-t border-white/10">
                    <p className="text-[11px] text-zinc-400 font-poppins line-clamp-2">
                      {op.bio}
                    </p>

                    <div className="flex items-center justify-between text-xs font-montserrat tracking-widest text-[#FFD700] font-bold">
                      <span>INSPECT FILE</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 (REDESIGNED): DIRECT PRODUCTION TRANSMISSION TERMINAL
         ========================================================================= */}
      <section className="relative py-24 bg-gradient-to-b from-black via-[#111111] to-[#090909] border-t-2 border-[#FFD700]/50">
        <Reveal>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 bg-black border border-white/15 relative overflow-hidden shadow-[0_0_50px_rgba(255,215,0,0.12)]">
              <div className="space-y-4 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFD700] text-black text-xs font-mono font-bold tracking-widest uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>CONFIDENTIAL DIRECT PRODUCTION TRANSMISSION</span>
                </div>

                <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white leading-none">
                  COMMISSION MT PRODUCTION <span className="text-[#E50914]">FOR YOUR VISION</span>
                </h2>

                <p className="text-xs sm:text-sm text-zinc-300 font-poppins leading-relaxed">
                  Whether developing a feature film script, booking lead directorial attachment, or commissioning complete post-production mastering, all inquiries connect directly to Sonu and our executive team.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                  <a
                    href={`mailto:${STUDIO_INFO.primaryEmail}?subject=MT%20Production%20Commission%20Inquiry&body=Hello%20Sonu%20and%20the%20MT%20Production%20Executive%20Team%2C%0A%0AI%20am%20inquiring%20about%20a%20production%20collaboration%20regarding...`}
                    className="flex-1 sm:flex-none px-8 py-3.5 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all text-center"
                  >
                    DISPATCH TO WARRIORSONU2@GMAIL.COM
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="px-5 py-3.5 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY EMAIL</span>
                  </button>

                  <Link
                    to="/contact"
                    className="px-5 py-3.5 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all text-center"
                  >
                    ONLINE INQUIRY FORM
                  </Link>
                </div>

                <div className="text-right text-xs font-mono text-zinc-500 hidden lg:block">
                  <span>RESPONSE WINDOW: &lt; 24 HOURS</span>
                  <span className="block text-zinc-400">JAIPUR HQ • GLOBAL PRODUCTION SLATE</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Operative Modal for home page previews */}
      <OperativeModal
        operative={selectedOperative}
        onClose={() => setSelectedOperative(null)}
        onNavigate={(dir) => {
          if (!selectedOperative) return;
          const curr = OPERATIVES.findIndex((o) => o.id === selectedOperative.id);
          const next = dir === 'next' ? (curr + 1) % OPERATIVES.length : (curr - 1 + OPERATIVES.length) % OPERATIVES.length;
          setSelectedOperative(OPERATIVES[next]);
        }}
        currentIndex={selectedOperative ? OPERATIVES.findIndex((o) => o.id === selectedOperative.id) : 0}
        totalCount={OPERATIVES.length}
      />
    </div>
  );
};

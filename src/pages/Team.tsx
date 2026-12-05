import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  ChevronRight,
  Maximize2,
  Search,
  X,
  LayoutGrid,
  FileText,
  SlidersHorizontal,
  Film,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { OPERATIVES, Operative, STUDIO_INFO } from '../data/studioData';
import { OperativeModal } from '../components/OperativeModal';
import { Reveal, MOTION_TOKENS } from '../components/MotionSystem';

export const Team: React.FC = () => {
  const [selectedOperativeId, setSelectedOperativeId] = useState<string>(OPERATIVES[0].id);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'spotlight'>('grid');
  const [modalOperative, setModalOperative] = useState<Operative | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Active operative highlighted in spotlight mode
  const activeOperative =
    OPERATIVES.find((op) => op.id === selectedOperativeId) || OPERATIVES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${STUDIO_INFO.primaryEmail}`;
    }
  };

  // Cycle next / prev in modal
  const handleModalNavigate = (direction: 'prev' | 'next') => {
    if (!modalOperative) return;
    const currentIndex = OPERATIVES.findIndex((op) => op.id === modalOperative.id);
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % OPERATIVES.length
        : (currentIndex - 1 + OPERATIVES.length) % OPERATIVES.length;
    setModalOperative(OPERATIVES[nextIndex]);
    setSelectedOperativeId(OPERATIVES[nextIndex].id);
  };

  const departments = ['ALL', 'Leadership', 'Direction', 'Writing', 'Performance', 'Production'];

  // Filtered operatives based on department and search query
  const filteredOperatives = useMemo(() => {
    return OPERATIVES.filter((op) => {
      const matchesDept =
        selectedDepartment === 'ALL' ||
        op.department.toLowerCase() === selectedDepartment.toLowerCase();

      if (!matchesDept) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase().trim();
      const nameMatch = op.name.toLowerCase().includes(query);
      const codenameMatch = op.codename.toLowerCase().includes(query);
      const designationMatch = op.designation.toLowerCase().includes(query);
      const departmentMatch = op.department.toLowerCase().includes(query);
      const skillsMatch = op.skills.some((s) => s.toLowerCase().includes(query));
      const creditsMatch = op.credits.some((c) => c.toLowerCase().includes(query));

      return (
        nameMatch ||
        codenameMatch ||
        designationMatch ||
        departmentMatch ||
        skillsMatch ||
        creditsMatch
      );
    });
  }, [selectedDepartment, searchQuery]);

  // Collaborative on-set pipeline steps
  const pipelineSteps = [
    {
      step: '01',
      phase: 'Narrative Architecture',
      operativeId: 'shivansh',
      name: 'Shivansh',
      codename: 'SHIVA',
      department: 'Writing',
      desc: 'Screenplay drafting, dialogue refinement, and immersive world-building.',
    },
    {
      step: '02',
      phase: 'Executive Vision',
      operativeId: 'sonu',
      name: 'Sonu',
      codename: 'MT',
      department: 'Leadership',
      desc: 'Creative direction, project packaging, and financial studio stewardship.',
    },
    {
      step: '03',
      phase: 'Directorial Staging',
      operativeId: 'rohan',
      name: 'Rohan',
      codename: 'RONNY',
      department: 'Direction',
      desc: 'Framing, shot composition, actor guidance, and visual rhythm.',
    },
    {
      step: '04',
      phase: 'Lead Performance',
      operativeId: 'sneha',
      name: 'Sneha',
      codename: 'DARK QUEEN',
      department: 'Performance',
      desc: 'Method character immersion, dramatic tension, and screen presence.',
    },
    {
      step: '05',
      phase: 'Post Mastering',
      operativeId: 'priya',
      name: 'Priya',
      codename: 'PIHU',
      department: 'Production',
      desc: 'Workflow coordination, color grading, sound design, and delivery.',
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#080808] text-white min-h-screen relative overflow-hidden selection:bg-[#FFD700] selection:text-black">
      {/* Background Architectural Accent Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Subtle Warm Glow */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FFD700]/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Toast Notification */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-8 right-8 z-50 bg-[#111111] border border-[#FFD700] text-[#FFD700] px-4 py-3 shadow-[0_0_30px_rgba(255,215,0,0.25)] flex items-center gap-2 font-montserrat text-xs tracking-wider uppercase font-semibold"
          >
            <Check className="w-4 h-4 text-[#FFD700]" />
            <span>Studio Email Copied to Clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* =========================================================================
            1. HERO EDITORIAL HEADER
           ========================================================================= */}
        <section className="text-center pt-4 sm:pt-6 max-w-4xl mx-auto space-y-4">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 tracking-[0.25em] uppercase">
              <span className="text-[#FFD700]">MT PRODUCTION</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>CREATIVE COLLECTIVE</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>EST. {STUDIO_INFO.foundingYear}</span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bebas tracking-wide text-white leading-none">
              THE CREATIVE <span className="text-[#FFD700]">TEAM</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-montserrat text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed font-light max-w-2xl mx-auto">
              The directors, screenwriters, performers, and production supervisors driving MT Production's cinematic slate forward.
            </p>
          </Reveal>

          {/* Quick Stats Ribbon */}
          <Reveal delay={0.16}>
            <div className="pt-2 flex items-center justify-center gap-6 sm:gap-12 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bebas text-[#FFD700] tabular-nums">05</span>
                <span className="text-[11px] tracking-wider uppercase text-zinc-400">Key Creators</span>
              </div>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bebas text-[#FFD700] tabular-nums">05</span>
                <span className="text-[11px] tracking-wider uppercase text-zinc-400">Disciplines</span>
              </div>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bebas text-[#FFD700] tabular-nums">{STUDIO_INFO.completedProjects}</span>
                <span className="text-[11px] tracking-wider uppercase text-zinc-400">Projects</span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* =========================================================================
            2. MINIMALIST CONTROLS BAR: FILTERS, SEARCH & VIEW TOGGLE
           ========================================================================= */}
        <section className="border-y border-white/10 py-4 space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Department Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-1">
              {departments.map((dept) => {
                const isActive = selectedDepartment === dept;
                return (
                  <button
                    key={dept}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-3 py-1.5 text-xs font-montserrat tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#FFD700] text-black font-semibold'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {dept === 'ALL' ? 'All Members' : dept}
                  </button>
                );
              })}
            </div>

            {/* Right Group: Search Box + View Switcher */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              {/* Minimalist Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by name, skill, credit..."
                  className="w-full bg-[#111111] border border-white/10 pl-8 pr-8 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#FFD700] font-montserrat transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                    aria-label="Clear search query"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* View Mode Toggle: Grid vs Spotlight */}
              <div className="flex items-center gap-1 bg-[#111111] border border-white/10 p-0.5 shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono uppercase transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white/15 text-[#FFD700] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Switch to Roster Grid view"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  onClick={() => setViewMode('spotlight')}
                  className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono uppercase transition-colors cursor-pointer ${
                    viewMode === 'spotlight'
                      ? 'bg-white/15 text-[#FFD700] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Switch to Spotlight Dossier view"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Spotlight</span>
                </button>
              </div>
            </div>
          </div>

          {/* Result Count and Active Filters Notice */}
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-1">
            <div className="flex items-center gap-2">
              <span>SHOWING</span>
              <span className="text-[#FFD700] font-bold tabular-nums">
                {filteredOperatives.length}
              </span>
              <span>OF {OPERATIVES.length} CREATORS</span>
              {searchQuery && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>MATCHING "{searchQuery}"</span>
                </>
              )}
            </div>
            {(selectedDepartment !== 'ALL' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedDepartment('ALL');
                  setSearchQuery('');
                }}
                className="text-xs text-[#FFD700] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </section>

        {/* =========================================================================
            3. VIEW MODE A: REFINED ROSTER GRID (DEFAULT MINIMAL CARDS)
           ========================================================================= */}
        {viewMode === 'grid' && (
          <section>
            {filteredOperatives.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredOperatives.map((op, idx) => (
                  <motion.div
                    key={op.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.05 }}
                    className="bg-[#0e0e0e] border border-white/10 hover:border-[#FFD700]/50 transition-all duration-300 flex flex-col justify-between group overflow-hidden shadow-lg"
                  >
                    <div>
                      {/* Portrait Frame with Clean Aspect Ratio */}
                      <div
                        onClick={() => setModalOperative(op)}
                        className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-950 cursor-pointer"
                      >
                        <img
                          src={op.portrait}
                          alt={op.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                        />

                        {/* Measured Scrim */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />

                        {/* Top Metadata Strip */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                          <span className="px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-white/10 text-[#FFD700] text-[11px] font-semibold">
                            {op.codeNumber}
                          </span>
                          <span className="px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-white/10 text-zinc-300 text-[10px] uppercase">
                            {op.status}
                          </span>
                        </div>

                        {/* Bottom Overlay Info on Portrait */}
                        <div className="absolute bottom-4 left-4 right-4 space-y-1">
                          <div className="text-[11px] font-mono tracking-widest text-[#FFD700] uppercase font-semibold">
                            {op.department} DIVISION
                          </div>
                          <h3 className="text-3xl sm:text-4xl font-bebas text-white tracking-wide group-hover:text-[#FFD700] transition-colors leading-none">
                            {op.name}
                            <span className="text-zinc-400 font-montserrat text-sm font-light ml-2 tracking-normal">
                              "{op.codename}"
                            </span>
                          </h3>
                          <p className="text-xs font-montserrat text-zinc-300 font-medium">
                            {op.designation}
                          </p>
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="p-5 sm:p-6 space-y-4">
                        {/* Brief Bio Summary */}
                        <p className="text-xs font-poppins text-zinc-400 line-clamp-3 leading-relaxed">
                          {op.bio}
                        </p>

                        {/* Specialization Tags */}
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                            Key Disciplines
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {op.skills.map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-2 py-0.5 bg-white/5 border border-white/10 text-[11px] font-montserrat text-zinc-300 uppercase"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Notable Credit */}
                        {op.credits.length > 0 && (
                          <div className="text-xs font-mono text-zinc-400 pt-2 border-t border-white/5 flex items-center justify-between">
                            <span className="text-zinc-500">Attachment:</span>
                            <span className="text-white truncate max-w-[200px]">
                              {op.credits[0]}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="p-5 pt-0 mt-2 border-t border-white/10 flex items-center gap-2">
                      <button
                        onClick={() => setModalOperative(op)}
                        className="flex-1 py-2.5 px-3 bg-[#FFD700] hover:bg-yellow-400 text-black text-xs font-montserrat font-semibold uppercase tracking-wider transition-colors cursor-pointer text-center inline-flex items-center justify-center gap-1.5"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>View Profile</span>
                      </button>

                      <a
                        href={`mailto:${STUDIO_INFO.primaryEmail}?subject=${encodeURIComponent(
                          `Inquiry regarding ${op.name} (${op.designation})`
                        )}&body=${encodeURIComponent(
                          `Hello MT Production Team,\n\nI would like to discuss working with ${op.name} (${op.designation}) on...\n`
                        )}`}
                        className="p-2.5 border border-white/20 hover:border-[#FFD700] text-zinc-300 hover:text-[#FFD700] transition-colors cursor-pointer"
                        title={`Send direct inquiry to ${op.name}`}
                        aria-label={`Send direct inquiry to ${op.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center border border-white/10 bg-[#0e0e0e] space-y-3">
                <p className="text-base font-montserrat text-zinc-300">
                  No creators found matching your current filter.
                </p>
                <button
                  onClick={() => {
                    setSelectedDepartment('ALL');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 bg-[#FFD700] text-black text-xs font-montserrat font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </section>
        )}

        {/* =========================================================================
            3. VIEW MODE B: SPOTLIGHT DOSSIER (ACTIVE SHOWCASE + SELECTOR STRIP)
           ========================================================================= */}
        {viewMode === 'spotlight' && (
          <section className="space-y-8">
            {/* Horizontal Quick-Select Operative Carousel / Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {OPERATIVES.map((op, idx) => {
                const isActive = op.id === activeOperative.id;

                return (
                  <button
                    key={op.id}
                    onClick={() => setSelectedOperativeId(op.id)}
                    className={`relative p-3 text-left border transition-all duration-200 cursor-pointer group flex flex-col justify-between ${
                      isActive
                        ? 'border-[#FFD700] bg-[#141414] shadow-[0_4px_24px_rgba(255,215,0,0.15)]'
                        : 'border-white/10 bg-[#0d0d0d] hover:border-white/30 hover:bg-[#121212]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className={isActive ? 'text-[#FFD700] font-bold' : 'text-zinc-500'}>
                        0{idx + 1}
                      </span>
                      <span className="text-[10px] text-zinc-500 uppercase">{op.department}</span>
                    </div>

                    <div className="aspect-[4/3] w-full overflow-hidden bg-black mb-2 border border-white/5 relative">
                      <img
                        src={op.portrait}
                        alt={op.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${
                          isActive
                            ? 'filter contrast-105'
                            : 'filter grayscale contrast-125 opacity-70 group-hover:opacity-100'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-1.5 left-1.5 text-[10px] font-mono text-zinc-400 uppercase">
                        {op.status}
                      </div>
                    </div>

                    <div>
                      <h3
                        className={`text-xl font-bebas tracking-wide transition-colors ${
                          isActive ? 'text-[#FFD700]' : 'text-white'
                        }`}
                      >
                        {op.name}
                      </h3>
                      <p className="text-[11px] font-montserrat text-zinc-400 truncate">
                        {op.designation}
                      </p>
                    </div>

                    {/* Active Bottom Hairline Indicator */}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFD700]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Focused Operative Spotlight Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOperative.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
                className="bg-[#0e0e0e] border border-white/15 p-6 sm:p-8 lg:p-10 shadow-[0_10px_50px_rgba(0,0,0,0.8)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Column: Portrait */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="relative aspect-[3/4] w-full border border-white/15 overflow-hidden bg-zinc-950 group shadow-2xl">
                      <img
                        src={activeOperative.portrait}
                        alt={activeOperative.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top filter grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                      {/* Top Status & Code Number */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                        <span className="px-2.5 py-1 bg-black/80 backdrop-blur-md border border-white/15 text-[#FFD700] tracking-widest text-[10px]">
                          {activeOperative.codeNumber}
                        </span>
                        <span className="px-2.5 py-1 bg-black/80 backdrop-blur-md border border-white/15 text-zinc-300 tracking-widest text-[10px] uppercase">
                          STATUS · {activeOperative.status}
                        </span>
                      </div>

                      {/* Bottom Name Lockup */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-xs font-mono tracking-widest text-[#FFD700] uppercase font-semibold mb-1">
                          {activeOperative.department} DIVISION
                        </div>
                        <div className="text-4xl font-bebas tracking-wider text-white">
                          {activeOperative.name}
                        </div>
                      </div>
                    </div>

                    {/* Operative Quote */}
                    {activeOperative.quote && (
                      <div className="p-4 bg-black/50 border border-white/10 text-xs font-montserrat text-zinc-300 italic leading-relaxed">
                        "{activeOperative.quote}"
                      </div>
                    )}
                  </div>

                  {/* Right Column: Detailed Dossier Specs */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Header: Name, Codename & Designation */}
                    <div className="border-b border-white/10 pb-5">
                      <div className="text-xs font-mono text-[#FFD700] tracking-[0.25em] uppercase mb-1">
                        CREATIVE LEADERSHIP PROFILE
                      </div>
                      <h2 className="text-5xl sm:text-6xl font-bebas tracking-wide text-white leading-none">
                        {activeOperative.name}
                        <span className="text-zinc-500 font-montserrat text-xl sm:text-2xl font-light ml-3">
                          "{activeOperative.codename}"
                        </span>
                      </h2>
                      <div className="text-sm sm:text-base font-montserrat font-medium text-zinc-300 mt-2">
                        {activeOperative.designation}
                      </div>
                    </div>

                    {/* Profile Bio */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold block">
                        EXECUTIVE SUMMARY
                      </span>
                      <p className="font-poppins text-zinc-300 text-xs sm:text-sm leading-relaxed">
                        {activeOperative.bio}
                      </p>
                    </div>

                    {/* Core Disciplines & Skills */}
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold block">
                        CORE DISCIPLINES & EXPERTISE
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {activeOperative.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1.5 bg-black/60 border border-white/10 text-zinc-200 text-xs font-montserrat tracking-wider uppercase"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Film Attachments & Credits */}
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold block">
                        KEY FILM ATTACHMENTS & CREDITS
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                        {activeOperative.credits.map((credit, cIdx) => (
                          <div
                            key={cIdx}
                            className="p-2.5 bg-black/40 border border-white/10 text-zinc-300 flex items-center justify-between"
                          >
                            <span className="truncate">{credit}</span>
                            <span className="text-zinc-600 ml-2">0{cIdx + 1}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Toolset / Hardware */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase font-semibold block">
                        PRODUCTION ARSENAL & SUITE
                      </span>
                      <div className="text-xs font-mono text-[#FFD700] flex flex-wrap items-center gap-x-3 gap-y-1">
                        {activeOperative.tools.map((tool, tIdx) => (
                          <span key={tIdx} className="flex items-center gap-2">
                            <span>{tool}</span>
                            {tIdx < activeOperative.tools.length - 1 && (
                              <span aria-hidden="true" className="text-zinc-600">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Action Buttons */}
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setModalOperative(activeOperative)}
                        className="px-5 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black text-xs font-montserrat font-bold tracking-wider uppercase inline-flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,215,0,0.2)]"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>VIEW FULL PROFILE</span>
                      </button>

                      <a
                        href={`mailto:${STUDIO_INFO.primaryEmail}?subject=${encodeURIComponent(
                          `MT Production Collaboration - ${activeOperative.name} (${activeOperative.codename})`
                        )}&body=${encodeURIComponent(
                          `Hello MT Production Team,\n\nI am contacting your team regarding collaboration with ${activeOperative.name} (${activeOperative.designation}) for...\n`
                        )}`}
                        className="px-5 py-3 border border-white/20 hover:border-[#FFD700] text-white hover:text-[#FFD700] text-xs font-montserrat tracking-wider uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>ENGAGE TALENT</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        )}

        {/* =========================================================================
            4. PRODUCTION PIPELINE: 5-STAGE COLLABORATIVE ON-SET RELAY
           ========================================================================= */}
        <section className="pt-12 border-t border-white/10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#FFD700] tracking-[0.25em] uppercase mb-1">
                STUDIO WORKFLOW
              </div>
              <h2 className="text-3xl sm:text-5xl font-bebas text-white">
                THE 5-STAGE PRODUCTION PIPELINE
              </h2>
            </div>
            <p className="text-xs font-montserrat text-zinc-400 max-w-md">
              Every MT Production slate passes sequentially through these 5 specialized roles to ensure uncompromising cinematic fidelity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pipelineSteps.map((step) => {
              const isCurrent = step.operativeId === selectedOperativeId;
              return (
                <div
                  key={step.step}
                  onClick={() => {
                    setSelectedOperativeId(step.operativeId);
                    const matchedOp = OPERATIVES.find((op) => op.id === step.operativeId);
                    if (matchedOp) {
                      setModalOperative(matchedOp);
                    }
                  }}
                  className={`p-5 bg-[#0e0e0e] border transition-all duration-300 cursor-pointer group flex flex-col justify-between ${
                    isCurrent
                      ? 'border-[#FFD700] shadow-[0_4px_24px_rgba(255,215,0,0.15)] bg-[#141414]'
                      : 'border-white/10 hover:border-white/30 hover:bg-[#121212]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className={`font-bold tracking-widest ${isCurrent ? 'text-[#FFD700]' : 'text-zinc-500'}`}>
                        STAGE {step.step}
                      </span>
                      <span className="text-zinc-500 text-[10px] uppercase">{step.department}</span>
                    </div>

                    <h4 className="text-xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors">
                      {step.phase}
                    </h4>

                    <div className="text-xs font-mono text-[#FFD700]">
                      {step.name} · "{step.codename}"
                    </div>

                    <p className="text-xs text-zinc-400 font-poppins leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500 group-hover:text-white transition-colors">
                    <span>Inspect Profile</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FFD700] transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            5. COMMISSION THE TEAM CTA STRIP
           ========================================================================= */}
        <section className="p-8 sm:p-10 bg-[#0c0c0c] border border-white/15 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center lg:text-left">
            <div className="text-xs font-mono text-[#FFD700] tracking-[0.25em] uppercase">
              STUDIO ATTACHMENTS & PACKAGING
            </div>
            <h3 className="text-3xl sm:text-4xl font-bebas text-white">
              COMMISSION OUR CREATIVE TEAM
            </h3>
            <p className="text-xs font-poppins text-zinc-400 max-w-xl">
              Direct talent attachments, co-production partnerships, and narrative inquiries directly to our executive office at {STUDIO_INFO.primaryEmail}.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <button
              onClick={handleCopyEmail}
              className="px-5 py-3 border border-white/20 hover:border-white text-zinc-300 hover:text-white text-xs font-montserrat uppercase tracking-widest cursor-pointer flex items-center gap-2 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>COPY STUDIO EMAIL</span>
            </button>

            <Link
              to="/contact"
              className="px-6 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black text-xs font-montserrat font-bold uppercase tracking-widest flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(255,215,0,0.25)] hover-lift"
            >
              <span>DISPATCH INQUIRY</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Full Creative Profile Inspection Modal */}
      <OperativeModal
        operative={modalOperative}
        onClose={() => setModalOperative(null)}
        onNavigate={handleModalNavigate}
        currentIndex={
          modalOperative
            ? OPERATIVES.findIndex((op) => op.id === modalOperative.id)
            : 0
        }
        totalCount={OPERATIVES.length}
      />
    </div>
  );
};

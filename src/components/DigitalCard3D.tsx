import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { RotateCw, ShieldCheck, Sparkles, ExternalLink, Globe, Instagram, Mail } from 'lucide-react';
import { Member } from '../data/members';
import { getMemberProfileUrl, SITE_CONFIG } from '../config/siteConfig';

interface DigitalCard3DProps {
  member: Member;
  isFlipped?: boolean;
  onFlipToggle?: () => void;
  className?: string;
  showControls?: boolean;
}

export const DigitalCard3D: React.FC<DigitalCard3DProps> = ({
  member,
  isFlipped: controlledFlipped,
  onFlipToggle,
  className = '',
  showControls = true,
}) => {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped;

  const handleToggle = () => {
    if (onFlipToggle) {
      onFlipToggle();
    } else {
      setInternalFlipped((prev) => !prev);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  const profileUrl = getMemberProfileUrl(member.slug);

  return (
    <div className={`flex flex-col items-center w-full select-none ${className}`}>
      {/* 3D Perspective Stage */}
      <div
        className="w-full max-w-[520px] aspect-[1.586] relative cursor-pointer"
        style={{ perspective: '1400px' }}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`${member.name} digital identity card. Currently showing ${
          isFlipped ? 'back face' : 'front face'
        }. Press enter or space to flip.`}
      >
        {/* Flip Card Container */}
        <div
          className="w-full h-full relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* =========================================================================
              FRONT FACE
             ========================================================================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#161616] via-[#101010] to-[#090909] border border-[#FFD700]/40 p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg) translateZ(1px)',
            }}
          >
            {/* Subtle Metallic Corner Accents & Film Grain Lines */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FFD700]/10 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#E50914]/10 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40" />

            {/* Top Bar: Brand Wordmark + Chip/Security Badge */}
            <div className="relative z-10 flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-baseline">
                  <span className="font-bebas text-2xl sm:text-3xl tracking-widest text-white">MT</span>
                  <span className="font-bebas text-3xl sm:text-4xl text-[#E50914] leading-none">.</span>
                </div>
                <div className="flex flex-col ml-1">
                  <span className="font-montserrat text-[9px] sm:text-[10px] tracking-[0.25em] text-[#FFD700] uppercase font-bold">
                    PRODUCTION
                  </span>
                  <span className="text-[7px] sm:text-[8px] font-mono tracking-wider text-zinc-400 uppercase">
                    DIGITAL V-CARD
                  </span>
                </div>
              </div>

              {/* Digital Holographic Chip & Member Number */}
              <div className="flex items-center gap-2.5">
                <div className="text-right">
                  <span className="block text-[8px] sm:text-[9px] font-mono tracking-widest text-zinc-400">
                    ID //
                  </span>
                  <span className="block text-xs sm:text-sm font-mono tracking-widest text-[#FFD700] font-bold">
                    {member.memberId}
                  </span>
                </div>
                {/* Visual Smart Chip Representation */}
                <div className="w-8 h-6 sm:w-10 sm:h-7 rounded bg-gradient-to-tr from-amber-600/80 via-yellow-400/90 to-amber-700/80 p-0.5 shadow-inner border border-yellow-200/40 flex items-center justify-center">
                  <div className="w-full h-full border border-amber-900/50 rounded-[2px] flex items-center justify-center">
                    <div className="w-3 h-2 sm:w-4 sm:h-3 border-t border-b border-amber-900/40" />
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Section: Member Portrait + Core Identity Lockup */}
            <div className="relative z-10 flex items-center gap-4 sm:gap-6 my-auto">
              {/* Portrait Frame */}
              <div className="relative w-18 h-18 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-[#FFD700]/70 bg-zinc-950 shrink-0 shadow-[0_0_20px_rgba(255,215,0,0.15)]">
                {member.portrait ? (
                  <img
                    src={member.portrait}
                    alt={`${member.name} portrait`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter contrast-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-[#FFD700] font-bebas text-3xl">
                    {member.name.charAt(0)}
                  </div>
                )}
                {/* Viewfinder Corners */}
                <div className="absolute top-1 left-1 text-[8px] font-mono text-[#FFD700]/80 select-none">⌜</div>
                <div className="absolute top-1 right-1 text-[8px] font-mono text-[#FFD700]/80 select-none">⌝</div>
                <div className="absolute bottom-1 left-1 text-[8px] font-mono text-[#FFD700]/80 select-none">⌞</div>
                <div className="absolute bottom-1 right-1 text-[8px] font-mono text-[#FFD700]/80 select-none">⌟</div>
              </div>

              {/* Name & Title Identity */}
              <div className="space-y-0.5 sm:space-y-1 flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bebas text-3xl sm:text-5xl tracking-wide text-white leading-none truncate">
                    {member.name}
                  </h3>
                  {member.status && (
                    <span className="text-[8px] sm:text-[9px] font-mono uppercase px-1.5 py-0.5 border border-emerald-500/50 text-emerald-400 bg-emerald-950/30">
                      ● {member.status}
                    </span>
                  )}
                </div>

                <p className="font-montserrat text-xs sm:text-sm tracking-wider uppercase text-[#FFD700] font-bold truncate">
                  {member.designation}
                </p>

                {member.department && (
                  <p className="text-[10px] sm:text-xs font-mono text-zinc-400 tracking-wide uppercase">
                    DEPT: {member.department}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Bar: Signature & Security Stamp */}
            <div className="relative z-10 flex items-end justify-between pt-2 border-t border-white/10">
              <div className="space-y-0.5">
                <span className="block text-[8px] font-mono tracking-widest text-zinc-400 uppercase">
                  OFFICIAL SIGNATURE
                </span>
                <span className="font-serif italic text-base sm:text-lg text-amber-200/90 tracking-wider">
                  {member.signature || 'mtwarrior'}
                </span>
              </div>

              <div className="flex items-center gap-2 text-right">
                <div className="flex flex-col items-end">
                  <span className="text-[8px] font-mono tracking-widest text-[#FFD700] uppercase font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[#FFD700]" />
                    <span>AUTHENTICATED</span>
                  </span>
                  <span className="text-[8px] font-mono text-zinc-400">
                    TAP CARD TO FLIP
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              BACK FACE
             ========================================================================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#121212] via-[#0d0d0d] to-[#080808] border border-[#FFD700]/50 p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
            }}
          >
            {/* Top Brand Statement */}
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="font-bebas text-xl sm:text-2xl tracking-widest text-white">MT PRODUCTION</span>
                  <span className="text-[10px] font-mono text-[#FFD700]">• EST. 2024</span>
                </div>
                <p className="font-montserrat text-[9px] sm:text-[10px] tracking-widest uppercase text-[#FFD700] font-semibold">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              <span className="text-[9px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 border border-white/10">
                MEMBER // {member.memberId}
              </span>
            </div>

            {/* Middle Section: QR Code + Company Bio & Channels */}
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center my-auto">
              {/* Left Column: Studio Summary & Quick Links */}
              <div className="col-span-8 space-y-2 sm:space-y-2.5">
                <p className="text-[9px] sm:text-[11px] font-poppins text-zinc-300 leading-relaxed line-clamp-2 sm:line-clamp-3">
                  A creative production house dedicated to telling stories that matter. Delivering feature films, commercials, and visual excellence.
                </p>

                <div className="space-y-1 text-[9px] sm:text-[11px] font-mono text-zinc-300">
                  <div className="flex items-center gap-1.5 text-zinc-200">
                    <Globe className="w-3 h-3 text-[#FFD700] shrink-0" />
                    <span className="truncate">mtproductionofficial.github.io/web</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-200">
                    <Instagram className="w-3 h-3 text-[#E50914] shrink-0" />
                    <span className="truncate">{SITE_CONFIG.instagramHandle}</span>
                  </div>
                  {member.contact?.email && (
                    <div className="flex items-center gap-1.5 text-zinc-300">
                      <Mail className="w-3 h-3 text-[#FFD700] shrink-0" />
                      <span className="truncate">{member.contact.email}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Live QR Code to Profile */}
              <div className="col-span-4 flex flex-col items-center justify-center pl-1 sm:pl-2">
                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.25)] border border-[#FFD700]">
                  <QRCodeSVG
                    value={profileUrl}
                    size={72}
                    level="M"
                    includeMargin={false}
                    className="w-14 h-14 sm:w-18 sm:h-18"
                  />
                </div>
                <span className="text-[7px] sm:text-[8px] font-mono tracking-widest text-zinc-400 uppercase mt-1 text-center">
                  SCAN PROFILE
                </span>
              </div>
            </div>

            {/* Bottom Bar: Action Helper */}
            <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[8px] sm:text-[9px] font-mono text-zinc-400">
              <span>SCAN QR TO SAVE CONTACT</span>
              <span className="text-[#FFD700] flex items-center gap-1">
                <span>TAP TO FLIP BACK</span>
                <RotateCw className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Visible, Accessible Flip Control */}
      {showControls && (
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#FFD700]/50 bg-black/60 hover:bg-[#FFD700] hover:text-black text-[#FFD700] text-xs font-montserrat tracking-widest uppercase font-bold transition-all duration-200 hover-lift active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(255,215,0,0.15)]"
            aria-label={`Flip card to show ${isFlipped ? 'front face' : 'back face'}`}
          >
            <RotateCw className={`w-3.5 h-3.5 transition-transform duration-500 ${isFlipped ? 'rotate-180' : ''}`} />
            <span>FLIP TO {isFlipped ? 'FRONT FACE' : 'BACK FACE'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

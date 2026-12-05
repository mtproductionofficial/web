import React, { useState, useEffect } from 'react';
import { VCardProfile } from '../../data/vcardData';
import { Film, Radio, Shield, Award, Phone, Mail, Globe, MapPin, QrCode } from 'lucide-react';

interface VCard3DProps {
  card: VCardProfile;
  isFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  className?: string;
}

export const VCard3D: React.FC<VCard3DProps> = ({
  card,
  isFlipped: controlledFlipped,
  onFlipChange,
  className = '',
}) => {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const isFlipped = controlledFlipped !== undefined ? controlledFlipped : internalFlipped;

  const handleFlip = () => {
    const next = !isFlipped;
    if (onFlipChange) {
      onFlipChange(next);
    } else {
      setInternalFlipped(next);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <div className={`w-full flex justify-center items-center py-4 select-none ${className}`}>
      {/* 3D Scene */}
      <div
        className="scene-container w-full max-w-[340px] sm:max-w-[370px] aspect-[671/970] cursor-pointer"
        style={{ perspective: '1800px' }}
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`${card.name} digital ID pass. Press Enter or tap to flip card.`}
        title="Tap to flip card"
      >
        {/* Card with 3D transform */}
        <div
          className={`card-wrapper relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.18,0.8,0.22,1)] ${
            isFlipped ? 'card-flipped' : ''
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* ========================================================
              FRONT FACE
             ======================================================== */}
          <div
            className="card-face absolute inset-0 rounded-[24px] overflow-hidden bg-gradient-to-b from-[#181818] via-[#101010] to-[#080808] border border-[#FFD700]/30 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_1px_0_rgba(255,215,0,0.3)_inset] p-5 flex flex-col justify-between text-white"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {/* Top Lanyard Clip Slot Simulation */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-2 rounded-full bg-black/80 border border-white/10 shadow-inner" />

            {/* Gloss & Subtle Holographic Sheen Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(255,215,0,0.15) 0%, transparent 40%, rgba(229,9,20,0.1) 70%, transparent 100%)',
              }}
            />

            {/* Top Header Bar */}
            <div className="pt-3 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-sm bg-[#E50914] flex items-center justify-center font-bebas text-lg text-white font-bold leading-none shadow-[0_0_12px_rgba(229,9,20,0.5)]">
                  MT
                </div>
                <div className="leading-tight">
                  <span className="text-[11px] font-bebas tracking-widest text-white block">
                    MT PRODUCTION
                  </span>
                  <span className="text-[8px] font-mono tracking-widest text-[#FFD700] uppercase block">
                    DIGITAL CREW ID PASS
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Contactless waves symbol */}
                <Radio className="w-4 h-4 text-[#FFD700] animate-pulse" />
                <span className="text-[9px] font-mono text-zinc-400 bg-white/5 px-1.5 py-0.5 border border-white/10">
                  NFC
                </span>
              </div>
            </div>

            {/* Portrait & Security Chip Zone */}
            <div className="relative mt-2 mb-1">
              <div className="relative aspect-[4/4.2] w-full rounded-xl overflow-hidden border border-white/15 bg-black group">
                <img
                  src={card.avatar}
                  alt={card.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter contrast-110"
                  loading="eager"
                />

                {/* Film grain overlay */}
                <div className="absolute inset-0 film-grain opacity-20 pointer-events-none" />

                {/* Viewfinder frame corners */}
                <div className="absolute top-2 left-2 text-[9px] font-mono text-[#FFD700] select-none">⌜</div>
                <div className="absolute top-2 right-2 text-[9px] font-mono text-[#FFD700] select-none">⌝</div>
                <div className="absolute bottom-2 left-2 text-[9px] font-mono text-[#FFD700] select-none">⌞</div>
                <div className="absolute bottom-2 right-2 text-[9px] font-mono text-[#FFD700] select-none">⌟</div>

                {/* Security Holographic Stripe on Left Side */}
                <div
                  className="absolute top-0 bottom-0 left-0 w-3 pointer-events-none opacity-85"
                  style={{
                    background:
                      'linear-gradient(180deg, #FFD700 0%, #E50914 25%, #3B82F6 50%, #10B981 75%, #FFD700 100%)',
                    mixBlendMode: 'overlay',
                  }}
                />

                {/* Subtle Gold IC Chip Simulation */}
                <div className="absolute bottom-3 right-3 w-9 h-7 rounded bg-gradient-to-br from-[#FFD700] via-[#D4AF37] to-[#8C6D1F] border border-black/40 p-1 flex flex-col justify-between shadow-md">
                  <div className="w-full h-[1px] bg-black/40" />
                  <div className="flex justify-between">
                    <div className="w-2.5 h-[1px] bg-black/40" />
                    <div className="w-2.5 h-[1px] bg-black/40" />
                  </div>
                  <div className="w-full h-[1px] bg-black/40" />
                </div>
              </div>
            </div>

            {/* Primary Identity Info */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <span className="text-[#FFD700] font-semibold">{card.badgeNumber}</span>
                {card.codename && (
                  <span className="text-zinc-400">"{card.codename}"</span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-bebas tracking-wide text-white leading-tight">
                {card.name}
              </h3>

              <p className="text-[10px] sm:text-[11px] font-montserrat tracking-wider uppercase text-[#FFD700] font-bold line-clamp-1">
                {card.title}
              </p>

              <p className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest line-clamp-1">
                {card.department}
              </p>
            </div>

            {/* Bottom Barcode & Telemetry */}
            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
                <span>CLR: {card.securityClearance.split('//')[0] || 'LVL 5'}</span>
                <span>EXP: {card.expiryDate}</span>
              </div>

              {/* Barcode Strip Graphic */}
              <div className="h-6 w-full flex items-center justify-between bg-black/60 px-2 rounded border border-white/5 opacity-80">
                <div className="flex gap-[2px] h-4 items-center">
                  <span className="w-[1.5px] h-full bg-white/70" />
                  <span className="w-[2px] h-full bg-white/90" />
                  <span className="w-[1px] h-full bg-white/40" />
                  <span className="w-[3px] h-full bg-white/90" />
                  <span className="w-[1px] h-full bg-white/40" />
                  <span className="w-[2px] h-full bg-white/80" />
                  <span className="w-[1px] h-full bg-white/50" />
                  <span className="w-[2.5px] h-full bg-white/90" />
                  <span className="w-[1.5px] h-full bg-white/60" />
                  <span className="w-[1px] h-full bg-white/40" />
                  <span className="w-[2px] h-full bg-white/80" />
                  <span className="w-[3px] h-full bg-white/90" />
                  <span className="w-[1px] h-full bg-white/50" />
                  <span className="w-[1.5px] h-full bg-white/70" />
                </div>
                <span className="text-[8px] font-mono tracking-widest text-[#FFD700] uppercase font-bold">
                  TAP TO FLIP ↺
                </span>
              </div>
            </div>
          </div>

          {/* ========================================================
              BACK FACE
             ======================================================== */}
          <div
            className="card-face absolute inset-0 rounded-[24px] overflow-hidden bg-gradient-to-b from-[#141414] via-[#0d0d0d] to-[#050505] border border-[#FFD700]/30 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_1px_0_rgba(255,215,0,0.3)_inset] p-5 flex flex-col justify-between text-white"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {/* Top Lanyard Slot Simulation */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-2 rounded-full bg-black/80 border border-white/10 shadow-inner" />

            {/* Top Magnetic Stripe */}
            <div className="mt-3 -mx-5 h-8 bg-zinc-950 border-y border-white/10 flex items-center px-5">
              <div className="w-full flex justify-between text-[8px] font-mono text-zinc-600 tracking-widest">
                <span>// ENCODED PASS DATA</span>
                <span>MT-PROD-SEC</span>
              </div>
            </div>

            {/* Header Telemetry */}
            <div className="pt-1 flex items-center justify-between border-b border-white/10 pb-2">
              <div>
                <span className="text-[10px] font-bebas tracking-widest text-white block">
                  MT PRODUCTION VERIFIED CONTACT
                </span>
                <span className="text-[8px] font-mono text-[#FFD700] tracking-wider uppercase block">
                  PASS NO: {card.badgeNumber}
                </span>
              </div>
              <Shield className="w-4 h-4 text-[#FFD700]" />
            </div>

            {/* Contact Matrix */}
            <div className="space-y-2 py-1">
              <div className="p-2.5 bg-black/50 border border-white/10 rounded-lg space-y-1.5 text-xs font-mono">
                {/* Phone */}
                <div className="flex items-center gap-2 text-zinc-300">
                  <Phone className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                  <span className="text-[11px] truncate">{card.phone}</span>
                </div>

                {/* Email */}
                <div className="flex items-center gap-2 text-zinc-300">
                  <Mail className="w-3.5 h-3.5 text-[#E50914] shrink-0" />
                  <span className="text-[11px] truncate">{card.email}</span>
                </div>

                {/* Website */}
                <div className="flex items-center gap-2 text-zinc-300">
                  <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="text-[11px] truncate">mtproductionofficial.github.io/web</span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-[10px]">{card.location}</span>
                </div>
              </div>

              {/* Operative Meta (Blood group, DOB, Clearance) */}
              <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-mono">
                {card.bloodGroup && (
                  <div className="p-1 bg-white/5 border border-white/5 rounded">
                    <span className="text-zinc-500 block">BLOOD</span>
                    <span className="text-white font-bold">{card.bloodGroup}</span>
                  </div>
                )}
                {card.dob && (
                  <div className="p-1 bg-white/5 border border-white/5 rounded">
                    <span className="text-zinc-500 block">DOB</span>
                    <span className="text-white font-bold">{card.dob.slice(0, 10)}</span>
                  </div>
                )}
                <div className="p-1 bg-white/5 border border-white/5 rounded">
                  <span className="text-zinc-500 block">CLEARANCE</span>
                  <span className="text-[#FFD700] font-bold">LVL 5</span>
                </div>
              </div>
            </div>

            {/* Official Disclaimer & Instructions */}
            <div className="p-2 bg-black/60 border border-white/10 rounded text-[8px] font-mono text-zinc-400 space-y-1">
              <p className="text-[9px] text-[#FFD700] font-bold uppercase tracking-wider">
                OFFICIAL DIGITAL PASS PROPERTY
              </p>
              <p className="leading-tight text-zinc-400">
                This digital card is issued under the authority of MT Production. If found, please return to studio executive desk at <span className="text-white">warriorsonu2@gmail.com</span>.
              </p>
            </div>

            {/* Bottom Signature & Flip Prompt */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[8px] font-mono text-zinc-500">
              <span>AUTHORIZED BY MT EXEC</span>
              <span className="text-[#FFD700] font-bold uppercase">TAP TO FLIP ↺</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

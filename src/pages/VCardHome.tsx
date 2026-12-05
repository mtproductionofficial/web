import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  QrCode,
  Download,
  Share2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Film,
  Users,
  Smartphone,
  ExternalLink,
  RotateCw,
} from 'lucide-react';
import { DigitalCard3D } from '../components/DigitalCard3D';
import { memberService } from '../services/memberService';
import { Member } from '../data/members';
import { SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from '../components/MotionSystem';

export const VCardHome: React.FC = () => {
  const [sonuMember, setSonuMember] = useState<Member | null>(null);
  const [cardFlipped, setCardFlipped] = useState(false);

  useEffect(() => {
    document.title = `${SITE_CONFIG.brandName} | Digital V-Card System`;
    memberService.getMemberBySlug('sonu').then((data) => {
      if (data) setSonuMember(data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] text-white selection:bg-[#FFD700] selection:text-black overflow-x-hidden">
      {/* =========================================================================
          HERO STAGE: DIGITAL V-CARD SYSTEM ANNOUNCEMENT & LIVE 3D CARD
         ========================================================================= */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 border-b border-white/10 overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-[#FFD700]/5 via-transparent to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E50914]/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Narrative Headline & Call to Actions */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>NEXT-GEN DIGITAL IDENTITY // MT PRODUCTION</span>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
                  DIGITAL <span className="text-[#FFD700]">V-CARD</span> SYSTEM
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="text-base sm:text-lg font-poppins text-zinc-300 leading-relaxed max-w-xl">
                  A high-end, contactless digital credential engineered for MT Production executives, directors, performers, and creative heads. Tap to flip, download direct vCard contacts, and share instantly.
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <Link
                    to="/card/sonu"
                    className="py-4 px-8 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all shadow-[0_0_25px_rgba(255,215,0,0.25)] text-center"
                  >
                    <span>OPEN SAMPLE CARD (SONU)</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/members"
                    className="py-4 px-6 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all text-center"
                  >
                    <Users className="w-4 h-4" />
                    <span>MEMBER DIRECTORY</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <div className="pt-4 flex items-center gap-6 text-xs font-mono text-zinc-400 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#FFD700]" />
                    <span>VERIFIED ROSTER</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-[#FFD700]" />
                    <span>ONE-TAP VCARD</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-[#FFD700]" />
                    <span>DYNAMIC QR</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Live 3D Digital Card Interactive Showcase */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <Reveal delay={0.15}>
                <div className="w-full flex flex-col items-center">
                  <div className="relative w-full max-w-[540px]">
                    {/* Live Badge */}
                    <div className="mb-4 flex items-center justify-between text-xs font-mono text-zinc-400 px-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
                        <span className="text-[#FFD700] font-bold">LIVE 3D CARD PREVIEW</span>
                      </div>
                      <span>TAP CARD OR BUTTON TO FLIP</span>
                    </div>

                    {sonuMember && (
                      <DigitalCard3D
                        member={sonuMember}
                        isFlipped={cardFlipped}
                        onFlipToggle={() => setCardFlipped((prev) => !prev)}
                        showControls={true}
                      />
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CORE ARCHITECTURE & FEATURES
         ========================================================================= */}
      <section className="py-24 border-b border-white/10 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono tracking-widest uppercase text-[#FFD700] font-bold">
              CAPABILITIES & INTEGRATIONS
            </span>
            <h2 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white leading-none">
              ENGINEERED FOR <span className="text-[#E50914]">CREATIVE EXECUTIVES</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-poppins leading-relaxed">
              Designed to replace traditional physical paper cards with a persistent, dynamic identity on the web that connects directly to the MT Production ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 space-y-4 hover-lift transition-all">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#FFD700]">
                <RotateCw className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                REAL 3D DUAL-FACED CARD
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed">
                Horizontal CR80-proportioned digital card with true CSS 3D perspective rotation, front portrait face, and back QR verification.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 space-y-4 hover-lift transition-all">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#FFD700]">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                INSTANT VCARD (.VCF) GENERATION
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed">
                Standards-compliant vCard 3.0 generation allows any phone or desktop to save official contact details with one click.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 space-y-4 hover-lift transition-all">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#FFD700]">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                DYNAMIC ON-CARD QR CODE
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed">
                High-density QR code generated in real-time for each profile, allowing instant scanning during on-set scouts, film festivals, or meetings.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 space-y-4 hover-lift transition-all">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#FFD700]">
                <Share2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                NATIVE WEB SHARE & CLIPBOARD
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed">
                Seamless sharing via mobile native share sheets (AirDrop, WhatsApp, Messages) with automatic verified clipboard copy fallbacks.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 space-y-4 hover-lift transition-all">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#FFD700]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                ZERO PRIVACY EXPOSURE
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed">
                Public profile data is strictly validated and separated into an abstracted service layer, ready for future backend syncing without UI changes.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 space-y-4 hover-lift transition-all">
              <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center text-[#FFD700]">
                <Film className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bebas tracking-wide text-white">
                STUDIO BRAND HARMONY
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-poppins leading-relaxed">
                Every digital card matches MT Production's signature cinema aesthetic with gold highlights, deep blacks, and Bebas Neue typography.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: DIRECTORY SPOTLIGHT & LINK TO FULL STUDIO
         ========================================================================= */}
      <section className="py-20 bg-gradient-to-b from-[#0d0d0d] via-black to-[#090909]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 bg-[#141414] border-2 border-[#FFD700]/60 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden box-glow-gold">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono tracking-widest uppercase text-[#FFD700] font-bold">
                EXPERIENCE THE DIGITAL SYSTEM
              </span>
              <h2 className="text-3xl sm:text-5xl font-bebas tracking-wide text-white leading-none">
                EXPLORE MT PRODUCTION LEADERSHIP & OPERATIVES
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 font-poppins leading-relaxed">
                View verified profiles, test the 3D card rotation, download sample contact cards, and explore the complete production company slate.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <Link
                to="/card/sonu"
                className="flex-1 sm:flex-none py-3.5 px-6 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase text-center transition-all"
              >
                VIEW SONU'S V-CARD
              </Link>

              <Link
                to="/members"
                className="flex-1 sm:flex-none py-3.5 px-6 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat font-bold text-xs tracking-widest uppercase text-center transition-all"
              >
                MEMBER DIRECTORY
              </Link>

              <Link
                to="/studio"
                className="flex-1 sm:flex-none py-3.5 px-6 border border-white/20 hover:border-[#FFD700] text-zinc-300 hover:text-[#FFD700] font-montserrat font-bold text-xs tracking-widest uppercase text-center transition-all flex items-center justify-center gap-1.5"
              >
                <span>VISIT STUDIO PORTAL</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

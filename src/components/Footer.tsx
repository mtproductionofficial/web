import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Instagram, Youtube, Twitter, Video, Mail, Check, ExternalLink, X, Info } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { MOTION_TOKENS } from './MotionSystem';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_INFO.primaryEmail);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = STUDIO_INFO.primaryEmail;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${STUDIO_INFO.primaryEmail}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <footer className="relative bg-[#090909] border-t border-white/10 text-zinc-400 font-poppins pt-16 pb-12 overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-950/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-950/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-white/10">
            {/* Column 1: Brand Info */}
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-baseline gap-1 text-3xl font-bebas tracking-wider text-white">
                <span>MT</span>
                <span className="text-[#E50914] text-4xl leading-none">.</span>
                <span className="ml-2 text-xs font-montserrat tracking-[0.25em] text-[#AAAAAA] uppercase font-semibold">
                  PRODUCTION
                </span>
              </Link>
              <p className="text-xs text-[#FFD700] font-montserrat tracking-widest uppercase font-semibold">
                {STUDIO_INFO.tagline}
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                Founded in 2024. A visionary creative cinematic house positioned at the crossroads of bold creative storytelling and advanced technical craftsmanship.
              </p>
              <div className="pt-2">
                <span className="inline-block text-[11px] font-montserrat tracking-widest text-zinc-400 border border-white/10 px-2.5 py-1 bg-white/5">
                  EST. 2024 • ACTIVE STUDIO
                </span>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="space-y-4">
              <h3 className="text-xs font-montserrat tracking-[0.25em] text-white font-bold uppercase">
                Studio Directory
              </h3>
              <ul className="space-y-2 text-xs font-montserrat tracking-wider">
                <li>
                  <Link to="/" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>HOME / PORTAL</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">01</span>
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>ABOUT US</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">02</span>
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>PRODUCTION SLATE</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">03</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>STUDIO SERVICES</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">04</span>
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>THE SYNDICATE</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">05</span>
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>MEDIA GALLERY & BTS</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">06</span>
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FFD700] transition-colors flex items-center justify-between group">
                    <span>CONTACT & INQUIRIES</span>
                    <span className="text-[10px] text-zinc-600 group-hover:text-[#FFD700]">07</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal & Quick Access */}
            <div className="space-y-4">
              <h3 className="text-xs font-montserrat tracking-[0.25em] text-white font-bold uppercase">
                Legal & Access
              </h3>
              <ul className="space-y-2 text-xs font-montserrat tracking-wider">
                <li>
                  <Link to="/privacy.html" className="hover:text-[#FFD700] transition-colors block">
                    PRIVACY POLICY
                  </Link>
                </li>
                <li>
                  <Link to="/terms.html" className="hover:text-[#FFD700] transition-colors block">
                    TERMS OF SERVICE
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setActiveModal('careers')}
                    className="hover:text-[#FFD700] transition-colors text-left w-full cursor-pointer"
                  >
                    CAREERS & CASTING
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveModal('press')}
                    className="hover:text-[#FFD700] transition-colors text-left w-full cursor-pointer"
                  >
                    ELECTRONIC PRESS KIT (EPK)
                  </button>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-zinc-300 transition-colors inline-flex items-center gap-1 text-[11px]"
                  >
                    <span>SITEMAP XML</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Studio Connect */}
            <div className="space-y-4">
              <h3 className="text-xs font-montserrat tracking-[0.25em] text-white font-bold uppercase">
                Studio Connect
              </h3>
              <div className="space-y-3">
                <a
                  href={`mailto:${STUDIO_INFO.primaryEmail}?subject=MT%20Production%20Inquiry`}
                  className="flex items-center gap-2 text-xs font-mono text-[#FFD700] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{STUDIO_INFO.primaryEmail}</span>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-[11px] font-montserrat tracking-wider uppercase text-zinc-300 hover:border-[#FFD700] hover:text-[#FFD700] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-green-400 font-bold">EMAIL COPIED</span>
                    </>
                  ) : (
                    <>
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2">
                <p className="text-[11px] font-montserrat tracking-widest text-[#AAAAAA] uppercase mb-2">
                  Official Channels
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-white/10 rounded-none bg-white/5 text-zinc-300 hover:text-white hover:border-[#E50914] hover:bg-[#E50914]/10 transition-colors"
                    aria-label="MT Production Official Instagram"
                    title="@mtproductionofficial on Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => setActiveModal('youtube')}
                    className="p-2 border border-white/10 rounded-none bg-white/5 text-zinc-300 hover:text-white hover:border-[#FFD700] hover:bg-[#FFD700]/10 transition-colors cursor-pointer"
                    aria-label="MT Production YouTube Channel Status"
                    title="YouTube Channel"
                  >
                    <Youtube className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveModal('vimeo')}
                    className="p-2 border border-white/10 rounded-none bg-white/5 text-zinc-300 hover:text-white hover:border-[#FFD700] hover:bg-[#FFD700]/10 transition-colors cursor-pointer"
                    aria-label="MT Production Vimeo Showreel Status"
                    title="Vimeo Showreels"
                  >
                    <Video className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveModal('twitter')}
                    className="p-2 border border-white/10 rounded-none bg-white/5 text-zinc-300 hover:text-white hover:border-[#FFD700] hover:bg-[#FFD700]/10 transition-colors cursor-pointer"
                    aria-label="MT Production Twitter/X Status"
                    title="Twitter / X"
                  >
                    <Twitter className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Back to Top */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-montserrat tracking-wider">
            <div>
              <span>MT Production © 2026. All rights reserved.</span>
              <span className="mx-2 hidden sm:inline">•</span>
              <span className="block sm:inline mt-1 sm:mt-0 text-zinc-600">Stories Beyond Imagination</span>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/10 hover:border-[#FFD700] text-zinc-300 text-xs font-montserrat tracking-widest uppercase transition-all duration-200 cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Modal Overlays for Careers, Press, and Channel Announcements */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveModal(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 14 }}
              transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
              className="bg-[#141414] border border-white/20 max-w-lg w-full p-6 sm:p-8 space-y-5 text-white relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'careers' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#FFD700] text-xs font-montserrat tracking-widest uppercase">
                    <Info className="w-4 h-4" />
                    <span>MT Syndicate Talent Roster</span>
                  </div>
                  <h4 className="text-2xl font-bebas tracking-wide">CAREERS & CASTING DISPATCH</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    MT Production is constantly scouting exceptional directors, cinematographers, screenwriters, VFX compositors, and actors for our upcoming feature slate and commercial campaigns.
                  </p>
                  <div className="p-3 bg-black/60 border border-white/10 text-xs space-y-1">
                    <p className="text-zinc-400">Direct Portfolio & Reel Submissions:</p>
                    <p className="font-mono text-[#FFD700]">{STUDIO_INFO.primaryEmail}</p>
                    <p className="text-[11px] text-zinc-500">Include your role, showreel link (Vimeo/Drive), and location.</p>
                  </div>
                  <a
                    href={`mailto:${STUDIO_INFO.primaryEmail}?subject=MT%20Production%20Talent%20Submission`}
                    className="block text-center py-2.5 bg-[#FFD700] text-black font-montserrat font-bold text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all"
                  >
                    TRANSMIT PORTFOLIO REEL
                  </a>
                </div>
              )}

              {activeModal === 'press' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#FFD700] text-xs font-montserrat tracking-widest uppercase">
                    <Info className="w-4 h-4" />
                    <span>Media Relations</span>
                  </div>
                  <h4 className="text-2xl font-bebas tracking-wide">ELECTRONIC PRESS KIT (EPK)</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Access official studio background dossiers, high-resolution visual stills, production slates for 'WARRIORS' and 'SHARP DART', and studio branding marks.
                  </p>
                  <div className="p-3 bg-black/60 border border-white/10 text-xs space-y-1">
                    <p className="text-zinc-400">Media Inquiries & Press Credentials:</p>
                    <p className="font-mono text-[#FFD700]">{STUDIO_INFO.primaryEmail}</p>
                  </div>
                  <a
                    href={`mailto:${STUDIO_INFO.primaryEmail}?subject=Press%20Kit%20Request`}
                    className="block text-center py-2.5 bg-white text-black font-montserrat font-bold text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all"
                  >
                    REQUEST EPK ACCESS
                  </a>
                </div>
              )}

              {(activeModal === 'youtube' || activeModal === 'vimeo' || activeModal === 'twitter') && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#E50914] text-xs font-montserrat tracking-widest uppercase">
                    <Info className="w-4 h-4" />
                    <span>Studio Premiere Channel</span>
                  </div>
                  <h4 className="text-2xl font-bebas tracking-wide uppercase">
                    {activeModal} BROADCAST STATUS
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Official {activeModal} streaming and video showcase channels are synchronized with the festival releases of our flagship series <strong className="text-white">WARRIORS</strong> and feature documentary <strong className="text-white">SHARP DART</strong>.
                  </p>
                  <p className="text-xs text-zinc-400">
                    Follow our official live updates and teasers on Instagram:
                  </p>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-[#E50914] text-white font-montserrat font-bold text-xs tracking-widest uppercase hover:bg-red-700 hover-lift active:scale-95 transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>VISIT @MTPRODUCTIONOFFICIAL</span>
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

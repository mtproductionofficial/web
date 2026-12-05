import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { MOTION_TOKENS } from './MotionSystem';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Transparent to dark blur past 50px
          setIsScrolled(currentScrollY > 50);

          // Auto-hide downward past 150px, re-appear upward
          if (currentScrollY > 150) {
            if (currentScrollY > lastScrollY && !mobileMenuOpen) {
              setIsVisible(false);
            } else {
              setIsVisible(true);
            }
          } else {
            setIsVisible(true);
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: '/about' },
    { label: 'PROJECTS', path: '/projects' },
    { label: 'SERVICES', path: '/services' },
    { label: 'TEAM', path: '/team' },
    { label: 'GALLERY', path: '/gallery' },
    { label: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-[#090909]/92 backdrop-blur-md border-b border-white/10 shadow-2xl py-3.5'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* Brand Logo (Left) */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="group flex items-baseline gap-1 text-2xl font-bebas tracking-widest text-white transition-opacity hover:opacity-90 whitespace-nowrap"
              aria-label="MT Production Home"
            >
              <span>MT</span>
              <span className="text-[#E50914] text-3xl leading-none">.</span>
              <span className="hidden sm:inline-block ml-2 text-xs font-montserrat tracking-[0.25em] text-[#AAAAAA] uppercase font-semibold">
                PRODUCTION
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Row (Center) */}
          <nav
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-8"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-2 px-1 text-[13px] tracking-[0.2em] font-montserrat font-medium uppercase whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'text-[#FFD700]'
                      : 'text-[#AAAAAA] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFD700] rounded-full shadow-[0_0_8px_rgba(255,215,0,0.5)]"
                      transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Action Button & Mobile Toggle (Right) */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 border border-[#FFD700]/50 text-[#FFD700] text-xs font-montserrat tracking-[0.2em] uppercase font-semibold rounded-none bg-[#FFD700]/5 hover:bg-[#FFD700] hover:text-black active:scale-95 transition-all duration-200 whitespace-nowrap shadow-[0_0_15px_rgba(255,215,0,0.15)]"
            >
              <span>DISPATCH INQUIRY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-[#FFD700] active:scale-90 transition-transform cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#FFD700]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
            className="fixed inset-0 z-50 bg-[#090909]/98 backdrop-blur-2xl lg:hidden flex flex-col h-screen h-[100dvh] max-h-[100dvh] w-full overflow-hidden select-none"
            aria-modal="true"
            role="dialog"
            aria-label="Mobile Navigation"
          >
            {/* AREA 1: Fixed Top Header */}
            <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#090909] z-10 pt-[max(1rem,env(safe-area-inset-top))]">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-baseline gap-1 text-2xl font-bebas tracking-widest text-white transition-opacity hover:opacity-90"
                aria-label="MT Production Home"
              >
                <span>MT</span>
                <span className="text-[#E50914] text-3xl leading-none">.</span>
                <span className="ml-2 text-xs font-montserrat tracking-[0.25em] text-[#AAAAAA] uppercase font-semibold">
                  PRODUCTION
                </span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 -mr-2 text-zinc-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-[#FFD700] active:scale-90 transition-transform cursor-pointer"
                aria-label="Close Navigation Menu"
              >
                <X className="w-6 h-6 text-[#FFD700]" />
              </button>
            </div>

            {/* AREA 2 & 3: Unified Scrollable Container (Navigation Links + Studio Contact Footer) */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden flex flex-col justify-between px-6 py-5 overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {/* AREA 2: Scrollable Navigation List */}
              <div className="space-y-1 pb-6">
                <div className="text-[10px] tracking-[0.3em] font-montserrat uppercase text-[#AAAAAA] border-b border-white/10 pb-2 mb-2">
                  Navigation Index
                </div>

                {navLinks.map((link, index) => {
                  const active = isActive(link.path);
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.2 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between py-2.5 sm:py-3 border-b border-white/5 transition-colors group ${
                          active ? 'text-[#FFD700]' : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        <span className="text-2xl sm:text-3xl font-bebas tracking-wider uppercase">
                          {link.label}
                        </span>
                        <div className="flex items-center gap-2">
                          {active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] shadow-[0_0_8px_#FFD700]" />
                          )}
                          <span
                            className={`text-xs font-montserrat tracking-widest font-mono ${
                              active ? 'text-[#FFD700]' : 'text-zinc-600 group-hover:text-zinc-400'
                            }`}
                          >
                            0{index + 1}
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* AREA 3: Studio Contact Footer */}
              <div className="mt-auto pt-6 border-t border-white/10 space-y-4 shrink-0">
                <div className="text-xs font-montserrat text-[#AAAAAA] space-y-1">
                  <p className="font-semibold text-white tracking-widest text-[11px] uppercase">
                    OFFICIAL STUDIO CONTACT
                  </p>
                  <a
                    href={`mailto:${STUDIO_INFO.primaryEmail}`}
                    className="text-[#FFD700] hover:underline font-mono text-xs block truncate"
                  >
                    {STUDIO_INFO.primaryEmail}
                  </a>
                </div>

                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase active:scale-98 transition-all shadow-[0_0_20px_rgba(255,215,0,0.2)]"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


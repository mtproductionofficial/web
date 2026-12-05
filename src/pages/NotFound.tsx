import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Film, ArrowLeft, Users, CreditCard } from 'lucide-react';
import { Reveal } from '../components/MotionSystem';
import { SITE_CONFIG } from '../config/siteConfig';

export const NotFound: React.FC = () => {
  const location = useLocation();
  const isCardRoute = location.pathname.startsWith('/card/');

  useEffect(() => {
    document.title = `404 — Not Found | ${SITE_CONFIG.brandName}`;
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-20 px-4 text-center bg-[#090909] text-white">
      <Reveal>
        <div className="max-w-md space-y-6 bg-[#141414] border border-white/10 p-8 sm:p-10 shadow-2xl">
          <div className="w-16 h-16 mx-auto rounded-full border border-[#E50914] flex items-center justify-center text-[#E50914] shadow-[0_0_30px_rgba(229,9,20,0.3)]">
            <Film className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-[#FFD700] tracking-widest uppercase">
              {isCardRoute ? 'MEMBER NOT FOUND // 404' : 'COORDINATE NOT FOUND // 404'}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bebas tracking-wide">
              {isCardRoute ? 'UNKNOWN MEMBER CARD' : 'SCENE MISSING'}
            </h1>
            <p className="text-xs text-zinc-400 font-poppins leading-relaxed">
              {isCardRoute
                ? `The digital identity card at "${location.pathname}" could not be located in the verified MT Production registry.`
                : 'The requested route does not exist in the MT Production registry or has been archived.'}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link
              to="/card/sonu"
              className="py-3 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all text-center"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>VIEW SONU'S V-CARD (SAMPLE)</span>
            </Link>

            <Link
              to="/members"
              className="py-3 px-4 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all text-center"
            >
              <Users className="w-3.5 h-3.5" />
              <span>EXPLORE MEMBER DIRECTORY</span>
            </Link>

            <Link
              to="/"
              className="text-xs font-mono text-zinc-500 hover:text-[#FFD700] uppercase pt-2 transition-colors"
            >
              ← RETURN TO V-CARD SYSTEM HOME
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

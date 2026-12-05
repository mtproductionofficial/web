import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, ShieldAlert } from 'lucide-react';
import { TERMS_OF_SERVICE, STUDIO_INFO } from '../data/studioData';
import { Reveal } from '../components/MotionSystem';

export const TermsOfService: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-[#090909] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Navigation back */}
        <Reveal>
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest uppercase text-[#FFD700] hover:text-yellow-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>RETURN TO MAIN PORTAL</span>
            </Link>
          </div>
        </Reveal>

        {/* Legal Header */}
        <Reveal delay={0.06}>
          <div className="border-b border-white/10 pb-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-white/10 text-xs font-mono text-zinc-400">
              <Scale className="w-3.5 h-3.5 text-[#FFD700]" />
              <span>LEGAL TERMS // GOVERNANCE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
              OFFICIAL TERMS OF SERVICE
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
              <div>
                <span className="text-zinc-600">EFFECTIVE DATE:</span>{' '}
                <span className="text-white">{TERMS_OF_SERVICE.effectiveDate}</span>
              </div>
              <div>•</div>
              <div>
                <span className="text-zinc-600">LEGAL JURISDICTION:</span>{' '}
                <span className="text-[#FFD700]">{TERMS_OF_SERVICE.legalJurisdiction}</span>
              </div>
              <div>•</div>
              <div>
                <span className="text-zinc-600">ROUTE:</span>{' '}
                <span className="text-white">{TERMS_OF_SERVICE.route}</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Legal Content Sections Verbatim */}
        <div className="space-y-8 font-poppins text-zinc-300 text-sm leading-relaxed">
          {TERMS_OF_SERVICE.sections.map((section, idx) => (
            <Reveal key={idx} delay={idx * 0.05}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-3 hover-lift">
                <h2 className="text-xl sm:text-2xl font-bebas tracking-wide text-[#FFD700]">
                  {section.title}
                </h2>
                <div className="space-y-2">
                  {section.content.map((p, pIdx) => (
                    <p key={pIdx} className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Legal Summary & Intellectual Property Governance Box per dossier */}
        <Reveal delay={0.2}>
          <div className="p-8 bg-gradient-to-r from-black via-[#141414] to-black border-2 border-[#E50914]/80 space-y-3 relative overflow-hidden hover-lift">
            <div className="flex items-center gap-2 text-[#E50914] text-xs font-montserrat tracking-[0.25em] uppercase font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>LEGAL SUMMARY & INTELLECTUAL PROPERTY GOVERNANCE</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-200 font-poppins leading-relaxed">
              {TERMS_OF_SERVICE.legalSummary}
            </p>
            <div className="pt-2 text-xs font-mono text-zinc-500">
              mtproductionofficial.github.io/web • Copyright Protection Active
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

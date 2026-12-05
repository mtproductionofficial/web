import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, FileText } from 'lucide-react';
import { PRIVACY_POLICY, STUDIO_INFO } from '../data/studioData';
import { Reveal } from '../components/MotionSystem';

export const PrivacyPolicy: React.FC = () => {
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
              <Shield className="w-3.5 h-3.5 text-[#FFD700]" />
              <span>LEGAL DOSSIER // COMPLIANCE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white">
              OFFICIAL PRIVACY POLICY
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
              <div>
                <span className="text-zinc-600">EFFECTIVE DATE:</span>{' '}
                <span className="text-white">{PRIVACY_POLICY.effectiveDate}</span>
              </div>
              <div>•</div>
              <div>
                <span className="text-zinc-600">DATA CONTROLLER:</span>{' '}
                <span className="text-[#FFD700]">{PRIVACY_POLICY.dataController}</span>
              </div>
              <div>•</div>
              <div>
                <span className="text-zinc-600">ROUTE:</span>{' '}
                <span className="text-white">{PRIVACY_POLICY.route}</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Legal Content Sections Verbatim */}
        <div className="space-y-8 font-poppins text-zinc-300 text-sm leading-relaxed">
          {PRIVACY_POLICY.sections.map((section, idx) => (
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

        {/* Legal Footer Note */}
        <Reveal delay={0.2}>
          <div className="p-6 bg-black/60 border border-white/10 text-xs text-zinc-400 space-y-2">
            <p className="font-montserrat uppercase tracking-wider text-white font-bold">
              DATA INQUIRIES & RETENTION REQUESTS:
            </p>
            <p>
              Users wishing to request deletion or modification of data submitted through studio contact forms may direct correspondence to{' '}
              <a href={`mailto:${STUDIO_INFO.primaryEmail}`} className="text-[#FFD700] underline font-mono">
                {STUDIO_INFO.primaryEmail}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

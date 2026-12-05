import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Phone,
  Mail,
  MessageSquare,
  Globe,
  Share2,
  Download,
  QrCode,
  ArrowLeft,
  Shield,
  Award,
  Film,
  Instagram,
  Linkedin,
  MapPin,
  Clock,
  Radio,
  Send,
  Check,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { getVCardBySlug, downloadVCardFile, type VCardProfile as VCardData } from '../data/vcardData';
import { VCard3D } from '../components/vcard/VCard3D';
import { VCardControls } from '../components/vcard/VCardControls';
import { QRModal } from '../components/vcard/QRModal';
import { Toast } from '../components/vcard/Toast';
import { Reveal } from '../components/MotionSystem';
import { STUDIO_INFO } from '../data/studioData';

export const VCardProfile: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [card, setCard] = useState<VCardData | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [autoFlip, setAutoFlip] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (slug) {
      const found = getVCardBySlug(slug);
      setCard(found);
      setIsFlipped(false);
    }
  }, [slug]);

  // Auto flip timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (autoFlip) {
      interval = setInterval(() => {
        setIsFlipped((prev) => !prev);
      }, 3200);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoFlip]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const profileUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://mtproductionofficial.github.io/web/vcard/${slug}`;

  // If card is not found
  if (!card) {
    return (
      <div className="pt-36 pb-24 bg-[#090909] text-white min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6 bg-[#141414] border border-white/10 p-8 sm:p-10">
          <Shield className="w-12 h-12 text-[#FFD700] mx-auto" />
          <div className="space-y-2">
            <h1 className="text-4xl font-bebas tracking-wide text-white">
              DIGITAL PASS NOT FOUND
            </h1>
            <p className="text-xs text-zinc-400 font-poppins">
              The requested digital pass identifier <span className="text-[#FFD700] font-mono">"{slug}"</span> does not correspond to an active or verified MT Production operative pass.
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/vcard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to V-Card Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const cleanPhone = card.rawPhone || card.phone.replace(/[^\d+]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone.replace('+', '')}?text=${encodeURIComponent(
    `Hello ${card.name}, I am reaching out regarding MT Production inquiry...`
  )}`;

  const directMailto = `mailto:${card.email}?subject=${encodeURIComponent(
    `[MT Production Pass Inquiry] Directed to ${card.name} (${card.badgeNumber})`
  )}&body=${encodeURIComponent(
    `Hello ${card.name},\n\nI am contacting you through your MT Production Digital ID pass (${profileUrl}).\n\nProject Scope / Message:\n`
  )}`;

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-white min-h-screen">
      <Toast message={toastMessage} />

      {/* Navigation Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            to="/vcard"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-[#FFD700] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ALL DIGITAL PASSES</span>
          </Link>

          <div className="text-[11px] font-mono text-zinc-500">
            <span>VERIFIED PASS // {card.badgeNumber}</span>
          </div>
        </div>
      </div>

      {/* Main Profile Showcase */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Interactive 3D Card Stage */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-6">
            <div className="w-full flex justify-center">
              <VCard3D
                card={card}
                isFlipped={isFlipped}
                onFlipChange={(val) => setIsFlipped(val)}
              />
            </div>

            {/* Quick Action Controls */}
            <VCardControls
              card={card}
              autoFlip={autoFlip}
              onToggleAutoFlip={() => setAutoFlip((prev) => !prev)}
              onOpenQR={() => setIsQrOpen(true)}
              onNotify={showToast}
              profileUrl={profileUrl}
              className="w-full"
            />

            <p className="text-[11px] font-mono text-zinc-500 text-center">
              Tap the card to flip front/back · NFC & Apple/Google Wallet compatible
            </p>
          </div>

          {/* Right Column: Full Profile Telemetry & Communication Channels */}
          <div className="lg:col-span-7 space-y-8">
            {/* Header Lockup */}
            <Reveal>
              <div className="p-8 bg-[#141414] border border-white/10 space-y-4 hover:border-[#FFD700]/50 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-[#FFD700]">
                    <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
                    <span>STATUS: ACTIVE OPERATIVE</span>
                  </div>
                  <span className="text-zinc-500">{card.securityClearance}</span>
                </div>

                <div>
                  {card.codename && (
                    <span className="text-xs font-mono text-[#FFD700] tracking-widest block uppercase font-bold">
                      CODENAME: "{card.codename}"
                    </span>
                  )}
                  <h1 className="text-4xl sm:text-6xl font-bebas tracking-wide text-white leading-none">
                    {card.name}
                  </h1>
                  <p className="text-xs sm:text-sm font-montserrat tracking-widest uppercase text-[#FFD700] font-bold mt-1">
                    {card.title}
                  </p>
                  <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider mt-0.5">
                    {card.department} · {card.company}
                  </p>
                </div>

                {card.quote && (
                  <blockquote className="border-l-2 border-[#FFD700] pl-4 py-1 text-xs text-zinc-300 font-poppins italic">
                    "{card.quote}"
                  </blockquote>
                )}
              </div>
            </Reveal>

            {/* Direct Communication Channels (Click-to-Call, WhatsApp, Email) */}
            <Reveal delay={0.06}>
              <div className="space-y-3">
                <h2 className="text-xs font-montserrat tracking-[0.25em] text-zinc-400 uppercase font-bold border-b border-white/10 pb-2">
                  DIRECT TRANSMISSION CHANNELS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Phone Call */}
                  <a
                    href={`tel:${cleanPhone}`}
                    className="p-4 bg-[#141414] border border-white/10 hover:border-[#FFD700] flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-black border border-white/10 text-[#FFD700] group-hover:scale-105 transition-transform">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                          DIRECT VOICE CALL
                        </span>
                        <span className="text-xs font-mono text-white font-bold group-hover:text-[#FFD700] transition-colors">
                          {card.phone}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FFD700]" />
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#141414] border border-white/10 hover:border-emerald-400 flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-black border border-white/10 text-emerald-400 group-hover:scale-105 transition-transform">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                          WHATSAPP DISPATCH
                        </span>
                        <span className="text-xs font-mono text-white font-bold group-hover:text-emerald-400 transition-colors">
                          Message on WhatsApp
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400" />
                  </a>

                  {/* Email */}
                  <a
                    href={directMailto}
                    className="p-4 bg-[#141414] border border-white/10 hover:border-[#E50914] flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-black border border-white/10 text-[#E50914] group-hover:scale-105 transition-transform">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                          DIRECT INBOX
                        </span>
                        <span className="text-xs font-mono text-white font-bold group-hover:text-red-400 transition-colors truncate max-w-[160px] block">
                          {card.email}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E50914]" />
                  </a>

                  {/* Studio Website */}
                  <a
                    href={card.website || 'https://mtproductionofficial.github.io/web'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#141414] border border-white/10 hover:border-blue-400 flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-black border border-white/10 text-blue-400 group-hover:scale-105 transition-transform">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                          STUDIO WEBSITE
                        </span>
                        <span className="text-xs font-mono text-white font-bold group-hover:text-blue-400 transition-colors">
                          mtproductionofficial.github.io/web
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Biography & Dossier */}
            <Reveal delay={0.1}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-3">
                <span className="text-xs font-montserrat tracking-[0.25em] text-zinc-400 uppercase font-bold block">
                  DOSSIER BIOGRAPHY
                </span>
                <p className="text-xs sm:text-sm text-zinc-300 font-poppins leading-relaxed">
                  {card.bio}
                </p>
              </div>
            </Reveal>

            {/* Core Skills & Production Credits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {card.skills && card.skills.length > 0 && (
                <Reveal delay={0.14}>
                  <div className="p-6 bg-[#141414] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-montserrat tracking-widest text-zinc-400 uppercase font-bold">
                      <Award className="w-3.5 h-3.5 text-[#FFD700]" />
                      <span>SPECIALIZATIONS</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {card.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 bg-black/60 border border-white/10 text-xs font-mono text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {card.credits && card.credits.length > 0 && (
                <Reveal delay={0.16}>
                  <div className="p-6 bg-[#141414] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-montserrat tracking-widest text-zinc-400 uppercase font-bold">
                      <Film className="w-3.5 h-3.5 text-[#E50914]" />
                      <span>STUDIO CREDITS</span>
                    </div>
                    <ul className="space-y-1.5 text-xs font-poppins text-zinc-300">
                      {card.credits.map((cr, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] shrink-0" />
                          <span>{cr}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Pass Metadata Strip */}
            <Reveal delay={0.18}>
              <div className="p-5 bg-black/60 border border-white/10 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-zinc-400">
                <div>
                  <span className="text-zinc-600">ISSUE: </span>
                  <span>{card.issueDate}</span>
                </div>
                <div>
                  <span className="text-zinc-600">EXPIRY: </span>
                  <span>{card.expiryDate}</span>
                </div>
                {card.bloodGroup && (
                  <div>
                    <span className="text-zinc-600">BLOOD: </span>
                    <span className="text-white font-bold">{card.bloodGroup}</span>
                  </div>
                )}
                <div>
                  <span className="text-zinc-600">PASS ID: </span>
                  <span className="text-[#FFD700] font-bold">{card.badgeNumber}</span>
                </div>
              </div>
            </Reveal>

            {/* Commission / Inquiry Routing */}
            <Reveal delay={0.2}>
              <div className="p-6 bg-gradient-to-r from-[#141414] to-black border-2 border-[#FFD700]/60 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-[#FFD700] uppercase font-bold">
                    PRODUCTION ATTACHMENT
                  </span>
                  <h3 className="text-2xl font-bebas tracking-wide text-white">
                    ENGAGE {card.name.toUpperCase()} FOR YOUR SLATE
                  </h3>
                  <p className="text-xs text-zinc-400 font-poppins leading-relaxed">
                    Direct inquiries regarding {card.name} are reviewed by MT Production executive management within 24 hours.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact"
                    className="flex-1 py-3.5 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase text-center flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>TRANSMIT PROJECT BRIEF</span>
                  </Link>

                  <button
                    onClick={() => {
                      downloadVCardFile(card);
                      showToast('VCF contact downloaded');
                    }}
                    className="py-3.5 px-4 border border-white/20 hover:border-white text-white font-montserrat text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>SAVE .VCF PASS</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {isQrOpen && (
        <QRModal
          isOpen={isQrOpen}
          onClose={() => setIsQrOpen(false)}
          card={card}
          profileUrl={profileUrl}
        />
      )}
    </div>
  );
};

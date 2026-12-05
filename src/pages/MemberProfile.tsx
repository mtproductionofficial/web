import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Download,
  Share2,
  Copy,
  Check,
  QrCode,
  ArrowLeft,
  Mail,
  Phone,
  Globe,
  Instagram,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Users,
} from 'lucide-react';
import { Member } from '../data/members';
import { memberService } from '../services/memberService';
import { DigitalCard3D } from '../components/DigitalCard3D';
import { QRCodeModal } from '../components/QRCodeModal';
import { downloadVCard } from '../utils/vcard';
import { getMemberProfileUrl, SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from '../components/MotionSystem';

export const MemberProfile: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Card & Action states
  const [isFlipped, setIsFlipped] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fetch member data via the service layer
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    memberService
      .getMemberBySlug(slug)
      .then((data) => {
        if (!isMounted) return;
        if (data) {
          setMember(data);
          setNotFound(false);
          // Sync document title for SEO & sharing
          document.title = `${data.name} | ${data.designation} — ${SITE_CONFIG.brandName} Digital V-Card`;
        } else {
          setNotFound(true);
        }
      })
      .catch((err) => {
        console.error('Error loading member:', err);
        if (isMounted) setNotFound(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Handle Save Contact (vCard download)
  const handleSaveContact = () => {
    if (!member) return;
    const success = downloadVCard(member);
    if (success) {
      setDownloadSuccess(true);
      setToastMessage('Contact card (.vcf) downloaded. Open to save to your device contacts.');
      setTimeout(() => {
        setDownloadSuccess(false);
        setToastMessage(null);
      }, 4000);
    } else {
      setToastMessage('Unable to generate vCard file. Please try again.');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  // Handle Share Profile (Web Share API with clipboard fallback)
  const handleShareProfile = async () => {
    if (!member) return;
    const profileUrl = getMemberProfileUrl(member.slug);

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${member.name} — ${SITE_CONFIG.brandName} Digital V-Card`,
          text: `Connect with ${member.name} (${member.designation}) at ${SITE_CONFIG.brandName}`,
          url: profileUrl,
        });
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 2500);
        return;
      } catch (err: any) {
        // User cancelled or aborted
        if (err?.name === 'AbortError') return;
      }
    }

    // Fallback to clipboard copy
    handleCopyLink();
  };

  // Handle Copy Link
  const handleCopyLink = async () => {
    if (!member) return;
    const profileUrl = getMemberProfileUrl(member.slug);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profileUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profileUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedLink(true);
      setToastMessage('Public digital card URL copied to clipboard.');
      setTimeout(() => {
        setCopiedLink(false);
        setToastMessage(null);
      }, 3000);
    } catch {
      setToastMessage('Could not copy link automatically. Please copy from browser address bar.');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  // Loading Skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-[#090909] text-white pt-28 pb-20 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin" />
          <span className="font-mono text-xs tracking-widest text-[#FFD700] uppercase">
            LOADING DIGITAL CREDENTIAL...
          </span>
        </div>
      </div>
    );
  }

  // Not Found State
  if (notFound || !member) {
    return (
      <div className="min-h-screen bg-[#090909] text-white pt-32 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-[#141414] border border-white/10 p-8 sm:p-10 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-950/40 border border-red-500/40 text-red-400 mx-auto flex items-center justify-center font-bebas text-2xl">
            404
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-red-400 uppercase font-bold">
              PROFILE NOT FOUND
            </span>
            <h1 className="text-3xl font-bebas tracking-wide text-white">
              UNRECOGNIZED MEMBER ID
            </h1>
            <p className="text-xs text-zinc-400 font-poppins leading-relaxed">
              No active MT Production digital identity found for slug <span className="font-mono text-[#FFD700]">"{slug}"</span>.
            </p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <Link
              to="/card/sonu"
              className="py-3 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase text-center transition-all"
            >
              VIEW SONU'S V-CARD (SAMPLE)
            </Link>
            <Link
              to="/members"
              className="py-3 px-4 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat font-bold text-xs tracking-widest uppercase text-center transition-all"
            >
              BROWSE MEMBER DIRECTORY
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white pt-24 pb-20 overflow-x-hidden selection:bg-[#FFD700] selection:text-black">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-black/95 border border-[#FFD700] text-[#FFD700] px-4 py-3 shadow-[0_0_30px_rgba(255,215,0,0.3)] flex items-center gap-2 font-montserrat text-xs tracking-wider uppercase font-bold animate-in fade-in slide-in-from-bottom-4">
          <Check className="w-4 h-4 text-[#FFD700]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Profile Viewport */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Navigation Breadcrumb / Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            to="/members"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest text-zinc-400 hover:text-[#FFD700] uppercase transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
            <span>MEMBER DIRECTORY</span>
          </Link>

          <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>VERIFIED IDENTITY // {member.memberId}</span>
          </div>
        </div>

        {/* 3D Digital Card Presentation Stage */}
        <section className="flex flex-col items-center space-y-6">
          <DigitalCard3D
            member={member}
            isFlipped={isFlipped}
            onFlipToggle={() => setIsFlipped((prev) => !prev)}
            showControls={true}
          />
        </section>

        {/* Member Identity & Bio Section */}
        <section className="bg-[#141414] border border-white/10 p-6 sm:p-8 space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-none">
                  {member.name}
                </h1>
                <span className="px-2 py-0.5 border border-[#FFD700]/40 text-[#FFD700] text-[10px] font-mono font-bold">
                  {member.memberId}
                </span>
              </div>
              <p className="text-sm font-montserrat tracking-wider uppercase text-[#FFD700] font-bold">
                {member.designation}
              </p>
              <p className="text-xs font-mono text-zinc-400">
                {member.company} • {member.tagline}
              </p>
            </div>

            {/* Quick QR Trigger */}
            <button
              onClick={() => setShowQRModal(true)}
              className="p-3 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/10 hover:border-[#FFD700] text-zinc-300 transition-all flex items-center justify-center gap-2 font-montserrat text-xs font-bold tracking-widest uppercase cursor-pointer shrink-0"
              aria-label="View QR Code"
            >
              <QrCode className="w-4 h-4" />
              <span>SHOW QR CODE</span>
            </button>
          </div>

          {/* Member Bio (Only rendered when supplied) */}
          {member.bio && (
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold">
                PROFESSIONAL PROFILE // BIOGRAPHY
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 font-poppins leading-relaxed">
                {member.bio}
              </p>
            </div>
          )}

          {/* Action Hub: Save Contact, Share Profile, Copy Link */}
          <div className="space-y-3 pt-2">
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold block">
              IDENTITY DISPATCH ACTIONS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Save Contact (.vcf) */}
              <button
                type="button"
                onClick={handleSaveContact}
                className="py-3.5 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,215,0,0.2)]"
              >
                <Download className="w-4 h-4" />
                <span>SAVE CONTACT (.VCF)</span>
              </button>

              {/* Share Profile */}
              <button
                type="button"
                onClick={handleShareProfile}
                className="py-3.5 px-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-montserrat font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all cursor-pointer"
              >
                {shareSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>SHARED</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>SHARE PROFILE</span>
                  </>
                )}
              </button>

              {/* Copy Link */}
              <button
                type="button"
                onClick={handleCopyLink}
                className="py-3.5 px-4 border border-white/20 hover:border-[#FFD700] text-zinc-200 hover:text-[#FFD700] font-montserrat font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>COPY LINK</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Contact & Social Links (Only rendered when supplied) */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-semibold block">
              OFFICIAL VERIFIED CHANNELS
            </span>
            <div className="flex flex-wrap gap-3">
              {member.contact?.email && (
                <a
                  href={`mailto:${member.contact.email}?subject=Inquiry%20for%20${member.name}%20via%20Digital%20V-Card`}
                  className="px-3.5 py-2 bg-black/60 border border-white/10 hover:border-[#FFD700] text-zinc-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FFD700]" />
                  <span>{member.contact.email}</span>
                </a>
              )}

              {member.contact?.phone && (
                <a
                  href={`tel:${member.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="px-3.5 py-2 bg-black/60 border border-white/10 hover:border-[#FFD700] text-zinc-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{member.contact.phone}</span>
                </a>
              )}

              {member.instagram && (
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-black/60 border border-white/10 hover:border-[#E50914] text-zinc-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </a>
              )}

              {member.website && (
                <a
                  href={member.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-black/60 border border-white/10 hover:border-[#FFD700] text-zinc-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[#FFD700]" />
                  <span>STUDIO WEBSITE</span>
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Footer Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs font-montserrat tracking-widest text-zinc-400">
          <Link
            to="/"
            className="hover:text-[#FFD700] uppercase transition-colors"
          >
            ← BACK TO V-CARD SYSTEM HOME
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/members"
              className="hover:text-[#FFD700] uppercase transition-colors flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              <span>ALL MEMBERS</span>
            </Link>
            <span>•</span>
            <Link
              to="/studio"
              className="hover:text-[#FFD700] uppercase transition-colors"
            >
              MT PRODUCTION STUDIO
            </Link>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQRModal && (
        <QRCodeModal
          member={member}
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
        />
      )}
    </div>
  );
};

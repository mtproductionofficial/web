import React from 'react';
import { Download, Share2, QrCode, RefreshCw } from 'lucide-react';
import { VCardProfile, downloadVCardFile } from '../../data/vcardData';

interface VCardControlsProps {
  card: VCardProfile;
  autoFlip: boolean;
  onToggleAutoFlip: () => void;
  onOpenQR: () => void;
  onNotify: (msg: string) => void;
  profileUrl?: string;
  className?: string;
}

export const VCardControls: React.FC<VCardControlsProps> = ({
  card,
  autoFlip,
  onToggleAutoFlip,
  onOpenQR,
  onNotify,
  profileUrl,
  className = '',
}) => {
  const effectiveUrl =
    profileUrl ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/vcard/${card.slug}`
      : `https://mtproductionofficial.github.io/web/#/vcard/${card.slug}`);

  // Handle Save to Phone (.vcf download)
  const handleSaveToPhone = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      downloadVCardFile(card);
      onNotify('Contact pass (.vcf) saved to your device');
    } catch (err) {
      console.error('Download error:', err);
      onNotify('Unable to generate contact file');
    }
  };

  // Handle Share / Add to Wallet
  const handleShareOrWallet = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${card.name} — MT Production Digital ID`,
          text: `MT Production Digital ID Pass for ${card.name} (${card.title}). Pass: ${card.badgeNumber}.`,
          url: effectiveUrl,
        });
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          // Fallback to clipboard
          copyToClipboard();
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard
        .writeText(effectiveUrl)
        .then(() => {
          onNotify('Digital ID pass link copied to clipboard');
        })
        .catch(() => {
          onNotify('Failed to copy link');
        });
    } else {
      onNotify('Link sharing not supported on this device');
    }
  };

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2.5 max-w-lg mx-auto ${className}`}>
      {/* ＋ Save to Phone (Primary Action) */}
      <button
        onClick={handleSaveToPhone}
        className="px-4 py-2.5 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all active:scale-95 shadow-[0_4px_20px_rgba(255,215,0,0.25)] cursor-pointer"
        title="Download .vcf contact card directly to phone contacts"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Save to Phone</span>
      </button>

      {/* ▣ Add to Wallet / Share ID */}
      <button
        onClick={handleShareOrWallet}
        className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/15 font-montserrat font-semibold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer backdrop-blur-sm"
        title="Share profile link or add to wallet"
      >
        <Share2 className="w-3.5 h-3.5 text-[#FFD700]" />
        <span>Share / Wallet</span>
      </button>

      {/* ⌁ Open QR */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onOpenQR();
        }}
        className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/15 font-montserrat font-semibold text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer backdrop-blur-sm"
        title="View scannable QR Code"
      >
        <QrCode className="w-3.5 h-3.5 text-[#E50914]" />
        <span>Open QR</span>
      </button>

      {/* Auto Flip Toggle */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleAutoFlip();
        }}
        className={`px-3.5 py-2.5 border font-mono text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
          autoFlip
            ? 'bg-[#FFD700]/20 border-[#FFD700] text-[#FFD700]'
            : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
        }`}
        title="Toggle automated 3D card rotation"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${autoFlip ? 'animate-spin' : ''}`} />
        <span>Auto: {autoFlip ? 'ON' : 'OFF'}</span>
      </button>
    </div>
  );
};

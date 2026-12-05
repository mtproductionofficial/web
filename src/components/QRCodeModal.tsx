import React, { useRef, useState, useEffect } from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import { X, Download, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';
import { Member } from '../data/members';
import { getMemberProfileUrl, SITE_CONFIG, isProductionEnvironment } from '../config/siteConfig';

interface QRCodeModalProps {
  member: Member;
  isOpen: boolean;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  member,
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const profileUrl = getMemberProfileUrl(member.slug);
  const isProd = isProductionEnvironment();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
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
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy profile URL:', err);
    }
  };

  const handleDownloadQR = () => {
    setDownloading(true);
    try {
      const canvas = canvasRef.current?.querySelector('canvas');
      if (canvas) {
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `${member.slug}-mt-production-qr.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
    } catch (err) {
      console.error('Failed to download QR code image:', err);
    } finally {
      setTimeout(() => setDownloading(false), 500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#141414] border border-[#FFD700]/50 max-w-md w-full text-white p-6 sm:p-8 relative shadow-[0_0_60px_rgba(255,215,0,0.15)] space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close QR Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#FFD700] uppercase font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>MEMBER DIGITAL IDENTITY // QR RELAY</span>
          </div>
          <h3 id="qr-modal-title" className="text-2xl sm:text-3xl font-bebas tracking-wide text-white">
            {member.name}'S DIGITAL V-CARD
          </h3>
          <p className="text-xs text-zinc-400 font-poppins">
            Scan to instantly view profile and save contact to your device.
          </p>
        </div>

        {/* QR Code Canvas Frame */}
        <div className="flex flex-col items-center justify-center p-6 bg-black border border-white/10 rounded-xl space-y-4">
          <div
            ref={canvasRef}
            className="p-4 bg-white rounded-xl shadow-2xl border-2 border-[#FFD700]"
          >
            {/* Render Canvas for PNG export */}
            <QRCodeCanvas
              value={profileUrl}
              size={200}
              level="H"
              includeMargin={true}
              imageSettings={{
                src: './favicon.svg',
                x: undefined,
                y: undefined,
                height: 28,
                width: 28,
                excavate: true,
              }}
            />
          </div>

          <div className="text-center space-y-1">
            <span className="text-[11px] font-mono text-[#FFD700] font-bold tracking-wider">
              MEMBER ID: {member.memberId}
            </span>
            <p className="text-[10px] font-mono text-zinc-400 break-all max-w-[280px]">
              {profileUrl}
            </p>
          </div>
        </div>

        {/* Environment Notice if in preview */}
        {!isProd && (
          <div className="p-2.5 bg-amber-950/30 border border-amber-500/40 text-[10px] font-mono text-amber-200 text-center">
            Notice: Testing in preview environment. When deployed to Netlify, QR encodes the live production URL.
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={handleDownloadQR}
            disabled={downloading}
            className="py-3 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloading ? 'SAVING...' : 'SAVE QR IMAGE'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="py-3 px-4 border border-white/20 hover:border-[#FFD700] text-zinc-200 hover:text-[#FFD700] font-montserrat font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover-lift active:scale-95 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>COPY LINK</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

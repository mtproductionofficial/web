import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { X, Download, Copy, Check, QrCode } from 'lucide-react';
import { VCardProfile } from '../../data/vcardData';

interface QRModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: VCardProfile;
  profileUrl: string;
}

export const QRModal: React.FC<QRModalProps> = ({
  isOpen,
  onClose,
  card,
  profileUrl,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && profileUrl) {
      QRCode.toDataURL(profileUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      })
        .then((url) => setQrDataUrl(url))
        .catch((err) => console.error('QR generation error:', err));
    }
  }, [isOpen, profileUrl]);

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

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const anchor = document.createElement('a');
    anchor.href = qrDataUrl;
    anchor.download = `${card.name.replace(/\s+/g, '_')}_MT_Production_QR.png`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div
        className="relative w-full max-w-sm bg-[#121212] border border-[#FFD700]/30 rounded-2xl p-6 text-center text-white shadow-[0_20px_60px_rgba(0,0,0,0.9)] space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title Lockup */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[#FFD700]/40 text-[#FFD700] text-[10px] font-mono tracking-widest uppercase">
            <QrCode className="w-3 h-3" />
            <span>NFC & QR MATRIX</span>
          </div>
          <h2 id="qr-modal-title" className="text-2xl font-bebas tracking-wide text-white">
            {card.name} · Digital ID QR
          </h2>
          <p className="text-xs text-zinc-400 font-poppins">
            Scan this QR code with any smartphone camera to instantly launch this verified contact card.
          </p>
        </div>

        {/* QR Code Graphic Box */}
        <div className="p-3 bg-white rounded-xl mx-auto w-[220px] h-[220px] flex items-center justify-center shadow-lg border-2 border-[#FFD700]/40">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`${card.name} MT Production QR Code`}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-400 text-xs font-mono">
              Generating Matrix...
            </div>
          )}
        </div>

        {/* Metadata Badge */}
        <div className="text-[11px] font-mono text-zinc-400 border-t border-white/10 pt-3 flex items-center justify-between">
          <span className="text-[#FFD700]">{card.badgeNumber}</span>
          <span className="truncate max-w-[180px]">{card.title}</span>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2 pt-1">
          <button
            onClick={handleDownloadQR}
            className="flex-1 py-2.5 px-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save Image</span>
          </button>

          <button
            onClick={handleCopy}
            className="py-2.5 px-3 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="Copy digital ID URL"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy URL</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

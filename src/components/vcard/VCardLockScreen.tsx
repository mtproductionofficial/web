import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, Unlock, Eye, EyeOff, AlertCircle, ArrowLeft, Shield } from 'lucide-react';
import { VCARD_SECURITY_CONFIG, verifyVCardPasscode } from '../../config/vcardSecurity';

interface VCardLockScreenProps {
  onUnlock: () => void;
}

export const VCardLockScreen: React.FC<VCardLockScreenProps> = ({ onUnlock }) => {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying) return;

    setError(null);
    const cleaned = passcode.trim();

    if (!cleaned) {
      setError('Please enter the security passcode');
      inputRef.current?.focus();
      return;
    }

    setIsVerifying(true);

    // Brief verification check to prevent button mash and provide visual feedback
    setTimeout(() => {
      const isValid = verifyVCardPasscode(cleaned);

      if (isValid) {
        setIsVerifying(false);
        onUnlock();
      } else {
        setIsVerifying(false);
        setError('Invalid passcode. Access denied.');
        setPasscode('');
        inputRef.current?.focus();
      }
    }, 280);
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center px-4 py-16 sm:py-24 bg-[#090909]">
      {/* Subtle ambient lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(212, 175, 55, 0.08) 0%, transparent 65%)',
        }}
      />

      {/* Main Lock Container */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md mx-auto"
      >
        <div className="bg-[#0e0e0e] border border-white/10 rounded-lg p-7 sm:p-9 shadow-2xl backdrop-blur-sm">
          {/* Header & Logo */}
          <div className="text-center mb-8">
            {/* MT Production Logo Mark */}
            <div className="inline-flex items-baseline gap-1 text-2xl font-bebas tracking-widest text-white mb-5 select-none">
              <span>MT</span>
              <span className="text-[#E50914] text-3xl leading-none">.</span>
              <span className="ml-2 text-xs font-montserrat tracking-[0.28em] text-[#AAAAAA] uppercase font-semibold">
                PRODUCTION
              </span>
            </div>

            {/* Minimal Lock Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-13 h-13 rounded-full border border-[#D4AF37]/30 bg-[#141414] flex items-center justify-center p-3 text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.08)]">
                {isVerifying ? (
                  <Shield className="w-6 h-6 animate-pulse text-[#D4AF37]" strokeWidth={1.5} />
                ) : (
                  <Lock className="w-6 h-6 text-[#D4AF37]" strokeWidth={1.5} />
                )}
              </div>
            </div>

            {/* Titles */}
            <h1 className="text-xl sm:text-2xl font-montserrat font-bold tracking-[0.2em] text-white uppercase mb-2">
              {VCARD_SECURITY_CONFIG.HEADING}
            </h1>
            <p className="text-[11px] sm:text-xs font-montserrat tracking-[0.22em] text-[#888888] uppercase">
              {VCARD_SECURITY_CONFIG.SUBHEADING}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label 
                htmlFor="vcard-passcode-input" 
                className="block text-[11px] font-montserrat tracking-[0.18em] text-[#AAAAAA] uppercase mb-2 font-medium"
              >
                Security Passcode
              </label>

              <div className="relative">
                <input
                  ref={inputRef}
                  id="vcard-passcode-input"
                  name="passcode"
                  type={showPasscode ? 'text' : 'password'}
                  inputMode="numeric"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (error) setError(null);
                  }}
                  disabled={isVerifying}
                  placeholder="Enter access code"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  aria-label="Enter V-Card Passcode"
                  aria-invalid={!!error}
                  aria-describedby={error ? 'passcode-error' : undefined}
                  className="w-full bg-[#141414] border border-white/15 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40 text-white placeholder-white/25 text-sm sm:text-base tracking-[0.2em] px-4 py-3 rounded-md transition-all outline-none font-mono disabled:opacity-50"
                />

                {/* Show/Hide Passcode Toggle Button */}
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  tabIndex={-1}
                  aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 p-1.5 transition-colors"
                >
                  {showPasscode ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Discreet Error Message */}
              {error && (
                <motion.div
                  id="passcode-error"
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5 flex items-center gap-1.5 text-xs font-montserrat text-red-400/90 tracking-wide"
                >
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
            </div>

            {/* Gold-Bordered Unlock Access Button */}
            <button
              type="submit"
              disabled={isVerifying}
              className="w-full relative group overflow-hidden bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-montserrat font-semibold text-xs tracking-[0.25em] py-3.5 px-6 rounded-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isVerifying ? (
                <span>VERIFYING...</span>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  <span>UNLOCK ACCESS</span>
                </>
              )}
            </button>
          </form>

          {/* Navigation link back to Home */}
          <div className="mt-7 pt-5 border-t border-white/5 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-montserrat tracking-[0.16em] text-white/40 hover:text-white/80 transition-colors uppercase"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to MT Production Home</span>
            </Link>
          </div>
        </div>

        {/* Security watermark footer */}
        <p className="mt-4 text-center text-[10px] font-montserrat tracking-[0.15em] text-white/20 uppercase">
          MT Production · Internal Credential Verification
        </p>
      </motion.div>
    </div>
  );
};

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_INFO, INQUIRY_CATEGORIES } from '../data/studioData';
import {
  Mail,
  Copy,
  Check,
  Instagram,
  ArrowUpRight,
  Send,
  ShieldCheck,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { Reveal } from '../components/MotionSystem';
import {
  sendInquiryForm,
  validateInquiryForm,
  checkSpamAndRateLimit,
  InquiryFormData,
  ValidationErrors,
  EMAILJS_CONFIG,
} from '../services/emailService';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Form states mapping directly to EmailJS template variables:
  // name, email, inquiry_type, phone, message
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    inquiry_type: INQUIRY_CATEGORIES[0] as string,
    message: '',
  });

  // Anti-spam honeypot (invisible to humans)
  const [honeypot, setHoneypot] = useState('');

  // Status & validation states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    inquiry_type: string;
  } | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [, setActiveAreaIndex] = useState<number | null>(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_INFO.primaryEmail);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = STUDIO_INFO.primaryEmail;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${STUDIO_INFO.primaryEmail}`;
    }
  };

  const handleInputChange = (
    field: keyof InquiryFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear field-specific validation error on user typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    // Clear submission error when modifying fields
    if (submissionError) {
      setSubmissionError(null);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;

    // 1. Anti-spam honeypot and client rate limit check
    const spamCheck = checkSpamAndRateLimit(honeypot);
    if (!spamCheck.allowed) {
      setSubmissionError(spamCheck.reason || 'Submission blocked by spam protection.');
      return;
    }

    // 2. Client-side input validation
    const validation = validateInquiryForm(formData);
    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      setSubmissionError('Please correct the highlighted fields before transmission.');
      return;
    }

    if (!formRef.current) {
      setSubmissionError('Form reference not found. Please refresh the page.');
      return;
    }

    // 3. Begin EmailJS transmission
    setIsSubmitting(true);
    setSubmissionError(null);

    const result = await sendInquiryForm(formRef.current);

    if (result.success) {
      // Store summary before resetting form
      setSubmittedSummary({
        name: formData.name.trim(),
        email: formData.email.trim(),
        inquiry_type: formData.inquiry_type,
      });

      // Clear the form only after confirmed success (Requirement 10)
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiry_type: INQUIRY_CATEGORIES[0] as string,
        message: '',
      });
      setHoneypot('');
      setValidationErrors({});
      setSubmissionSuccess(true);
    } else {
      // Failure: Preserve user's entered form values (Requirement 9)
      setSubmissionError(
        result.errorMessage ||
          'Failed to deliver inquiry to the studio server. Please retry or dispatch via email.'
      );
    }

    setIsSubmitting(false);
  };

  const handleResetForNewInquiry = () => {
    setSubmissionSuccess(false);
    setSubmittedSummary(null);
    setSubmissionError(null);
    setValidationErrors({});
  };

  // Fallback mailto link when EmailJS or network experiences an outage
  const buildMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[${formData.inquiry_type || 'General'}] Production Inquiry from ${formData.name || 'Client'}`
    );
    const body = encodeURIComponent(
      `Hello Sonu & MT Production Team,\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nScope: ${formData.inquiry_type}\n\nProject Overview / Message:\n${formData.message}\n\n---\nDirect dispatch via mtproductionofficial.github.io/web`
    );
    return `mailto:${STUDIO_INFO.primaryEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="pt-28 pb-20 bg-[#090909] text-white">
      {/* Toast Notification with AnimatePresence */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-8 right-8 z-50 bg-black border border-green-500 text-green-400 px-4 py-3 shadow-[0_0_30px_rgba(34,197,94,0.4)] flex items-center gap-2 font-montserrat text-xs tracking-wider uppercase font-bold"
          >
            <Check className="w-4 h-4 text-green-400" />
            <span>Email Copied: {STUDIO_INFO.primaryEmail}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="space-y-4 max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
              <Mail className="w-3.5 h-3.5" />
              <span>STUDIO COMMUNICATIONS & BOOKING CHANNELS</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
              CONTACT & <span className="text-[#FFD700]">INQUIRIES</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-base sm:text-lg font-poppins text-zinc-300">
              Direct dispatch channels to MT Production ownership, directors, and production managers.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Primary Communication Channels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Official Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            {/* Primary Email Card with Gold Glow Halo */}
            <Reveal delay={0.05}>
              <div className="p-8 bg-[#141414] border-2 border-[#FFD700]/80 relative overflow-hidden box-glow-gold space-y-6 hover-lift">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-[#FFD700] tracking-widest uppercase font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
                    <span>PRIMARY STUDIO INBOX</span>
                  </span>
                  <p className="text-xl sm:text-2xl font-mono text-white font-bold break-all">
                    {STUDIO_INFO.primaryEmail}
                  </p>
                  <p className="text-xs text-zinc-400 font-poppins">
                    Direct line to Founder Sonu & Executive Production.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`mailto:${STUDIO_INFO.primaryEmail}?subject=MT%20Production%20Inquiry&body=Hello%20MT%20Production%20Team%2C%0A%0AI%20would%20like%20to%20inquire%20regarding...`}
                    className="flex-1 py-3 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase text-center hover-lift active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>EMAIL MT PRODUCTION</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="py-3 px-4 border border-white/20 hover:border-[#FFD700] text-zinc-300 hover:text-[#FFD700] font-montserrat text-xs tracking-widest uppercase hover-lift active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-400" />
                        <span className="text-green-400 font-bold">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY EMAIL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Official Instagram Channel */}
            <Reveal delay={0.1}>
              <div className="p-6 bg-[#141414] border border-white/10 space-y-4 hover:border-[#E50914]/60 hover-lift transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914]">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-montserrat tracking-widest text-[#AAAAAA] uppercase">
                        OFFICIAL SOCIAL CHANNEL
                      </span>
                      <h3 className="text-lg font-bebas tracking-wide text-white">
                        {STUDIO_INFO.instagramHandle}
                      </h3>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 font-poppins">
                  Live on-set stories, behind-the-scenes cinematography clips, and premier announcements.
                </p>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-montserrat font-bold tracking-widest text-[#E50914] hover:text-red-400 uppercase group"
                >
                  <span>OPEN INSTAGRAM PROFILE</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </Reveal>

            {/* Inquiry Scope: 7 Focus Areas */}
            <Reveal delay={0.15}>
              <div className="space-y-3">
                <h3 className="text-xs font-montserrat tracking-[0.25em] uppercase text-zinc-400 font-bold border-b border-white/10 pb-2">
                  INQUIRY SCOPE (7 FOCUS AREAS)
                </h3>
                <div className="space-y-1.5">
                  {INQUIRY_CATEGORIES.map((cat, idx) => (
                    <div
                      key={cat}
                      onMouseEnter={() => setActiveAreaIndex(idx)}
                      onMouseLeave={() => setActiveAreaIndex(null)}
                      onClick={() => handleInputChange('inquiry_type', cat)}
                      className="p-3 bg-[#141414] border border-white/5 hover:border-[#FFD700]/50 hover-lift transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-zinc-500 group-hover:text-[#FFD700] transition-colors">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-montserrat tracking-wider text-zinc-300 group-hover:text-white uppercase font-semibold transition-colors">
                          {cat}
                        </span>
                      </div>
                      <div className="w-8 h-[2px] bg-white/10 group-hover:w-12 group-hover:bg-[#FFD700] transition-all duration-300" />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Direct Transmission Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="bg-[#141414] border border-white/10 p-8 sm:p-10 space-y-6 hover-lift relative overflow-hidden">
                {/* Header Lockup */}
                <div className="space-y-2 border-b border-white/10 pb-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-montserrat tracking-[0.25em] uppercase text-[#FFD700] font-bold">
                      COMMUNICATION PORTAL
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 border border-white/10">
                      SERVICE // {EMAILJS_CONFIG.serviceId}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bebas tracking-wide text-white">
                    TRANSMIT PROJECT BRIEF
                  </h2>
                  <p className="text-xs text-zinc-400 font-poppins">
                    Direct automated dispatch securely relayed to Sonu & Executive Desk ({STUDIO_INFO.primaryEmail}).
                  </p>
                </div>

                {/* Success View State */}
                <AnimatePresence mode="wait">
                  {submissionSuccess ? (
                    <motion.div
                      key="success-card"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="p-6 sm:p-8 bg-black/80 border-2 border-[#FFD700] space-y-6 shadow-[0_0_40px_rgba(255,215,0,0.2)]"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-[#FFD700]/10 border border-[#FFD700] text-[#FFD700] rounded-none shrink-0">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono tracking-widest text-[#FFD700] uppercase font-bold">
                            DELIVERY ACCEPTED // 200 OK
                          </span>
                          <h3 className="text-2xl font-bebas tracking-wide text-white">
                            TRANSMISSION CONFIRMED
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-300 font-poppins leading-relaxed">
                            Thank you, <span className="text-white font-semibold">{submittedSummary?.name}</span>. Your project brief has been accepted and delivered to Sonu at <span className="text-[#FFD700] font-mono">{STUDIO_INFO.primaryEmail}</span>.
                          </p>
                        </div>
                      </div>

                      {/* Transmission telemetry receipt */}
                      <div className="p-4 bg-white/5 border border-white/10 text-xs font-mono space-y-2 text-zinc-300">
                        <div className="flex justify-between border-b border-white/5 pb-1.5">
                          <span className="text-zinc-500 uppercase">INQUIRY SCOPE:</span>
                          <span className="text-[#FFD700] font-semibold">{submittedSummary?.inquiry_type}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-1.5">
                          <span className="text-zinc-500 uppercase">REPLY ROUTE:</span>
                          <span className="text-white">{submittedSummary?.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-500 uppercase">RESPONSE SLA:</span>
                          <span className="text-emerald-400 font-bold">&lt; 24 HOURS</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                          type="button"
                          onClick={handleResetForNewInquiry}
                          className="flex-1 py-3.5 px-4 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>TRANSMIT ANOTHER INQUIRY</span>
                        </button>

                        <a
                          href={`mailto:${STUDIO_INFO.primaryEmail}`}
                          className="py-3.5 px-4 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-colors text-center"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>DIRECT INBOX</span>
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    /* Inquiry Form with EmailJS Binding */
                    <form
                      key="active-form"
                      ref={formRef}
                      onSubmit={handleFormSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      {/* Anti-spam honeypot input (hidden from humans and screen readers) */}
                      <div
                        style={{
                          position: 'absolute',
                          left: '-9999px',
                          opacity: 0,
                          pointerEvents: 'none',
                        }}
                        aria-hidden="true"
                      >
                        <label htmlFor="hp_comment_check">Leave this field blank</label>
                        <input
                          id="hp_comment_check"
                          type="text"
                          name="_hp_address_trap"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                        />
                      </div>

                      {/* Row 1: Name and Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Variable: name */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-name"
                            className="text-xs font-montserrat tracking-wider uppercase text-zinc-300 font-semibold flex items-center justify-between"
                          >
                            <span>Your Name *</span>
                            {validationErrors.name && (
                              <span className="text-[10px] text-red-400 font-mono lowercase tracking-normal">
                                required
                              </span>
                            )}
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            disabled={isSubmitting}
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            placeholder="e.g. Alex Mercer"
                            className={`w-full bg-black/60 border px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors ${
                              validationErrors.name
                                ? 'border-red-500/80 focus:border-red-400 bg-red-950/10'
                                : 'border-white/10 focus:border-[#FFD700]'
                            }`}
                          />
                          {validationErrors.name && (
                            <p className="text-[11px] text-red-400 font-poppins">
                              {validationErrors.name}
                            </p>
                          )}
                        </div>

                        {/* Variable: email */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-email"
                            className="text-xs font-montserrat tracking-wider uppercase text-zinc-300 font-semibold flex items-center justify-between"
                          >
                            <span>Your Email Address *</span>
                            {validationErrors.email && (
                              <span className="text-[10px] text-red-400 font-mono lowercase tracking-normal">
                                invalid
                              </span>
                            )}
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            disabled={isSubmitting}
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="e.g. alex@studio.com"
                            className={`w-full bg-black/60 border px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors ${
                              validationErrors.email
                                ? 'border-red-500/80 focus:border-red-400 bg-red-950/10'
                                : 'border-white/10 focus:border-[#FFD700]'
                            }`}
                          />
                          {validationErrors.email && (
                            <p className="text-[11px] text-red-400 font-poppins">
                              {validationErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Row 2: Phone and Inquiry Type */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Variable: phone */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-phone"
                            className="text-xs font-montserrat tracking-wider uppercase text-zinc-300 font-semibold flex items-center gap-1.5"
                          >
                            <Phone className="w-3 h-3 text-[#FFD700]" />
                            <span>Phone / WhatsApp</span>
                            <span className="text-[10px] text-zinc-500 font-mono lowercase">(optional)</span>
                          </label>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            disabled={isSubmitting}
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            className={`w-full bg-black/60 border px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors ${
                              validationErrors.phone
                                ? 'border-red-500/80 focus:border-red-400 bg-red-950/10'
                                : 'border-white/10 focus:border-[#FFD700]'
                            }`}
                          />
                          {validationErrors.phone && (
                            <p className="text-[11px] text-red-400 font-poppins">
                              {validationErrors.phone}
                            </p>
                          )}
                        </div>

                        {/* Variable: inquiry_type */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-type"
                            className="text-xs font-montserrat tracking-wider uppercase text-zinc-300 font-semibold block"
                          >
                            Inquiry Type *
                          </label>
                          <select
                            id="contact-type"
                            name="inquiry_type"
                            disabled={isSubmitting}
                            value={formData.inquiry_type}
                            onChange={(e) => handleInputChange('inquiry_type', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 focus:border-[#FFD700] px-4 py-3 text-sm text-white outline-none transition-colors cursor-pointer"
                          >
                            {INQUIRY_CATEGORIES.map((category) => (
                              <option key={category} value={category} className="bg-zinc-900 text-white">
                                {category}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Variable: message */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-message"
                          className="text-xs font-montserrat tracking-wider uppercase text-zinc-300 font-semibold flex items-center justify-between"
                        >
                          <span>Project Details / Message *</span>
                          {validationErrors.message && (
                            <span className="text-[10px] text-red-400 font-mono lowercase tracking-normal">
                              min 10 chars
                            </span>
                          )}
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          disabled={isSubmitting}
                          rows={5}
                          value={formData.message}
                          onChange={(e) => handleInputChange('message', e.target.value)}
                          placeholder="Tell us about your production scope, timeline, budget parameters, and creative goals..."
                          className={`w-full bg-black/60 border px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none ${
                            validationErrors.message
                              ? 'border-red-500/80 focus:border-red-400 bg-red-950/10'
                              : 'border-white/10 focus:border-[#FFD700]'
                          }`}
                        />
                        {validationErrors.message && (
                          <p className="text-[11px] text-red-400 font-poppins">
                            {validationErrors.message}
                          </p>
                        )}
                      </div>

                      {/* Error state banner (Preserves form data on failure) */}
                      {submissionError && (
                        <div className="p-4 bg-red-950/40 border border-red-500/60 text-xs text-red-200 font-poppins flex items-start gap-3">
                          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <div className="space-y-2 flex-1">
                            <p className="font-semibold text-red-300">{submissionError}</p>
                            <p className="text-zinc-400 text-[11px]">
                              Your form content has been preserved. You may retry transmission or launch your default mail client directly.
                            </p>
                            <div>
                              <a
                                href={buildMailtoFallback()}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFD700] text-black font-montserrat font-bold text-[10px] tracking-wider uppercase hover:bg-yellow-400 transition-colors"
                              >
                                <Mail className="w-3 h-3" />
                                <span>OPEN PREFILLED EMAIL CLIENT</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Submit Button with Loading State & Duplicate Submission Prevention */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 font-montserrat font-bold text-xs tracking-[0.25em] uppercase transition-all flex items-center justify-center gap-2 ${
                          isSubmitting
                            ? 'bg-[#FFD700]/70 text-black cursor-not-allowed'
                            : 'bg-[#FFD700] hover:bg-yellow-400 text-black hover-lift active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(255,215,0,0.25)]'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-black" />
                            <span>TRANSMITTING BRIEF TO WARRIORSONU2@GMAIL.COM...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>DISPATCH TO WARRIORSONU2@GMAIL.COM</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </AnimatePresence>

                <div className="pt-2 flex items-center justify-between text-[11px] text-zinc-400 font-poppins border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Submissions routed under official MT Production Privacy terms.</span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 hidden sm:inline">
                    RELAY: EMAILJS • WARRIORSONU2@GMAIL.COM
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { X, Save, Trash2, Upload, AlertCircle, Eye, RefreshCw } from 'lucide-react';
import { VCardProfile, saveCustomVCard, deleteCustomVCard } from '../../data/vcardData';
import { VCard3D } from './VCard3D';

interface CardEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCard?: VCardProfile | null;
  onSaved: (card: VCardProfile) => void;
  onDeleted?: (id: string) => void;
}

export const CardEditorModal: React.FC<CardEditorModalProps> = ({
  isOpen,
  onClose,
  initialCard,
  onSaved,
  onDeleted,
}) => {
  const [formData, setFormData] = useState<Partial<VCardProfile>>({
    name: '',
    slug: '',
    codename: '',
    title: '',
    department: 'Direction & Staging',
    badgeNumber: `MT-${Math.floor(100000 + Math.random() * 900000)}`,
    company: 'MT Production',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    phone: '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: '9811971094',
    email: 'warriorsonu2@gmail.com',
    website: 'https://mtproductionofficial.github.io/web',
    location: 'India',
    bio: '',
    quote: '',
    bloodGroup: 'O+',
    dob: '2000-01-01',
    issueDate: '2024-01-01',
    expiryDate: '2027-12-31',
    securityClearance: 'LEVEL 4 // CREW PASS',
    skills: ['Cinematography', 'Direction'],
    credits: ['MT Production Project 2024'],
    socials: {
      instagram: 'https://www.instagram.com/mtproductionofficial/',
    },
  });

  const [skillsInput, setSkillsInput] = useState('');
  const [creditsInput, setCreditsInput] = useState('');
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialCard) {
      setFormData({ ...initialCard });
      setSkillsInput(initialCard.skills?.join(', ') || '');
      setCreditsInput(initialCard.credits?.join('; ') || '');
    } else {
      const generatedId = `pass-${Date.now().toString(36)}`;
      setFormData({
        id: generatedId,
        slug: `crew-${Math.floor(100 + Math.random() * 900)}`,
        name: '',
        codename: '',
        title: '',
        department: 'Production & Crew',
        badgeNumber: `MT-${Math.floor(240000 + Math.random() * 9000)}`,
        company: 'MT Production',
        avatar: './images/sonu.jpg',
        phone: '+91 98119 71094',
        rawPhone: '9811971094',
        whatsapp: '9811971094',
        email: 'warriorsonu2@gmail.com',
        website: 'https://mtproductionofficial.github.io/web',
        location: 'India',
        bio: 'MT Production digital pass holder and creative crew operative.',
        quote: '',
        bloodGroup: 'O+',
        dob: '2000-01-01',
        issueDate: '2024-01-01',
        expiryDate: '2027-12-31',
        securityClearance: 'LEVEL 4 // CREW PASS',
        skills: ['Production Support'],
        credits: ['MT Production Studio Slate'],
        socials: {
          instagram: 'https://www.instagram.com/mtproductionofficial/',
        },
      });
      setSkillsInput('Production Support');
      setCreditsInput('MT Production Studio Slate');
    }
    setConfirmDelete(false);
    setErrorMessage(null);
  }, [initialCard, isOpen]);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrorMessage('Image size must be under 2MB for browser local storage.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData((prev) => ({
            ...prev,
            avatar: event.target?.result as string,
          }));
          setErrorMessage(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      setErrorMessage('Full name is required.');
      return;
    }
    if (!formData.title?.trim()) {
      setErrorMessage('Professional designation is required.');
      return;
    }

    const safeSlug = (formData.slug || formData.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const parsedSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedCredits = creditsInput
      .split(';')
      .map((c) => c.trim())
      .filter(Boolean);

    const fullCard: VCardProfile = {
      id: formData.id || `custom-${Date.now()}`,
      slug: safeSlug || `card-${Date.now()}`,
      name: formData.name.trim(),
      codename: formData.codename?.trim() || undefined,
      title: formData.title.trim(),
      department: formData.department || 'Production & Crew',
      badgeNumber: formData.badgeNumber || 'MT-PASS',
      company: formData.company || 'MT Production',
      avatar: formData.avatar || './images/sonu.jpg',
      phone: formData.phone || '+91 98119 71094',
      rawPhone: (formData.phone || '').replace(/\D/g, '') || '9811971094',
      whatsapp: formData.whatsapp || '9811971094',
      email: formData.email || 'warriorsonu2@gmail.com',
      website: formData.website || 'https://mtproductionofficial.github.io/web',
      location: formData.location || 'India',
      bio: formData.bio || 'MT Production Verified Crew Member',
      quote: formData.quote || undefined,
      bloodGroup: formData.bloodGroup || undefined,
      dob: formData.dob || undefined,
      issueDate: formData.issueDate || '2024-01-01',
      expiryDate: formData.expiryDate || '2027-12-31',
      securityClearance: formData.securityClearance || 'LEVEL 4 // CREW PASS',
      skills: parsedSkills.length ? parsedSkills : ['Production'],
      credits: parsedCredits.length ? parsedCredits : ['MT Production'],
      socials: {
        instagram: formData.socials?.instagram || undefined,
        linkedin: formData.socials?.linkedin || undefined,
      },
      isCustom: true,
    };

    saveCustomVCard(fullCard);
    onSaved(fullCard);
    onClose();
  };

  const handleDelete = () => {
    if (initialCard?.id) {
      deleteCustomVCard(initialCard.id);
      if (onDeleted) onDeleted(initialCard.id);
      onClose();
    }
  };

  // Build preview object
  const previewCard: VCardProfile = {
    id: formData.id || 'preview',
    slug: formData.slug || 'preview',
    name: formData.name || 'FULL OPERATIVE NAME',
    codename: formData.codename || 'CALLSIGN',
    title: formData.title || 'OPERATIVE DESIGNATION',
    department: formData.department || 'CREW DEPT',
    badgeNumber: formData.badgeNumber || 'MT-240099',
    company: formData.company || 'MT Production',
    avatar: formData.avatar || './images/sonu.jpg',
    phone: formData.phone || '+91 98119 71094',
    rawPhone: '9811971094',
    whatsapp: formData.whatsapp || '9811971094',
    email: formData.email || 'warriorsonu2@gmail.com',
    website: formData.website || 'https://mtproductionofficial.github.io/web',
    location: formData.location || 'India',
    bio: formData.bio || 'Operative biography',
    bloodGroup: formData.bloodGroup || 'O+',
    dob: formData.dob || '2000-01-01',
    issueDate: '2024-01-01',
    expiryDate: '2027-12-31',
    securityClearance: formData.securityClearance || 'LEVEL 4',
    skills: skillsInput ? skillsInput.split(',').map((s) => s.trim()) : ['Cinema'],
    credits: creditsInput ? creditsInput.split(';').map((s) => s.trim()) : ['MT Production'],
    socials: formData.socials || {},
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
    >
      <div
        className="relative w-full max-w-4xl bg-[#141414] border border-[#FFD700]/30 rounded-2xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.95)] my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-black/90 border-b border-white/10 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-sm bg-[#FFD700] text-black font-bebas flex items-center justify-center font-bold">
              ID
            </div>
            <div>
              <h2 id="editor-modal-title" className="text-xl font-bebas tracking-wide text-white leading-none">
                {initialCard ? 'EDIT DIGITAL CREW PASS' : 'CREATE DIGITAL PASS'}
              </h2>
              <span className="text-[10px] font-mono text-[#FFD700] tracking-widest uppercase">
                STUDIO IDENTITY STUDIO PROTOTYPE (LOCAL STORAGE)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white/5 border border-white/10 rounded p-0.5 text-xs font-montserrat">
              <button
                type="button"
                onClick={() => setActiveTab('form')}
                className={`px-3 py-1 uppercase tracking-wider text-[11px] font-semibold transition-colors cursor-pointer ${
                  activeTab === 'form' ? 'bg-[#FFD700] text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Form
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 uppercase tracking-wider text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                  activeTab === 'preview' ? 'bg-[#FFD700] text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>3D Preview</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-2"
              aria-label="Close editor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notice Banner */}
        <div className="bg-amber-950/30 border-b border-amber-500/20 px-6 py-2 text-[11px] text-amber-200/90 font-poppins flex items-center gap-2 shrink-0">
          <AlertCircle className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
          <span>
            Cards are stored locally in your browser storage (`localStorage`). You can preview 3D interaction, download `.vcf`, and share links.
          </span>
        </div>

        {/* Body Stage */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'preview' ? (
            <div className="flex flex-col items-center justify-center py-4 space-y-4">
              <VCard3D card={previewCard} />
              <p className="text-xs text-zinc-400 font-mono">
                Click the card above to inspect front & back simulation.
              </p>
            </div>
          ) : (
            <form id="card-editor-form" onSubmit={handleSave} className="space-y-6">
              {errorMessage && (
                <div className="p-3 bg-red-950/40 border border-red-500/50 text-xs text-red-200 font-poppins">
                  {errorMessage}
                </div>
              )}

              {/* Photo & Core Identity */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-white/10 pb-6">
                {/* Photo Upload / URL */}
                <div className="md:col-span-4 space-y-3">
                  <span className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                    Pass Portrait Image
                  </span>
                  <div className="relative aspect-[3/4] w-full max-w-[200px] mx-auto rounded-xl overflow-hidden border border-white/20 bg-black">
                    <img
                      src={formData.avatar}
                      alt="Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="w-full py-2 px-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-montserrat uppercase tracking-wider font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors text-center">
                      <Upload className="w-3.5 h-3.5 text-[#FFD700]" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </label>
                    <input
                      type="url"
                      placeholder="Or enter Image URL"
                      value={formData.avatar || ''}
                      onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                      className="w-full bg-black/60 border border-white/10 px-3 py-2 text-xs text-zinc-300 outline-none focus:border-[#FFD700]"
                    />
                  </div>
                </div>

                {/* Identity Inputs */}
                <div className="md:col-span-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name || ''}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FFD700]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        URL Slug (/vcard/...) *
                      </label>
                      <input
                        type="text"
                        value={formData.slug || ''}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        placeholder="e.g. rahul"
                        className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FFD700] font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        Designation / Role *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. LEAD CINEMATOGRAPHER"
                        className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FFD700]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        Department
                      </label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FFD700] cursor-pointer"
                      >
                        <option value="Leadership & Executive">Leadership & Executive</option>
                        <option value="Writing & Narrative">Writing & Narrative</option>
                        <option value="Direction & Staging">Direction & Staging</option>
                        <option value="Cinematography">Cinematography</option>
                        <option value="Talent & Performance">Talent & Performance</option>
                        <option value="Post-Production & VFX">Post-Production & VFX</option>
                        <option value="Sound Design">Sound Design</option>
                        <option value="Production & Crew">Production & Crew</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        Badge ID
                      </label>
                      <input
                        type="text"
                        value={formData.badgeNumber || ''}
                        onChange={(e) => setFormData({ ...formData, badgeNumber: e.target.value })}
                        placeholder="MT-240101"
                        className="w-full bg-black/60 border border-white/10 px-3 py-2 text-xs text-white font-mono outline-none focus:border-[#FFD700]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        Codename / Callsign
                      </label>
                      <input
                        type="text"
                        value={formData.codename || ''}
                        onChange={(e) => setFormData({ ...formData, codename: e.target.value })}
                        placeholder="e.g. FOCUS"
                        className="w-full bg-black/60 border border-white/10 px-3 py-2 text-xs text-white outline-none focus:border-[#FFD700]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                        Blood Group
                      </label>
                      <input
                        type="text"
                        value={formData.bloodGroup || ''}
                        onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                        placeholder="O+, B+, A+"
                        className="w-full bg-black/60 border border-white/10 px-3 py-2 text-xs text-white outline-none focus:border-[#FFD700]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4 border-b border-white/10 pb-6">
                <h3 className="text-xs font-montserrat uppercase tracking-widest text-[#FFD700] font-bold">
                  TELEMETRY & DIRECT CONTACT CHANNELS
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                      Direct Telephone
                    </label>
                    <input
                      type="text"
                      value={formData.phone || ''}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98119 71094"
                      className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FFD700] font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={formData.whatsapp || ''}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="9811971094"
                      className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FFD700] font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="operative@mtproduction.in"
                      className="w-full bg-black/60 border border-white/10 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FFD700]"
                    />
                  </div>
                </div>
              </div>

              {/* Biography & Skills */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                    Bio & Narrative
                  </label>
                  <textarea
                    rows={3}
                    value={formData.bio || ''}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Short description of operative responsibilities and creative background..."
                    className="w-full bg-black/60 border border-white/10 px-3.5 py-2 text-xs text-white outline-none focus:border-[#FFD700] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                      Skills (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={skillsInput}
                      onChange={(e) => setSkillsInput(e.target.value)}
                      placeholder="Cinematography, Lighting, Arri Mini LF"
                      className="w-full bg-black/60 border border-white/10 px-3.5 py-2 text-xs text-white outline-none focus:border-[#FFD700]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-montserrat uppercase tracking-wider text-zinc-300 font-semibold block">
                      Credits (Semicolon ; separated)
                    </label>
                    <input
                      type="text"
                      value={creditsInput}
                      onChange={(e) => setCreditsInput(e.target.value)}
                      placeholder="WARRIORS (2024); ONE VISION"
                      className="w-full bg-black/60 border border-white/10 px-3.5 py-2 text-xs text-white outline-none focus:border-[#FFD700]"
                    />
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-black/90 border-t border-white/10 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            {initialCard?.isCustom && (
              <>
                {confirmDelete ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-red-400 font-mono">Confirm deletion?</span>
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-montserrat uppercase font-bold"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2 py-1 text-zinc-400 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="text-xs font-montserrat uppercase tracking-wider text-red-400 hover:text-red-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Card</span>
                  </button>
                )}
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs uppercase tracking-wider cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="card-editor-form"
              className="px-5 py-2 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-[0_4px_15px_rgba(255,215,0,0.25)]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Pass</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

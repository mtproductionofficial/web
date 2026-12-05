import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  CreditCard,
  Plus,
  Search,
  Filter,
  Download,
  Share2,
  QrCode,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Upload,
  RefreshCw,
  Radio,
  FileCode,
  Lock,
  ArrowLeft,
} from 'lucide-react';
import {
  VCardProfile,
  getAllVCards,
  downloadVCardFile,
  exportVCardsJSON,
  importVCardsJSON,
} from '../data/vcardData';
import { VCard3D } from '../components/vcard/VCard3D';
import { VCardControls } from '../components/vcard/VCardControls';
import { QRModal } from '../components/vcard/QRModal';
import { Toast } from '../components/vcard/Toast';
import { CardEditorModal } from '../components/vcard/CardEditorModal';
import { Reveal } from '../components/MotionSystem';

export const VCardLanding: React.FC = () => {
  const [cards, setCards] = useState<VCardProfile[]>([]);
  const [selectedCard, setSelectedCard] = useState<VCardProfile | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [autoFlip, setAutoFlip] = useState(false);
  const [qrModalCard, setQrModalCard] = useState<VCardProfile | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<VCardProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDepartment, setActiveDepartment] = useState<string>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const location = useLocation();

  // Load cards from service
  const reloadCards = () => {
    const all = getAllVCards();
    setCards(all);
    if (!selectedCard || !all.find((c) => c.id === selectedCard.id)) {
      setSelectedCard(all[0] || null);
    }
  };

  useEffect(() => {
    reloadCards();
  }, []);

  // Auto-flip timer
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

  // Departments list for interactive filter tabs
  const departments = [
    'ALL',
    'Leadership & Executive',
    'Writing & Narrative',
    'Direction & Staging',
    'Talent & Performance',
    'Post-Production',
  ];

  const filteredCards = cards.filter((card) => {
    const matchesDept =
      activeDepartment === 'ALL' || card.department === activeDepartment;
    const matchesSearch =
      card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.badgeNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (card.codename &&
        card.codename.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  const handleExport = () => {
    const json = exportVCardsJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MT_Production_VCards_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Custom pass backup downloaded');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          const res = importVCardsJSON(content);
          if (res.success) {
            reloadCards();
            showToast(`Imported ${res.count} pass(es) successfully`);
          } else {
            showToast('Invalid backup JSON format');
          }
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#090909] text-white min-h-screen">
      <Toast message={toastMessage} />

      {/* Header Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            {/* Return to MT Production Studio Link */}
            <div className="pb-1">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-[#FFD700] transition-colors uppercase tracking-wider"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>RETURN TO MT PRODUCTION HOME</span>
              </Link>
            </div>

            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
                <Radio className="w-3.5 h-3.5 text-[#FFD700] animate-pulse" />
                <span>DIGITAL IDENTITY & PASS PROTOCOL</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
                MT PRODUCTION <span className="text-[#FFD700]">V-CARD</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="text-base sm:text-lg font-poppins text-zinc-300 leading-relaxed max-w-2xl">
                Official encrypted digital passes for MT Production executive heads, directors, key performers, and technical crew. Fully compatible with Apple Contacts, Google Contacts, and NFC-enabled mobile devices.
              </p>
            </Reveal>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 pt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>NFC-EMBEDDED DIGITAL PASS</span>
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>RFC 6350 VCARD 3.0 STANDARD</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>OFFLINE QR ENGINE</span>
            </div>
          </div>

          {/* Quick Actions Lockup */}
          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setEditingCard(null);
                  setIsEditorOpen(true);
                }}
                className="px-5 py-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-widest uppercase flex items-center gap-2 transition-all hover-lift cursor-pointer shadow-[0_0_25px_rgba(255,215,0,0.25)]"
              >
                <Plus className="w-4 h-4" />
                <span>Create Custom Pass</span>
              </button>

              <button
                onClick={handleExport}
                className="px-4 py-3 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-wider uppercase flex items-center gap-2 transition-colors cursor-pointer"
                title="Backup custom passes to JSON"
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>

              <label className="px-4 py-3 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-wider uppercase flex items-center gap-2 transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Import JSON</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={handleImport}
                />
              </label>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Flagship Interactive 3D Spotlight Stage */}
      {selectedCard && (
        <section className="relative py-16 bg-gradient-to-b from-[#101010] via-[#0b0b0b] to-[#090909] border-b border-white/10 overflow-hidden">
          {/* Subtle backdrop illumination */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center space-y-2 mb-6">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#FFD700] uppercase font-bold">
                FLAGSHIP SPOTLIGHT // INTERACTIVE SIMULATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-bebas tracking-wide text-white">
                INSPECT PASS · {selectedCard.name.toUpperCase()}
              </h2>
              <p className="text-xs text-zinc-400 font-poppins">
                Tap or click the digital ID pass below to flip front/back. Use the action bar to save contact or open QR.
              </p>
            </div>

            {/* 3D Flippable Card Element */}
            <div className="py-2">
              <VCard3D
                card={selectedCard}
                isFlipped={isFlipped}
                onFlipChange={(val) => setIsFlipped(val)}
              />
            </div>

            {/* Reference Action Bar Controls */}
            <div className="mt-4">
              <VCardControls
                card={selectedCard}
                autoFlip={autoFlip}
                onToggleAutoFlip={() => setAutoFlip((prev) => !prev)}
                onOpenQR={() => setQrModalCard(selectedCard)}
                onNotify={showToast}
              />
            </div>

            {/* Direct Profile Link & Card Switcher */}
            <div className="mt-8 pt-6 border-t border-white/10 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <span>DIRECT URL:</span>
                <Link
                  to={`/vcard/${selectedCard.slug}`}
                  className="text-[#FFD700] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>/vcard/{selectedCard.slug}</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <span>SELECT OPERATIVE:</span>
                <select
                  value={selectedCard.slug}
                  onChange={(e) => {
                    const found = cards.find((c) => c.slug === e.target.value);
                    if (found) {
                      setSelectedCard(found);
                      setIsFlipped(false);
                    }
                  }}
                  className="bg-black border border-white/20 text-white px-2.5 py-1 text-xs outline-none focus:border-[#FFD700] cursor-pointer"
                >
                  {cards.map((c) => (
                    <option key={c.id} value={c.slug} className="bg-zinc-900 text-white">
                      {c.name} ({c.badgeNumber})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Directory of All Available Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <span className="text-xs font-mono tracking-widest text-[#FFD700] uppercase font-bold">
              STUDIO DIRECTORY
            </span>
            <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white">
              VERIFIED DIGITAL ID PASSES ({filteredCards.length})
            </h2>
            <p className="text-xs text-zinc-400 font-poppins">
              Browse official MT Production team passes or launch dedicated mobile landing profiles.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, role, ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-white/10 focus:border-[#FFD700] pl-9 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Interactive Filter Tabs (Zero-Pill Discipline: Segmented Controls) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {departments.map((dept) => {
            const isActive = activeDepartment === dept;
            return (
              <button
                key={dept}
                onClick={() => setActiveDepartment(dept)}
                className={`px-3.5 py-2 text-xs font-montserrat tracking-wider uppercase font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#FFD700] text-black border-[#FFD700] font-bold'
                    : 'bg-white/5 text-zinc-400 border-white/10 hover:text-white hover:border-white/30'
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        {filteredCards.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCards.map((card, idx) => {
              const isSelected = selectedCard?.id === card.id;

              return (
                <Reveal key={card.id} delay={idx * 0.04}>
                  <div className="bg-[#141414] border border-white/10 hover:border-[#FFD700]/70 p-6 flex flex-col justify-between space-y-6 transition-all duration-300 hover-lift group relative overflow-hidden">
                    {/* Top Status & Badge Line */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/20 bg-black shrink-0">
                          <img
                            src={card.avatar}
                            alt={card.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover filter contrast-110"
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-2">
                            <span className="text-[#FFD700] font-semibold">{card.badgeNumber}</span>
                            {card.isCustom && (
                              <span className="text-[9px] text-amber-400 font-mono">
                                · CUSTOM PASS
                              </span>
                            )}
                          </div>
                          <h3 className="text-2xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors leading-tight">
                            {card.name}
                          </h3>
                        </div>
                      </div>

                      <button
                        onClick={() => setQrModalCard(card)}
                        className="p-2 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/10 rounded transition-colors text-zinc-300 cursor-pointer"
                        title="Open QR Code"
                      >
                        <QrCode className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Designation & Bio */}
                    <div className="space-y-2">
                      <p className="text-xs font-montserrat tracking-wider uppercase text-[#FFD700] font-bold line-clamp-1">
                        {card.title}
                      </p>
                      <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest line-clamp-1">
                        {card.department}
                      </p>
                      <p className="text-xs text-zinc-400 font-poppins line-clamp-2 leading-relaxed">
                        {card.bio}
                      </p>
                    </div>

                    {/* Metadata strip */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>PHONE: {card.rawPhone}</span>
                      <span>LOC: {card.location}</span>
                    </div>

                    {/* Card Actions */}
                    <div className="flex items-center gap-2 pt-1">
                      <Link
                        to={`/vcard/${card.slug}`}
                        className="flex-1 py-2.5 px-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-wider uppercase text-center flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Open Pass</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => {
                          setSelectedCard(card);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }}
                        className="py-2.5 px-3 border border-white/20 hover:border-white text-zinc-300 hover:text-white font-montserrat text-xs tracking-wider uppercase transition-colors cursor-pointer"
                        title="Load into 3D Spotlight simulator"
                      >
                        Spotlight
                      </button>

                      <button
                        onClick={() => {
                          downloadVCardFile(card);
                          showToast('VCF contact downloaded');
                        }}
                        className="p-2.5 border border-white/20 hover:border-[#FFD700] hover:text-[#FFD700] text-zinc-300 transition-colors cursor-pointer"
                        title="Quick download .vcf"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>

                      {card.isCustom && (
                        <button
                          onClick={() => {
                            setEditingCard(card);
                            setIsEditorOpen(true);
                          }}
                          className="py-2.5 px-2.5 border border-white/20 hover:border-amber-400 text-amber-400 transition-colors text-xs font-mono"
                          title="Edit Custom Card"
                        >
                          EDIT
                        </button>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center bg-[#141414] border border-white/10 space-y-4">
            <CreditCard className="w-8 h-8 text-zinc-500 mx-auto" />
            <h3 className="text-xl font-bebas text-white">NO DIGITAL PASSES FOUND</h3>
            <p className="text-xs text-zinc-400 font-poppins max-w-sm mx-auto">
              No passes match the current filter or search criteria. Reset filters or create a custom pass.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveDepartment('ALL');
              }}
              className="px-4 py-2 bg-[#FFD700] text-black font-montserrat font-bold text-xs uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Security & Verification Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-white/10">
        <div className="p-6 bg-black/60 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#FFD700] shrink-0" />
            <div>
              <span className="text-white font-bold block uppercase">
                AUTHENTICATED MT PRODUCTION PASS NETWORK
              </span>
              <span>
                All contact passes generate standard RFC 6350 compliant files. Direct dispatches route to studio inbox at warriorsonu2@gmail.com.
              </span>
            </div>
          </div>
          <span className="text-[#FFD700] shrink-0">
            JAIPUR HQ • EST. 2024
          </span>
        </div>
      </section>

      {/* QR Modal */}
      {qrModalCard && (
        <QRModal
          isOpen={Boolean(qrModalCard)}
          onClose={() => setQrModalCard(null)}
          card={qrModalCard}
          profileUrl={
            typeof window !== 'undefined'
              ? `${window.location.origin}${window.location.pathname}#/vcard/${qrModalCard.slug}`
              : `https://mtproductionofficial.github.io/web/#/vcard/${qrModalCard.slug}`
          }
        />
      )}

      {/* Card Editor Modal */}
      <CardEditorModal
        isOpen={isEditorOpen}
        onClose={() => {
          setIsEditorOpen(false);
          setEditingCard(null);
        }}
        initialCard={editingCard}
        onSaved={(card) => {
          reloadCards();
          setSelectedCard(card);
          showToast(`Pass for ${card.name} saved successfully`);
        }}
        onDeleted={() => {
          reloadCards();
          showToast('Pass deleted');
        }}
      />
    </div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/studioData';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { Camera, Filter, Eye, Maximize2 } from 'lucide-react';
import { Reveal, MOTION_TOKENS } from '../components/MotionSystem';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="pt-28 pb-20 bg-[#090909] text-white">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
                <Camera className="w-3.5 h-3.5" />
                <span>VISUAL STILLS & FRAME ARCHIVE</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bebas tracking-wide text-white leading-none">
                OUR <span className="text-[#FFD700]">GALLERY</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="text-base sm:text-lg font-montserrat text-zinc-300 font-light italic">
                "A curated collection of our best visual moments."
              </p>
            </Reveal>
          </div>
        </div>

        {/* 7 Category Filter Tabs */}
        <Reveal delay={0.2} direction="down">
          <div className="pt-8 flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-montserrat tracking-wider uppercase font-semibold hover-lift active:scale-95 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FFD700] text-black shadow-[0_0_15px_rgba(255,215,0,0.3)]'
                      : 'bg-[#141414] text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Gallery Grid with layout animation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const indexInFiltered = filteredItems.findIndex((it) => it.id === item.id);
              const isBroken = failedImages[item.id];

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: MOTION_TOKENS.ease.cinematic }}
                  onClick={() => setLightboxIndex(indexInFiltered)}
                  className="group relative bg-[#141414] border border-white/10 hover:border-[#FFD700]/60 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between hover-lift"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setLightboxIndex(indexInFiltered);
                  }}
                  aria-label={`Open still: ${item.title}`}
                >
                  {/* Media Container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    {!isBroken ? (
                      <img
                        src={item.url}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(item.id)}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      /* Designed Fallback */
                      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 p-6 text-center">
                        <div className="w-12 h-12 rounded-full border border-[#FFD700] flex items-center justify-center text-[#FFD700] font-bebas text-lg mb-2">
                          MT.
                        </div>
                        <span className="text-[10px] font-montserrat tracking-widest text-[#FFD700] uppercase font-bold">
                          IMAGE COMING SOON
                        </span>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="p-3 bg-black/70 border border-[#FFD700] text-[#FFD700] rounded-full transform group-hover:scale-110 transition-transform">
                        <Maximize2 className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 border border-white/10 text-[10px] font-montserrat tracking-widest uppercase text-white font-semibold">
                      {item.category}
                    </div>
                  </div>

                  {/* Footer Metadata */}
                  <div className="p-4 space-y-1 bg-[#141414] border-t border-white/5">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                      <span>FRAME {item.number}</span>
                      <span className="text-[10px] text-[#FFD700]">STILL</span>
                    </div>
                    <h3 className="text-xl font-bebas tracking-wide text-white group-hover:text-[#FFD700] transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-poppins line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIndex) => setLightboxIndex(newIndex)}
        />
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../data/studioData';
import { X, ChevronLeft, ChevronRight, Camera, Film } from 'lucide-react';
import { MOTION_TOKENS } from './MotionSystem';

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const [imageError, setImageError] = useState(false);
  const currentItem = items[currentIndex];

  useEffect(() => {
    setImageError(false);
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items.length]);

  if (!currentItem) return null;

  const handlePrev = () => {
    const prev = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    onNavigate(prev);
  };

  const handleNext = () => {
    const next = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    onNavigate(next);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Lightbox"
    >
      {/* Top Header Controls */}
      <div
        className="flex items-center justify-between z-20 pb-2 border-b border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-[#FFD700] font-bold">
            FRAME {currentItem.number} / 0{items.length}
          </span>
          <span className="text-zinc-600">•</span>
          <span className="text-xs font-montserrat tracking-widest uppercase text-zinc-300">
            {currentItem.category}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-zinc-400 hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-[#FFD700] hover-lift active:scale-90 cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-4 z-30 p-3 bg-black/60 hover:bg-[#FFD700] hover:text-black border border-white/20 text-white transition-colors focus:outline-none hover-lift active:scale-90 cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-4 z-30 p-3 bg-black/60 hover:bg-[#FFD700] hover:text-black border border-white/20 text-white transition-colors focus:outline-none hover-lift active:scale-90 cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Image / Fallback View with AnimatePresence */}
        <div className="relative max-w-5xl max-h-[70vh] w-full h-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!imageError ? (
              <motion.img
                key={currentItem.id}
                src={currentItem.url}
                alt={currentItem.title}
                onError={() => setImageError(true)}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
                className="max-h-[70vh] max-w-full object-contain border border-white/10 shadow-2xl"
              />
            ) : (
              <motion.div
                key="fallback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full max-w-lg h-80 bg-zinc-900 border border-[#FFD700]/30 flex flex-col items-center justify-center p-6 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full border border-[#FFD700] flex items-center justify-center text-[#FFD700] font-bebas text-2xl">
                  MT.
                </div>
                <p className="text-xs font-montserrat tracking-widest text-[#FFD700] uppercase font-bold">
                  IMAGE COMING SOON
                </p>
                <p className="text-xs text-zinc-400">
                  Archival negative pending 4K digital scan
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Metadata Panel */}
      <div
        className="z-20 bg-[#141414]/90 border border-white/10 p-4 sm:p-5 max-w-4xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1">
          <h4 className="text-xl sm:text-2xl font-bebas tracking-wide text-white">
            {currentItem.title}
          </h4>
          <p className="text-xs text-zinc-300 font-poppins max-w-2xl">
            {currentItem.description}
          </p>
        </div>

        <div className="flex flex-col sm:items-end text-xs font-montserrat text-zinc-400 gap-1 border-t sm:border-t-0 sm:border-l border-white/10 pt-2 sm:pt-0 sm:pl-4">
          <span className="flex items-center gap-1.5 text-[#FFD700]">
            <Camera className="w-3.5 h-3.5" />
            <span>OPTICAL DATA</span>
          </span>
          <span className="text-[11px] text-zinc-300 font-mono text-right">
            {currentItem.cameraInfo}
          </span>
        </div>
      </div>
    </motion.div>
  );
};


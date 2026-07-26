import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null || !items[currentIndex]) return null;

  const currentItem = items[currentIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl">
        
        {/* Top Controls */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20 text-white">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#CCFF00] text-black font-extrabold text-xs uppercase tracking-wider">
              {currentItem.category}
            </span>
            <span className="text-xs text-zinc-400 font-medium hidden sm:inline">
              Image {currentIndex + 1} of {items.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-3 rounded-full bg-zinc-900/80 text-zinc-300 hover:text-black hover:bg-zinc-800 border border-white/10 transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Previous Button */}
        <button
          onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 text-white hover:bg-[#CCFF00] hover:text-black border border-white/10 transition-all duration-300 transform hover:scale-110"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6 stroke-[3]" />
        </button>

        {/* Main Image Container */}
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-5xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
        >
          <img
            src={currentItem.url}
            alt={currentItem.title}
            className="w-full h-full object-contain max-h-[75vh] rounded-3xl"
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-white">
            <h4 className="text-xl font-bold font-heading">{currentItem.title}</h4>
            <p className="text-xs text-zinc-400 mt-1">MASTER GYM Health and Fitness Center • Telangana</p>
          </div>
        </motion.div>

        {/* Next Button */}
        <button
          onClick={() => onNavigate((currentIndex + 1) % items.length)}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 text-white hover:bg-[#CCFF00] hover:text-black border border-white/10 transition-all duration-300 transform hover:scale-110"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6 stroke-[3]" />
        </button>

      </div>
    </AnimatePresence>
  );
};

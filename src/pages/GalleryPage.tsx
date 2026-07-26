import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { GalleryLightbox } from '../components/widgets/GalleryLightbox';
import type { GalleryItem } from '../components/widgets/GalleryLightbox';

const galleryData: GalleryItem[] = [
  {
    id: '1',
    title: 'MASTER GYM Health and Fitness Center Heavy Resistance Station',
    category: 'Equipment',
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '2',
    title: 'Dark Luxury Studio Interior',
    category: 'Gym Interior',
    url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3',
    title: 'Heavy Barbell Deadlift Workout',
    category: 'Workout',
    url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '4',
    title: 'Member Conditioning Routine',
    category: 'Members',
    url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '5',
    title: 'Dumbbell Rack & Free Weight Area',
    category: 'Equipment',
    url: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '6',
    title: 'Member Fat Loss Transformation',
    category: 'Transformation',
    url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '7',
    title: 'Cardio Zone Treadmill Deck',
    category: 'Gym Interior',
    url: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '8',
    title: 'Annual Powerlifting Workshop',
    category: 'Events',
    url: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '9',
    title: 'CrossFit Functional Kettlebell Training',
    category: 'Workout',
    url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '10',
    title: 'Steam Room & Recovery Spa',
    category: 'Gym Interior',
    url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '11',
    title: 'Community Fitness Challenge Day',
    category: 'Events',
    url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '12',
    title: '1-on-1 Personal Coaching Session',
    category: 'Members',
    url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
  },
];

const categories = ['All', 'Gym Interior', 'Equipment', 'Workout', 'Members', 'Transformation', 'Events'];

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All'
    ? galleryData
    : galleryData.filter((i) => i.category === activeCategory);

  return (
    <div className="pt-28 pb-20 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-xs font-bold uppercase tracking-widest text-[#CCFF00]">
          VISUAL EXPERIENCE
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          STUDIO <span className="text-[#CCFF00]">GALLERY</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Explore MASTER GYM Health and Fitness Center's state-of-the-art facility, high-end bio-mechanical equipment, workout atmosphere, and member events.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                activeCategory === cat
                  ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_15px_rgba(204, 255, 0,0.3)]'
                  : 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-3xl overflow-hidden glass-card border border-white/10 cursor-pointer h-72 sm:h-80"
            >
              <img
                src={item.url}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/70 border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <h3 className="font-bold font-heading text-base leading-tight group-hover:text-[#CCFF00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-zinc-400">Click to expand</p>
                </div>

                <div className="w-9 h-9 rounded-full bg-[#CCFF00] text-black flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <Maximize2 className="w-4 h-4 stroke-[3]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(index) => setLightboxIndex(index)}
      />

    </div>
  );
};

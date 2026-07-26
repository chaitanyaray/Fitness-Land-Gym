import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }

      if (currentScroll > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/917993806093?text=Hi%20The%20Force%20Gym!%20I%20want%20to%20know%20more%20about%20memberships%20and%20free%20trials."
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.5)] group relative transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="absolute right-15 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg">
          Chat on WhatsApp
        </span>
      </motion.a>

      {/* Direct Call Button */}
      <motion.a
        href="tel:07993806093"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="w-13 h-13 rounded-full bg-zinc-900 hover:bg-zinc-800 text-[#CCFF00] border border-[#CCFF00]/40 flex items-center justify-center shadow-[0_0_20px_rgba(204, 255, 0,0.3)] group relative transition-all duration-300"
        aria-label="Call MASTER GYM Health and Fitness Center"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-15 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg">
          Call 07993806093
        </span>
      </motion.a>

      {/* Scroll To Top Button with Progress Ring */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="w-13 h-13 rounded-full bg-zinc-950/90 text-white border border-white/10 flex items-center justify-center relative shadow-2xl hover:border-[#CCFF00] transition-colors group"
            aria-label="Scroll to top"
          >
            {/* SVG Radial Progress Bar */}
            <svg className="w-full h-full transform -rotate-90 absolute inset-0 p-0.5 pointer-events-none">
              <circle
                cx="24"
                cy="24"
                r="22"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-zinc-800"
                fill="transparent"
              />
              <circle
                cx="24"
                cy="24"
                r="22"
                stroke="#CCFF00"
                strokeWidth="2.5"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 - (scrollProgress / 100) * 2 * Math.PI * 22}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-150"
              />
            </svg>
            <ArrowUp className="w-5 h-5 text-white group-hover:text-[#CCFF00] transition-colors z-10" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
};

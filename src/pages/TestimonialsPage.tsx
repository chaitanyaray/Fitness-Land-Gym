import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  result: string;
  quote: string;
  image: string;
  duration: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Siddharth Rao',
    role: 'IT Software Architect',
    rating: 5,
    result: 'Lost 14 kg & Built Muscle',
    duration: '4 Months',
    quote: 'MASTER GYM Health and Fitness Center transformed my life! The dark luxury atmosphere and dedicated coaching kept me consistent. The steam bath post workout is pure gold.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    name: 'Pooja Kulkarni',
    role: 'Corporate HR Lead',
    rating: 5,
    result: 'Dropped 8% Body Fat',
    duration: '3 Months',
    quote: 'As a woman, finding a high-end gym in Quthbullapur with knowledgeable trainers and safe hygienic facilities was crucial. MASTER GYM Health and Fitness Center exceeded all my expectations!',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    name: 'Rahul Reddy',
    role: 'Entrepreneur',
    rating: 5,
    result: 'Added 40kg to Deadlift',
    duration: '6 Months',
    quote: 'The power racks and high-quality bio-mechanical pin equipment here are world-class. Coach Vikram corrected my squat form and I hit new personal records within weeks.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    name: 'Sneha Sharma',
    role: 'Doctor & Surgeon',
    rating: 5,
    result: 'Improved Stamina & Posture',
    duration: '5 Months',
    quote: 'With long hospital hours, the flexible timings (5:00 AM - 11:00 AM & 4:30 PM - 10:30 PM) allow me to never miss a session. Highly recommended for busy professionals!',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
  },
];

export const TestimonialsPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonialsData[activeIndex];

  return (
    <div className="pt-28 pb-20 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-xs font-bold uppercase tracking-widest text-[#CCFF00]">
          PROVEN RESULTS
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          MEMBER <span className="text-[#CCFF00]">SUCCESS STORIES</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Real stories, real body transformations, and real feedback from our community members at MASTER GYM Health and Fitness Center, Papiah Yadav Nagar, near Rainbow school and college, IDPL, IDPL Colony, Quthbullapur, Hyderabad, Telangana 500037.
        </p>
      </section>

      {/* Featured Slider */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden shadow-2xl">
          <Quote className="absolute top-8 right-8 w-24 h-24 text-white/5 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Member Image */}
              <div className="md:col-span-5 relative">
                <div className="w-48 h-48 sm:w-64 sm:h-64 mx-auto rounded-3xl overflow-hidden border-2 border-[#CCFF00] shadow-[0_0_25px_rgba(204, 255, 0,0.3)]">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-black border border-[#CCFF00] text-[#CCFF00] text-xs font-black uppercase tracking-wider whitespace-nowrap shadow-lg">
                  {current.result}
                </span>
              </div>

              {/* Member Content */}
              <div className="md:col-span-7 space-y-4 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-1 text-[#CCFF00]">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                <p className="text-zinc-200 text-base sm:text-lg italic leading-relaxed">
                  "{current.quote}"
                </p>

                <div className="pt-2">
                  <h3 className="text-xl font-black font-heading uppercase text-white">
                    {current.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-semibold">{current.role} • Member for {current.duration}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between pt-8 border-t border-zinc-800/80 mt-8">
            <div className="flex gap-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    activeIndex === i ? 'bg-[#CCFF00] w-8' : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveIndex((activeIndex - 1 + testimonialsData.length) % testimonialsData.length)}
                className="p-2.5 rounded-xl bg-zinc-900 text-zinc-300 hover:text-black hover:bg-zinc-800 border border-zinc-800"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveIndex((activeIndex + 1) % testimonialsData.length)}
                className="p-2.5 rounded-xl bg-zinc-900 text-zinc-300 hover:text-black hover:bg-zinc-800 border border-zinc-800"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Grid of All Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonialsData.map((t) => (
            <div key={t.id} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-[#CCFF00]" />
                <div>
                  <h4 className="text-white font-bold font-heading text-sm">{t.name}</h4>
                  <p className="text-xs text-zinc-400">{t.role}</p>
                </div>
                <div className="ml-auto flex text-[#CCFF00]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-zinc-300 italic">"{t.quote}"</p>
              <div className="inline-block px-3 py-1 rounded-full bg-zinc-900 text-[#CCFF00] text-[10px] font-bold uppercase">
                Result: {t.result}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

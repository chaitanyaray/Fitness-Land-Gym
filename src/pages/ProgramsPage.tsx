import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, ArrowRight, X, CheckCircle } from 'lucide-react';

interface ProgramsPageProps {
  onOpenJoinModal: () => void;
}

interface ProgramItem {
  id: string;
  title: string;
  category: 'strength' | 'cardio' | 'transformation' | 'specialty';
  desc: string;
  fullDesc: string;
  image: string;
  benefits: string[];
  schedule: string;
  suitableFor: string;
}

const programsData: ProgramItem[] = [
  {
    id: 'strength',
    title: 'Strength Training',
    category: 'strength',
    desc: 'Heavy compound lifts, power racks, and hypertrophy protocols designed to build solid muscle mass and bone density.',
    fullDesc: 'Strength Training at MASTER GYM Health and Fitness Center incorporates progressive overload principles, free weights, Olympic barbells, and bio-mechanical pin-selected machines. Designed for athletes and beginners looking to pack on muscular power.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    benefits: ['Increase bench press & deadlift PRs', 'Build dense muscle mass', 'Enhance joint stability & bone density'],
    schedule: 'Mon - Sat (All Day)',
    suitableFor: 'Beginners to Advanced Lifters',
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss & Fat Burn',
    category: 'transformation',
    desc: 'High caloric burn programs integrating metabolic cardio, circuit training, and customized caloric deficit diet plans.',
    fullDesc: 'Shed excess body fat rapidly while retaining lean muscle tone. Combines metabolic conditioning, stair master intervals, rowing, and body composition monitoring.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    benefits: ['Burn up to 800+ calories per session', 'Accelerate basal metabolic rate', 'Customized fat loss meal plans'],
    schedule: 'Morning & Evening Batches',
    suitableFor: 'Anyone seeking weight reduction',
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    category: 'strength',
    desc: 'Hypertrophy focused workouts targeting specific muscle groups with optimal volume and mechanical tension.',
    fullDesc: 'Scientific split routines targeting chest, back, shoulders, arms, and legs. Paired with post-workout protein guidance for maximum anabolic growth.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    benefits: ['Targeted isolation & compound movements', 'Hypertrophy volume optimization', 'Muscular symmetry & vascularity'],
    schedule: 'Daily Split Sessions',
    suitableFor: 'Bodybuilders & Aesthetic Fitness',
  },
  {
    id: 'cardio',
    title: 'Cardiovascular Endurance',
    category: 'cardio',
    desc: 'State-of-the-art treadmills, elliptical cross trainers, and spin bikes to boost heart health and stamina.',
    fullDesc: 'Improve lung capacity, lower resting heart rate, and build unstoppable stamina with our high-end cardio zone equipped with interactive monitors.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
    benefits: ['Enhanced VO2 Max', 'Lower stress & blood pressure', 'High energy throughout the day'],
    schedule: 'Continuous Access',
    suitableFor: 'All Fitness Levels',
  },
  {
    id: 'crossfit',
    title: 'CrossFit & Conditioning',
    category: 'specialty',
    desc: 'Functional movements executed at high intensity using kettlebells, plyo boxes, rings, and medicine balls.',
    fullDesc: 'CrossFit pushes your physical boundaries across endurance, strength, flexibility, power, speed, coordination, and agility.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    benefits: ['Full body explosive power', 'Grip strength & core stability', 'Group energy & camaraderie'],
    schedule: '6:30 AM & 6:30 PM',
    suitableFor: 'Intermediate to Elite Athletes',
  },
  {
    id: 'functional',
    title: 'Functional Training',
    category: 'specialty',
    desc: 'Real-world movement patterns that enhance athletic performance, mobility, agility, and core strength.',
    fullDesc: 'Train your body for daily functional movement. Prevents injury, corrects posture imbalances, and enhances rotational core strength.',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
    benefits: ['Posture & spinal alignment', 'Joint mobility & flexibility', 'Core stabilization'],
    schedule: 'Daily Morning & Evening',
    suitableFor: 'Office workers, Athletes, Seniors',
  },
  {
    id: 'hiit',
    title: 'HIIT (High Intensity)',
    category: 'cardio',
    desc: 'Short, intense bursts of exercise followed by brief recovery periods for maximum EPOC fat burn effect.',
    fullDesc: 'High Intensity Interval Training delivers maximal cardiovascular and fat oxidation results in 45-minute high-octane sessions.',
    image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=800&q=80',
    benefits: ['Afterburn effect (burn fat for 24 hours)', 'Time-efficient workout', 'No muscle loss'],
    schedule: 'Mon / Wed / Fri',
    suitableFor: 'Busy Professionals',
  },
  {
    id: 'powerlifting',
    title: 'Powerlifting Base',
    category: 'strength',
    desc: 'Master the Big Three: Squat, Bench Press, and Deadlift under expert technical powerlifting instruction.',
    fullDesc: 'Dedicated powerlifting racks, calibrated plates, and specialized bars to optimize biomechanics, leverage, and max power output.',
    image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80',
    benefits: ['Peak raw power', 'Heavy lifting technique mastery', 'Central nervous system adaptation'],
    schedule: 'Specialized Track',
    suitableFor: 'Competitive & Strength Enthusiasts',
  },
  {
    id: 'transformation',
    title: 'Body Transformation 90',
    category: 'transformation',
    desc: 'Our 90-day signature transformation program with weekly physique audits, meal plans, and coach accountability.',
    fullDesc: 'Guaranteed total physique overhaul in 12 weeks. Includes baseline DEXA/InBody scanning, daily nutrition tracking, and dedicated coach mentoring.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
    benefits: ['Guaranteed visual transformation', 'Personalized macronutrient plan', 'Weekly body composition checks'],
    schedule: 'Direct Mentorship',
    suitableFor: 'High Commitment Individuals',
  },
  {
    id: 'personal-training',
    title: '1-on-1 Personal Coaching',
    category: 'specialty',
    desc: 'Undivided attention from a MASTER GYM Health and Fitness Center Master Trainer crafting every set, rep, and recovery protocol for you.',
    fullDesc: 'Experience private coaching where workouts are adapted live based on your energy levels, joint health, and immediate targets.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    benefits: ['Zero guesswork', 'Form correction & injury prevention', 'Maximum accountability'],
    schedule: 'By Appointment',
    suitableFor: 'VIP Members',
  },
];

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ onOpenJoinModal }) => {
  const [filter, setFilter] = useState<'all' | 'strength' | 'cardio' | 'transformation' | 'specialty'>('all');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const filteredPrograms = filter === 'all'
    ? programsData
    : programsData.filter((p) => p.category === filter);

  return (
    <div className="pt-28 pb-20 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-xs font-bold uppercase tracking-widest text-[#CCFF00]">
          EXPERT FITNESS CURRICULUM
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          OUR ELITE <span className="text-[#CCFF00]">PROGRAMS</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Explore 10 specialized workout disciplines engineered to sculpt, strengthen, and elevate your physique.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {[
            { id: 'all', label: 'All Programs' },
            { id: 'strength', label: 'Strength & Muscle' },
            { id: 'cardio', label: 'Cardio & HIIT' },
            { id: 'transformation', label: 'Transformation' },
            { id: 'specialty', label: 'CrossFit & Coaching' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                filter === tab.id
                  ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_15px_rgba(204, 255, 0,0.3)]'
                  : 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:text-black'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((program) => (
            <motion.div
              layout
              key={program.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#CCFF00]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-zinc-900/90 border border-white/10 text-white font-bold text-[10px] uppercase tracking-wider">
                  {program.category}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black font-heading uppercase text-white group-hover:text-[#CCFF00] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-zinc-400 text-sm mt-2 leading-relaxed line-clamp-3">
                    {program.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#CCFF00] uppercase tracking-wider hover:underline"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={onOpenJoinModal}
                    className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-white hover:bg-[#CCFF00] hover:text-black font-extrabold text-[10px] uppercase tracking-wider transition-colors"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Program Detail Modal Drawer */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-2xl bg-zinc-950 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl z-10 text-white space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 text-zinc-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00]">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white">
                  {selectedProgram.title}
                </h3>
              </div>

              <div className="relative h-60 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {selectedProgram.fullDesc}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#CCFF00]">
                  KEY HIGHLIGHTS & BENEFITS
                </h4>
                <ul className="space-y-2">
                  {selectedProgram.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                      <CheckCircle className="w-4 h-4 text-[#CCFF00] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <div>
                  <span className="text-zinc-500 font-bold uppercase block">Schedule</span>
                  <span className="text-white font-semibold">{selectedProgram.schedule}</span>
                </div>
                <div>
                  <span className="text-zinc-500 font-bold uppercase block">Suitable For</span>
                  <span className="text-[#CCFF00] font-semibold">{selectedProgram.suitableFor}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedProgram(null);
                  onOpenJoinModal();
                }}
                className="w-full py-4 rounded-xl bg-[#CCFF00] text-black font-black text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(204, 255, 0,0.3)]"
              >
                JOIN {selectedProgram.title.toUpperCase()} TODAY
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

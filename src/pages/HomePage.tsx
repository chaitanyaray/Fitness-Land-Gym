import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Dumbbell,
  Zap,
  Award,
  Users,
  Star,
  ChevronDown,
  ArrowRight,
  Flame,
  Phone,
  Clock,
  HeartPulse,
  Sparkles,
  Heart,
} from 'lucide-react';
import { BmiCalculator } from '../components/widgets/BmiCalculator';

interface HomePageProps {
  onOpenJoinModal: () => void;
}

const statsData = [
  { value: '500+', label: 'Active Members', icon: Users },
  { value: '20+', label: 'Professional Programs', icon: Dumbbell },
  { value: '10+', label: 'Certified Coaches', icon: Award },
  { value: '5.0★', label: 'Customer Rating', icon: Star },
];

const featuredPrograms = [
  {
    title: 'Strength Training',
    desc: 'Heavy compound lifts, power racks, and hyper-targeted muscle hypertrophy protocols.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular',
  },
  {
    title: 'Body Transformation',
    desc: 'Custom diet guidance, daily body fat tracking, and targeted 1-on-1 coach mentoring.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    badge: 'Flagship',
  },
  {
    title: 'CrossFit & Functional',
    desc: 'Explosive endurance, kettlebells, battle ropes, and high-intensity metabolic conditioning.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    badge: 'High Energy',
  },
];

const whyChooseUs = [
  { title: 'Certified Trainers', desc: 'Internationally accredited fitness coaches & posture specialists.', icon: Award },
  { title: 'Modern Equipment', desc: 'Imported bio-mechanically engineered resistance & cardio gear.', icon: Dumbbell },
  { title: 'Personal Training', desc: '1-on-1 dedicated training programs tailored to your exact body goal.', icon: HeartPulse },
  { title: 'Nutrition Guidance', desc: 'Scientifically backed meal plans for weight loss or muscle building.', icon: Flame },
  { title: 'Flexible Timings', desc: 'Open from 5:00 AM - 11:00 AM & 4:30 PM - 10:30 PM for maximum schedule flexibility.', icon: Clock },
  { title: 'Steam Bath & Spa', desc: 'Luxurious steam room & post-workout muscle recovery zone.', icon: Sparkles },
  { title: 'Inclusive environment', desc: 'Proudly LGBTQ+ friendly safe-space welcoming all body builders.', icon: Heart },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenJoinModal }) => {
  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Background Image & Luxury Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=90"
            alt="MASTER GYM Health and Fitness Center Interior"
            className="w-full h-full object-cover scale-105 filter brightness-50 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-black/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0A0A0A]/60 to-[#0A0A0A]" />
        </div>

        {/* Floating Background Accents */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-[#CCFF00]/30 text-xs font-extrabold uppercase tracking-widest text-[#CCFF00] mb-8 shadow-[0_0_20px_rgba(204, 255, 0,0.25)]"
          >
            <Zap className="w-4 h-4 fill-current text-[#CCFF00]" />
            <span>Hyderabad'S PREMIER DARK LUXURY GYM</span>
          </motion.div>

          {/* Large Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-heading uppercase text-white tracking-tight leading-[0.9] text-center"
          >
            MASTER GYM Health and Fitness Center <span className="neon-gradient-text"></span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-zinc-300 font-medium max-w-3xl mx-auto mt-6 leading-relaxed"
          >
            Transform Your Body. Build Your Confidence.
            <br className="hidden sm:inline" />
            <span className="text-[#CCFF00] font-bold">Become Your Strongest Self.</span>
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <button
              onClick={onOpenJoinModal}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#CCFF00] hover:bg-[#D8FF33] text-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(204, 255, 0,0.4)] hover:shadow-[0_0_45px_rgba(204, 255, 0,0.6)] transition-all transform hover:-translate-y-1"
            >
              <span>JOIN NOW</span>
              <ArrowRight className="w-5 h-5 stroke-[3]" />
            </button>

            <button
              onClick={onOpenJoinModal}
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-card hover:bg-white/10 text-white font-bold text-sm uppercase tracking-wider border border-white/20 hover:border-[#CCFF00] flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1"
            >
              <Sparkles className="w-4 h-4 text-[#CCFF00]" />
              <span>CLAIM FREE TRIAL</span>
            </button>
          </motion.div>

          {/* Animated Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
          >
            {statsData.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-2xl border border-white/10 hover:border-[#CCFF00]/40 transition-all duration-300 text-center group"
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-[#CCFF00] flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight group-hover:text-[#CCFF00] transition-colors">
                    {stat.value}
                  </span>
                  <p className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </motion.div>

          {/* Scroll Indicator */}
          <div className="mt-12 flex flex-col items-center gap-2 text-zinc-500 animate-bounce">
            <span className="text-[10px] uppercase tracking-widest font-bold">Scroll Down</span>
            <ChevronDown className="w-5 h-5 text-[#CCFF00]" />
          </div>

        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#CCFF00]">
            THE MASTER GYM Health and Fitness Center ADVANTAGE
          </span>
          <h2 className="text-4xl sm:text-5xl font-black font-heading uppercase text-white tracking-tight">
            WHY CHOOSE <span className="text-[#CCFF00]">MASTER GYM Health and Fitness Center</span>
          </h2>
          <p className="text-zinc-400 text-sm">
            We combine high-performance resistance equipment, certified trainers, and a dark luxury aesthetic to deliver an unparalleled workout experience in Papiah Yadav Nagar, near Rainbow school and college, IDPL, IDPL Colony, Quthbullapur, Hyderabad, Telangana 500037.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover p-8 rounded-3xl space-y-4 relative group"
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 text-[#CCFF00] flex items-center justify-center group-hover:bg-[#CCFF00] group-hover:text-black transition-all duration-300 shadow-lg">
                  <Icon className="w-7 h-7 stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold font-heading text-white uppercase">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= PROGRAMS PREVIEW ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#CCFF00]">
              WORLD-CLASS TRAINING
            </span>
            <h2 className="text-4xl sm:text-5xl font-black font-heading uppercase text-white tracking-tight mt-1">
              FEATURED <span className="text-[#CCFF00]">PROGRAMS</span>
            </h2>
          </div>

          <Link
            to="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 border border-zinc-800 text-white font-bold text-xs uppercase tracking-wider hover:border-[#CCFF00] hover:text-[#CCFF00] transition-all self-start md:self-auto"
          >
            <span>VIEW ALL 20+ PROGRAMS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPrograms.map((prog, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#CCFF00]/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#CCFF00] text-black font-black text-[10px] uppercase tracking-wider">
                  {prog.badge}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black font-heading uppercase text-white group-hover:text-[#CCFF00] transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
                    {prog.desc}
                  </p>
                </div>

                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#CCFF00] uppercase tracking-wider pt-4 border-t border-zinc-800/80 group-hover:translate-x-1 transition-transform"
                >
                  <span>Explore Program Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= INTERACTIVE BMI SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BmiCalculator />
      </section>

      {/* ================= HIGH CONVERSION CTA BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-[#CCFF00]/30 p-10 md:p-16 text-center space-y-8 shadow-[0_0_50px_rgba(204, 255, 0,0.15)]">

          <div className="absolute top-0 right-0 w-80 h-80 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/40 font-bold text-xs uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-current" />
              SPECIAL INAUGURAL OFFER
            </span>

            <h2 className="text-4xl sm:text-6xl font-black font-heading uppercase text-white tracking-tight">
              START YOUR FITNESS <br />
              <span className="text-[#CCFF00]">JOURNEY TODAY</span>
            </h2>

            <p className="text-zinc-300 text-base leading-relaxed">
              Visit MASTER GYM Health and Fitness Center in Papiah Yadav Nagar, near Rainbow school and college, IDPL, IDPL Colony, Quthbullapur, Hyderabad, Telangana 500037. Claim your 1-Day Free VIP Pass with complimentary body composition analysis.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenJoinModal}
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#CCFF00] hover:bg-[#D8FF33] text-black font-black text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(204, 255, 0,0.4)] transition-all"
            >
              BOOK FREE TRIAL PASS
            </button>

            <a
              href="tel:07993806093"
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider border border-zinc-700 flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-[#CCFF00]" />
              <span>CALL 07993806093</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};

import React from 'react';
import {
  Award,
  Dumbbell,
  HeartPulse,
  Flame,
  Clock,
  Sparkles,
  Target,
  Eye,
  ShieldCheck,
  Heart,
} from 'lucide-react';

interface AboutPageProps {
  onOpenJoinModal: () => void;
}

const features = [
  {
    title: 'Certified Master Trainers',
    desc: 'Our certified fitness coaches possess internationally accredited strength, biomechanics, and sports nutrition credentials.',
    icon: Award,
  },
  {
    title: 'Modern Bio-Mechanical Gear',
    desc: 'High-end resistance stations, heavy dumbbells up to 50kg, power cages, and ergonomic cardio technology.',
    icon: Dumbbell,
  },
  {
    title: 'Targeted Personal Coaching',
    desc: 'Tailored 1-on-1 fitness regimes designed around your specific body goals, schedule, and fitness levels.',
    icon: HeartPulse,
  },
  {
    title: 'Customized Nutrition Plans',
    desc: 'Precision caloric and macronutrient guidance to fuel rapid fat burn, endurance, and muscle hypertrophy.',
    icon: Flame,
  },
  {
    title: 'Flexible Studio Timings',
    desc: 'Convenient morning (5:00 AM) to late evening (10:00 PM) operating hours to accommodate busy professionals.',
    icon: Clock,
  },
  {
    title: 'Affordable Luxury Memberships',
    desc: 'World-class gym environment and premium amenities priced transparently with zero hidden fees.',
    icon: Sparkles,
  },
  {
    title: 'LGBTQ+ Friendly Space',
    desc: 'An inclusive, certified safe-space welcoming individuals of all identities to train with respect, dignity, and raw power.',
    icon: Heart,
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenJoinModal }) => {
  return (
    <div className="pt-28 pb-20 space-y-24">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-xs font-bold uppercase tracking-widest text-[#CCFF00]">
          ABOUT MASTER GYM Health and Fitness Center
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          THE APEX OF <span className="text-[#CCFF00]">LUXURY FITNESS</span>
        </h1>
        <p className="text-zinc-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Located in Papiah Yadav Nagar, near Rainbow school and college, IDPL, IDPL Colony, Quthbullapur, Hyderabad, Telangana 500037, MASTER GYM Health and Fitness Center is engineered for individuals who demand raw energy, elite equipment, and transformative results.
        </p>
      </section>

      {/* Main Story & Image Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black font-heading uppercase text-white leading-tight">
              REDEFINING GYM CULTURE IN <span className="text-[#CCFF00]">Telangana</span>
            </h2>
            <p className="text-zinc-300 text-base leading-relaxed">
              MASTER GYM Health and Fitness Center was built with a single ambition: to craft an environment where high motivation meets state-of-the-art training methodology. We discarded generic gym templates to deliver a dark-luxury aesthetic optimized for focus and power.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Whether your objective is dropping body fat, building dense muscular physique, increasing powerlifting totals, or improving cardiovascular stamina, our elite coaches guide every rep with scientific precision.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <span className="text-3xl font-black text-[#CCFF00] font-heading">100%</span>
                <p className="text-xs text-zinc-400 font-semibold uppercase mt-1">Dedicated Support</p>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <span className="text-3xl font-black text-[#CCFF00] font-heading">5,000+</span>
                <p className="text-xs text-zinc-400 font-semibold uppercase mt-1">Sq Ft Premium Space</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80"
                alt="MASTER GYM Health and Fitness Center Atmosphere"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            {/* Overlay Glass Card */}
            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl border border-white/20 hidden sm:flex items-center gap-4 max-w-xs shadow-2xl">
              <div className="w-12 h-12 rounded-xl bg-[#CCFF00] text-black font-extrabold flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <p className="text-white font-bold text-sm font-heading">HYGIENIC & SANITIZED</p>
                <p className="text-xs text-zinc-400">Regular air filtration & equipment sanitization protocols.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 text-[#CCFF00] border border-zinc-800 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black font-heading uppercase text-white">OUR MISSION</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">
              To empower individuals of all fitness levels in Telangana through science-backed training, inspiring atmosphere, and personalized coaching that yields sustainable physical and mental strength.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 text-[#CCFF00] border border-zinc-800 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black font-heading uppercase text-white">OUR VISION</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">
              To be recognized as the gold standard luxury fitness brand in Telangana, fostering a disciplined community of fitness enthusiasts and champions.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-[#CCFF00]">
            EXPERIENCE DIFFERENCE
          </span>
          <h2 className="text-4xl sm:text-5xl font-black font-heading uppercase text-white tracking-tight">
            WHY MASTER GYM Health and Fitness Center STANDS <span className="text-[#CCFF00]">APART</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="glass-card p-6 rounded-2xl border border-white/10 space-y-3 hover:border-[#CCFF00]/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-[#CCFF00] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold font-heading text-white">{f.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-10 text-center space-y-6 border border-white/10">
          <h2 className="text-3xl sm:text-4xl font-black font-heading uppercase text-white">
            READY TO TRAIN AT <span className="text-[#CCFF00]">MASTER GYM Health and Fitness Center?</span>
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto">
            Book your free trial session or drop by our studio in Quthbullapur today.
          </p>
          <button
            onClick={onOpenJoinModal}
            className="px-8 py-4 rounded-full bg-[#CCFF00] hover:bg-[#D8FF33] text-black font-black text-xs uppercase tracking-wider shadow-lg transition-all"
          >
            CLAIM YOUR FREE PASS NOW
          </button>
        </div>
      </section>

    </div>
  );
};

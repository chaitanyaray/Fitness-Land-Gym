import React from 'react';
import { MessageSquare, ShieldCheck } from 'lucide-react';

interface TrainersPageProps {
  onOpenJoinModal: () => void;
}

interface Trainer {
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  certifications: string[];
  bio: string;
  image: string;
}

const trainers: Trainer[] = [
  {
    name: 'Vikram Singh',
    role: 'Head Strength & Conditioning Coach',
    experience: '10+ Years Exp',
    specialties: ['Powerlifting', 'Body Transformation', 'Hypertrophy'],
    certifications: ['ACE Certified Master Trainer', 'CSCS Strength Specialist'],
    bio: 'Former competitive powerlifter with over a decade of experience guiding clients through extreme physique transformations.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Ananya Sharma',
    role: 'Senior CrossFit & Functional Specialist',
    experience: '7+ Years Exp',
    specialties: ['HIIT & Metabolic Conditioning', 'Postural Alignment', 'Fat Burn'],
    certifications: ['CrossFit Level 2 Coach', 'NASM Personal Trainer'],
    bio: 'Specializes in high-intensity functional conditioning designed to strip body fat while building explosive core stamina.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Karthik Varma',
    role: 'Biomechanics & Rehabilitation Coach',
    experience: '8+ Years Exp',
    specialties: ['Injury Rehabilitation', 'Joint Mobility', 'Sports Nutrition'],
    certifications: ['ISSA Sports Nutritionist', 'Kinesiology Specialist'],
    bio: 'Expert in movement biomechanics, injury recovery protocols, and scientific macro nutrition mapping.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  },
];

export const TrainersPage: React.FC<TrainersPageProps> = ({ onOpenJoinModal }) => {
  return (
    <div className="pt-28 pb-20 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#00D2FF]/10 border border-[#00D2FF]/30 text-xs font-bold uppercase tracking-widest text-[#00D2FF]">
          ELITE COACHING STAFF
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          MEET OUR <span className="text-[#00D2FF]">MASTER TRAINERS</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Internationally certified, passionate coaches dedicated to pushing your limits safely and achieving your dream physique.
        </p>
      </section>

      {/* Trainers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((t, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#00D2FF]/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/80 border border-white/20 text-[#00D2FF] text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                  {t.experience}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black font-heading uppercase text-white group-hover:text-[#00D2FF] transition-colors">
                    {t.name}
                  </h3>
                  <p className="text-xs text-[#00D2FF] font-bold uppercase tracking-wide">
                    {t.role}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                    {t.bio}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-zinc-800/80">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block mb-1">Specialties</span>
                    <div className="flex flex-wrap gap-1.5">
                      {t.specialties.map((s, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 text-[10px] font-semibold">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block mb-1">Certifications</span>
                    <ul className="space-y-1">
                      {t.certifications.map((c, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#00D2FF] shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onOpenJoinModal}
                    className="w-full py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-[#00D2FF] hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Book Session With {t.name.split(' ')[0]}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, ArrowRight, AlertTriangle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4">
      <div className="glass-card p-10 md:p-16 rounded-3xl border border-white/10 text-center space-y-6 max-w-xl mx-auto shadow-2xl relative overflow-hidden">
        <div className="w-20 h-20 rounded-2xl bg-[#A855F7]/10 border border-[#A855F7]/30 text-[#A855F7] flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(168, 85, 247,0.25)]">
          <Dumbbell className="w-10 h-10 stroke-[2.5]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black text-rose-500 uppercase tracking-widest flex items-center justify-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            404 PAGE NOT FOUND
          </span>
          <h1 className="text-4xl sm:text-6xl font-black font-heading uppercase text-white tracking-tight">
            OUT OF <span className="text-[#A855F7]">BOUNDS</span>
          </h1>
          <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
            The page you are looking for has been moved or doesn't exist. Get back in the zone and return to the main studio.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#A855F7] hover:bg-[#C084FC] text-black font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(168, 85, 247,0.3)] transition-all"
        >
          <span>RETURN TO HOME</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </Link>
      </div>
    </div>
  );
};

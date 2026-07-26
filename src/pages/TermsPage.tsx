import React from 'react';
import { FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-[#CCFF00] uppercase tracking-wider">
        <ArrowLeft className="w-4 h-4" />
        <span>Back To Home</span>
      </Link>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[#CCFF00] text-xs font-semibold uppercase">
          <FileText className="w-3.5 h-3.5" />
          <span>MEMBER AGREEMENT</span>
        </div>
        <h1 className="text-4xl font-black font-heading uppercase text-white">TERMS & CONDITIONS</h1>
        <p className="text-xs text-zinc-500">Last updated: January 2026 • MASTER GYM Health and Fitness Center, Telangana</p>
      </div>

      <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 text-sm text-zinc-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">1. Membership Conduct & Hygiene</h2>
          <p>
            Members agree to maintain personal hygiene, re-rack weights after use, wipe down equipment post-use, and wear clean athletic apparel and non-marking gym shoes at all times within MASTER GYM Health and Fitness Center premises.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">2. Facility Usage & Safety</h2>
          <p>
            Members must follow trainer guidance and safety instructions while operating heavy barbells, cable stations, or steam bath facilities. MASTER GYM Health and Fitness Center assumes no liability for injury caused by reckless equipment operation or failure to follow coach instructions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">3. Payments & Cancellations</h2>
          <p>
            Membership dues must be cleared on or before the due date. Membership fees are non-refundable but may be paused or transferred under specific medical conditions upon approval by management.
          </p>
        </section>
      </div>
    </div>
  );
};

import React from 'react';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-[#CCFF00] uppercase tracking-wider">
        <ArrowLeft className="w-4 h-4" />
        <span>Back To Home</span>
      </Link>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[#CCFF00] text-xs font-semibold uppercase">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>LEGAL DOCUMENTATION</span>
        </div>
        <h1 className="text-4xl font-black font-heading uppercase text-white">PRIVACY POLICY</h1>
        <p className="text-xs text-zinc-500">Last updated: January 2026 • MASTER GYM Health and Fitness Center, Telangana</p>
      </div>

      <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 text-sm text-zinc-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">1. Information Collection</h2>
          <p>
            MASTER GYM Health and Fitness Center collects personal information provided by members during registration, free trial bookings, and inquiry submissions. This includes your name, phone number, email address, physical address, and basic health metrics provided during BMI calculations or trainer assessments.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">2. Usage of Personal Data</h2>
          <p>
            Your information is strictly utilized to manage your studio membership, schedule workouts, send class reminders, deliver personalized nutrition guidance, and optimize your fitness goals. We do not sell or lease your personal data to third-party advertisers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">3. Data Security & Rights</h2>
          <p>
            We implement industry-standard administrative and technical safeguards to protect your personal data. Members may request updates or deletion of their contact information at any time by contacting our front desk at 07993806093.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white uppercase font-heading">4. Contacting MASTER GYM Health and Fitness Center</h2>
          <p>
            If you have questions regarding this Privacy Policy, please visit us at Papiah Yadav Nagar, near Rainbow school and college, IDPL, IDPL Colony, Quthbullapur, Hyderabad, Telangana 500037, or call +91 07993806093.
          </p>
        </section>
      </div>
    </div>
  );
};

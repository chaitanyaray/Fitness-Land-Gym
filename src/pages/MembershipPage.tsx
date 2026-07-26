import React, { useState } from 'react';
import { Check, X, Phone, MessageSquare, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface MembershipPageProps {
  onOpenJoinModal: () => void;
}

interface Plan {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  description: string;
  features: {
    name: string;
    included: boolean;
    note?: string;
  }[];
}

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'BASIC TIER',
    monthlyPrice: 1999,
    annualMonthlyPrice: 1499,
    description: 'Perfect for independent gym goers who need access to world-class resistance and cardio equipment.',
    features: [
      { name: 'Full Workout Access', included: true },
      { name: 'Locker & Shower Facility', included: true },
      { name: 'Floor Trainer Support', included: true },
      { name: 'Cardio & Resistance Machines', included: true },
      { name: 'Free Weight Zone', included: true },
      { name: 'Basic Diet Guidance', included: true },
      { name: 'Group Yoga & Stretch', included: false },
      { name: 'Steam Bath Recovery', included: false },
      { name: 'Dedicated Personal Trainer', included: false },
    ],
  },
  {
    id: 'standard',
    name: 'STANDARD PRO',
    isPopular: true,
    badge: 'MOST POPULAR',
    monthlyPrice: 3499,
    annualMonthlyPrice: 2499,
    description: 'Our most sought-after plan for committed athletes seeking steam recovery and full group classes.',
    features: [
      { name: 'Full Workout Access', included: true },
      { name: 'Locker & Shower Facility', included: true },
      { name: 'Floor Trainer Support', included: true },
      { name: 'Cardio & Resistance Machines', included: true },
      { name: 'Free Weight Zone', included: true },
      { name: 'Comprehensive Diet Plan', included: true },
      { name: 'Group Yoga & Stretch', included: true },
      { name: 'Steam Bath Recovery (2x / week)', included: true },
      { name: 'Dedicated Personal Trainer', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM VIP PLATINUM',
    badge: 'ALL INCLUSIVE',
    monthlyPrice: 5999,
    annualMonthlyPrice: 4499,
    description: 'VIP elite status with 1-on-1 personal training, unlimited steam spa, and priority nutrition consultation.',
    features: [
      { name: 'Full Workout Access', included: true },
      { name: 'Private VIP Locker', included: true },
      { name: 'Floor Trainer Support', included: true },
      { name: 'Cardio & Resistance Machines', included: true },
      { name: 'Free Weight Zone', included: true },
      { name: 'Custom Nutrition & Macro Diet', included: true },
      { name: 'Group Yoga & Stretch', included: true },
      { name: 'Unlimited Steam Bath Spa', included: true },
      { name: 'Dedicated Personal Trainer (12 Sessions)', included: true },
    ],
  },
];

export const MembershipPage: React.FC<MembershipPageProps> = ({ onOpenJoinModal }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div className="pt-28 pb-20 space-y-20">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-xs font-bold uppercase tracking-widest text-[#CCFF00]">
          TRANSPARENT PRICING
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          MEMBERSHIP <span className="text-[#CCFF00]">PLANS</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Choose the membership tier that aligns with your fitness goals. Flexible plans with zero hidden fees in Telangana.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="inline-flex items-center gap-3 p-1.5 rounded-full bg-zinc-900 border border-zinc-800 mt-6">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              billingCycle === 'monthly'
                ? 'bg-[#CCFF00] text-black shadow-lg shadow-[#CCFF00]/20'
                : 'text-zinc-400 hover:text-black'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              billingCycle === 'annual'
                ? 'bg-[#CCFF00] text-black shadow-lg shadow-[#CCFF00]/20'
                : 'text-zinc-400 hover:text-black'
            }`}
          >
            <span>Annual Plan</span>
            <span className="px-2 py-0.5 rounded-full bg-black text-[#CCFF00] text-[10px] font-black">
              SAVE 25%
            </span>
          </button>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualMonthlyPrice;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6 }}
                className={`glass-card rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${
                  plan.isPopular
                    ? 'border-[#CCFF00] shadow-[0_0_35px_rgba(204, 255, 0,0.2)] bg-gradient-to-b from-zinc-900/90 to-zinc-950/90'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {/* Popular Badge */}
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-black text-[10px] uppercase tracking-widest ${
                      plan.isPopular
                        ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204, 255, 0,0.5)]'
                        : 'bg-zinc-800 text-white border border-zinc-700'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black font-heading uppercase text-white tracking-wide">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="py-4 border-y border-zinc-800/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-[#CCFF00]">₹</span>
                      <span className="text-5xl font-black font-heading text-white tracking-tight">
                        {price.toLocaleString()}
                      </span>
                      <span className="text-xs text-zinc-400 font-semibold uppercase ml-1">
                        / month
                      </span>
                    </div>
                    {billingCycle === 'annual' && (
                      <p className="text-[11px] text-amber-400 font-medium mt-1">
                        Billed annually (₹{(price * 12).toLocaleString()}/year)
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-black uppercase tracking-widest text-zinc-400">
                      INCLUDED AMENITIES
                    </span>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-3 text-xs">
                          {feat.included ? (
                            <div className="w-5 h-5 rounded-full bg-[#CCFF00]/20 border border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] shrink-0">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 shrink-0">
                              <X className="w-3.5 h-3.5" />
                            </div>
                          )}
                          <span className={feat.included ? 'text-zinc-200 font-medium' : 'text-zinc-600 line-through'}>
                            {feat.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-8 space-y-3">
                  <button
                    onClick={onOpenJoinModal}
                    className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                      plan.isPopular
                        ? 'bg-[#CCFF00] hover:bg-[#D8FF33] text-black shadow-[0_0_20px_rgba(204, 255, 0,0.3)]'
                        : 'bg-white hover:bg-zinc-200 text-black'
                    }`}
                  >
                    JOIN THIS PLAN
                  </button>

                  <div className="flex gap-2">
                    <a
                      href="tel:07993806093"
                      className="flex-1 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-bold text-[10px] uppercase tracking-wider border border-zinc-800 flex items-center justify-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#CCFF00]" />
                      <span>Call Us</span>
                    </a>

                    <a
                      href={`https://wa.me/917993806093?text=Hi%20MASTER GYM Health and Fitness Center%20Gym,%20I%20am%20interested%20in%20the%20${encodeURIComponent(plan.name)}.`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-400 font-bold text-[10px] uppercase tracking-wider border border-emerald-800/60 flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Guarantee Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm font-heading">NEED A CUSTOM CORPORATE OR FAMILY GROUP PLAN?</h4>
              <p className="text-xs text-zinc-400">We offer tailored group rates for corporate teams and family packages.</p>
            </div>
          </div>
          <a
            href="tel:07993806093"
            className="px-6 py-2.5 rounded-full bg-zinc-900 border border-zinc-700 text-white font-bold text-xs uppercase tracking-wider hover:border-[#CCFF00] hover:text-[#CCFF00]"
          >
            Contact Desk
          </a>
        </div>
      </section>

    </div>
  );
};

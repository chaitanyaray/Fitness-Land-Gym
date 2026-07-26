import React, { useState } from 'react';
import { Calculator, ArrowRight, Activity, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const BmiCalculator: React.FC = () => {
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(75);
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBmi = (e: React.FormEvent) => {
    e.preventDefault();
    if (height > 0 && weight > 0) {
      const heightInMeters = height / 100;
      const calculatedBmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
      setBmi(calculatedBmi);
    }
  };

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-cyan-400', badge: 'bg-cyan-500/20 border-cyan-500/40', text: 'Focus on Lean Muscle Gain & Strength Training at MASTER GYM Health and Fitness Center.' };
    if (val <= 24.9) return { label: 'Optimal / Healthy Weight', color: 'text-[#CCFF00]', badge: 'bg-[#CCFF00]/20 border-[#CCFF00]/40', text: 'You are in prime shape! Enhance conditioning with CrossFit & HIIT.' };
    if (val <= 29.9) return { label: 'Overweight', color: 'text-amber-400', badge: 'bg-amber-500/20 border-amber-500/40', text: 'Ideal candidate for MASTER GYM Health and Fitness Center Rapid Fat Loss & Body Transformation Program.' };
    return { label: 'Obese', color: 'text-rose-500', badge: 'bg-rose-500/20 border-rose-500/40', text: 'Start your personalized 1-on-1 Transformation journey with certified trainers.' };
  };

  const category = bmi ? getBmiCategory(bmi) : null;

  return (
    <div className="w-full glass-card rounded-3xl p-6 md:p-10 border border-white/10 relative overflow-hidden shadow-2xl">
      {/* Background Gradient Accents */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#CCFF00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Form Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-[#CCFF00] uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Health Tool</span>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-black font-heading uppercase text-white tracking-tight">
              CALCULATE YOUR <span className="text-[#CCFF00]">BMI SCORE</span>
            </h2>
            <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
              Find out your Body Mass Index score instantly and get custom recommendation tailored for your fitness target at MASTER GYM Health and Fitness Center.
            </p>
          </div>

          <form onSubmit={calculateBmi} className="space-y-6">
            {/* Gender Toggle */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setGender('male')}
                className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all ${
                  gender === 'male'
                    ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_15px_rgba(204, 255, 0,0.3)]'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-black'
                }`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setGender('female')}
                className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all ${
                  gender === 'female'
                    ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_15px_rgba(204, 255, 0,0.3)]'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-black'
                }`}
              >
                Female
              </button>
            </div>

            {/* Sliders */}
            <div className="space-y-4">
              {/* Height Slider */}
              <div className="bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800/80">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Height (cm)
                  </label>
                  <span className="text-xl font-extrabold text-[#CCFF00] font-heading">
                    {height} <span className="text-xs text-zinc-400 font-normal">cm</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#CCFF00] bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Weight Slider */}
              <div className="bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800/80">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Weight (kg)
                  </label>
                  <span className="text-xl font-extrabold text-[#CCFF00] font-heading">
                    {weight} <span className="text-xs text-zinc-400 font-normal">kg</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="35"
                  max="160"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-[#CCFF00] bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Age Input */}
              <div className="bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800/80 flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Age (Years)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAge(Math.max(12, age - 1))}
                    className="w-8 h-8 rounded-lg bg-zinc-800 text-white font-bold hover:bg-zinc-700"
                  >
                    -
                  </button>
                  <span className="text-lg font-bold text-white w-8 text-center">{age}</span>
                  <button
                    type="button"
                    onClick={() => setAge(Math.min(90, age + 1))}
                    className="w-8 h-8 rounded-lg bg-zinc-800 text-white font-bold hover:bg-zinc-700"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#CCFF00] hover:bg-[#D8FF33] text-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(204, 255, 0,0.35)] transition-all transform hover:-translate-y-0.5"
            >
              <Zap className="w-5 h-5 fill-current" />
              <span>CALCULATE NOW</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Right Result Display */}
        <div className="lg:col-span-5 bg-zinc-950/80 rounded-2xl p-6 border border-zinc-800/80 text-center flex flex-col justify-between min-h-[380px]">
          {bmi ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 my-auto"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-900 border border-zinc-800 text-zinc-300">
                <Activity className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>Your Result</span>
              </div>

              <div className="relative inline-block">
                <span className="text-6xl md:text-7xl font-black font-heading text-white tracking-tight">
                  {bmi}
                </span>
                <span className="block text-xs uppercase tracking-widest text-zinc-500 font-semibold mt-1">
                  BMI Score
                </span>
              </div>

              {category && (
                <div className="space-y-3">
                  <div className={`inline-block px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${category.badge} ${category.color}`}>
                    {category.label}
                  </div>

                  <p className="text-xs text-zinc-300 bg-zinc-900/90 p-4 rounded-xl border border-zinc-800/80 leading-relaxed">
                    {category.text}
                  </p>
                </div>
              )}

              <a
                href="https://wa.me/917993806093?text=Hi%20The%20Force%20Gym,%20my%20calculated%20BMI%20is%20"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#CCFF00] hover:underline uppercase tracking-wider"
              >
                <span>Consult MASTER GYM Health and Fitness Center Coach on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ) : (
            <div className="my-auto space-y-4 text-zinc-500 py-10">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-400">
                <Calculator className="w-8 h-8" />
              </div>
              <div>
                <p className="text-white font-bold text-base font-heading">Ready to calculate?</p>
                <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                  Adjust your height and weight sliders then press "Calculate Now" to see your result.
                </p>
              </div>
            </div>
          )}

          {/* Meter Legend */}
          <div className="grid grid-cols-4 gap-1 text-[10px] uppercase font-bold text-zinc-400 pt-4 border-t border-zinc-900">
            <span className="text-cyan-400">&lt;18.5 Under</span>
            <span className="text-[#CCFF00]">18.5-24.9 Normal</span>
            <span className="text-amber-400">25-29.9 Over</span>
            <span className="text-rose-500">30+ Obese</span>
          </div>
        </div>

      </div>
    </div>
  );
};

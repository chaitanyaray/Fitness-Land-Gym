import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send, CheckCircle2, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Membership Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.length < 10) return;
    setSubmitted(true);

    confetti({
      particleCount: 80,
      spread: 60,
      colors: ['#FF5E36', '#FFFFFF', '#FF5E36'],
    });
  };

  return (
    <div className="pt-28 pb-20 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-4 py-1 rounded-full bg-[#FF5E36]/10 border border-[#FF5E36]/30 text-xs font-bold uppercase tracking-widest text-[#FF5E36]">
          GET IN TOUCH
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading uppercase text-white tracking-tight">
          CONTACT <span className="text-[#FF5E36]">Fitness Land Gym</span>
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
          Have questions about memberships, personal training, or facilities? Connect with our team in 3rd Floor, Elephant House, Ameerpet Cross Road, near Metro Pillar number C1450, opposite to Swathi medical store, Punjagutta, Ameerpet, Hyderabad, Telangana 500016 today.
        </p>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-white/10 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white">
                SEND US A <span className="text-[#FF5E36]">DIRECT MESSAGE</span>
              </h2>
              <p className="text-xs text-zinc-400 mt-1">We respond within 15 minutes during operating hours.</p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Rahul Varma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-[#FF5E36]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      minLength={10}
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-[#FF5E36]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-[#FF5E36]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                      Inquiry Type
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs font-semibold focus:outline-none focus:border-[#FF5E36]"
                    >
                      <option value="Membership Inquiry">Membership Inquiry</option>
                      <option value="Personal Coaching Pass">Personal Coaching Pass</option>
                      <option value="Steam Bath Facility">Steam Bath Facility</option>
                      <option value="Corporate Partnership">Corporate Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your fitness targets..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-[#FF5E36] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#FF5E36] hover:bg-[#FF7F5E] text-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255, 94, 54,0.3)] transition-all"
                >
                  <Send className="w-4 h-4 fill-current" />
                  <span>SUBMIT INQUIRY</span>
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FF5E36]/20 border border-[#FF5E36] flex items-center justify-center mx-auto text-[#FF5E36]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black font-heading uppercase text-white">MESSAGE RECEIVED</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Our front desk will contact you via phone/WhatsApp at <strong className="text-[#FF5E36]">{formData.phone}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-bold uppercase"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Right Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Location Card */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF5E36]/10 border border-[#FF5E36]/30 text-[#FF5E36] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold font-heading uppercase text-sm">STUDIO LOCATION</h3>
                  <p className="text-xs text-zinc-400">Visit us in Ameerpet</p>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed font-medium pl-1">
                3rd Floor, Elephant House, Ameerpet Cross Road, near Metro Pillar number C1450, opposite to Swathi medical store, Punjagutta, Ameerpet, Hyderabad, Telangana 500016
              </p>
            </div>

            {/* Direct Phone, WhatsApp & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="tel:09533416333"
                className="glass-card p-5 rounded-2xl border border-white/10 hover:border-[#FF5E36]/50 transition-all group text-center flex flex-col items-center justify-center"
              >
                <div className="w-9 h-9 rounded-xl bg-zinc-900 text-[#FF5E36] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-zinc-400 uppercase font-bold block text-center">Call Desk</span>
                <span className="text-sm font-black text-white font-heading">09533416333</span>
              </a>

              <a
                href="https://wa.me/919533416333"
                target="_blank"
                rel="noreferrer"
                className="glass-card p-5 rounded-2xl border border-white/10 hover:border-emerald-500/50 transition-all group text-center flex flex-col items-center justify-center"
              >
                <div className="w-9 h-9 rounded-xl bg-zinc-900 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-zinc-400 uppercase font-bold block text-center">WhatsApp Chat</span>
                <span className="text-sm font-black text-white font-heading">09533416333</span>
              </a>

              <a
                href="mailto:fitnesslandhyd@gmail.com"
                className="glass-card p-5 rounded-2xl border border-white/10 hover:border-[#FF5E36]/50 transition-all group text-center flex flex-col items-center justify-center w-full overflow-hidden"
              >
                <div className="w-9 h-9 rounded-xl bg-zinc-900 text-[#FF5E36] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-zinc-400 uppercase font-bold block text-center">Email Desk</span>
                <span className="text-xs font-black text-white font-heading truncate w-full text-center block">fitnesslandhyd@gmail.com</span>
              </a>
            </div>

            {/* Operating Hours */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#FF5E36]" />
                <h3 className="text-white font-bold font-heading uppercase text-sm">BUSINESS HOURS</h3>
              </div>
              <div className="space-y-2 text-xs text-zinc-300 pt-2 border-t border-zinc-800">
                <div className="flex justify-between">
                  <span>Monday - Saturday</span>
                  <span className="text-[#FF5E36] font-bold">5:00 AM - 10:00 AM & 5:00 PM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-[#FF5E36] font-bold">6:00 AM - 10:00 AM</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-96 relative">
          <iframe
            title="Fitness Land Gym Google Map Location"
            src="https://maps.google.com/maps?q=Fitness%20Land%20Gym,%203rd%20Floor,%20Elephant%20House,%20Ameerpet%20Cross%20Road,%20Punjagutta,%20Ameerpet,%20Hyderabad,%20Telangana%20500016&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

    </div>
  );
};

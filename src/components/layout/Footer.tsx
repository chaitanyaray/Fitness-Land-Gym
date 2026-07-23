import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Clock, ShieldCheck, Mail } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../common/SocialIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0A0A0A] to-zinc-950 border-t border-white/10 pt-16 pb-8 text-zinc-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-800/80">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center group">
              <span className="text-2xl font-black tracking-wider text-white font-heading uppercase leading-none hover:scale-105 transition-transform duration-300">
                FIGURE <span className="text-[#D946EF]">CARE</span>
              </span>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Ameerpet's ultimate dark luxury fitness destination. Crafted for champions seeking elite strength training, high-intensity workouts, recovery, and peak physical transformation.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#D946EF] hover:border-[#D946EF]/50 hover:bg-zinc-800 transition-all duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#D946EF] hover:border-[#D946EF]/50 hover:bg-zinc-800 transition-all duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-[#D946EF] hover:border-[#D946EF]/50 hover:bg-zinc-800 transition-all duration-300"
                aria-label="Youtube"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#D946EF]" />
              <span>Certified Trainers • Premium Facilities • Steam Bath Recovery</span>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h3 className="text-white font-heading font-bold uppercase tracking-wider text-sm mb-4 border-l-2 border-[#D946EF] pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#D946EF] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D946EF] transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">Fitness Programs</Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-[#D946EF] transition-colors">Membership Plans</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#D946EF] transition-colors">Studio Gallery</Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-[#D946EF] transition-colors">Certified Trainers</Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-[#D946EF] transition-colors">Success Stories</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D946EF] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Programs */}
          <div>
            <h3 className="text-white font-heading font-bold uppercase tracking-wider text-sm mb-4 border-l-2 border-[#D946EF] pl-3">
              Programs
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">Strength Training</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">Weight Loss & Fat Burn</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">CrossFit & Functional</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">Powerlifting & Muscle</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">Personal Coaching</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#D946EF] transition-colors">Steam Bath & Wellness</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Reach Us */}
          <div>
            <h3 className="text-white font-heading font-bold uppercase tracking-wider text-sm mb-4 border-l-2 border-[#D946EF] pl-3">
              Contact Info
            </h3>
            <div className="space-y-3.5 text-sm">
              <a
                href="https://maps.google.com/?q=Figure Care Aerobics+Gym,+Ashok+Nagar,+Ameerpet,+Telangana"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <MapPin className="w-5 h-5 text-[#D946EF] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="leading-tight">
                  4rth floor, Figure Care Aerobics, Balkampet Rd, beside THE JUICE BAR, above Dental hospital, Ameerpet, Vennala Gadda, Jeedimetla, Hyderabad, Telangana 500016
                </span>
              </a>

              <a
                href="tel:08463931958"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 text-[#D946EF] shrink-0 group-hover:scale-110 transition-transform" />
                <span>+91 08463931958</span>
              </a>

              <a
                href="https://wa.me/9108463931958"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <MessageSquare className="w-4 h-4 text-[#D946EF] shrink-0 group-hover:scale-110 transition-transform" />
                <span>WhatsApp: 08463931958</span>
              </a>

              <a
                href="mailto:figurecareaerobics@gmail.com"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 text-[#D946EF] shrink-0 group-hover:scale-110 transition-transform" />
                <span>figurecareaerobics@gmail.com</span>
              </a>

              <div className="flex items-start gap-3 text-xs text-zinc-400 pt-2 border-t border-zinc-800/60">
                <Clock className="w-4 h-4 text-[#D946EF] shrink-0 mt-0.5" />
                <div>
                  <p><strong className="text-zinc-200">Mon - Sat:</strong> 5:00 AM - 11:00 AM & 5:00 PM - 10:00 PM</p>
                  <p><strong className="text-zinc-200">Sunday:</strong> <span className="text-rose-500 font-semibold">Closed</span></p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Figure Care Aerobics. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-zinc-300 transition-colors">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

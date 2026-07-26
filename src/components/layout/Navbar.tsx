import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenJoinModal: () => void;
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Programs', path: '/programs' },
  { name: 'Membership', path: '/membership' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Trainers', path: '/trainers' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="text-xl font-black tracking-wider text-white font-heading uppercase leading-none hover:scale-105 transition-transform duration-300">
              HEALTHZONE <span className="text-[#00F5D4]">GYM</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-zinc-950/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 relative ${
                    isActive
                      ? 'text-black font-bold'
                      : 'text-zinc-300 hover:text-black hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-[#00F5D4] rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Action Call / Join Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:09666221444"
              className="hidden xl:flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-black bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/60 transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5 text-[#00F5D4]" />
              <span>09666221444</span>
            </a>

            <button
              onClick={onOpenJoinModal}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00F5D4] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#00E5FF] shadow-[0_0_20px_rgba(0, 245, 212,0.3)] hover:shadow-[0_0_30px_rgba(0, 245, 212,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>JOIN NOW</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenJoinModal}
              className="md:hidden px-3.5 py-1.5 rounded-full bg-[#00F5D4] text-black font-extrabold text-xs uppercase tracking-wider"
            >
              JOIN
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-zinc-900/90 text-white border border-zinc-800 hover:text-[#00F5D4] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[#00F5D4] text-black shadow-lg shadow-[#00F5D4]/20'
                        : 'text-zinc-300 hover:bg-zinc-900 hover:text-black'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </NavLink>
                );
              })}

              <div className="pt-4 border-t border-zinc-800/80 flex flex-col gap-3 mt-2">
                <a
                  href="tel:09666221444"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-900 text-white font-bold text-xs uppercase tracking-wider border border-zinc-800"
                >
                  <Phone className="w-4 h-4 text-[#00F5D4]" />
                  <span>Call Us: 09666221444</span>
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenJoinModal();
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#00F5D4] text-black font-black text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(0, 245, 212,0.3)]"
                >
                  Claim Free Trial & Join
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

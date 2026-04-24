import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const MenuIcon = Icons.Menu;
  const XIcon = Icons.X;
  const LeafIcon = Icons.Leaf;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-green-100/60'
          : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between gap-6">

        <a
          href="#"
          className="flex items-center gap-2 shrink-0 group"
          aria-label="PantryPulse home"
        >
          <motion.div
            whileHover={{ rotate: 12, scale: 1.12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="w-9 h-9 rounded-[18px] bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-[0_4px_14px_0_rgba(46,204,113,0.35)]"
          >
            <LeafIcon size={18} className="text-white" strokeWidth={2.5} />
          </motion.div>
          <span className="font-nunito text-[1.25rem] font-extrabold tracking-tight text-gray-800 select-none">
            Pantry<span className="text-emerald-500">Pulse</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center" aria-label="Primary navigation">
          <ul className="flex items-center gap-1 bg-gray-100/70 rounded-full px-2 py-1.5 border border-gray-200/80">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`relative px-5 py-2 rounded-full font-nunito font-semibold text-[0.93rem] transition-all duration-300 select-none ${
                    activeLink === link.href
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-white/70'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href="#login"
            className="font-nunito font-semibold text-[0.93rem] text-gray-600 bg-gray-100 hover:bg-gray-200/80 px-5 py-2.5 rounded-2xl transition-all duration-300 border border-gray-200/70 select-none"
          >
            Log in
          </a>
          <motion.a
            href="#signup"
            whileHover={{ scale: 1.04, boxShadow: '0 6px 24px 0 rgba(46,204,113,0.38)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="font-nunito font-bold text-[0.93rem] text-white bg-gradient-to-r from-emerald-500 to-green-400 px-6 py-2.5 rounded-full shadow-[0_4px_16px_0_rgba(46,204,113,0.32)] select-none transition-all duration-300"
          >
            Start for free
          </motion.a>
        </div>

        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-[18px] bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all duration-200 border border-gray-200/70"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <XIcon size={20} strokeWidth={2.5} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <MenuIcon size={20} strokeWidth={2.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-green-100/60 px-8 pb-6 pt-4"
          >
            <ul className="flex flex-col gap-1 mb-5">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 280, damping: 24 }}
                >
                  <a
                    href={link.href}
                    onClick={() => { setActiveLink(link.href); setMenuOpen(false); }}
                    className={`block px-5 py-3 rounded-2xl font-nunito font-semibold text-base transition-all duration-200 ${
                      activeLink === link.href
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-3">
              <a
                href="#login"
                className="font-nunito font-semibold text-base text-gray-600 bg-gray-100 hover:bg-gray-200 px-5 py-3 rounded-2xl text-center transition-all duration-200 border border-gray-200/70"
                onClick={() => setMenuOpen(false)}
              >
                Log in
              </a>
              <a
                href="#signup"
                className="font-nunito font-bold text-base text-white bg-gradient-to-r from-emerald-500 to-green-400 px-5 py-3 rounded-full text-center shadow-[0_4px_16px_0_rgba(46,204,113,0.32)] transition-all duration-200"
                onClick={() => setMenuOpen(false)}
              >
                Start for free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

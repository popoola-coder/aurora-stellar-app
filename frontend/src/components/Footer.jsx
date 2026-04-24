import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

const resourceLinks = [
  { label: 'FAQ', href: '#faq' },
  { label: 'Blog', href: '#blog' },
  { label: 'Support', href: '#support' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms of Service', href: '#terms' },
];

const columnVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

function FooterLinkItem({ href, label }) {
  return (
    <motion.a
      href={href}
      whileHover={{ x: 4, color: '#2ECC71' }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="block text-slate-500 font-nunito font-medium text-sm py-1 px-3 rounded-2xl no-underline hover:bg-green-50 hover:text-green-500 transition-colors duration-200"
    >
      {label}
    </motion.a>
  );
}

function FooterColumnTitle({ children }) {
  return (
    <h4 className="font-nunito font-bold text-base text-slate-700 mb-4 tracking-tight">
      {children}
    </h4>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const LeafIcon = Icons?.Leaf || Icons?.HelpCircle;
  const HeartIcon = Icons?.Heart || Icons?.HelpCircle;

  return (
    <footer className="w-full bg-gradient-to-b from-green-50/60 to-yellow-50/40 border-t border-slate-200 shadow-sm rounded-t-[48px] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-8 pt-20 pb-8">
        <div className="flex flex-wrap gap-12 md:gap-0 md:grid md:grid-cols-4 md:gap-8 mb-16">

          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
            className="col-span-1 flex flex-col gap-4 min-w-[200px]"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-green-100 shadow-md">
                <LeafIcon size={18} className="text-green-500" strokeWidth={2.5} />
              </span>
              <span className="font-nunito font-extrabold text-xl text-slate-800 tracking-tight">
                Pantry<span className="text-green-500">Pulse</span>
              </span>
            </div>
            <p className="font-nunito text-sm text-slate-500 leading-relaxed max-w-[200px]">
              Your friendly pantry assistant. Waste less, save more, and cook smarter every day.
            </p>
            <div className="flex items-center gap-3 mt-1">
              <motion.a
                href="#"
                whileHover={{ scale: 1.12, backgroundColor: '#dcfce7' }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-green-50 text-green-500 shadow-sm transition-colors duration-200"
              >
                <Icons.Instagram size={16} strokeWidth={2} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.12, backgroundColor: '#dcfce7' }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                aria-label="Twitter"
                className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-green-50 text-green-500 shadow-sm transition-colors duration-200"
              >
                <Icons.Twitter size={16} strokeWidth={2} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.12, backgroundColor: '#dcfce7' }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-green-50 text-green-500 shadow-sm transition-colors duration-200"
              >
                <Icons.Linkedin size={16} strokeWidth={2} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
            className="col-span-1 min-w-[150px]"
          >
            <FooterColumnTitle>Quick Links</FooterColumnTitle>
            <nav aria-label="Quick links" className="flex flex-col gap-1 -ml-3">
              {navLinks.map((link) => (
                <FooterLinkItem key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>
          </motion.div>

          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
            className="col-span-1 min-w-[150px]"
          >
            <FooterColumnTitle>Resources</FooterColumnTitle>
            <nav aria-label="Resources" className="flex flex-col gap-1 -ml-3">
              {resourceLinks.map((link) => (
                <FooterLinkItem key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>
          </motion.div>

          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={columnVariants}
            className="col-span-1 min-w-[150px]"
          >
            <FooterColumnTitle>Legal</FooterColumnTitle>
            <nav aria-label="Legal" className="flex flex-col gap-1 -ml-3">
              {legalLinks.map((link) => (
                <FooterLinkItem key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>
          </motion.div>

        </div>

        <div className="border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-nunito text-xs text-slate-400 text-center md:text-left">
            &copy; {year} PantryPulse HQ. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 font-nunito text-xs text-slate-400">
            <span>Made with</span>
            <HeartIcon size={12} className="text-green-400 fill-green-300" strokeWidth={2} />
            <span>to reduce food waste</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

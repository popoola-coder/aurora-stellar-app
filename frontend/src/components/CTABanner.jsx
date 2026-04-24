import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function CTABanner() {
  const ArrowRight = Icons['ArrowRight'] || Icons['HelpCircle'];

  return (
    <section className="flex justify-center items-center w-full my-14 px-6">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="
          relative w-full max-w-[880px]
          flex flex-col md:flex-row items-center justify-between
          gap-8 md:gap-6
          px-10 py-10
          rounded-[48px]
          bg-gradient-to-br from-[#b7f5d0] via-[#d4fae8] to-[#f0fdf6]
          shadow-[0_8px_0_0_#a3e8c0,0_16px_40px_0_rgba(46,204,113,0.18),0_2px_12px_0_rgba(46,204,113,0.10)]
          overflow-hidden
        "
      >
        <div
          className="
            absolute -top-12 -left-12 w-48 h-48
            rounded-full
            bg-[#2ECC71]/10
            blur-2xl
            pointer-events-none
          "
        />
        <div
          className="
            absolute -bottom-10 -right-10 w-40 h-40
            rounded-full
            bg-[#F1C40F]/15
            blur-2xl
            pointer-events-none
          "
        />

        <div className="relative z-10 flex-1 text-center md:text-left">
          <h2
            className="
              font-nunito font-extrabold
              text-2xl sm:text-3xl xl:text-4xl
              leading-tight
              text-[#1a5c38]
              tracking-tight
            "
          >
            Take control of your
            <br className="hidden sm:block" />
            kitchen today.
          </h2>
          <p className="mt-3 font-nunito text-base text-[#2d7a52] font-medium max-w-xs md:max-w-sm">
            Stop wasting food. Start saving money. Let PantryPulse do the heavy lifting.
          </p>
        </div>

        <div className="relative z-10 flex-shrink-0">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 18 }}
            className="
              group
              inline-flex items-center gap-3
              rounded-full
              bg-[#2ECC71]
              px-8 py-4
              font-nunito font-extrabold text-white text-base
              shadow-[0_4px_0_0_#27ae60,0_8px_24px_0_rgba(46,204,113,0.32)]
              hover:bg-[#27ae60]
              hover:shadow-[0_4px_0_0_#1e8449,0_12px_36px_0_rgba(46,204,113,0.45)]
              focus:outline-none focus:ring-4 focus:ring-[#2ECC71]/40
              transition-all duration-200
              cursor-pointer
              select-none
            "
            aria-label="Start PantryPulse for free"
          >
            Start for free
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="flex items-center"
            >
              <ArrowRight size={20} strokeWidth={2.5} />
            </motion.span>
          </motion.button>
          <p className="mt-3 text-center font-nunito text-xs text-[#4aad72] font-semibold tracking-wide">
            No credit card required
          </p>
        </div>
      </motion.div>
    </section>
  );
}

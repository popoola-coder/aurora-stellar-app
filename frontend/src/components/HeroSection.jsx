import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const pantryItems = [
  { id: 1, name: 'Eggs', expiry: 'Apr 12', icon: 'Package', warning: false, color: 'bg-amber-50', dot: 'bg-emerald-400' },
  { id: 2, name: 'Milk', expiry: 'Apr 10', icon: 'Droplets', warning: false, color: 'bg-sky-50', dot: 'bg-emerald-400' },
  { id: 3, name: 'Tomatoes', expiry: 'Apr 9', icon: 'Leaf', warning: true, color: 'bg-red-50', dot: 'bg-yellow-400' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: 48, scale: 0.94 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.7, ease: 'easeOut', delay: 0.3 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: 'easeOut', delay: 0.6 + i * 0.12 },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-yellow-50 pt-24 pb-20">

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-yellow-100/70 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-green-50/80 blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-14">

          <motion.div
            className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-[560px] gap-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold font-nunito tracking-wide shadow-sm">
                <Icons.Sparkles size={14} className="text-emerald-500" />
                AI-Powered Pantry Assistant
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-nunito font-extrabold text-7xl md:text-8xl lg:text-[5.5rem] leading-[1.05] tracking-tight text-emerald-900"
            >
              Stop wasting food.
              <span className="block text-emerald-500">Start saving smarter.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-jakarta text-xl md:text-2xl font-semibold text-slate-500 leading-relaxed"
            >
              Eat what you buy. Save what you earn.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="font-jakarta text-base md:text-lg text-slate-400 leading-loose max-w-[460px]"
            >
              PantryPulse tracks your groceries, sends expiry alerts before food goes bad, and suggests delicious AI recipes from what you already have.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mt-2"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-nunito font-bold text-base px-9 py-4 shadow-[0_8px_32px_0_rgba(46,204,113,0.38)] hover:shadow-[0_12px_40px_0_rgba(46,204,113,0.52)] transition-all duration-300 cursor-pointer"
              >
                <Icons.Zap size={18} />
                Start for free
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04, backgroundColor: 'rgb(240 253 244)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-emerald-400 text-emerald-700 font-nunito font-bold text-base px-9 py-4 hover:bg-emerald-50 transition-all duration-300 cursor-pointer bg-transparent"
              >
                <Icons.LayoutGrid size={18} />
                View Features
              </motion.button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-5 pt-2"
            >
              <div className="flex -space-x-3">
                {['E', 'M', 'R', 'J'].map((letter, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-br from-emerald-200 to-emerald-400 flex items-center justify-center text-emerald-900 text-xs font-bold font-nunito shadow-sm"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-500 font-jakarta">
                <span className="text-emerald-600 font-bold">2,400+</span> households saving smarter
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="w-full max-w-[380px] lg:max-w-[420px] flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-[52px] bg-gradient-to-br from-emerald-200/60 via-yellow-100/40 to-emerald-100/60 blur-xl" />

              <div className="relative rounded-[48px] bg-white/80 backdrop-blur-md border border-white/90 shadow-[0_12px_60px_0_rgba(46,204,113,0.16),0_4px_24px_0_rgba(0,0,0,0.07)] p-8">

                <div className="flex items-center justify-between mb-7">
                  <div>
                    <p className="font-nunito font-extrabold text-lg text-emerald-900">My Pantry</p>
                    <p className="font-jakarta text-sm text-slate-400 mt-0.5">3 items expiring soon</p>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center shadow-sm">
                    <Icons.ShoppingBasket size={20} className="text-emerald-600" />
                  </div>
                </div>

                <div className="flex flex-col gap-3 mb-7">
                  {pantryItems.map((item, i) => {
                    const IconComp = Icons[item.icon] || Icons.Package;
                    return (
                      <motion.div
                        key={item.id}
                        custom={i}
                        variants={rowVariants}
                        initial="hidden"
                        animate="visible"
                        className={`flex items-center justify-between rounded-[24px] ${item.color} px-5 py-4 shadow-[0_2px_12px_0_rgba(0,0,0,0.05)]`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-white/80 flex items-center justify-center shadow-sm">
                            <IconComp size={16} className="text-emerald-600" />
                          </div>
                          <span className="font-nunito font-bold text-sm text-slate-700">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-jakarta text-xs text-slate-500 font-medium">{item.expiry}</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${item.dot} shadow-sm ${item.warning ? 'animate-pulse' : ''}`} />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="rounded-[24px] bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200/60 px-5 py-4 flex items-start gap-3 shadow-[0_2px_12px_0_rgba(241,196,15,0.12)]">
                  <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icons.Lightbulb size={15} className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-nunito font-bold text-xs text-yellow-800 mb-0.5">AI Suggestion</p>
                    <p className="font-jakarta text-xs text-yellow-700 leading-relaxed">Make a shakshuka with your tomatoes & eggs before they expire!</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-jakarta text-xs text-slate-400">Live tracking on</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-50 rounded-full px-3 py-1.5">
                    <Icons.TrendingDown size={12} className="text-emerald-600" />
                    <span className="font-nunito font-bold text-xs text-emerald-700">32% less waste</span>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -right-5 w-14 h-14 rounded-[18px] bg-white shadow-[0_8px_28px_0_rgba(46,204,113,0.22)] border border-emerald-100/80 flex items-center justify-center"
              >
                <Icons.Bell size={22} className="text-emerald-500" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 rounded-[16px] bg-yellow-400 shadow-[0_6px_24px_0_rgba(241,196,15,0.35)] flex items-center justify-center"
              >
                <Icons.Star size={18} className="text-white" />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
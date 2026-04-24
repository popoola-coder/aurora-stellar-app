import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useRef } from 'react';

const steps = [
  {
    id: 1,
    icon: 'ShoppingCart',
    title: 'Add Your Groceries',
    description: 'Snap, scan, or type items into your pantry in seconds.',
    badgeColor: 'bg-emerald-400',
    cardBg: 'bg-gradient-to-br from-green-50 to-emerald-100',
    iconBg: 'bg-emerald-200',
    iconColor: 'text-emerald-700',
    shadow: 'shadow-[0_8px_32px_rgba(46,204,113,0.18),0_2px_8px_rgba(46,204,113,0.10)]',
  },
  {
    id: 2,
    icon: 'CalendarClock',
    title: 'Track Expiry Dates',
    description: 'Get smart alerts before food goes bad. Never waste again.',
    badgeColor: 'bg-yellow-400',
    cardBg: 'bg-gradient-to-br from-yellow-50 to-amber-100',
    iconBg: 'bg-yellow-200',
    iconColor: 'text-yellow-700',
    shadow: 'shadow-[0_8px_32px_rgba(241,196,15,0.18),0_2px_8px_rgba(241,196,15,0.10)]',
  },
  {
    id: 3,
    icon: 'ChefHat',
    title: 'Cook with AI Ideas',
    description: 'Get personalized recipes based on what you already have.',
    badgeColor: 'bg-lime-400',
    cardBg: 'bg-gradient-to-br from-lime-50 to-green-100',
    iconBg: 'bg-lime-200',
    iconColor: 'text-lime-700',
    shadow: 'shadow-[0_8px_32px_rgba(132,204,22,0.18),0_2px_8px_rgba(132,204,22,0.10)]',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.18,
      duration: 0.6,
      ease: 'easeOut',
      type: 'spring',
      stiffness: 80,
      damping: 16,
    },
  }),
};

const arrowVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.18 + 0.3,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
};

function HowItWorksSteps() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="how"
      ref={ref}
      className="w-full px-6 py-20 md:px-12 lg:px-20 bg-gradient-to-b from-white via-green-50/40 to-yellow-50/30"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-block text-sm font-bold tracking-widest uppercase text-emerald-600 bg-emerald-100 rounded-full px-5 py-2 mb-5 font-nunito"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight font-nunito"
          >
            Three steps to a smarter pantry
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="mt-4 text-gray-500 text-lg max-w-xl mx-auto font-jakarta"
          >
            PantryPulse makes reducing food waste effortless — set up in under a minute.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 lg:gap-8">
          {steps.map((step, i) => {
            const IconComponent = Icons?.[step.icon] || Icons.HelpCircle;
            return (
              <div key={step.id} className="flex flex-col md:flex-row items-center w-full md:w-auto">
                <motion.div
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                  whileHover={{
                    scale: 1.04,
                    y: -6,
                    transition: { type: 'spring', stiffness: 260, damping: 18 },
                  }}
                  className={`relative flex flex-col items-start p-8 rounded-[48px] ${step.cardBg} ${step.shadow} border border-white/70 w-full md:w-72 lg:w-80 min-h-[240px] cursor-default select-none`}
                >
                  <div
                    className={`absolute -top-4 -left-4 w-10 h-10 rounded-full ${step.badgeColor} flex items-center justify-center shadow-lg`}
                  >
                    <span className="text-white text-sm font-extrabold font-nunito">{step.id}</span>
                  </div>

                  <div
                    className={`w-14 h-14 rounded-[20px] ${step.iconBg} flex items-center justify-center mb-6 shadow-sm`}
                  >
                    <IconComponent className={`w-7 h-7 ${step.iconColor}`} strokeWidth={2} />
                  </div>

                  <h3 className="text-lg font-extrabold text-gray-900 mb-2 leading-snug font-nunito">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-jakarta">
                    {step.description}
                  </p>
                </motion.div>

                {i < steps.length - 1 && (
                  <motion.div
                    custom={i}
                    variants={arrowVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="flex items-center justify-center my-4 md:my-0 md:mx-3 lg:mx-5 rotate-90 md:rotate-0"
                  >
                    <Icons.ArrowRight
                      className="w-7 h-7 text-emerald-400"
                      strokeWidth={2.5}
                    />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSteps;

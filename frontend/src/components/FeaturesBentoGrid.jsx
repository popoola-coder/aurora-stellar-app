import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const features = [
  {
    icon: 'ShoppingBasket',
    title: 'Pantry Tracking',
    detail: 'Visualize every item in your pantry at a glance.',
    bg: 'bg-emerald-100',
    iconBg: 'bg-emerald-200',
    iconColor: 'text-emerald-600',
    shadow: 'shadow-[0_8px_32px_0_rgba(46,204,113,0.18),0_2px_8px_0_rgba(46,204,113,0.10)]',
    hoverShadow: 'hover:shadow-[0_16px_48px_0_rgba(46,204,113,0.28),0_4px_16px_0_rgba(46,204,113,0.16)]',
    ring: 'hover:ring-4 hover:ring-emerald-200',
    span: 'md:col-span-2',
  },
  {
    icon: 'Bell',
    title: 'Expiry Alerts',
    detail: 'Never let food expire — get notified before it is too late.',
    bg: 'bg-yellow-100',
    iconBg: 'bg-yellow-200',
    iconColor: 'text-yellow-600',
    shadow: 'shadow-[0_8px_32px_0_rgba(241,196,15,0.18),0_2px_8px_0_rgba(241,196,15,0.10)]',
    hoverShadow: 'hover:shadow-[0_16px_48px_0_rgba(241,196,15,0.28),0_4px_16px_0_rgba(241,196,15,0.16)]',
    ring: 'hover:ring-4 hover:ring-yellow-200',
    span: 'md:col-span-1',
  },
  {
    icon: 'Waves',
    title: 'Smart Notifications',
    detail: 'Gentle, timely nudges that fit your lifestyle.',
    bg: 'bg-sky-100',
    iconBg: 'bg-sky-200',
    iconColor: 'text-sky-600',
    shadow: 'shadow-[0_8px_32px_0_rgba(14,165,233,0.15),0_2px_8px_0_rgba(14,165,233,0.08)]',
    hoverShadow: 'hover:shadow-[0_16px_48px_0_rgba(14,165,233,0.25),0_4px_16px_0_rgba(14,165,233,0.14)]',
    ring: 'hover:ring-4 hover:ring-sky-200',
    span: 'md:col-span-1',
  },
  {
    icon: 'Sparkles',
    title: 'AI Recipe Generator',
    detail: 'Turn what you have into inspired meals with AI.',
    bg: 'bg-violet-100',
    iconBg: 'bg-violet-200',
    iconColor: 'text-violet-500',
    shadow: 'shadow-[0_8px_32px_0_rgba(139,92,246,0.15),0_2px_8px_0_rgba(139,92,246,0.08)]',
    hoverShadow: 'hover:shadow-[0_16px_48px_0_rgba(139,92,246,0.25),0_4px_16px_0_rgba(139,92,246,0.14)]',
    ring: 'hover:ring-4 hover:ring-violet-200',
    span: 'md:col-span-1',
  },
  {
    icon: 'SlidersHorizontal',
    title: 'Simple Interface',
    detail: 'Zero clutter. Pure clarity. Ready in seconds.',
    bg: 'bg-rose-100',
    iconBg: 'bg-rose-200',
    iconColor: 'text-rose-500',
    shadow: 'shadow-[0_8px_32px_0_rgba(244,63,94,0.15),0_2px_8px_0_rgba(244,63,94,0.08)]',
    hoverShadow: 'hover:shadow-[0_16px_48px_0_rgba(244,63,94,0.25),0_4px_16px_0_rgba(244,63,94,0.14)]',
    ring: 'hover:ring-4 hover:ring-rose-200',
    span: 'md:col-span-2',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 18,
    },
  },
};

function FeatureCard({ feature }) {
  const IconComponent = Icons[feature.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={[
        'relative flex flex-col justify-between p-8 rounded-[48px] cursor-default select-none',
        'transition-shadow duration-300',
        feature.bg,
        feature.shadow,
        feature.hoverShadow,
        feature.ring,
        feature.span,
        'ring-0 ring-transparent transition-all duration-300',
      ].join(' ')}
    >
      <div className="flex flex-col gap-5">
        <div className={`w-14 h-14 flex items-center justify-center rounded-[24px] ${feature.iconBg} ${feature.shadow}`}>
          <IconComponent className={`w-7 h-7 ${feature.iconColor}`} strokeWidth={2} />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-nunito font-extrabold text-xl text-slate-800 leading-snug tracking-tight">
            {feature.title}
          </h3>
          <p className="font-nunito font-medium text-base text-slate-500 leading-relaxed">
            {feature.detail}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function FeaturesBentoGrid() {
  return (
    <section
      id="features"
      className="w-full px-6 py-20 md:px-8 md:py-28 flex flex-col items-center"
      style={{}}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center text-center mb-14 gap-4"
      >
        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-100 text-emerald-600 font-nunito font-bold text-sm tracking-wide shadow-sm">
          <Icons.Leaf className="w-4 h-4" strokeWidth={2.5} />
          Why PantryPulse
        </span>
        <h2 className="font-nunito font-extrabold text-4xl md:text-5xl text-slate-800 leading-tight tracking-tight max-w-2xl">
          Everything your pantry <br className="hidden md:block" />
          <span className="text-emerald-500">needs to thrive</span>
        </h2>
        <p className="font-nunito font-medium text-lg text-slate-500 max-w-xl leading-relaxed">
          PantryPulse combines smart tracking, timely alerts, and AI creativity so you waste less, save more, and cook better.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1060px]"
      >
        {features.map((feature, _index) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </motion.div>
    </section>
  );
}

export default FeaturesBentoGrid;
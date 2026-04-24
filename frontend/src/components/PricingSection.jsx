import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started',
    badge: null,
    cardClass: 'bg-white',
    shadowClass: 'shadow-[0_8px_30px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.04)]',
    buttonClass: 'bg-slate-100 text-slate-600 hover:bg-slate-200',
    priceClass: 'text-slate-800',
    nameClass: 'text-slate-700',
    descClass: 'text-slate-400',
    checkColor: 'text-emerald-400',
    features: [
      'Up to 30 pantry items',
      'Basic expiry alerts',
      'Manual item entry',
      '7-day expiry window',
      'Email notifications',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 8,
    period: 'per month',
    description: 'For households who hate food waste',
    badge: 'Most Popular',
    cardClass: 'bg-gradient-to-br from-emerald-400 via-green-400 to-teal-400',
    shadowClass: 'shadow-[0_16px_48px_rgba(46,204,113,0.35),0_4px_16px_rgba(46,204,113,0.2),0_0_0_3px_rgba(46,204,113,0.15)]',
    buttonClass: 'bg-white text-emerald-600 hover:bg-emerald-50',
    priceClass: 'text-white',
    nameClass: 'text-white',
    descClass: 'text-emerald-100',
    checkColor: 'text-white',
    features: [
      'Unlimited pantry items',
      'Smart expiry predictions',
      'Barcode & receipt scanning',
      'AI recipe suggestions',
      'Push + email alerts',
      'Waste savings dashboard',
    ],
    cta: 'Start Pro Free Trial',
    popular: true,
  },
  {
    id: 'team',
    name: 'Team',
    price: 20,
    period: 'per month',
    description: 'For shared kitchens & households',
    badge: null,
    cardClass: 'bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-50',
    shadowClass: 'shadow-[0_8px_32px_rgba(241,196,15,0.2),0_2px_12px_rgba(241,196,15,0.12)]',
    buttonClass: 'bg-amber-400 text-amber-900 hover:bg-amber-300',
    priceClass: 'text-amber-800',
    nameClass: 'text-amber-800',
    descClass: 'text-amber-500',
    checkColor: 'text-amber-500',
    features: [
      'Everything in Pro',
      'Up to 6 household members',
      'Shared pantry view',
      'Role-based permissions',
      'Team shopping lists',
      'Priority support',
      'Monthly waste report',
    ],
    cta: 'Try Team Plan',
    popular: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 22,
    },
  },
};

function CheckItem({ text, colorClass }) {
  const CheckIcon = Icons.Check;
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-0.5 flex-shrink-0 ${colorClass}`}>
        <CheckIcon size={17} strokeWidth={2.5} />
      </span>
      <span className="text-sm font-semibold leading-snug">{text}</span>
    </li>
  );
}

function PricingCard({ plan }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hovered ? { y: -10, scale: plan.popular ? 1.04 : 1.02 } : { y: plan.popular ? -8 : 0, scale: plan.popular ? 1.03 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`relative flex flex-col rounded-[48px] p-10 ${plan.cardClass} ${plan.shadowClass} w-full max-w-[320px] mx-auto cursor-default`}
    >
      {plan.badge && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 20 }}
          className="absolute -top-5 left-1/2 -translate-x-1/2"
        >
          <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-bold px-5 py-2 rounded-full shadow-[0_4px_16px_rgba(46,204,113,0.4)] tracking-wide uppercase whitespace-nowrap">
            <Icons.Sparkles size={12} strokeWidth={2.5} />
            {plan.badge}
          </div>
        </motion.div>
      )}

      <div className="mb-7">
        <p className={`text-xs font-black uppercase tracking-widest mb-2 opacity-60 ${plan.nameClass}`}>
          {plan.name}
        </p>
        <div className="flex items-end gap-1.5 mb-2">
          <span className={`text-5xl font-black leading-none ${plan.priceClass}`}>
            {plan.price === 0 ? 'Free' : `$${plan.price}`}
          </span>
          {plan.price > 0 && (
            <span className={`text-sm font-semibold mb-1.5 opacity-70 ${plan.priceClass}`}>
              / mo
            </span>
          )}
        </div>
        <p className={`text-sm font-semibold ${plan.descClass}`}>{plan.description}</p>
      </div>

      <ul className="flex flex-col gap-3.5 mb-10 flex-1">
        {plan.features.map((feature) => (
          <CheckItem key={feature} text={feature} colorClass={plan.checkColor} />
        ))}
      </ul>

      <motion.button
        whileTap={{ scale: 0.96 }}
        className={`w-full py-4 px-8 rounded-full text-sm font-black tracking-wide transition-colors duration-200 ${plan.buttonClass} shadow-sm`}
        aria-label={`${plan.cta} for ${plan.name} plan`}
      >
        {plan.cta}
      </motion.button>
    </motion.div>
  );
}

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative w-full py-24 px-4 overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-amber-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-100 opacity-50 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-yellow-100 opacity-60 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-teal-100 opacity-40 blur-3xl" />
      </div>

      <div className="relative max-w-[980px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-full mb-6">
            <Icons.Leaf size={13} strokeWidth={2.5} />
            Simple Pricing
          </div>
          <h2 className="font-nunito text-4xl md:text-5xl font-black text-slate-800 leading-tight mb-4">
            Waste less,{' '}
            <span className="text-emerald-500">save more.</span>
          </h2>
          <p className="text-slate-500 text-lg font-semibold max-w-md mx-auto">
            Pick the plan that fits your kitchen. Upgrade or cancel anytime — no guilt.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="flex flex-col md:flex-row items-stretch justify-center gap-8 md:gap-6 pt-8"
        >
          {plans.map((plan, _index) => (
            <div key={plan.id} className="flex-1 flex items-start justify-center">
              <PricingCard plan={plan} />
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center text-slate-400 text-sm font-semibold mt-14"
        >
          <Icons.ShieldCheck
            size={14}
            className="inline mr-1.5 text-emerald-400"
            strokeWidth={2.5}
          />
          No credit card required on free plan. Pro trial is 14 days, cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}
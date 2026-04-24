import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useState } from 'react';

const floatingItems = [
  { icon: 'Apple', color: 'bg-red-100 text-red-400', delay: 0, x: '-left-6', y: 'top-8', rotate: '-rotate-12' },
  { icon: 'Carrot', color: 'bg-orange-100 text-orange-400', delay: 0.4, x: 'right-10', y: '-top-6', rotate: 'rotate-6' },
  { icon: 'Egg', color: 'bg-amber-100 text-amber-400', delay: 0.8, x: '-left-4', y: 'bottom-6', rotate: 'rotate-12' },
  { icon: 'Leaf', color: 'bg-emerald-100 text-emerald-500', delay: 1.2, x: 'right-4', y: 'bottom-4', rotate: '-rotate-6' },
];

export default function CTABanner() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const validate = (val) => {
    if (!val.trim()) return 'Email is required.';
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(val)) return 'Enter a valid email address.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate(email);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1400);
  };

  const handleChange = (e) => {
    setEmail(e.currentTarget.value);
    if (error) setError(validate(e.currentTarget.value));
    if (status === 'success') setStatus('idle');
  };

  return (
    <section
      id="signup"
      className="relative w-full py-28 px-6 md:px-10 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-yellow-50" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-yellow-100/70 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="relative rounded-[48px] bg-gradient-to-br from-emerald-400 via-green-400 to-teal-300 shadow-[0_24px_80px_0_rgba(46,204,113,0.38),0_8px_32px_0_rgba(46,204,113,0.22)] p-12 md:p-20 flex flex-col items-center text-center overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[48px]">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent_60%)]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-teal-300/30 blur-2xl" />
            <div className="absolute top-1/2 left-0 w-48 h-48 rounded-full bg-emerald-300/20 blur-2xl" />
          </div>

          {floatingItems.map((item) => {
            const FloatIcon = Icons?.[item.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={item.icon}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5 + item.delay, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
                className={`absolute ${item.x} ${item.y} ${item.rotate} hidden lg:flex w-14 h-14 rounded-[20px] ${item.color} items-center justify-center shadow-[0_8px_24px_0_rgba(0,0,0,0.10)] border border-white/70`}
              >
                <FloatIcon size={22} strokeWidth={2} />
              </motion.div>
            );
          })}

          <div className="relative z-10 flex flex-col items-center gap-8 max-w-[640px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 22 }}
              className="inline-flex items-center gap-2 bg-white/30 backdrop-blur-sm text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-full border border-white/40 shadow-sm"
            >
              <Icons.Sparkles size={13} strokeWidth={2.5} />
              Free to start — no credit card
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.28, duration: 0.7, ease: 'easeOut' }}
              className="font-nunito font-black text-4xl md:text-6xl text-white leading-[1.08] tracking-tight"
            >
              Your smarter pantry starts today.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.38, duration: 0.6, ease: 'easeOut' }}
              className="font-jakarta text-base md:text-lg text-emerald-50 leading-relaxed max-w-[480px]"
            >
              Join thousands of households cutting food waste and saving money — set up in under 60 seconds.
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.48, duration: 0.6, ease: 'easeOut' }}
              onSubmit={handleSubmit}
              noValidate
              className="w-full flex flex-col sm:flex-row gap-3 max-w-[520px]"
              aria-label="Sign up for PantryPulse"
            >
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    aria-invalid={!!error}
                    aria-describedby={error ? 'cta-email-error' : undefined}
                    disabled={status === 'loading'}
                    className={[
                      'w-full h-14 px-6 rounded-full bg-white/90 backdrop-blur-sm font-jakarta text-sm font-semibold text-slate-700 placeholder-slate-400 border-2 transition-all duration-200 outline-none',
                      error
                        ? 'border-red-300 focus:border-red-400 focus:shadow-[0_0_0_4px_rgba(252,165,165,0.25)]'
                        : 'border-white/60 focus:border-white focus:shadow-[0_0_0_4px_rgba(255,255,255,0.25)]',
                      status === 'loading' ? 'opacity-70 cursor-not-allowed' : '',
                    ].join(' ')}
                  />
                </div>
                {error && (
                  <motion.p
                    id="cta-email-error"
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="text-xs font-semibold text-red-100 font-jakarta pl-4"
                  >
                    {error}
                  </motion.p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                whileHover={status === 'idle' ? { scale: 1.05, boxShadow: '0 8px 32px 0 rgba(0,0,0,0.18)' } : {}}
                whileTap={status === 'idle' ? { scale: 0.97 } : {}}
                transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                className={[
                  'h-14 px-8 rounded-full font-nunito font-black text-sm tracking-wide whitespace-nowrap transition-all duration-300 flex items-center justify-center gap-2 min-w-[160px]',
                  status === 'success'
                    ? 'bg-white text-emerald-600 shadow-[0_4px_20px_0_rgba(255,255,255,0.4)]'
                    : status === 'loading'
                    ? 'bg-white/80 text-emerald-500 cursor-not-allowed'
                    : 'bg-white text-emerald-600 shadow-[0_8px_28px_0_rgba(0,0,0,0.15)] hover:shadow-[0_12px_36px_0_rgba(0,0,0,0.2)]',
                ].join(' ')}
                aria-label="Get started for free"
              >
                {status === 'loading' && (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                    className="inline-block"
                  >
                    <Icons.Loader2 size={16} strokeWidth={2.5} />
                  </motion.span>
                )}
                {status === 'success' && (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <Icons.CheckCircle2 size={16} strokeWidth={2.5} />
                  </motion.span>
                )}
                {status === 'idle' && <Icons.Zap size={16} strokeWidth={2.5} />}
                {status === 'idle' && 'Get started free'}
                {status === 'loading' && 'Signing up...'}
                {status === 'success' && "You're in!"}
              </motion.button>
            </motion.form>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="flex items-center gap-2.5 bg-white/25 backdrop-blur-sm border border-white/40 text-white font-jakarta font-semibold text-sm px-6 py-3 rounded-full"
                role="status"
                aria-live="polite"
              >
                <Icons.PartyPopper size={16} strokeWidth={2} />
                Welcome aboard! Check your inbox for next steps.
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
            >
              {[
                { icon: 'ShieldCheck', label: 'No credit card required' },
                { icon: 'Zap', label: 'Setup in 60 seconds' },
                { icon: 'TrendingDown', label: 'Reduce waste by 30%+' },
              ].map((item) => {
                const BulletIcon = Icons?.[item.icon] || Icons.HelpCircle;
                return (
                  <div key={item.label} className="flex items-center gap-1.5 text-emerald-50 font-nunito font-semibold text-xs">
                    <BulletIcon size={13} strokeWidth={2.5} className="text-white/80" />
                    {item.label}
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

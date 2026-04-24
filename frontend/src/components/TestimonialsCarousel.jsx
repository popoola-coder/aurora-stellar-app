import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "PantryPulse completely changed how I manage groceries in my tiny apartment. I used to throw out so much food every week — now my waste is almost zero and I actually save money each month.",
    name: "Sarah Johnson",
    tag: "Student",
    avatar: "https://placehold.co/150x150/d1fae5/065f46?text=SJ",
    accent: "bg-emerald-50",
    dot: "bg-emerald-400",
  },
  {
    id: 2,
    quote: "As a software engineer I appreciate clean UX, and PantryPulse absolutely delivers. The AI recipe suggestions are genuinely clever — it turns whatever's about to expire into something delicious.",
    name: "David Kim",
    tag: "Software Engineer",
    avatar: "https://placehold.co/150x150/fef9c3/713f12?text=DK",
    accent: "bg-yellow-50",
    dot: "bg-yellow-400",
  },
  {
    id: 3,
    quote: "With three kids and a packed schedule, food expiry used to sneak up on me constantly. PantryPulse's alerts keep me ahead of the game. It's like having a calm, organised co-parent for the fridge.",
    name: "Amaka Bello",
    tag: "Working Mom",
    avatar: "https://placehold.co/150x150/dcfce7/14532d?text=AB",
    accent: "bg-green-50",
    dot: "bg-green-400",
  },
];

const slideVariants = {
  enter: { opacity: 0, y: 40, scale: 0.96 },
  center: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -30, scale: 0.97 },
};

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const testimonial = testimonials[current];

  return (
    <section className="w-full pt-12 pb-10 flex flex-col items-center">
      <div className="w-full max-w-[880px] mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center mb-10">
          <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 font-nunito font-semibold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            <Icons.Star size={13} className="fill-emerald-500 text-emerald-500" />
            What people are saying
          </span>
          <h2 className="font-nunito font-extrabold text-3xl md:text-4xl text-gray-800 text-center leading-tight">
            Real kitchens. Real savings.
          </h2>
          <p className="font-nunito text-gray-500 text-base mt-3 text-center max-w-md">
            Thousands of households trust PantryPulse to cut waste and inspire smarter meals every day.
          </p>
        </div>

        <div
          className="relative w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={testimonial.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.48,
                ease: "easeOut",
                type: "spring",
                stiffness: 260,
                damping: 28,
              }}
              className={`w-full rounded-[48px] ${testimonial.accent} p-8 md:p-12 flex flex-col gap-6`}
              style={undefined}
            >
              <div
                className="rounded-[48px] bg-white/80 backdrop-blur-sm"
                style={undefined}
              >
                <div className="rounded-[48px] shadow-[0_8px_32px_0_rgba(46,204,113,0.10),0_2px_8px_0_rgba(0,0,0,0.06),0_0px_0px_2px_rgba(255,255,255,0.8)] p-8 md:p-10 flex flex-col gap-6">
                  <div className="flex items-start gap-5">
                    <div className="shrink-0">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden ring-4 ring-white shadow-md">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5 pt-1">
                      <span className="font-nunito font-bold text-gray-800 text-base leading-tight">
                        {testimonial.name}
                      </span>
                      <span className="font-nunito text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {testimonial.tag}
                      </span>
                    </div>
                  </div>

                  <div className="relative">
                    <Icons.Quote
                      size={28}
                      className="text-emerald-200 absolute -top-1 -left-1"
                      aria-hidden="true"
                    />
                    <p className="font-nunito italic text-gray-600 text-base md:text-lg leading-relaxed pl-7">
                      {testimonial.quote}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 pl-7">
                    {[...Array(5)].map((_, i) => (
                      <Icons.Star
                        key={i}
                        size={14}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-8" role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to testimonial by ${t.name}`}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                i === current
                  ? `w-8 h-3 ${t.dot} shadow-md`
                  : 'w-3 h-3 bg-gray-200 hover:bg-gray-300'
              }`}
            />
          ))}
        </div>

        <p className="font-nunito text-center text-xs text-gray-400 mt-5 tracking-wide">
          Hover to pause &nbsp;·&nbsp; Auto-advances every 4.5s
        </p>
      </div>
    </section>
  );
}

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

const CheckIcon = Icons?.CheckCircle2 || Icons?.Check || Icons?.HelpCircle;

export default function SocialProofBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full bg-[#E8FDEC] rounded-2xl shadow-sm mt-4 mb-6 min-h-10 px-8 py-3 flex items-center justify-center"
      aria-label="Social proof banner"
    >
      <div className="flex items-center gap-2.5">
        <CheckIcon
          size={18}
          strokeWidth={2.5}
          className="text-[#2ECC71] shrink-0"
          aria-hidden="true"
        />
        <span className="font-nunito font-semibold text-sm md:text-base text-[#1a7a45] tracking-tight text-center">
          Trusted by 3,800+ households worldwide
        </span>
      </div>
    </motion.div>
  );
}

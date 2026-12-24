import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PRODUCT_NAME, PRODUCT_TAGLINE } from '../../data/demoData';
import { BrandLogo } from './BrandLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1650;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F5F0] text-[#202C2A] px-6"
    >
      {/* Subtle interconnected-node background */}
      <svg
        className="w-40 h-20 mb-6 opacity-70"
        viewBox="0 0 160 80"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M20 40 L65 20 L115 52 L145 28"
          stroke="#819687"
          strokeWidth="1.25"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        {[
          { cx: 20, cy: 40, delay: 0.1 },
          { cx: 65, cy: 20, delay: 0.3 },
          { cx: 115, cy: 52, delay: 0.5 },
          { cx: 145, cy: 28, delay: 0.7 },
        ].map((n, idx) => (
          <motion.circle
            key={idx}
            cx={n.cx}
            cy={n.cy}
            r="3.5"
            fill={idx === 2 ? '#C6A77B' : '#526C60'}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: n.delay, duration: 0.3 }}
          />
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="flex flex-col items-center"
      >
        <BrandLogo size="lg" />
        <p className="mt-3 text-base sm:text-lg font-medium text-[#202C2A] tracking-tight">
          {PRODUCT_TAGLINE}
        </p>
        <p className="mt-1.5 font-mono-tech text-xs text-[#777C75]">
          Preparing your intelligent workspace...
        </p>
      </motion.div>

      {/* Delicate progress line */}
      <div className="mt-8 w-56 h-[2px] bg-[#E4E3DB] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#526C60] transition-all duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="sr-only">Loading {PRODUCT_NAME}</span>
    </motion.div>
  );
}

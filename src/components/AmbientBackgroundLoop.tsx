import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export interface AmbientSlide {
  src: string;
  position?: string;
}

interface AmbientBackgroundLoopProps {
  slides: AmbientSlide[];
  intervalMs?: number;
  opacityClassName?: string;
  blendClassName?: string;
}

export function AmbientBackgroundLoop({
  slides,
  intervalMs = 5500,
  opacityClassName = 'opacity-25',
  blendClassName = '',
}: AmbientBackgroundLoopProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, slides.length, intervalMs]);

  const currentSlide = slides[activeIndex] ?? slides[0];
  if (!currentSlide) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacityClassName} ${blendClassName}`}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={`${currentSlide.src}-${activeIndex}`}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.0 }}
          animate={{ opacity: 1, scale: prefersReducedMotion ? 1 : 1.08 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: (intervalMs + 1600) / 1000, ease: 'linear' },
          }}
          style={{
            backgroundImage: `url(${currentSlide.src})`,
            backgroundPosition: currentSlide.position ?? 'center center',
          }}
          className="absolute inset-0 bg-cover bg-no-repeat will-change-transform"
        />
      </AnimatePresence>
    </div>
  );
}

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type HTMLMotionProps } from 'framer-motion';
import { EDITORIAL_EASE } from '../utils/motion';

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 24,
  className = '',
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  delay?: number;
}

export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  loading = 'lazy',
  delay = 0.08,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  offset?: number;
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  offset = 28,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={{ y }}
        className={`h-[112%] w-full -mt-[6%] object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

export function EditorialPageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

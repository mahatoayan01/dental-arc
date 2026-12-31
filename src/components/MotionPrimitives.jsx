import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function SoftReveal({ children, className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TagPill({ children, variant = 'neutral', className = '' }) {
  const styles = {
    neutral: 'bg-ivory-200 text-navy-700 border-ivory-300',
    gold: 'bg-gold-100 text-gold-700 border-gold-500/30',
    mauve: 'bg-mauve-200/70 text-mauve-700 border-mauve-500/30',
    navy: 'bg-navy-900 text-ivory-50 border-navy-900',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${
        styles[variant] || styles.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}

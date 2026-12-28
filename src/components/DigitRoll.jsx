import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const ROLL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Odometer roll: every digit spins through 0–9 and lands on the target, once, in view.
export default function DigitRoll({ value, duration = 1.2, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduced = useReducedMotion();
  const digits = String(value).split('');
  const rollTime = duration * 0.75;
  const step = digits.length > 1 ? (duration - rollTime) / (digits.length - 1) : 0;

  return (
    <span ref={ref} className={`inline-flex items-baseline leading-none tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      {digits.map((ch, i) => (
        <span key={i} aria-hidden="true" className="inline-block h-[1em] overflow-hidden">
          {reduced ? (
            ch
          ) : (
            <motion.span
              className="flex flex-col"
              initial={{ y: '0%' }}
              animate={inView ? { y: `-${(ROLL.length / (ROLL.length + 1)) * 100}%` } : undefined}
              transition={{ duration: rollTime, delay: i * step, ease: [0.16, 1, 0.3, 1] }}
            >
              {[...ROLL, ch].map((n, j) => (
                <span key={j} className="flex h-[1em] items-center justify-center">
                  {n}
                </span>
              ))}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  );
}

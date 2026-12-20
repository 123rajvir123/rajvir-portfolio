import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT, viewportOnce } from '../utils/motion.js';

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  span: motion.span,
  header: motion.header,
  p: motion.p,
};

/**
 * Scroll-triggered entrance animation. Automatically becomes a simple fade
 * when the visitor requests reduced motion.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  as = 'div',
  amount = 0.2,
  once = true,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <MotionTag
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...viewportOnce, amount, once }}
      transition={{
        duration: reduceMotion ? 0.25 : 0.72,
        delay: reduceMotion ? 0 : delay,
        ease: EASE_OUT,
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

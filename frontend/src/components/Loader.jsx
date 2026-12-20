import { motion, useReducedMotion } from 'framer-motion';
import LogoMark from './LogoMark.jsx';
import { EASE_OUT } from '../utils/motion.js';

/** Short branded preloader shown once while the app boots. */
export default function Loader() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      aria-label="Loading Rajvir Kaur's portfolio"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: reduceMotion ? 'none' : 'blur(8px)',
        transition: { duration: reduceMotion ? 0 : 0.5, ease: EASE_OUT },
      }}
    >
      <div className="loader__inner">
        <motion.div
          className="loader__mark"
          initial={reduceMotion ? false : { scale: 0.82, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE_OUT }}
        >
          <LogoMark className="h-full w-full" />
        </motion.div>
        <div className="loader__identity">
          <span className="loader__name">Rajvir Kaur</span>
          <span className="loader__role">MERN Stack Developer</span>
        </div>
        <div className="loader__bar" aria-hidden="true">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.95, ease: EASE_OUT }}
          />
        </div>
        <span className="loader__label">Loading portfolio</span>
      </div>
    </motion.div>
  );
}

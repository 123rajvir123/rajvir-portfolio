import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * Subtle pointer-driven 3D tilt. Uses motion values (no re-renders), ignores
 * touch devices, and turns off entirely for prefers-reduced-motion users.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 4,
  perspective = 1200,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 170, damping: 22, mass: 0.35 });
  const springY = useSpring(pointerY, { stiffness: 170, damping: 22, mass: 0.35 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        ...style,
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: perspective,
        transformStyle: 'preserve-3d',
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

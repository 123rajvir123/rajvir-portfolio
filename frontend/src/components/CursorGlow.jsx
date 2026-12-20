import { useEffect, useRef } from 'react';

/**
 * Subtle ambient glow + ring that trails a fine desktop pointer. The native
 * cursor stays visible. Disabled for touch devices and reduced motion.
 */
export default function CursorGlow() {
  const glowRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!finePointer || reduceMotion || !glow || !ring) return undefined;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let glowX = targetX;
    let glowY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let frame = 0;
    let visible = false;

    const onPointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        glowX = ringX = targetX;
        glowY = ringY = targetY;
        document.documentElement.classList.add('cursor-ready');
      }

      const target = event.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest('a, button, input, textarea, select, label, [role="button"]'));
      ring.classList.toggle('is-hover', isInteractive);
    };

    const onPointerLeave = () => {
      visible = false;
      document.documentElement.classList.remove('cursor-ready');
    };

    const tick = () => {
      glowX += (targetX - glowX) * 0.055;
      glowY += (targetY - glowY) * 0.055;
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.documentElement.classList.remove('cursor-ready');
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

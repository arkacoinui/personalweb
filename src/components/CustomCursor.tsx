import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Language } from '../data/portfolioData';

type CursorVariant = 'default' | 'interactive' | 'case-study';

interface CustomCursorProps {
  lang: Language;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ lang }) => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Snappy inner dot
  const dotX = useSpring(mouseX, { stiffness: 850, damping: 44, mass: 0.22 });
  const dotY = useSpring(mouseY, { stiffness: 850, damping: 44, mass: 0.22 });

  // Silky trailing outer ring / pill
  const ringX = useSpring(mouseX, { stiffness: 240, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 240, damping: 26, mass: 0.45 });

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      const next = pointerQuery.matches && !motionQuery.matches;
      setEnabled(next);
      document.documentElement.classList.toggle('has-custom-cursor', next);
    };

    updateEnabled();
    pointerQuery.addEventListener('change', updateEnabled);
    motionQuery.addEventListener('change', updateEnabled);

    return () => {
      pointerQuery.removeEventListener('change', updateEnabled);
      motionQuery.removeEventListener('change', updateEnabled);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let activeMagneticEl: HTMLElement | null = null;

    const resolveCursorVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="case-study"]')) return 'case-study';
      if (
        target.closest(
          '[data-cursor="interactive"], a, button, [role="button"], [role="row"][tabindex="0"]'
        )
      ) {
        return 'interactive';
      }
      return 'default';
    };

    const handleMouseMove = (e: MouseEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;

      // Subtle magnetic pull toward interactive buttons/links
      const magneticTarget =
        e.target instanceof Element
          ? (e.target.closest('button, a, [data-magnetic]') as HTMLElement | null)
          : null;

      if (magneticTarget && !magneticTarget.closest('[data-cursor="case-study"]')) {
        activeMagneticEl = magneticTarget;
        const rect = magneticTarget.getBoundingClientRect();
        if (rect.width <= 260 && rect.height <= 90) {
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          targetX = e.clientX + (centerX - e.clientX) * 0.18;
          targetY = e.clientY + (centerY - e.clientY) * 0.18;
        }
      } else {
        activeMagneticEl = null;
      }

      mouseX.set(targetX);
      mouseY.set(targetY);
      setVisible(true);

      const nextVariant = resolveCursorVariant(e.target);
      setVariant((prev) => (prev === nextVariant ? prev : nextVariant));
    };

    const handleMouseOver = (e: MouseEvent) => {
      const nextVariant = resolveCursorVariant(e.target);
      setVariant((prev) => (prev === nextVariant ? prev : nextVariant));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setVariant('default');
      setIsPressed(false);
      activeMagneticEl = null;
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      void activeMagneticEl;
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isFa = lang === 'fa';
  const isCaseStudy = variant === 'case-study';
  const isInteractive = variant === 'interactive';

  return (
    <div
      className="hidden md:flex fixed inset-0 z-[9999] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Trailing Ring / Interactive Blend Lens / Case Study Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.88 : isInteractive ? 1.55 : 1,
        }}
        transition={{
          opacity: { duration: 0.16 },
          scale: { type: 'spring', stiffness: 420, damping: 28 },
        }}
        className={`fixed top-0 left-0 flex items-center justify-center will-change-transform ${
          isInteractive ? 'mix-blend-difference' : ''
        }`}
      >
        {isCaseStudy ? (
          <motion.div
            key="cursor-badge"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.72 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-cream border border-cream/25 shadow-2xl whitespace-nowrap"
          >
            <span
              className={
                isFa
                  ? 'text-xs font-semibold tracking-normal'
                  : 'font-mono text-[11px] font-semibold uppercase tracking-[0.08em]'
              }
            >
              {isFa ? 'مشاهده' : 'View'}
            </span>
            <span className="text-tangerine text-sm leading-none font-bold inline-block rtl:-scale-x-100">
              ↗
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="cursor-ring"
            animate={{
              backgroundColor: isInteractive ? '#ffffff' : 'rgba(255, 255, 255, 0)',
              borderColor: isInteractive ? '#ffffff' : 'rgba(3, 3, 9, 0.35)',
            }}
            transition={{ duration: 0.18 }}
            className="w-9 h-9 rounded-full border-[1.25px]"
          />
        )}
      </motion.div>

      {/* Center Magnetic Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isCaseStudy ? 1 : 0,
          scale: isCaseStudy ? 0 : isInteractive ? 0.35 : isPressed ? 1.4 : 1,
        }}
        transition={{
          opacity: { duration: 0.14 },
          scale: { type: 'spring', stiffness: 520, damping: 32 },
        }}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full will-change-transform ${
          isInteractive ? 'bg-white mix-blend-difference' : 'bg-tangerine'
        }`}
      />
    </div>
  );
};

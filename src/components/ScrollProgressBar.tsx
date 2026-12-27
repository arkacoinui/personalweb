import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 inset-x-0 z-50 h-[2px] pointer-events-none bg-ink/5"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full bg-tangerine origin-left rtl:origin-right will-change-transform"
      />
    </div>
  );
};

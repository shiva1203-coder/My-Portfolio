import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const ringX = useSpring(-100, springConfig);
  const ringY = useSpring(-100, springConfig);
  const dotX = useSpring(-100, { damping: 40, stiffness: 900 });
  const dotY = useSpring(-100, { damping: 40, stiffness: 900 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;
    setEnabled(true);

    const handleMove = (e) => {
      setVisible(true);
      ringX.set(e.clientX - 18);
      ringY.set(e.clientY - 18);
      dotX.set(e.clientX - 3);
      dotY.set(e.clientY - 3);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = target.closest('a, button, input, textarea, [role="button"]');
        setHoveringInteractive(Boolean(interactive));
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [ringX, ringY, dotX, dotY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hoveringInteractive ? 1.45 : 1,
          borderColor: hoveringInteractive
            ? 'rgba(139, 92, 246, 0.75)'
            : 'rgba(59, 130, 246, 0.45)',
        }}
        transition={{ duration: 0.15 }}
        className="w-9 h-9 rounded-full border-2 bg-blue-500/5"
      />
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-500"
      />
    </div>
  );
}

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  id?: string;
}

export function GlassCard({ children, className = '', tilt = true, onClick, role, tabIndex, id }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const raf = useRef<number>(0);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (!tilt || reduce || event.pointerType !== 'mouse') return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const rx = ((y / rect.height) - 0.5) * -3.2;
      const ry = ((x / rect.width) - 0.5) * 3.2;
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
  };

  const handleLeave = () => {
    cancelAnimationFrame(raf.current);
    if (ref.current) ref.current.style.transform = '';
  };

  const style = { '--mx': '50%', '--my': '50%' } as CSSProperties;

  return (
    <motion.div
      id={id}
      ref={ref}
      role={role}
      tabIndex={tabIndex}
      onClick={onClick}
      style={style}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`glass-panel glass-spotlight rounded-[26px] ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

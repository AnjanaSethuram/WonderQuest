import React, { useEffect, useState } from 'react';

interface CelebrationBurstProps {
  triggerKey: number;
}

const CONFETTI_COLORS = [
  '#2563EB', // cobalt
  '#D97706', // amber
  '#059669', // emerald
  '#E11D48', // rose
  '#7C3AED', // violet
  '#0EA5E9', // sky
];

interface Particle {
  id: number;
  left: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  shape: 'rect' | 'circle';
}

export const CelebrationBurst: React.FC<CelebrationBurstProps> = ({ triggerKey }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (triggerKey <= 0) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const generated: Particle[] = Array.from({ length: 34 }, (_, idx) => ({
      id: idx,
      left: 5 + ((idx * 29) % 90),
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      size: 7 + (idx % 5) * 2,
      delay: (idx % 8) * 45,
      duration: 1400 + (idx % 5) * 220,
      shape: idx % 3 === 0 ? 'circle' : 'rect',
    }));

    setParticles(generated);
    const timer = window.setTimeout(() => setParticles([]), 2400);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={`${triggerKey}-${p.id}`}
          style={{
            left: `${p.left}%`,
            top: '-12px',
            width: `${p.size}px`,
            height: p.shape === 'circle' ? `${p.size}px` : `${p.size * 1.4}px`,
            backgroundColor: p.color,
            borderRadius: p.shape === 'circle' ? '9999px' : '2px',
            animation: `confetti-fall ${p.duration}ms cubic-bezier(0.2, 0.8, 0.3, 1) ${p.delay}ms forwards`,
          }}
          className="absolute block"
        />
      ))}
    </div>
  );
};

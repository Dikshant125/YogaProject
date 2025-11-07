'use client';

import React, { useState, useEffect, useMemo } from 'react';

type Particle = {
  id: number;
  style: React.CSSProperties;
};

export function Particles({
  count = 30,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const memoizedParticles = useMemo(() => {
    if (!isMounted) return [];
    
    return Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * duration;
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const endX = startX + (Math.random() - 0.5) * 40;
      const endY = startY - 150 - Math.random() * 50;

      return {
        id: i,
        style: {
          '--size': `${size}px`,
          '--x-start': `${startX}vw`,
          '--y-start': `${startY}vh`,
          '--x-end': `${endX}vw`,
          '--y-end': `${endY}vh`,
          '--opacity': `${Math.random() * 0.5 + 0.2}`,
          width: 'var(--size)',
          height: 'var(--size)',
          animationDuration: `${duration}s`,
          animationDelay: `-${delay}s`,
        } as React.CSSProperties,
      };
    });
  }, [count, isMounted]);

  useEffect(() => {
    setParticles(memoizedParticles);
  }, [memoizedParticles]);


  return (
    <div className={`pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden ${className}`}>
      {particles.map((p) => (
        <div key={p.id} className="particle" style={p.style} />
      ))}
    </div>
  );
}

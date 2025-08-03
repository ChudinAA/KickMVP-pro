import { useEffect, useRef } from 'react';
import { createParticleAnimation } from '@/lib/animations';

export const ParticleSystem = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cleanup = createParticleAnimation(containerRef.current);
    return cleanup;
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 pointer-events-none z-0"
      data-testid="particle-system"
    />
  );
};

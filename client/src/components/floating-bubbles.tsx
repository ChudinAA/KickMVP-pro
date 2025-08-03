import { useEffect, useRef } from 'react';

interface FloatingBubblesProps {
  count?: number;
  className?: string;
}

export const FloatingBubbles = ({ count = 20, className = '' }: FloatingBubblesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create bubbles
    for (let i = 0; i < count; i++) {
      const bubble = document.createElement('div');
      
      // Random size between 10px and 40px
      const size = Math.random() * 30 + 10;
      
      // Random starting position
      const startX = Math.random() * 100;
      const startY = 100 + Math.random() * 20; // Start below viewport
      
      // Random animation duration between 15s and 25s
      const duration = Math.random() * 10 + 15;
      
      // Random delay up to 5s
      const delay = Math.random() * 5;
      
      // Random horizontal drift
      const drift = (Math.random() - 0.5) * 30;

      bubble.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle at 30% 30%, 
          rgba(99, 102, 241, 0.3), 
          rgba(99, 102, 241, 0.1), 
          rgba(99, 102, 241, 0.05)
        );
        border: 1px solid rgba(99, 102, 241, 0.2);
        border-radius: 50%;
        left: ${startX}%;
        top: ${startY}%;
        pointer-events: none;
        opacity: 0;
        backdrop-filter: blur(1px);
        animation: float-bubble-${i} ${duration}s ${delay}s infinite linear;
        z-index: 1;
      `;

      // Create unique keyframe animation for each bubble
      const keyframes = `
        @keyframes float-bubble-${i} {
          0% {
            transform: translateY(0) translateX(0) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
            transform: translateY(-20vh) translateX(${drift * 0.1}px) scale(1);
          }
          90% {
            opacity: 0.3;
            transform: translateY(-90vh) translateX(${drift}px) scale(1.2);
          }
          100% {
            transform: translateY(-100vh) translateX(${drift}px) scale(0);
            opacity: 0;
          }
        }
      `;

      // Add keyframes to document
      const style = document.createElement('style');
      style.textContent = keyframes;
      document.head.appendChild(style);

      container.appendChild(bubble);
    }

    // Cleanup function
    return () => {
      if (container) {
        container.innerHTML = '';
      }
      // Remove added styles
      const styles = document.querySelectorAll('style');
      styles.forEach(style => {
        if (style.textContent?.includes('float-bubble-')) {
          style.remove();
        }
      });
    };
  }, [count]);

  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  );
};
import { useScrollAnimations } from '@/hooks/use-scroll-animations';

export const ScrollProgress = () => {
  const { scrollProgress } = useScrollAnimations();

  return (
    <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
  );
};

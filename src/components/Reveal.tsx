import { type ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, className: revealClass, style } = useReveal<HTMLDivElement>(delay);

  return (
    <div ref={ref} style={style} className={`${revealClass} ${className}`.trim()}>
      {children}
    </div>
  );
}

import { type ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface Perspective3DStageProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  restTiltX?: number;
  restTiltY?: number;
  spotlight?: boolean;
}

/**
 * Static container wrapper with scroll-reveal entrance animation.
 */
export function Perspective3DStage({
  children,
  className = '',
}: Perspective3DStageProps) {
  const { ref, className: revealClass } = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`${revealClass} ${className}`.trim()}>
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}

import React, {useEffect, useRef, useState} from 'react';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  prefix = '',
  durationMs = 800,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState<number>(target);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasAnimated(true);
            observer.unobserve(entry.target);

            const startTime = performance.now();
            const startValue = Math.max(0, Math.round(target * 0.45));

            const tick = (now: number) => {
              const progress = Math.min(1, (now - startTime) / durationMs);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayValue(Math.round(startValue + (target - startValue) * eased));
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplayValue(target);
              }
            };

            requestAnimationFrame(tick);
          }
        });
      },
      {threshold: 0.35}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [durationMs, hasAnimated, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString('en-IN')}
    </span>
  );
};

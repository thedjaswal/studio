"use client";

import { useEffect, useState, useRef } from 'react';

type CounterProps = {
  to: number;
  duration?: number;
};

export function Counter({ to, duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (!isInView) return;

    const from = 0;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration * 1000 / frameRate);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = (frame / totalFrames);
      const currentCount = Math.round(from + (to - from) * progress);
      setCount(currentCount);

      if (frame === totalFrames) {
        clearInterval(counter);
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [isInView, to, duration]);

  return <span ref={ref}>{count}</span>;
}

function useInView(ref: React.RefObject<HTMLElement>) {
    const [isInView, setIsInView] = useState(false);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        },
        {
          threshold: 0.1,
        }
      );
  
      if (ref.current) {
        observer.observe(ref.current);
      }
  
      return () => {
        if(ref.current) {
            observer.unobserve(ref.current);
        }
      };
    }, [ref]);
  
    return isInView;
  }

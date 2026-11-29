"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface LazyViewportProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  id?: string;
  rootMargin?: string;
}

export function LazyViewport({
  children,
  fallback,
  className,
  id,
  rootMargin = "600px 0px",
}: LazyViewportProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const Observer = window.IntersectionObserver;
    if (typeof Observer !== "function") {
      const timeout = window.setTimeout(() => setIsVisible(true), 0);
      return () => window.clearTimeout(timeout);
    }

    const observer = new Observer(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={targetRef}
      id={isVisible ? undefined : id}
      className={className}
    >
      {isVisible ? children : fallback}
    </div>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";

type PaperMotionProps = {
  children: ReactNode;
  className: string;
  motionClassName: string;
};

export default function PaperMotion({
  children,
  className,
  motionClassName,
}: PaperMotionProps) {
  const paperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;

    if (typeof IntersectionObserver === "undefined") {
      paper.classList.add(motionClassName);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        paper.classList.add(motionClassName);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(paper);
    return () => observer.disconnect();
  }, [motionClassName]);

  return (
    <div
      ref={paperRef}
      className={className}
    >
      {children}
    </div>
  );
}

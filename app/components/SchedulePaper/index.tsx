"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./SchedulePaper.module.css";
import { useProphetShimmer } from "./useProphetShimmer";

export default function SchedulePaper({ children }: { children: ReactNode }) {
  const paperRef = useRef<HTMLDivElement>(null);

  useProphetShimmer(paperRef);

  useEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;
    if (typeof IntersectionObserver === "undefined") {
      paper.classList.add(styles.fluttering);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        paper.classList.add(styles.fluttering);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(paper);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={paperRef} className={styles.paper}>
      {children}
    </div>
  );
}

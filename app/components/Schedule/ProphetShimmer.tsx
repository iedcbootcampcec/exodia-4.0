"use client";

import { useEffect } from "react";

type SvgAnimation = SVGElement & {
  beginElement: () => void;
  endElement: () => void;
};

export default function ProphetShimmer() {
  useEffect(() => {
    const animation = document.getElementById(
      "schedule-prophet-shimmer",
    ) as SvgAnimation | null;
    if (!animation) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const ink = document.getElementById("schedule-prophet-ink");
    if (!ink) return;

    let animationStarted = false;
    const updateAnimation = () => {
      if (motionPreference.matches) {
        ink.setAttribute("fill", "url(#schedule-prophet-static-gold)");
        if (animationStarted) animation.endElement();
        animationStarted = false;
        return;
      }

      ink.setAttribute("fill", "url(#schedule-prophet-gold)");
      animation.beginElement();
      animationStarted = true;
    };

    updateAnimation();
    motionPreference.addEventListener("change", updateAnimation);
    return () => motionPreference.removeEventListener("change", updateAnimation);
  }, []);

  return (
    <animateTransform
      id="schedule-prophet-shimmer"
      attributeName="gradientTransform"
      type="translate"
      values="-710 0;710 0"
      dur="4.6s"
      begin="indefinite"
      repeatCount="indefinite"
    />
  );
}

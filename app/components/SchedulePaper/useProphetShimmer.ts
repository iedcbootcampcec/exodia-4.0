import { useEffect, type RefObject } from "react";

export function useProphetShimmer(paperRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const paper = paperRef.current;
    const animation = paper?.querySelector<SVGAnimateTransformElement>(
      "#schedule-prophet-shimmer",
    );
    const ink = paper?.querySelector("#schedule-prophet-ink");
    if (!animation || !ink) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const section = paper?.closest("section");
    const canObserve = section && typeof IntersectionObserver !== "undefined";
    let sectionVisible = !canObserve;
    let animationStarted = false;

    const updateAnimation = () => {
      const reduceMotion = motionPreference.matches;
      ink.setAttribute(
        "fill",
        reduceMotion
          ? "url(#schedule-prophet-static-gold)"
          : "url(#schedule-prophet-gold)",
      );

      const shouldAnimate = sectionVisible && !reduceMotion;
      if (shouldAnimate === animationStarted) return;
      if (shouldAnimate) animation.beginElement();
      else animation.endElement();
      animationStarted = shouldAnimate;
    };

    const observer = canObserve
      ? new IntersectionObserver(
          ([entry]) => {
            sectionVisible = entry.isIntersecting;
            updateAnimation();
          },
          { rootMargin: "120px 0px" },
        )
      : null;

    if (section) observer?.observe(section);
    updateAnimation();
    motionPreference.addEventListener("change", updateAnimation);

    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener("change", updateAnimation);
      if (animationStarted) animation.endElement();
    };
  }, [paperRef]);
}

"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useCallback, useEffect, useState } from "react";

/**
 * A swipeable row of slides (Embla). Arrow buttons and a progress bar sit in the
 * footer. Autoplay pauses on hover and stops for good once someone interacts.
 */
export function Carousel({
  children,
  label,
  autoplay = false,
  className,
}: {
  children: React.ReactNode;
  label: string;
  autoplay?: boolean;
  className?: string;
}) {
  const [viewportRef, embla] = useEmblaCarousel(
    { align: "start", containScroll: "trimSnaps", dragFree: false },
    autoplay ? [Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })] : [],
  );
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    if (!embla) return;
    setProgress(Math.max(0, Math.min(1, embla.scrollProgress())));
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    update();
    embla.on("scroll", update).on("reInit", update).on("select", update);
    return () => {
      embla.off("scroll", update).off("reInit", update).off("select", update);
    };
  }, [embla, update]);

  return (
    <div className={`s-carousel ${className ?? ""}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="s-carousel-viewport" ref={viewportRef}>
        <div className="s-carousel-track">
          {Children.map(children, (child, index) => (
            <div className="s-carousel-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1}`}>
              {child}
            </div>
          ))}
        </div>
      </div>
      <div className="s-carousel-foot">
        <div className="s-carousel-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
        </div>
        <div className="s-carousel-btns">
          <button type="button" className="s-icon-btn" onClick={() => embla?.scrollPrev()} disabled={!canPrev} aria-label="Previous">
            <ArrowLeft aria-hidden="true" size={20} />
          </button>
          <button type="button" className="s-icon-btn" onClick={() => embla?.scrollNext()} disabled={!canNext} aria-label="Next">
            <ArrowRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/**
 * Fade/slide-in on scroll. Content is fully visible without JS and for anything
 * already on screen at load; only below-the-fold blocks are hidden, then revealed.
 */
export function Reveal({ className = "", ...p }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    el.dataset.reveal = "hidden";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} {...p} />;
}

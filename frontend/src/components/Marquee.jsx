import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Scroll-driven capability signal strip.
export default function Marquee({ items = [] }) {
  const trackRef = useRef(null);
  const [maxShift, setMaxShift] = useState(0);
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 0.22, 1], [0, -maxShift, -maxShift]);

  useEffect(() => {
    const measure = () => {
      const trackWidth = trackRef.current?.scrollWidth ?? 0;
      const viewportWidth = window.innerWidth || 0;
      const overflow = Math.max(trackWidth - viewportWidth, 0);
      const desiredShift = Math.max(viewportWidth * 4.2, 1280);
      setMaxShift(Math.min(desiredShift, overflow));
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [items.length]);

  return (
    <div className="marquee-mask relative overflow-hidden border-y border-rule py-5 md:py-6 bg-void">
      <motion.div
        ref={trackRef}
        className="marquee-track gap-12 px-6 font-display text-[clamp(1rem,1.75vw,1.25rem)] uppercase tracking-[0.16em] text-smoke"
        style={{ x }}
      >
        {items.map((label, i) => (
          <span key={`${label}-${i}`} className="flex items-center gap-12 shrink-0">
            <span className="text-vellum/85 whitespace-nowrap">{label}</span>
            {i < items.length - 1 && <span className="h-1 w-1 rounded-full bg-gold/70" aria-hidden="true" />}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

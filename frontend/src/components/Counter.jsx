import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

// Counter — counts up from 0 → `to` while in view.
export default function Counter({ to = 100, duration = 1.6, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="numeric-mark">
      {value}
      {suffix}
    </span>
  );
}

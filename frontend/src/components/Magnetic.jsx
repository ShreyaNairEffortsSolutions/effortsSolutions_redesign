import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Magnetic — pulls children toward the cursor when hovered.
export default function Magnetic({ children, strength = 0.22, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const tunedStrength = Math.min(strength, 0.12);
    x.set((e.clientX - cx) * tunedStrength);
    y.set((e.clientY - cy) * tunedStrength);
  }
  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className={`magnetic inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// Tilt3D — perspective tilt that follows the cursor over the card.
export default function Tilt3D({
  children,
  max = 6,
  perspective = 1200,
  glare = false,
  className = ""
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 18 });
  const sy = useSpring(y, { stiffness: 150, damping: 18 });
  const tunedMax = Math.min(max, 1.4);

  const rotateY = useTransform(sx, [-0.5, 0.5], [-tunedMax, tunedMax]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [tunedMax, -tunedMax]);

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
    if (glare) {
      el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
    }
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
      style={{ rotateX, rotateY, perspective, transformStyle: "preserve-3d" }}
      className={`tilt-card relative ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background:
              "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.10), transparent 55%)"
          }}
        />
      )}
    </motion.div>
  );
}

// Pointer3DLayer — child translates based on parent's pointer (parallax depth).
export function Pointer3DLayer({ children, shift = 12, depth = 0, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });

  React.useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    function handle(e) {
      const r = parent.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const tunedShift = Math.min(shift, 4);
      x.set(px * tunedShift);
      y.set(py * tunedShift);
    }
    function reset() { x.set(0); y.set(0); }
    parent.addEventListener("mousemove", handle);
    parent.addEventListener("mouseleave", reset);
    return () => {
      parent.removeEventListener("mousemove", handle);
      parent.removeEventListener("mouseleave", reset);
    };
  }, [shift, x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, z: depth, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

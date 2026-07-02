import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Top-of-page horizontal progress bar bound to scroll position.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });

  return (
    <motion.div
      data-testid="scroll-progress"
      className="scroll-progress"
      style={{ scaleX, right: 0 }}
    />
  );
}

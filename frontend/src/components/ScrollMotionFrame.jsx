import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const SPRING = { stiffness: 150, damping: 30, mass: 0.6 };

export default function ScrollMotionFrame({
  children,
  className = "",
  distance = 22,
  scaleFrom = 0.992,
  rotate = 0,
  amount = 0.22
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const tunedDistance = Math.min(distance, 6);
  const tunedRotate = rotate * 0.14;
  const y = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [tunedDistance, 0, -tunedDistance]), SPRING);
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.45, 1], [scaleFrom, 1, scaleFrom]), SPRING);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [tunedRotate, 0, -tunedRotate]), SPRING);
  const opacity = useTransform(scrollYProgress, [0, amount, 0.9, 1], [0.96, 1, 1, 0.98]);

  return (
    <motion.div
      ref={ref}
      className={`scroll-motion-frame ${className}`}
      style={{ y, scale, rotateX, opacity, transformPerspective: 1200 }}
    >
      {children}
    </motion.div>
  );
}

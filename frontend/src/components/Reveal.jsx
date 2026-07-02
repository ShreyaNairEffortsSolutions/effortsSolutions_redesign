import React from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

// Reveal — children fade up + slight scale on enter view.
export default function Reveal({
  children,
  delay = 0,
  y = 8,
  once = true,
  className = "",
  duration = 0.5
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.996 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// WordReveal — splits text by word, staggered reveal.
export function WordReveal({ text, as = "h1", className = "", stagger = 0.045, delay = 0 }) {
  const Tag = motion[as] || motion.h1;
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } }
      }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-baseline pb-[0.18em] pr-[0.25em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } }
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

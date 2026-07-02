import React from "react";
import { motion } from "framer-motion";

// AuroraBackground — animated gradient blobs + subtle grid overlay.
// Used as a section background to add cinematic depth.
export default function AuroraBackground({ density = "default", className = "" }) {
  const blobs =
    density === "rich"
      ? [
          { cls: "aurora-blob--cobalt", style: { top: "-10%", left: "-5%", width: "55vw", height: "55vw" }, dur: 22 },
          { cls: "aurora-blob--gold", style: { top: "40%", right: "-10%", width: "45vw", height: "45vw" }, dur: 28 },
          { cls: "aurora-blob--plum", style: { bottom: "-15%", left: "20%", width: "50vw", height: "50vw" }, dur: 26 },
          { cls: "aurora-blob--mint", style: { top: "20%", left: "30%", width: "30vw", height: "30vw" }, dur: 30 }
        ]
      : [
          { cls: "aurora-blob--cobalt", style: { top: "-15%", left: "-10%", width: "50vw", height: "50vw" }, dur: 24 },
          { cls: "aurora-blob--gold", style: { bottom: "-15%", right: "-10%", width: "40vw", height: "40vw" }, dur: 30 }
        ];

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`aurora-blob ${b.cls}`}
          style={b.style}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.08, 0.95, 1]
          }}
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute inset-0 fine-grid opacity-50" />
      <div className="grain-overlay" />
    </div>
  );
}

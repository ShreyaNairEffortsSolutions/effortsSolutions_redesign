import React from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * SpecDivider — animated "spec sheet" tick-mark divider used between
 * sections. Communicates engineering precision and adds rhythm.
 *
 * <SpecDivider index="03" label="MCC Overview" align="left" />
 */
export default function SpecDivider({ index, label, align = "left" }) {
  const justify =
    align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-start";

  return (
    <div className="relative bg-obsidian">
      <div className="premium-container">
        <motion.div
          className={`flex items-center gap-5 py-3 ${justify}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {/* Tick row */}
          <div className="relative flex h-3 w-40 items-end gap-[3px] md:w-56">
            {Array.from({ length: 32 }).map((_, i) => {
              const isTall = i % 4 === 0;
              return (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: i * 0.018, ease: EASE }}
                  className={`block w-px origin-bottom ${isTall ? "h-3 bg-gold/80" : "h-1.5 bg-rule-strong"}`}
                />
              );
            })}
          </div>

          {index && (
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">
              {index}
            </span>
          )}
          {label && (
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-vellum/70">
              {label}
            </span>
          )}

          {/* Animated drawn line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="spec-divider-line ml-auto h-px flex-1 origin-left"
          />
        </motion.div>
      </div>
    </div>
  );
}

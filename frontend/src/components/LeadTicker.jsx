import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * StatTicker — slot-machine-style number rotator that polls the live lead
 * count from /api/leads/count and ticks up smoothly when the value increases.
 */
const API_BASE = process.env.REACT_APP_BACKEND_URL || "";

export default function LeadTicker({ label = "Active threads", fallback = 12 }) {
  const [value, setValue] = useState(fallback);

  const mv = useMotionValue(0);
  const sp = useSpring(mv, { stiffness: 120, damping: 22, mass: 0.4 });
  const display = useTransform(sp, (v) => Math.round(v).toString().padStart(2, "0"));

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch(`${API_BASE}/api/leads/count`);
        if (!res.ok) return;
        const data = await res.json();
        if (mounted && typeof data?.total === "number") {
          setValue(Math.max(fallback, fallback + data.total));
        }
      } catch {
        /* offline — keep fallback */
      }
    }
    load();
    const id = setInterval(load, 12_000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [fallback]);

  useEffect(() => {
    mv.set(value);
  }, [value, mv]);

  return (
    <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-vellum/75">
      <span className="glow-dot !h-2 !w-2" />
      <span>{label}</span>
      <motion.span className="text-vellum tabular-nums">{display}</motion.span>
    </div>
  );
}

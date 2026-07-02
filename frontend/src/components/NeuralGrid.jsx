import React, { useEffect, useMemo, useRef } from "react";

/**
 * NeuralGrid — animated SVG neural network behind the hero.
 *
 * Nodes drift slowly. The 6 nodes nearest the cursor brighten and connect
 * to their neighbours with animated lines, giving a "decision-making AI"
 * feel that ties to the brand's eyebrow copy.
 */
export default function NeuralGrid({ density = 28, className = "" }) {
  const ref = useRef(null);
  const stateRef = useRef({
    nodes: [],
    mouse: { x: -1000, y: -1000 },
    width: 0,
    height: 0,
    rafId: 0,
    t: 0
  });

  // Seed nodes once.
  const seed = useMemo(() => {
    const rand = (s) => {
      let x = Math.sin(s) * 10000;
      return x - Math.floor(x);
    };
    return Array.from({ length: density }, (_, i) => ({
      x: rand(i + 1) * 100,
      y: rand(i + 101) * 100,
      vx: (rand(i + 201) - 0.5) * 0.04,
      vy: (rand(i + 301) - 0.5) * 0.04,
      r: 1 + rand(i + 401) * 1.4
    }));
  }, [density]);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    stateRef.current.nodes = seed.map((n) => ({ ...n }));

    function resize() {
      const rect = svg.getBoundingClientRect();
      stateRef.current.width = rect.width;
      stateRef.current.height = rect.height;
    }
    resize();
    window.addEventListener("resize", resize);

    function move(e) {
      const rect = svg.getBoundingClientRect();
      stateRef.current.mouse = {
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100
      };
    }
    function leave() {
      stateRef.current.mouse = { x: -1000, y: -1000 };
    }
    window.addEventListener("mousemove", move);
    svg.parentElement?.addEventListener("mouseleave", leave);

    function tick() {
      const s = stateRef.current;
      s.t += 0.005;
      // Update node positions (slow drift + sin wobble).
      s.nodes.forEach((n) => {
        n.x += n.vx + Math.sin(s.t + n.y) * 0.015;
        n.y += n.vy + Math.cos(s.t + n.x) * 0.015;
        if (n.x < 0) n.x = 100;
        if (n.x > 100) n.x = 0;
        if (n.y < 0) n.y = 100;
        if (n.y > 100) n.y = 0;
      });

      // Render via direct DOM updates for cheap performance.
      const nodeEls = svg.querySelectorAll("[data-n]");
      nodeEls.forEach((el, i) => {
        const n = s.nodes[i];
        if (!n) return;
        const dx = n.x - s.mouse.x;
        const dy = n.y - s.mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const near = Math.max(0, 1 - d / 22);
        el.setAttribute("cx", n.x);
        el.setAttribute("cy", n.y);
        el.setAttribute("r", n.r + near * 1.6);
        el.setAttribute("opacity", 0.18 + near * 0.65);
      });

      // Build connection list (only between near-cursor nodes for elegance).
      const lines = [];
      for (let i = 0; i < s.nodes.length; i++) {
        const a = s.nodes[i];
        const da = Math.hypot(a.x - s.mouse.x, a.y - s.mouse.y);
        if (da > 18) continue;
        for (let j = i + 1; j < s.nodes.length; j++) {
          const b = s.nodes[j];
          const db = Math.hypot(b.x - s.mouse.x, b.y - s.mouse.y);
          if (db > 18) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 16) continue;
          lines.push({ a, b, op: Math.max(0, 1 - d / 16) * 0.55 });
        }
      }
      const lineGroup = svg.querySelector("[data-lines]");
      if (lineGroup) {
        lineGroup.innerHTML = lines
          .map(
            (l) =>
              `<line x1="${l.a.x}" y1="${l.a.y}" x2="${l.b.x}" y2="${l.b.y}" stroke="rgba(79,110,255,${l.op})" stroke-width="0.18" />`
          )
          .join("");
      }

      s.rafId = requestAnimationFrame(tick);
    }
    stateRef.current.rafId = requestAnimationFrame(tick);

    function cleanup() {
      cancelAnimationFrame(stateRef.current.rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
      svg.parentElement?.removeEventListener("mouseleave", leave);
    }
    return cleanup;
  }, [seed]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      <g data-lines />
      {seed.map((n, i) => (
        <circle
          key={i}
          data-n={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill="#cfd8ff"
          opacity={0.22}
        />
      ))}
    </svg>
  );
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem", lg: "3rem" }
    },
    extend: {
      colors: {
        obsidian: "#07090F",
        void: "#0B101A",
        surface: "#131A28",
        vellum: "#F8FAFC",
        smoke: "#94A3B8",
        mute: "#64748B",
        dim: "#475569",
        cobalt: "#2347ff",
        "cobalt-soft": "#4f6eff",
        gold: "#c8954b",
        "gold-soft": "#e0b97a",
        mint: "#7EE8C8",
        plum: "#5B21B6",
        rule: "rgba(255, 255, 255, 0.08)",
        "rule-strong": "rgba(255, 255, 255, 0.16)"
      },
      fontFamily: {
        sans: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        wide: ["Anybody", "Bricolage Grotesque", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"]
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "0.7", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.18)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotateX(0deg)" },
          "50%": { transform: "translateY(-10px) rotateX(2deg)" }
        },
        aurora: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "line-grow": {
          "0%": { transform: "scaleX(0)", transformOrigin: "left" },
          "100%": { transform: "scaleX(1)", transformOrigin: "left" }
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        }
      },
      animation: {
        marquee: "marquee 50s linear infinite",
        "soft-pulse": "soft-pulse 2.4s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        "aurora-slow": "aurora 22s ease-in-out infinite",
        "aurora-fast": "aurora 16s ease-in-out infinite reverse",
        shimmer: "shimmer 3s linear infinite",
        "line-grow": "line-grow 1.1s cubic-bezier(0.2,0.7,0.2,1) forwards",
        "spin-slow": "spin-slow 30s linear infinite"
      },
      boxShadow: {
        cobalt: "0 22px 60px -20px rgba(35,71,255,0.45)",
        gold: "0 22px 60px -20px rgba(200,149,75,0.4)",
        glass: "0 22px 50px -28px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)"
      }
    }
  },
  plugins: []
};

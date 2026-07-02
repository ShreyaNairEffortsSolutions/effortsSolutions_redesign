import React from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * CharReveal — character-by-character kinetic reveal.
 * Useful for hero h1s where word-by-word feels too coarse.
 *
 * Words wrap as units (no broken words). Each character of a word animates
 * in sequence (small stagger), then the next word starts. Spaces between
 * words are preserved as gaps.
 */
export default function CharReveal({
  text,
  as = "h1",
  className = "",
  stagger = 0.025,
  delay = 0,
  italicMatch
}) {
  const Tag = motion[as] || motion.h1;
  const sourceWords = text.split(" ");
  const italicWords = italicMatch ? italicMatch.split(" ") : [];
  const words = [];

  for (let i = 0; i < sourceWords.length; i += 1) {
    const isPhraseMatch =
      italicWords.length > 0 &&
      sourceWords.slice(i, i + italicWords.length).join(" ") === italicMatch;

    if (isPhraseMatch) {
      words.push({ text: italicMatch, italic: true });
      i += italicWords.length - 1;
    } else {
      words.push({ text: sourceWords[i], italic: false });
    }
  }

  let charIndex = 0;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } }
      }}
    >
      {words.map((word, wi) => {
        const w = word.text;
        const isItalic = word.italic;
        if (isItalic) {
          const myIndex = charIndex++;
          return (
            <span
              key={wi}
              className="relative -top-[0.16em] inline-block whitespace-nowrap italic pr-[0.28em] align-baseline"
              style={{
                fontFamily: "Fraunces, Georgia, serif",
                fontVariationSettings: '"opsz" 144, "SOFT" 80',
                lineHeight: 0.9,
                paddingRight: "0.22em",
                marginRight: "0.08em",
                verticalAlign: "baseline"
              }}
            >
              <motion.span
                className="inline-block"
                style={{
                  background: "linear-gradient(120deg, #e0b97a 5%, #c8954b 50%, #fff5d4 95%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent"
                }}
                custom={myIndex}
                variants={{
                  hidden: { y: "110%", opacity: 0, rotate: 2 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    rotate: 0,
                    transition: { duration: 0.7, ease: EASE }
                  }
                }}
              >
                {w}
              </motion.span>
            </span>
          );
        }

        return (
          <span
            key={wi}
            className="inline-block whitespace-nowrap pr-[0.28em]"
          >
            {Array.from(w).map((ch, ci) => {
              const myIndex = charIndex++;
              return (
                <span
                  key={ci}
                  className="inline-block overflow-hidden align-baseline pb-[0.18em]"
                  style={{ verticalAlign: "baseline" }}
                >
                  <motion.span
                    className="inline-block"
                    custom={myIndex}
                    variants={{
                      hidden: { y: "115%", opacity: 0, rotate: 4 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        rotate: 0,
                        transition: { duration: 0.7, ease: EASE }
                      }
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

"use client";

import { motion } from "framer-motion";

type Props = {
  className?: string;
  compact?: boolean;
};

const LINES = [
  { letters: "E", size: 92 },
  { letters: "F P", size: 64 },
  { letters: "T O Z", size: 46 },
  { letters: "L P E D", size: 34 },
  { letters: "P E C F D", size: 24 },
  { letters: "E D F C Z P", size: 18 },
  { letters: "F E L O P Z D", size: 13 },
  { letters: "D E F P O T E C", size: 10 },
];

export function EyeChart({ className = "", compact = false }: Props) {
  const lines = compact ? LINES.slice(0, 5) : LINES;
  return (
    <div
      className={`flex flex-col items-center gap-3 font-display text-ink ${className}`}
      aria-hidden="true"
    >
      {lines.map((line, i) => (
        <motion.div
          key={line.letters}
          initial={{ opacity: 0, y: -4 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
          className="leading-none"
          style={{
            fontSize: `${line.size}px`,
            letterSpacing: `${Math.max(0.05, line.size / 380)}em`,
            fontWeight: 600,
          }}
        >
          {line.letters}
        </motion.div>
      ))}
    </div>
  );
}

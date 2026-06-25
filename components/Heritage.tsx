"use client";

import { motion } from "framer-motion";
import { BrassCrest } from "./BrassCrest";

const TIMELINE = [
  { year: "1936", label: "Founded on Kalbadevi Road" },
  { year: "1960s", label: "Designer frames arrive in South Mumbai" },
  { year: "1990s", label: "Progressive & Crizal lens-fitting bench" },
  { year: "Today", label: "Four generations, still personally guiding" },
];

export function Heritage() {
  return (
    <section id="heritage" className="relative overflow-hidden bg-oxblood text-ivory">
      <div className="absolute inset-0 opacity-[0.07] mix-blend-screen" aria-hidden>
        <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-brass blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full bg-brass blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="flex flex-col items-start">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-brass" />
            <span className="font-display text-xs uppercase tracking-crest text-brass">
              Our heritage
            </span>
          </div>
          <BrassCrest size={156} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mt-8"
          >
            <div className="font-display text-[18vw] leading-none text-brass/30 md:text-[120px]">
              1936
            </div>
          </motion.div>
        </div>

        <div>
          <h2 className="font-display text-[34px] leading-[1.1] md:text-[52px]">
            A family bench on Kalbadevi Road,
            <br />
            <span className="italic text-brass-soft">since before independence.</span>
          </h2>

          <div className="mt-8 space-y-5 font-body text-[17px] leading-relaxed text-ivory/85">
            <p>
              Niocon Optics began on Kalbadevi Road in 1936 — a small shop,
              one bench, and a family that came to know the eyes of South
              Mumbai by name. The frames have changed. The instruments have
              changed. The chair you sit on while we fit your glasses has not.
            </p>
            <p>
              Customers come in for a single pair and leave with four. They
              bring their grandchildren. They send their drivers from
              Marine Lines, Charni Road, Lalbaug. There's no secret to it —
              only the discipline of doing it well, every day, for the
              better part of a century.
            </p>
          </div>

          <div className="mt-12">
            <div className="hairline opacity-50" />
            <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((t, i) => (
                <motion.li
                  key={t.year}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative"
                >
                  <div className="font-display text-2xl text-brass-soft">{t.year}</div>
                  <div className="mt-1 font-body text-[13px] leading-snug text-ivory/70">
                    {t.label}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

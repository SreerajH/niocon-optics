"use client";

import { motion } from "framer-motion";
import { BrassCrest } from "./BrassCrest";
import { EyeChart } from "./EyeChart";
import { WHATSAPP_URL } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden paper-grain">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-brass/40 bg-ivory/60 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            <span className="font-display text-xs uppercase tracking-crest text-brass">
              Family opticians · since 1936
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="font-display text-[44px] leading-[1.04] tracking-tight text-oxblood md:text-[68px]"
          >
            South Mumbai's eyes,
            <br />
            <span className="italic text-oxblood/85">in good hands</span>
            <br />
            since <span className="text-brass">1936</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-6 max-w-xl font-body text-lg leading-relaxed text-ink/75"
          >
            A heritage Kalbadevi optician. Designer frames, Crizal progressive
            and blue-light lenses, and a free eye check-up — guided personally
            by the owners, as it has been for four generations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-3 font-body text-ivory shadow-card transition hover:bg-oxblood-deep"
            >
              Book a free check-up
              <span className="transition group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full border border-oxblood/30 px-6 py-3 font-body text-oxblood transition hover:border-oxblood hover:bg-parchment"
            >
              See the collection
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-body text-sm text-ink/65"
          >
            <div className="flex items-center gap-1.5">
              <Stars />
              <span className="font-medium text-ink">4.9</span>
              <span>· 198 reviews</span>
            </div>
            <span className="h-1 w-1 rounded-full bg-brass/60" />
            <span>Designer frames · Versace, Burberry & more</span>
            <span className="h-1 w-1 rounded-full bg-brass/60" />
            <span>Free eye check-up</span>
          </motion.div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-[460px] rounded-[28px] border border-brass/30 bg-ivory/70 px-6 py-10 shadow-card backdrop-blur-sm md:px-10 md:py-14">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full border border-brass/40 bg-ivory px-3 py-1">
              <span className="font-display text-[10px] uppercase tracking-crest text-brass">
                Eye Chart · Snellen
              </span>
            </div>
            <EyeChart />
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="hairline w-12" />
              <span className="font-display text-[10px] uppercase tracking-crest text-ink/55">
                Niocon Optics
              </span>
              <span className="hairline w-12" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="absolute -bottom-6 -left-2 md:-left-8"
          >
            <BrassCrest size={130} />
          </motion.div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="hairline" />
      </div>
    </section>
  );
}

function Stars() {
  return (
    <span className="inline-flex items-center text-brass" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.8L10 14.9l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

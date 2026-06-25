"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Collection";

const reviews = [
  {
    quote:
      "A one-stop solution for all optical needs. Free eye check-up, and the owners personally guide you with their expertise.",
    name: "Aarti",
  },
  {
    quote:
      "Wide range in premium sunglasses and number glasses at a good range. Stuff you don't find in any of the malls.",
    name: "Rohan",
  },
  {
    quote:
      "Surprised by the collection — different colours and shapes. Came to buy one pair, walked out with four.",
    name: "Meera",
  },
];

export function Reviews() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What people say"
            title="4.9 stars · 198 reviews."
          />
          <div className="flex items-center gap-3 font-body text-sm text-ink/70">
            <Stars />
            <span>Google · Kalbadevi</span>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative flex h-full flex-col justify-between rounded-2xl border border-brass/30 bg-parchment p-8"
            >
              <span className="absolute -top-5 left-7 font-display text-7xl leading-none text-brass/70">
                "
              </span>
              <blockquote className="font-display text-[19px] leading-[1.5] text-ink">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between">
                <span className="font-body text-sm text-ink/70">— {r.name}</span>
                <Stars small />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ small = false }: { small?: boolean }) {
  const s = small ? 12 : 16;
  return (
    <span className="inline-flex items-center gap-0.5 text-brass" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={s} height={s} viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.8L10 14.9l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

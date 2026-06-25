"use client";

import { motion } from "framer-motion";

type Item = { title: string; line: string; icon: JSX.Element };

const items: Item[] = [
  {
    title: "Designer Frames",
    line: "Versace, Burberry and other premium houses.",
    icon: <IconFrame />,
  },
  {
    title: "Premium Sunglasses",
    line: "Polarised, UV400 — colours and shapes for every face.",
    icon: <IconSun />,
  },
  {
    title: "Progressive Crizal Lenses",
    line: "Smooth multi-distance vision, anti-glare and anti-smudge.",
    icon: <IconProgressive />,
  },
  {
    title: "Blue-Light Lenses",
    line: "Built for long screen days, kind on the eyes by evening.",
    icon: <IconBlueLight />,
  },
  {
    title: "Contact Lenses",
    line: "Daily, monthly and toric — fitted with care.",
    icon: <IconContact />,
  },
  {
    title: "Kids' Eyewear",
    line: "Durable, light frames sized for growing faces.",
    icon: <IconKids />,
  },
];

export function Collection() {
  return (
    <section id="collection" className="bg-parchment py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="The Collection"
          title="Frames, lenses and the right pair for you."
          sub="A wide collection of premium frames and lenses, hand-picked across decades of trade."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-brass/25 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="group relative flex flex-col gap-5 bg-ivory p-8 transition hover:bg-[#FBF6EA]"
            >
              <div className="text-oxblood">{item.icon}</div>
              <div>
                <h3 className="font-display text-2xl text-oxblood">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-[15px] leading-relaxed text-ink/70">
                  {item.line}
                </p>
              </div>
              <span className="absolute bottom-6 right-6 font-display text-xs uppercase tracking-crest text-brass opacity-0 transition group-hover:opacity-100">
                In store
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  light = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <div className="mb-4 inline-flex items-center gap-3">
        <span className={`h-px w-8 ${light ? "bg-brass" : "bg-brass"}`} />
        <span className={`font-display text-xs uppercase tracking-crest ${light ? "text-brass" : "text-brass"}`}>
          {eyebrow}
        </span>
      </div>
      <h2 className={`font-display text-[36px] leading-[1.1] tracking-tight md:text-[52px] ${light ? "text-ivory" : "text-oxblood"}`}>
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 max-w-2xl font-body text-lg leading-relaxed ${light ? "text-ivory/80" : "text-ink/70"}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

function IconFrame() {
  return (
    <svg width="44" height="32" viewBox="0 0 60 26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="14" cy="13" r="11" />
      <circle cx="46" cy="13" r="11" />
      <path d="M25 13h10" />
      <path d="M3 9L0 6M57 9l3-3" />
    </svg>
  );
}
function IconSun() {
  return (
    <svg width="44" height="32" viewBox="0 0 60 26" fill="currentColor">
      <path d="M3 13c0-6 5-11 11-11s11 5 11 11-5 11-11 11S3 19 3 13zm32 0c0-6 5-11 11-11s11 5 11 11-5 11-11 11-11-5-11-11z" opacity="0.18" />
      <circle cx="14" cy="13" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="46" cy="13" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M25 13h10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function IconProgressive() {
  return (
    <svg width="44" height="36" viewBox="0 0 44 36" fill="none" stroke="currentColor" strokeWidth="1.6">
      <ellipse cx="22" cy="18" rx="20" ry="14" />
      <path d="M4 12h36M6 18h32M9 24h26" opacity="0.65" />
    </svg>
  );
}
function IconBlueLight() {
  return (
    <svg width="44" height="36" viewBox="0 0 44 36" fill="none" stroke="currentColor" strokeWidth="1.6">
      <ellipse cx="22" cy="18" rx="20" ry="14" />
      <path d="M18 14l3-4 3 4M14 18l4-2M30 18l-4-2M18 22l3 4 3-4" />
    </svg>
  );
}
function IconContact() {
  return (
    <svg width="44" height="36" viewBox="0 0 44 36" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M22 5c-9 0-16 6-16 13s7 13 16 13" />
      <path d="M22 31c-3-3-5-7-5-13s2-10 5-13" />
      <circle cx="22" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}
function IconKids() {
  return (
    <svg width="44" height="32" viewBox="0 0 60 26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="4" width="22" height="18" rx="3" />
      <rect x="35" y="4" width="22" height="18" rx="3" />
      <path d="M25 13h10" />
    </svg>
  );
}

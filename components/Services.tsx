"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Collection";

const services = [
  {
    title: "Free eye check-up",
    body: "Walk in for a complimentary check-up — the same care, generation after generation.",
  },
  {
    title: "Owner-guided frame selection",
    body: "\"The owners personally guide you with their expertise.\" That part hasn't changed since 1936.",
  },
  {
    title: "Lens fitting & servicing",
    body: "Precision cutting, edging, repairs. Like a car, your eyeglasses need servicing too.",
  },
  {
    title: "Delivery & in-store pick-up",
    body: "Same-area delivery, in-store pick-up and on-site fittings when needed.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="What we do"
          title="The work of a real optician."
          sub="Not a webshop. A bench, a measure, and four generations of opinion on what suits a face."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative rounded-2xl border border-brass/25 bg-ivory p-7 transition hover:-translate-y-0.5 hover:border-brass/55 hover:shadow-card"
            >
              <div className="font-display text-3xl text-brass/70">0{i + 1}</div>
              <h3 className="mt-4 font-display text-xl text-oxblood">{s.title}</h3>
              <p className="mt-2 font-body text-[15px] leading-relaxed text-ink/70">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

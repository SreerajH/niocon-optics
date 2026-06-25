"use client";

import { SectionHeading } from "./Collection";
import {
  ADDRESS_LINES,
  HOURS,
  MAPS_EMBED,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";

const today = () =>
  ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][
    new Date().getDay()
  ];

export function Visit() {
  const todayName = typeof window === "undefined" ? "" : today();

  return (
    <section id="visit" className="bg-parchment py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          eyebrow="Visit us"
          title="Kalbadevi Road, South Mumbai."
          sub="Walk in for a free check-up, or message us first — we'll have a kettle on."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-10">
            <div>
              <div className="font-display text-xs uppercase tracking-crest text-brass">
                Address
              </div>
              <address className="mt-3 not-italic font-body text-[17px] leading-relaxed text-ink">
                {ADDRESS_LINES.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </address>
              <div className="mt-4 flex flex-wrap items-center gap-4 font-body text-sm">
                <a
                  href={`tel:+919892971499`}
                  className="text-oxblood underline decoration-brass/50 underline-offset-4 hover:decoration-brass"
                >
                  {PHONE_DISPLAY}
                </a>
                <span className="text-ink/40">·</span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-oxblood underline decoration-brass/50 underline-offset-4 hover:decoration-brass"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div>
              <div className="font-display text-xs uppercase tracking-crest text-brass">
                Hours
              </div>
              <ul className="mt-3 divide-y divide-brass/20 font-body text-[15px]">
                {HOURS.map((h) => {
                  const isToday = h.day === todayName;
                  const isSunday = h.day === "Sunday";
                  return (
                    <li
                      key={h.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? "text-oxblood" : "text-ink/80"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {h.day}
                        {isToday && (
                          <span className="rounded-full bg-oxblood px-2 py-0.5 font-display text-[10px] uppercase tracking-crest text-ivory">
                            Today
                          </span>
                        )}
                      </span>
                      <span className={isSunday ? "text-oxblood/70" : ""}>
                        {h.hours}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="font-display text-xs uppercase tracking-crest text-brass">
                  Services
                </div>
                <ul className="mt-3 space-y-1.5 font-body text-[15px] text-ink/80">
                  <li>In-store pick-up</li>
                  <li>Delivery</li>
                  <li>On-site service</li>
                  <li>LGBTQ+ friendly</li>
                </ul>
              </div>
              <div>
                <div className="font-display text-xs uppercase tracking-crest text-brass">
                  Payments
                </div>
                <ul className="mt-3 space-y-1.5 font-body text-[15px] text-ink/80">
                  <li>Credit cards</li>
                  <li>Debit cards</li>
                  <li>Google Pay</li>
                </ul>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-oxblood px-6 py-3 font-body text-ivory shadow-card transition hover:bg-oxblood-deep"
            >
              Book a free check-up
              <span>→</span>
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-brass/30 bg-ivory shadow-card">
            <iframe
              src={MAPS_EMBED}
              title="Niocon Optics on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[460px] w-full lg:h-full"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

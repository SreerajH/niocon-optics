import { Wordmark } from "./Wordmark";
import { BrassCrest } from "./BrassCrest";
import {
  ADDRESS_LINES,
  HOURS,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-oxblood-deep text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
          <div>
            <Wordmark light />
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-ivory/70">
              A heritage Kalbadevi optician. Designer frames, lenses and a
              free eye check-up, four generations in.
            </p>
          </div>

          <div>
            <div className="font-display text-xs uppercase tracking-crest text-brass">
              Visit
            </div>
            <address className="mt-3 not-italic font-body text-sm leading-relaxed text-ivory/80">
              {ADDRESS_LINES.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </address>
            <div className="mt-3 font-body text-sm text-ivory/80">
              <div>
                <a href="tel:+919892971499" className="hover:text-brass-soft">
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brass-soft"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>

          <div>
            <div className="font-display text-xs uppercase tracking-crest text-brass">
              Hours
            </div>
            <ul className="mt-3 space-y-1 font-body text-sm text-ivory/80">
              <li>Mon – Sat · 10:00 – 8:30</li>
              <li className="text-brass-soft">Sunday · Closed</li>
            </ul>
            <div className="mt-6 font-display text-xs uppercase tracking-crest text-brass">
              Services
            </div>
            <ul className="mt-3 space-y-1 font-body text-sm text-ivory/80">
              <li>Designer frames · Sunglasses</li>
              <li>Progressive Crizal · Blue-light</li>
              <li>Contact lenses · Kids' eyewear</li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <BrassCrest size={104} />
            <div className="font-display text-[10px] uppercase tracking-crest text-brass">
              Est. 1936
            </div>
          </div>
        </div>

        <div className="mt-14 hairline opacity-30" />
        <div className="mt-6 flex flex-col items-start justify-between gap-3 font-body text-xs text-ivory/55 md:flex-row md:items-center">
          <div>
            © {new Date().getFullYear()} Niocon Optics. New India Optical Co.
          </div>
          <div className="flex items-center gap-3">
            <span lang="hi" className="font-deva text-ivory/70">
              नियोकॉन ऑप्टिक्स · कलबादेवी, मुंबई
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

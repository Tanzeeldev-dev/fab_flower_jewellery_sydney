import { Link } from "@tanstack/react-router";
import { ArrowUp, Phone } from "lucide-react";
import { NAV, PHONE_DISPLAY, PHONE_TEL, STUDIO_LINE } from "@/lib/site";

const COLLECTION_LINKS = [
  { label: "Garlands", category: "garlands" },
  { label: "Gajra", category: "gajra" },
  { label: "Hair Accessories", category: "hair" },
  { label: "Haldi Jewellery", category: "haldi" },
  { label: "Décor", category: "decor" },
];

export default function Footer() {
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-plum text-ivory">
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gold/50" />

      <div className="mx-auto max-w-[1400px] px-[30px] pb-10 pt-16 sm:px-10 md:px-16 lg:px-20 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p className="max-w-xs font-body text-[14px] leading-[1.8] text-ivory/60">
              Fresh-flower jewellery, gajra and garlands for Indian weddings, haldi, baby showers
              and festivals, strung by hand in Sydney.
            </p>
            <a
              href={PHONE_TEL}
              className="mt-6 inline-flex items-center gap-2 font-heading text-[13px] tracking-[0.06em] text-ivory/85 transition-colors hover:text-ivory"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              {PHONE_DISPLAY}
            </a>
          </div>

          <nav aria-label="Explore" className="md:col-span-2">
            <h2 className="font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="font-body text-[14px] text-ivory/65 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Collections" className="md:col-span-2">
            <h2 className="font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
              Collections
            </h2>
            <ul className="mt-5 space-y-3">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.category}>
                  <Link
                    to="/collections"
                    search={{ category: item.category }}
                    className="font-body text-[14px] text-ivory/65 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-3 font-body text-[14px] text-ivory/65">
              <li>
                <a href={PHONE_TEL} className="transition-colors hover:text-ivory">
                  Call or message {PHONE_DISPLAY}
                </a>
              </li>
              <li>Sydney, New South Wales</li>
              <li>Shipping Australia-wide</li>
            </ul>
            <Link to="/contact" className="btn-outline-ivory mt-7">
              Enquire now
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[12px] text-ivory/45">
            © 2026 Fab Flower Jewellery Sydney · All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden font-body text-[12px] text-ivory/40 sm:block">{STUDIO_LINE}</span>
            <button
              type="button"
              onClick={toTop}
              className="inline-flex items-center gap-2 font-heading text-[10px] uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:text-ivory"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
import { Phone, MapPin, Clock } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, OWNER } from "@/lib/site";

export default function ContactAside() {
  return (
    <div>
      <p className="font-heading text-[10px] font-medium uppercase tracking-[0.3em] text-plum/55">
        Enquiries
      </p>
      <h1 className="mt-5 font-heading text-[clamp(2.1rem,4.6vw,3.2rem)] font-light leading-[1.05] tracking-[-0.02em] text-plum">
        Tell us about your occasion
      </h1>
      <p className="mt-6 max-w-sm font-body text-[15px] leading-[1.8] text-plum/70">
        Send the date, the occasion and the colours you are wearing. You will get a reply with the
        flowers that would suit it and a quote for the set.
      </p>

      <a
        href={PHONE_TEL}
        className="mt-9 inline-flex items-center gap-3 font-heading text-[22px] font-light text-plum transition-colors hover:text-plum/70 sm:text-[26px]"
      >
        <Phone className="h-[18px] w-[18px] text-gold" strokeWidth={1.5} />
        {PHONE_DISPLAY}
      </a>

      <ul className="mt-8 space-y-4 border-t border-gold/30 pt-6 font-body text-[14px] text-plum/70">
        <li className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
          Based in Sydney · Shipping Australia-wide
        </li>
        <li className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
          Most enquiries are answered the same or next day.
        </li>
      </ul>

      <p className="mt-8 font-body text-[12px] uppercase tracking-[0.16em] text-plum/40">{OWNER}</p>
    </div>
  );
}
import { Link } from "@tanstack/react-router";
import Petals from "./Petals";
import Reveal from "./Reveal";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function CTASection({
  eyebrow = "Enquiries",
  title = "Have a date coming up?",
  body = "Tell us about your occasion and we'll design something beautiful for it.",
  secondaryLabel = "Send an enquiry",
}) {
  return (
    <section className="relative overflow-hidden bg-blush px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <Petals tone="ivory" />
      <div className="relative mx-auto max-w-2xl text-center">
        <p className="font-heading text-[10px] font-medium uppercase tracking-[0.3em] text-plum/55">
          {eyebrow}
        </p>
        <Reveal>
          <h2 className="mt-5 font-heading text-[32px] font-light leading-[1.08] tracking-[-0.02em] text-plum sm:text-[44px]">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-lg font-body text-[15px] leading-[1.8] text-plum/70 sm:text-[16px]">
            {body}
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={PHONE_TEL} className="btn-primary">
              Call {PHONE_DISPLAY}
            </a>
            <Link to="/contact" className="btn-outline">
              {secondaryLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
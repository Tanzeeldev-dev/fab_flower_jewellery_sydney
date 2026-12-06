import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import { TESTIMONIALS } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="border-t border-gold/30 bg-ivory px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel number="08">Kind words</SectionLabel>
        <Reveal>
          <h2 className="mt-6 max-w-xl font-heading text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[42px]">
            What clients say
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.07}>
              <figure className="flex h-full flex-col justify-between border border-gold/30 bg-card p-7 sm:p-8">
                <span aria-hidden className="h-px w-10 bg-gold/60" />
                <blockquote className="mt-6 font-heading text-[19px] font-light leading-[1.45] text-plum/80">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-8 font-body text-[13px] text-plum/50">
                  — {item.name}, {item.occasion}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
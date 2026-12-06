import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ProcessTimeline from "@/components/site/ProcessTimeline";
import { PROCESS } from "@/lib/site";

export default function OrderingSection() {
  return (
    <section className="px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <SectionLabel number="04">Ordering</SectionLabel>
          <Reveal>
            <h2 className="mt-6 font-heading text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[42px]">
              How ordering works
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-sm font-body text-[15px] leading-[1.8] text-plum/70">
              Four steps, one conversation. Most of it happens in a single message exchange, and
              everything is confirmed before the flowers are bought.
            </p>
          </Reveal>
          <span aria-hidden className="mt-10 hidden h-px w-24 bg-gold/50 md:block" />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <ProcessTimeline steps={PROCESS} />
        </div>
      </div>
    </section>
  );
}
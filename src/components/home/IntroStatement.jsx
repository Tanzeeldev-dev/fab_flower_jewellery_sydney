import { Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ArchImage from "@/components/site/ArchImage";
import { IMG } from "@/lib/images";

export default function IntroStatement() {
  return (
    <section className="px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <Reveal>
            <ArchImage
              src={IMG.studio}
              alt="Priyanka's hands stringing fresh jasmine buds onto thread at a marble table with roses and marigolds"
              ratio="aspect-[4/5]"
            />
          </Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <SectionLabel number="01">The studio</SectionLabel>
          <Reveal delay={0.05}>
            <p className="mt-8 font-heading text-[26px] font-light leading-[1.25] tracking-[-0.02em] text-plum sm:text-[32px] md:text-[38px]">
              Every piece starts as a fresh bloom and ends as something you'll remember wearing.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 font-body text-[15px] leading-[1.8] text-plum/70 sm:text-[16px]">
              <p>
                Priyanka works from a small studio in Sydney, stringing jasmine, roses and marigolds
                by hand for brides and families across Australia. Nothing is made in advance and
                nothing is artificial.
              </p>
              <p>
                Each garland, gajra and hair piece is put together close to your date, in the
                colours you have chosen, so the flowers are still opening when you put them on.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              to="/about"
              className="link-underline mt-9 inline-block font-heading text-[11px] uppercase tracking-[0.2em] text-plum"
            >
              Meet Priyanka →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
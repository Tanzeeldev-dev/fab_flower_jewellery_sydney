import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ArchImage from "@/components/site/ArchImage";
import { IMG } from "@/lib/images";

const DETAILS = [
  "Real flowers",
  "Made to order",
  "Australia-wide shipping",
];

export default function CraftSection() {
  return (
    <section className="bg-plum px-[30px] py-20 text-ivory sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:items-center md:gap-16">
        <div className="md:col-span-5">
          <Reveal>
            <ArchImage
              src={IMG.craft}
              alt="Fresh marigolds, roses and jasmine with loose petals on a deep plum surface in soft side light"
              ratio="aspect-[4/5]"
            />
          </Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <SectionLabel number="05" tone="ivory">
            The craft
          </SectionLabel>
          <Reveal>
            <h2 className="mt-6 font-heading text-[34px] font-light leading-[1.05] tracking-[-0.02em] text-ivory sm:text-[46px]">
              Fresh, never fake
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-6 space-y-5 font-body text-[15px] leading-[1.85] text-ivory/70 sm:text-[16px]">
              <p>
                Real jasmine, roses, marigolds, orchids and tuberose, chosen at the market and
                conditioned overnight. The flowers are then strung by hand, one length at a time,
                so the piece sits properly and the blooms stay facing outwards.
              </p>
              <p>
                Colours are matched to the outfit, the season and how long the flowers need to hold.
                If a shade will not last the day, you will be told before it is made, not after.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 border-t border-ivory/15">
            {DETAILS.map((detail) => (
              <li
                key={detail}
                className="flex items-center gap-4 border-b border-ivory/15 py-4 font-heading text-[13px] uppercase tracking-[0.18em] text-ivory/80"
              >
                <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
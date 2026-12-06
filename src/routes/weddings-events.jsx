import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import EventBlock from "@/components/weddings/EventBlock";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import ArchImage from "@/components/site/ArchImage";
import ProcessTimeline from "@/components/site/ProcessTimeline";
import CTASection from "@/components/site/CTASection";
import { BRIDAL_SET, EVENTS, PROCESS } from "@/lib/site";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/weddings-events")({
  head: () => ({
    meta: [
      { title: "Weddings & Events — Fab Flower Jewellery Sydney" },
      {
        name: "description",
        content:
          "Fresh-flower varmala, bridal hair flowers, haldi and mehendi jewellery, baby shower sets and festival décor, made by hand in Sydney for weddings across Australia.",
      },
      { property: "og:title", content: "Weddings & Events — Fab Flower Jewellery Sydney" },
      {
        property: "og:description",
        content: "Real flowers for the wedding day, the haldi and everything around it.",
      },
      { property: "og:image", content: IMG.wedding },
    ],
  }),
  component: WeddingsPage,
});

function WeddingsPage() {
  return (
    <>
      <PageHero
        eyebrow="Weddings & events"
        title="Flowers for the whole celebration, not just the ceremony"
        intro="A wedding is several days of flowers. The pieces are planned together so the palette holds from the haldi to the reception, and so nothing has to be re-made at the last minute."
        image={IMG.wedding}
        alt="A softly lit mandap decorated with fresh white and blush flowers and marigold garlands"
        meta="Sydney · Shipping Australia-wide"
      />

      <section className="px-[30px] pb-8 sm:px-10 md:px-16 lg:px-20">
        <div className="mx-auto max-w-[1400px] space-y-16 md:space-y-24">
          {EVENTS.map((event, i) => (
            <EventBlock key={event.name} event={event} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="bg-blush/35 px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <ArchImage
                src={IMG.bridalSet}
                alt="A bridal flower set laid out: varmala garland, hand gajra and hair flowers on ivory linen"
                ratio="aspect-[4/5]"
              />
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <SectionLabel number="01">The bridal set</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-heading text-[30px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[38px]">
                What a bridal set can include
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 max-w-lg font-body text-[15px] leading-[1.8] text-plum/70">
                Not every bride needs all of it. This is the list we work through together, and it
                is cut down to what will actually be worn.
              </p>
            </Reveal>
            <ul className="mt-8 border-t border-plum/15">
              {BRIDAL_SET.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-plum/15 py-4 font-body text-[14px] leading-[1.6] text-plum/80"
                >
                  <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-body text-[12px] text-plum/45">
              Prices are given per set, once the flowers and the date are known.
            </p>
          </div>
        </div>
      </section>

      <section className="px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <SectionLabel number="02">Process</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-heading text-[30px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[38px]">
                From the first message to the morning of
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/contact" className="btn-outline mt-8">
                Check your date
              </Link>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ProcessTimeline steps={PROCESS} />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Availability"
        title="Tell us the date first"
        body="Send the date and the occasion. You will hear back honestly about whether it can be made, before any flowers are ordered."
      />
    </>
  );
}
import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import ArchImage from "@/components/site/ArchImage";
import CTASection from "@/components/site/CTASection";
import { Image } from "@/components/ui/image";
import { OWNER, VALUES } from "@/lib/site";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Priyanka — Fab Flower Jewellery Sydney" },
      {
        name: "description",
        content:
          "Fab Flower Jewellery Sydney is Priyanka Ghare Gaikwad's studio for real fresh-flower jewellery, gajra and garlands, made by hand for weddings and festivals across Australia.",
      },
      { property: "og:title", content: "About Priyanka — Fab Flower Jewellery Sydney" },
      {
        property: "og:description",
        content: "A small Sydney studio making real-flower jewellery by hand, one date at a time.",
      },
      { property: "og:image", content: IMG.studio },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Made by hand, by Priyanka"
        intro="A small studio in Sydney, a table covered in flowers, and a thread running through all of it."
        image={IMG.studio}
        alt="Priyanka stringing fresh jasmine at a wooden table covered with roses and marigolds"
        meta={OWNER}
      />

      <section className="px-[30px] py-16 sm:px-10 md:px-16 lg:px-20 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <SectionLabel number="01">The story</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-heading text-[30px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[38px]">
                It started with gajra
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.06}>
              <div className="space-y-5 font-body text-[15px] leading-[1.85] text-plum/75 sm:text-[16px]">
                <p>
                  Priyanka grew up with flowers in her hair and in her hands: jasmine strung for a
                  festival, marigold for a puja, a garland made the morning it was needed. That
                  habit of making something fresh, for one day only, is what the studio is built on.
                </p>
                <p>
                  Fab Flower Jewellery Sydney began because that work was hard to find here. Brides
                  in Sydney were being offered artificial flowers, or flowers flown in days early and
                  already tired by the ceremony. So the studio does it the other way: real blooms,
                  bought close to the date, strung by hand in small batches.
                </p>
                <p>
                  The Maharashtrian pieces are the ones closest to her: the halwa dagina for
                  Sankranti, the juda veni for a bride, the gajra for a mother's wrist. Every set is
                  still made one at a time, and usually by the same pair of hands.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 border-l border-gold/50 pl-5 font-body text-[13px] italic leading-[1.7] text-plum/50">
                This story is written for Priyanka to edit in her own words.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-blush/35 px-[30px] py-16 sm:px-10 md:px-16 lg:px-20 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel number="02">What stays the same</SectionLabel>
          <Reveal>
            <h2 className="mt-6 max-w-xl font-heading text-[30px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[38px]">
              Four things that do not change
            </h2>
          </Reveal>
          <ul className="mt-10 border-t border-plum/15">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.05}>
                <li className="grid gap-3 border-b border-plum/15 py-7 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <span className="font-heading text-[10px] uppercase tracking-[0.24em] text-gold">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 font-heading text-[21px] font-light text-plum">
                      {value.title}
                    </h3>
                  </div>
                  <p className="font-body text-[14px] leading-[1.8] text-plum/70 md:col-span-7 md:col-start-6">
                    {value.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-[30px] py-16 sm:px-10 md:px-16 lg:px-20 md:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12">
          <Reveal className="col-span-2 md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-blush/40">
              <Image
                src={IMG.craft}
                alt="Marigolds, roses and jasmine with loose petals on a plum surface"
                fittingType="fill"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.06} className="md:col-span-4">
            <div className="relative aspect-square overflow-hidden bg-blush/40 md:aspect-[4/5]">
              <Image
                src={IMG.work1}
                alt="Fresh jasmine buds woven into a garland base with fine thread"
                fittingType="fill"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-3">
            <div className="flex h-full flex-col justify-between bg-plum p-6 text-ivory md:aspect-[3/5]">
              <span aria-hidden className="h-px w-10 bg-gold/70" />
              <p className="font-heading text-[18px] font-light leading-[1.4] text-ivory/90">
                “Real flowers behave like real flowers. That is the whole point.”
              </p>
              <span className="font-heading text-[9px] uppercase tracking-[0.24em] text-ivory/50">
                Priyanka
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.16} className="col-span-2 md:col-span-7 md:col-start-6">
            <div className="relative aspect-[16/10] overflow-hidden bg-blush/40">
              <Image
                src={IMG.work2}
                alt="Rose petals and marigold heads on pale marble with a brass tray"
                fittingType="fill"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-5 md:row-span-1">
            <div className="flex h-full flex-col justify-center border border-gold/30 p-6">
              <p className="font-body text-[14px] leading-[1.8] text-plum/70">
                Made in Sydney. Shipped across Australia. Every piece is photographed as it is
                finished, in the flowers it was made with.
              </p>
              <Link
                to="/collections"
                className="link-underline mt-5 inline-block font-heading text-[10px] uppercase tracking-[0.2em] text-plum"
              >
                See the collections →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Say hello"
        title="Tell us what you are planning"
        body="A wedding, a haldi, a baby shower or a festival at home. Send the date and the idea, and the rest is worked out together."
      />
    </>
  );
}
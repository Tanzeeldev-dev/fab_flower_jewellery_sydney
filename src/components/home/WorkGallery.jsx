import { Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import { Image } from "@/components/ui/image";
import { WORK_GALLERY } from "@/lib/site";

const SPANS = [
  "md:col-span-6",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

const RATIOS = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[3/4]",
  "aspect-square",
  "aspect-square",
  "aspect-square",
];

export default function WorkGallery() {
  return (
    <section className="px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel number="07">Recent work</SectionLabel>
            <Reveal>
              <h2 className="mt-6 max-w-xl font-heading text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[42px]">
                From the table, before it is worn
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <p className="max-w-xs font-body text-[14px] leading-[1.75] text-plum/60">
              Each set is photographed as it is finished, in the flowers it was made with.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12">
          {WORK_GALLERY.map((item, i) => (
            <Reveal key={item.image + i} delay={i * 0.04} className={SPANS[i]}>
              <div className={`group relative overflow-hidden bg-blush/40 ${RATIOS[i]}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fittingType="fill"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link to="/collections" className="btn-outline">
              Browse the collections
            </Link>
            <p className="font-body text-[13px] text-plum/55">
              New pieces are added as they are made.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
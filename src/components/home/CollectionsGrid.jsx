import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import { Image } from "@/components/ui/image";
import { COLLECTIONS } from "@/lib/site";

export default function CollectionsGrid() {
  return (
    <section className="px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel number="02">Collections</SectionLabel>
            <Reveal>
              <h2 className="mt-6 max-w-xl font-heading text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[42px]">
                Signature pieces, made for one day at a time
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              to="/collections"
              className="link-underline font-heading text-[11px] uppercase tracking-[0.2em] text-plum/75 hover:text-plum"
            >
              View all collections →
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-12">
          {COLLECTIONS.map((item, i) => (
            <Reveal
              key={item.slug}
              delay={i * 0.06}
              className={`${item.layout} group`}
            >
              <Link
                to="/collections"
                search={{ category: item.slug }}
                className="block"
                aria-label={`${item.name} — view collection`}
              >
                <div className={`relative overflow-hidden bg-blush/40 ${item.ratio}`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fittingType="fill"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-plum/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <span>
                      <span className="block font-heading text-[17px] font-light leading-tight text-ivory sm:text-[20px]">
                        {item.name}
                      </span>
                      <span className="mt-1.5 hidden max-w-sm font-body text-[13px] leading-[1.6] text-ivory/75 sm:block">
                        {item.line}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mb-1 h-5 w-5 shrink-0 text-ivory/80 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.25}
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <Link to="/collections" className="btn-outline w-full">
            View all collections
          </Link>
        </div>
      </div>
    </section>
  );
}
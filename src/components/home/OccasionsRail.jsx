import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ArchImage from "@/components/site/ArchImage";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { OCCASIONS } from "@/lib/site";

export default function OccasionsRail() {
  const [api, setApi] = useState(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api || paused) return undefined;
    const id = setInterval(() => {
      api.scrollNext();
    }, 3200);
    return () => clearInterval(id);
  }, [api, paused]);

  return (
    <section className="bg-blush/35 px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end justify-between gap-6">
          <div className="min-w-0">
            <SectionLabel number="03">Occasions</SectionLabel>
            <Reveal>
              <h2 className="mt-6 max-w-2xl font-heading text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[42px]">
                For every occasion
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 max-w-xl font-body text-[15px] leading-[1.8] text-plum/70">
                The flowers change with the day. Tell us which one you are planning and the set is
                built around it.
              </p>
            </Reveal>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous occasion"
              onClick={() => api?.scrollPrev()}
              className="flex h-11 w-11 items-center justify-center border border-plum/20 text-plum transition-colors hover:border-plum hover:bg-plum hover:text-ivory"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              aria-label="Next occasion"
              onClick={() => api?.scrollNext()}
              className="flex h-11 w-11 items-center justify-center border border-plum/20 text-plum transition-colors hover:border-plum hover:bg-plum hover:text-ivory"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
        </div>

        <div
          className="mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              dragFree: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-5 sm:-ml-6">
              {OCCASIONS.map((item) => (
                <CarouselItem
                  key={item.name}
                  className="basis-[78%] pl-5 sm:basis-[45%] sm:pl-6 md:basis-[32%] lg:basis-[28%]"
                >
                  <article className="group">
                    <ArchImage
                      src={item.image}
                      alt={item.alt}
                      ratio="aspect-[3/4]"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                    <h3 className="mt-5 font-heading text-[19px] font-light text-plum">
                      {item.name}
                    </h3>
                    <p className="mt-2 font-body text-[14px] leading-[1.7] text-plum/65">
                      {item.line}
                    </p>
                    <Link
                      to="/contact"
                      className="link-underline mt-3 inline-block font-heading text-[10px] uppercase tracking-[0.2em] text-plum/80 hover:text-plum"
                    >
                      Enquire
                    </Link>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

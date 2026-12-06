import Reveal from "./Reveal";
import ArchImage from "./ArchImage";

export default function PageHero({ eyebrow, title, intro, image, alt, meta }) {
  return (
    <section className="px-[30px] pb-14 pt-12 sm:px-10 md:px-16 lg:px-20 md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-6">
          {eyebrow && (
            <p className="font-heading text-[10px] font-medium uppercase tracking-[0.3em] text-plum/55">
              {eyebrow}
            </p>
          )}
          <Reveal>
            <h1 className="mt-5 max-w-xl font-heading text-[clamp(2.3rem,5.4vw,4rem)] font-light leading-[1.04] tracking-[-0.02em] text-plum">
              {title}
            </h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-lg font-body text-[15px] leading-[1.8] text-plum/70 sm:text-[17px]">
                {intro}
              </p>
            </Reveal>
          )}
          {meta && (
            <Reveal delay={0.14}>
              <p className="mt-8 font-heading text-[10px] uppercase tracking-[0.24em] text-plum/45">
                {meta}
              </p>
            </Reveal>
          )}
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <Reveal delay={0.05}>
            <ArchImage src={image} alt={alt} ratio="aspect-[4/5]" priority />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
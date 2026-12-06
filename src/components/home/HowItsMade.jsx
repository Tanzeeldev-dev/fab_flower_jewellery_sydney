import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ArchImage from "@/components/site/ArchImage";
import { MAKING_STEPS } from "@/lib/site";
import { EASE } from "@/lib/motion";

export default function HowItsMade() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-ivory px-[30px] py-20 sm:px-10 md:px-16 lg:px-20 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel number="06">The making</SectionLabel>
        <Reveal>
          <h2 className="mt-6 max-w-2xl font-heading text-[32px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[42px]">
            How it’s made
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 max-w-xl font-body text-[15px] leading-[1.8] text-plum/70">
            Four layers of work, done close to your date. Scroll to watch each step settle into
            place.
          </p>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-14 max-w-[1400px]">
        {MAKING_STEPS.map((step, i) => (
          <div
            key={step.number}
            className="sticky top-[88px] mb-8 flex min-h-[72vh] items-center md:top-[100px] md:mb-10 md:min-h-[78vh]"
            style={{ zIndex: i + 1 }}
          >
            <motion.article
              initial={reduce ? false : { opacity: 0, y: 56, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.85, ease: EASE, delay: reduce ? 0 : 0.05 }}
              className="grid w-full overflow-hidden border border-gold/35 bg-blush/40 shadow-[0_24px_60px_-28px_rgba(94,47,63,0.35)] md:grid-cols-12"
              style={{ marginTop: `${i * 10}px` }}
            >
              <div className="relative md:col-span-6">
                <ArchImage
                  src={step.image}
                  alt={step.alt}
                  arch={false}
                  ratio="aspect-[4/5] md:aspect-auto md:min-h-[420px] md:h-full"
                  className="h-full rounded-none"
                  imgClassName="md:absolute md:inset-0"
                  priority={i === 0}
                />
                <span className="absolute left-5 top-5 font-heading text-[11px] uppercase tracking-[0.28em] text-ivory/90 md:left-7 md:top-7">
                  Layer {step.number}
                </span>
              </div>

              <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:col-span-6 md:px-12 md:py-16">
                <p className="font-heading text-[11px] uppercase tracking-[0.28em] text-gold">
                  Step {step.number}
                </p>
                <h3 className="mt-4 font-heading text-[28px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[34px]">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-md font-body text-[15px] leading-[1.8] text-plum/70 sm:text-[16px]">
                  {step.body}
                </p>
                <div className="mt-8 flex gap-2" aria-hidden>
                  {MAKING_STEPS.map((dot, di) => (
                    <span
                      key={dot.number}
                      className={`h-1 w-8 ${di <= i ? "bg-plum" : "bg-plum/20"}`}
                    />
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        ))}
      </div>
    </section>
  );
}

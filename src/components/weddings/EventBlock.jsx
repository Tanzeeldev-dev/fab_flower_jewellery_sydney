import Reveal from "@/components/site/Reveal";
import ArchImage from "@/components/site/ArchImage";

export default function EventBlock({ event, reverse = false }) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
      <div className={`md:col-span-5 ${reverse ? "md:order-2 md:col-start-8" : ""}`}>
        <Reveal>
          <ArchImage src={event.image} alt={event.alt} ratio="aspect-[4/5]" />
        </Reveal>
      </div>
      <div className={`md:col-span-6 ${reverse ? "md:order-1" : "md:col-start-7"}`}>
        <Reveal delay={0.06}>
          <p className="font-heading text-[10px] uppercase tracking-[0.26em] text-gold">
            {event.kicker}
          </p>
          <h2 className="mt-4 font-heading text-[28px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[36px]">
            {event.name}
          </h2>
          <p className="mt-5 max-w-lg font-body text-[15px] leading-[1.8] text-plum/70">
            {event.body}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {event.pieces.map((piece) => (
              <li
                key={piece}
                className="font-heading text-[10px] uppercase tracking-[0.16em] text-plum/45"
              >
                {piece}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}
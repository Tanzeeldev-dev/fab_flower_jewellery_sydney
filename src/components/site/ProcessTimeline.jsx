import Reveal from "./Reveal";

export default function ProcessTimeline({ steps, tone = "plum" }) {
  const onDark = tone === "ivory";
  const title = onDark ? "text-ivory" : "text-plum";
  const body = onDark ? "text-ivory/65" : "text-plum/70";

  return (
    <ol className="relative">
      <span
        aria-hidden
        className={`absolute left-[19px] top-3 bottom-8 w-px ${onDark ? "bg-ivory/20" : "bg-gold/40"}`}
      />
      {steps.map((step, i) => (
        <li key={step.number} className="relative pb-10 pl-16 last:pb-0 sm:pb-14">
          <span
            aria-hidden
            className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border font-heading text-[11px] tracking-[0.1em] ${
              onDark ? "border-ivory/25 bg-plum text-ivory/70" : "border-gold/50 bg-ivory text-gold"
            }`}
          >
            {step.number}
          </span>
          <Reveal delay={i * 0.05}>
            <h3 className={`font-heading text-[21px] font-light sm:text-[24px] ${title}`}>{step.title}</h3>
            <p className={`mt-2 max-w-xl font-body text-[15px] leading-[1.75] sm:text-[16px] ${body}`}>
              {step.body}
            </p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
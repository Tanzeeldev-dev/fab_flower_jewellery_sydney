export default function Logo({ variant = "compact", tone = "plum", className = "" }) {
  const text = tone === "ivory" ? "text-ivory" : "text-plum";
  const sub = tone === "ivory" ? "text-ivory/60" : "text-plum/60";

  if (variant === "full") {
    return (
      <span className={`flex flex-col leading-none ${text} ${className}`}>
        <span className="font-heading text-[26px] font-normal tracking-[-0.01em]">
          <span className="text-sage">F</span>ab Flower
        </span>
        <span className={`mt-2 font-heading text-[10px] font-medium uppercase tracking-[0.32em] ${sub}`}>
          Jewellery Sydney
        </span>
        <span className={`mt-1 font-body text-[10px] uppercase tracking-[0.2em] ${sub}`}>
          By Priyanka
        </span>
      </span>
    );
  }

  return (
    <span className={`flex items-baseline gap-2 ${text} ${className}`}>
      <span className="font-heading text-[19px] font-normal tracking-[-0.01em] sm:text-[21px]">
        <span className="text-sage">F</span>ab Flower
      </span>
      <span className={`hidden font-heading text-[9px] font-medium uppercase tracking-[0.3em] sm:block ${sub}`}>
        Jewellery Sydney
      </span>
    </span>
  );
}

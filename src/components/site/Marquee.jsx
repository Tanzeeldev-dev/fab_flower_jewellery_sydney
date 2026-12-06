export default function Marquee({ items, className = "", duration = "60s" }) {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden={false}>
      {items.map((item) => (
        <span key={item} className="flex items-center whitespace-nowrap">
          <span className="font-heading text-[12px] uppercase tracking-[0.28em] text-plum/80 sm:text-[13px]">
            {item}
          </span>
          <span aria-hidden className="mx-6 h-1 w-1 rounded-full bg-gold sm:mx-9" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-marquee will-change-transform"
        style={{ animationDuration: duration }}
      >
        {row}
        <div aria-hidden className="flex shrink-0 items-center">
          {items.map((item) => (
            <span key={`dup-${item}`} className="flex items-center whitespace-nowrap">
              <span className="font-heading text-[12px] uppercase tracking-[0.28em] text-plum/80 sm:text-[13px]">
                {item}
              </span>
              <span aria-hidden className="mx-6 h-1 w-1 rounded-full bg-gold sm:mx-9" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
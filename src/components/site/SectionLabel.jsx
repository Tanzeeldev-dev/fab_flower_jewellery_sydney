export default function SectionLabel({ number, children, tone = "plum", className = "" }) {
  const label = tone === "ivory" ? "text-ivory/65" : "text-plum/65";
  const line = tone === "ivory" ? "bg-ivory/25" : "bg-gold/50";

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="font-heading text-[11px] font-medium tracking-[0.2em] text-gold">
        {number}
      </span>
      <span aria-hidden className={`h-px w-8 ${line}`} />
      <span className={`font-heading text-[11px] font-medium uppercase tracking-[0.2em] ${label}`}>
        {children}
      </span>
    </div>
  );
}
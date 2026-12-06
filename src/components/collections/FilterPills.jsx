import { CATEGORIES } from "@/lib/site";

export default function FilterPills({ active, onChange }) {
  return (
    <div className="sticky top-[60px] z-30 -mx-[30px] border-y border-gold/30 bg-ivory/95 px-[30px] py-4 backdrop-blur-md sm:-mx-10 sm:px-10 md:-mx-16 md:px-16 lg:-mx-20 lg:px-20">
      <div className="mx-auto flex max-w-[1400px] gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map((category) => {
          const isActive = active === category.key;
          return (
            <button
              key={category.key}
              type="button"
              onClick={() => onChange(category.key)}
              aria-pressed={isActive}
              className={`group relative shrink-0 whitespace-nowrap font-heading text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                isActive ? "text-plum" : "text-plum/45 hover:text-plum/80"
              }`}
            >
              {category.label}
              <span
                aria-hidden
                className={`absolute -bottom-1.5 left-0 h-px w-full origin-center bg-rose transition-transform duration-500 ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
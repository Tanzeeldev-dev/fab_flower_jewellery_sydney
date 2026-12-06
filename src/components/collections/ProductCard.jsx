import { Image } from "@/components/ui/image";

export default function ProductCard({ product, onOpen }) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name}`}
        className="relative block w-full overflow-hidden bg-blush/40"
      >
        <div className="aspect-[4/5] w-full">
          <Image
            src={product.image}
            alt={product.alt}
            fittingType="fill"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <span className="bg-ivory/95 px-3 py-1.5 font-heading text-[9px] uppercase tracking-[0.2em] text-plum">
            Quick view
          </span>
        </span>
      </button>

      <h3 className="mt-5 font-heading text-[18px] font-light leading-tight text-plum">
        {product.name}
      </h3>
      <p className="mt-2 flex-1 font-body text-[13px] leading-[1.7] text-plum/65">
        {product.description}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-gold/30 pt-4">
        <span className="font-heading text-[10px] uppercase tracking-[0.18em] text-plum/45">
          Price on enquiry
        </span>
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="link-underline font-heading text-[10px] uppercase tracking-[0.18em] text-plum"
        >
          Enquire
        </button>
      </div>
    </article>
  );
}
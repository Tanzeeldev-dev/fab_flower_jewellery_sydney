import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import FilterPills from "@/components/collections/FilterPills";
import ProductCard from "@/components/collections/ProductCard";
import ProductDialog from "@/components/collections/ProductDialog";
import CTASection from "@/components/site/CTASection";
import { PRODUCTS } from "@/lib/site";
import { IMG } from "@/lib/images";
import { EASE } from "@/lib/motion";

export const Route = createFileRoute("/collections")({
  validateSearch: (search) => ({
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Collections — Fab Flower Jewellery Sydney" },
      {
        name: "description",
        content:
          "Wedding garlands, hand gajra, bridal hair flowers, haldi jewellery, floral dupattas and petal cones, made to order in Sydney with real fresh flowers.",
      },
      { property: "og:title", content: "Collections — Fab Flower Jewellery Sydney" },
      {
        property: "og:description",
        content: "Real fresh-flower jewellery and garlands, made to order in Sydney.",
      },
      { property: "og:image", content: IMG.garland },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const { category } = Route.useSearch();
  const [active, setActive] = useState(category || "all");
  const [selected, setSelected] = useState(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (category) setActive(category);
  }, [category]);

  const items = useMemo(
    () => (active === "all" ? PRODUCTS : PRODUCTS.filter((item) => item.category === active)),
    [active]
  );

  return (
    <>
      <PageHero
        eyebrow="The collections"
        title="Flowers, chosen for the day"
        intro="Every piece is made to order in real flowers. Nothing here is held in stock, and nothing is priced from a list — the flowers, the size and the season decide it."
        image={IMG.garland}
        alt="A varmala garland of red roses, jasmine and tuberose resting on ivory silk"
        meta="Sydney · Shipping Australia-wide"
      />

      <FilterPills active={active} onChange={setActive} />

      <section className="px-[30px] py-14 sm:px-10 md:px-16 lg:px-20 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, ease: EASE, delay: reduce ? 0 : i * 0.03 }}
                >
                  <ProductCard product={product} onOpen={setSelected} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {items.length === 0 && (
            <p className="py-16 text-center font-body text-[15px] text-plum/60">
              Nothing in this collection yet. Call us and we will make it for you.
            </p>
          )}
        </div>
      </section>

      <ProductDialog
        product={selected}
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      />

      <CTASection
        eyebrow="Not on the list?"
        title="Most sets are made because someone asked"
        body="If the piece you have in mind is not here, describe it. Garlands, hair flowers, dupattas and family sets are all made to order."
      />
    </>
  );
}
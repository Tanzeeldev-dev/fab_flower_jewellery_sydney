import { createFileRoute } from "@tanstack/react-router";
import ContactAside from "@/components/contact/ContactAside";
import EnquiryForm from "@/components/contact/EnquiryForm";
import FaqList from "@/components/contact/FaqList";
import SectionLabel from "@/components/site/SectionLabel";
import { FAQS } from "@/lib/site";
import { IMG } from "@/lib/images";

export const Route = createFileRoute("/contact")({
  validateSearch: (search) => ({
    item: typeof search.item === "string" ? search.item : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact & enquiries — Fab Flower Jewellery Sydney" },
      {
        name: "description",
        content:
          "Enquire about fresh-flower jewellery, garlands and gajra for your wedding, haldi, baby shower or festival. Call 0444 503 616 or send the details of your date.",
      },
      { property: "og:title", content: "Contact & enquiries — Fab Flower Jewellery Sydney" },
      {
        property: "og:description",
        content: "Send your date and occasion, and hear back with flowers and a quote.",
      },
      { property: "og:image", content: IMG.studio },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { item } = Route.useSearch();

  return (
    <>
      <section className="px-[30px] pb-16 pt-12 sm:px-10 md:px-16 lg:px-20 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <ContactAside />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <EnquiryForm defaultItem={item} />
          </div>
        </div>
      </section>

      <section className="border-t border-gold/30 bg-blush/25 px-[30px] py-16 sm:px-10 md:px-16 lg:px-20 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <SectionLabel number="01">Questions</SectionLabel>
            <h2 className="mt-6 font-heading text-[28px] font-light leading-[1.1] tracking-[-0.02em] text-plum sm:text-[36px]">
              Before you ask
            </h2>
            <p className="mt-4 max-w-xs font-body text-[14px] leading-[1.8] text-plum/65">
              These answers are being confirmed with the studio. Anything not covered here, just
              call.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FaqList({ items }) {
  return (
    <Accordion type="single" collapsible className="border-t border-gold/35">
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-b border-gold/35">
          <AccordionTrigger className="py-5 text-left font-heading text-[15px] font-normal leading-snug text-plum hover:no-underline sm:text-[17px]">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 pr-6 font-body text-[14px] leading-[1.85] text-plum/70">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
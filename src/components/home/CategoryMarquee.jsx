import Marquee from "@/components/site/Marquee";
import { MARQUEE_ITEMS } from "@/lib/site";

export default function CategoryMarquee() {
  return (
    <section aria-label="What we make" className="border-y border-gold/40 bg-ivory py-5">
      <Marquee items={MARQUEE_ITEMS} duration="70s" />
    </section>
  );
}
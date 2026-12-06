import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import CategoryMarquee from "@/components/home/CategoryMarquee";
import IntroStatement from "@/components/home/IntroStatement";
import CollectionsGrid from "@/components/home/CollectionsGrid";
import OccasionsRail from "@/components/home/OccasionsRail";
import OrderingSection from "@/components/home/OrderingSection";
import CraftSection from "@/components/home/CraftSection";
import HowItsMade from "@/components/home/HowItsMade";
import WorkGallery from "@/components/home/WorkGallery";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/site/CTASection";
import { IMG } from "@/lib/images";
import { HERO_VIDEO } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fab Flower Jewellery Sydney — Real flowers, made to be worn" },
      {
        name: "description",
        content:
          "Fresh-flower jewellery, gajra and garlands handmade in Sydney by Priyanka for Indian weddings, haldi, mehendi, baby showers and festivals. Shipping Australia-wide.",
      },
      { property: "og:title", content: "Fab Flower Jewellery Sydney — Real flowers, made to be worn" },
      {
        property: "og:description",
        content:
          "Hand-strung fresh-flower jewellery, gajra and garlands for brides and families across Australia.",
      },
      { property: "og:image", content: IMG.heroPoster },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", href: HERO_VIDEO, as: "video", type: "video/mp4" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <CategoryMarquee />
      <IntroStatement />
      <CollectionsGrid />
      <OccasionsRail />
      <OrderingSection />
      <CraftSection />
      <HowItsMade />
      <WorkGallery />
      <Testimonials />
      <CTASection />
    </>
  );
}
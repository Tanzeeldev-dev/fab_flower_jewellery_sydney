import { Outlet } from "@tanstack/react-router";
import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import CallButton from "./CallButton";

const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Fab Flower Jewellery Sydney",
  alternateName: "Fab Flower Jewellery Sydney — By Priyanka",
  description:
    "Fresh-flower jewellery, gajra and garlands handmade in Sydney by Priyanka for Indian weddings, haldi, mehendi, baby showers and festivals. Shipping Australia-wide.",
  telephone: "+61444503616",
  founder: { "@type": "Person", name: "Priyanka Ghare Gaikwad" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  areaServed: { "@type": "Country", name: "Australia" },
  priceRange: "Price on enquiry",
};

export default function SiteChrome() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-plum focus:px-4 focus:py-2 focus:font-heading focus:text-[11px] focus:uppercase focus:tracking-[0.18em] focus:text-ivory"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CallButton />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS) }}
      />
    </div>
  );
}
import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { NAV, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-500 ${
          overHero
            ? "bg-transparent"
            : "bg-ivory/95 shadow-[0_1px_0_rgba(200,164,93,0.4)] backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between px-[30px] transition-all duration-500 sm:px-10 md:px-16 lg:px-20 ${
            scrolled ? "py-3" : "py-5 md:py-6"
          }`}
        >
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative font-heading text-[12px] uppercase tracking-[0.16em] transition-colors ${
                    overHero ? "text-ivory/80 hover:text-ivory" : "text-plum/75 hover:text-plum"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute -bottom-2 left-0 h-px w-full bg-rose"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={PHONE_TEL}
              className={`hidden font-heading text-[12px] tracking-[0.1em] transition-colors xl:block ${
                overHero ? "text-ivory/75 hover:text-ivory" : "text-plum/70 hover:text-plum"
              }`}
            >
              {PHONE_DISPLAY}
            </a>
            <Link
              to="/contact"
              className={`hidden border px-5 py-2.5 font-heading text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 sm:block ${
                overHero
                  ? "border-ivory/50 text-ivory hover:bg-ivory hover:text-plum"
                  : "border-plum/30 text-plum hover:bg-plum hover:text-ivory"
              }`}
            >
              Enquire now
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={`rounded-full p-2 transition-colors lg:hidden ${
                overHero ? "text-ivory" : "text-plum"
              }`}
            >
              <Menu className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
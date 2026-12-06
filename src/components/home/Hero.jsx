import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { HERO_VIDEO } from "@/lib/site";
import { EASE } from "@/lib/motion";

const LINES = ["Real flowers,", "made to be worn."];

export default function Hero() {
  const videoRef = useRef(null);
  const inView = useRef(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return undefined;

    const tryPlay = () => {
      if (inView.current) el.play().catch(() => {});
    };

    tryPlay();
    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => {
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="relative -mt-[80px] flex min-h-[100svh] items-end overflow-hidden bg-plum md:-mt-[88px]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(94,47,63,0.88)_0%,rgba(94,47,63,0.42)_38%,rgba(94,47,63,0.18)_68%,rgba(94,47,63,0.45)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-[30px] pb-16 pt-32 sm:px-10 md:px-16 lg:px-20 md:pb-24">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="font-heading text-[10px] font-medium uppercase tracking-[0.3em] text-ivory/75 sm:text-[11px]"
        >
          Handmade in Sydney · By Priyanka
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-heading text-[clamp(2.5rem,7.6vw,5.2rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65, ease: EASE }}
          className="mt-7 max-w-xl border border-ivory/30 bg-ivory/12 px-5 py-4 font-body text-[15px] leading-[1.75] text-ivory/90 shadow-[0_0_0_1px_rgba(251,247,245,0.08),0_0_28px_rgba(200,164,93,0.35),inset_0_1px_0_rgba(251,247,245,0.22)] backdrop-blur-md sm:text-[17px]"
        >
          Fresh-flower jewellery, gajra and garlands for brides, haldi, baby showers and festivals,
          strung by hand and shipped across Australia.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <Link to="/collections" className="btn-ivory">
            Explore Collections
          </Link>
          <Link
            to="/contact"
            className="link-underline font-heading text-[12px] uppercase tracking-[0.18em] text-ivory/85 hover:text-ivory"
          >
            Plan your event →
          </Link>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-14 hidden items-center gap-3 sm:flex"
        >
          <span className="font-heading text-[9px] uppercase tracking-[0.3em] text-ivory/50">
            Scroll
          </span>
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/25">
            <motion.span
              className="absolute left-0 top-0 block h-3 w-px bg-ivory/80"
              animate={reduce ? {} : { y: [0, 26, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { ANNOUNCEMENTS } from "@/lib/site";

const KEY = "ffj-announcement-dismissed";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
    } catch (error) {
      // storage unavailable, show the bar anyway
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch (error) {
      // nothing to do
    }
  };

  if (!visible) return null;

  return (
    <div className="relative z-40 bg-plum text-ivory">
      <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-center px-10">
        <div className="relative h-9 w-full max-w-xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center text-center font-body text-[12px] leading-none tracking-[0.02em] text-ivory/90 sm:text-[13px]"
            >
              {ANNOUNCEMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ivory/60 transition-colors hover:text-ivory focus-visible:text-ivory"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
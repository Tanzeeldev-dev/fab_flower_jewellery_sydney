import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { NAV, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function MobileMenu({ open, onClose }) {
  const reduce = useReducedMotion();

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[60] flex flex-col bg-ivory lg:hidden"
    >
      <div className="flex items-center justify-end px-6 py-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-full p-2 text-plum transition-colors hover:text-rose"
        >
          <X className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center px-6">
        {NAV.map((item, i) => (
          <motion.div
            key={item.to}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={item.to}
              onClick={onClose}
              className="block border-b border-gold/25 py-4 font-heading text-[30px] font-light tracking-[-0.02em] text-plum"
            >
              {item.label}
            </Link>
          </motion.div>
        ))}
      </nav>

      <div className="space-y-4 px-6 pb-10">
        <a
          href={PHONE_TEL}
          className="block font-heading text-[15px] tracking-[0.02em] text-plum"
        >
          Call {PHONE_DISPLAY}
        </a>
        <p className="font-body text-[13px] text-plum/60">Handmade in Sydney · Shipping Australia-wide</p>
      </div>
    </motion.div>
  );
}
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function CallButton() {
  return (
    <a
      href={PHONE_TEL}
      aria-label={`Call Priyanka on ${PHONE_DISPLAY}`}
      className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-plum text-ivory shadow-[0_8px_24px_rgba(94,47,63,0.28)] transition-all duration-300 hover:bg-plum/90 hover:shadow-[0_10px_30px_rgba(94,47,63,0.34)] sm:bottom-7 sm:right-7"
    >
      <Phone className="h-[18px] w-[18px]" strokeWidth={1.5} />
    </a>
  );
}
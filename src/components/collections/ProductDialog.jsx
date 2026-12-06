import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export default function ProductDialog({ product, open, onOpenChange }) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] max-w-3xl gap-0 overflow-y-auto border-gold/30 bg-ivory p-0">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush/40">
            <Image
              src={product.image}
              alt={product.alt}
              fittingType="fill"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <p className="font-heading text-[9px] uppercase tracking-[0.24em] text-gold">
              Fab Flower Jewellery
            </p>
            <DialogTitle className="mt-3 font-heading text-[24px] font-light leading-tight text-plum">
              {product.name}
            </DialogTitle>
            <DialogDescription className="mt-4 font-body text-[14px] leading-[1.8] text-plum/70">
              {product.description}
            </DialogDescription>

            <dl className="mt-6 space-y-3 border-t border-gold/30 pt-5 font-body text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="text-plum/50">Price</dt>
                <dd className="text-plum">On enquiry</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-plum/50">Made</dt>
                <dd className="text-plum">To order, close to your date</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-plum/50">Delivery</dt>
                <dd className="text-plum">Sydney pick-up or Australia-wide</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                to="/contact"
                search={{ item: product.name }}
                onClick={() => onOpenChange(false)}
                className="btn-primary w-full"
              >
                Enquire about this piece
              </Link>
              <a
                href={PHONE_TEL}
                className="text-center font-heading text-[10px] uppercase tracking-[0.18em] text-plum/60 transition-colors hover:text-plum"
              >
                Or call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
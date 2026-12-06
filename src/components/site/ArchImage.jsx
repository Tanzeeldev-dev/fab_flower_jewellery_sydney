import { Image } from "@/components/ui/image";

export default function ArchImage({
  src,
  alt,
  ratio = "aspect-[3/4]",
  arch = true,
  priority = false,
  className = "",
  imgClassName = "",
}) {
  return (
    <div
      className={`relative overflow-hidden bg-blush/50 ${
        arch ? "arch-top" : "rounded-md"
      } ${ratio} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fittingType="fill"
        loading={priority ? "eager" : "lazy"}
        className={`h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${imgClassName}`}
      />
    </div>
  );
}
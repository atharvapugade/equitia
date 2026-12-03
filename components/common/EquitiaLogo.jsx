import Image from "next/image";

export default function EquitiaLogo({
  className = "w-[136px] sm:w-[158px] h-9 sm:h-10",
  priority = true,
}) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Image
        src="/images/brand/equitia-wordmark.webp"
        alt="Equitia — Clinical Equation"
        fill
        priority={priority}
        loading="eager"
        sizes="(max-width: 640px) 140px, 180px"
        className="object-contain object-left mix-blend-multiply"
      />
    </span>
  );
}

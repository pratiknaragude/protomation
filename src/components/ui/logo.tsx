import Image from "next/image";
import mark from "@/assets/brand/logo-mark.png";
import { siteConfig } from "@/site.config";

/** The mark: a P that leaves a trail of circuit lines, set in a gear. */
export function LogoMark({
  className,
  height = 36,
  loading = "eager",
  alt = `${siteConfig.shortName} logo`,
}: {
  className?: string;
  height?: number;
  loading?: "eager" | "lazy";
  alt?: string;
}) {
  const width = Math.round((mark.width / mark.height) * height);
  return <Image src={mark} alt={alt} width={width} height={height} loading={loading} className={className} />;
}

export function Logo({ className, size = "default" }: { className?: string; size?: "default" | "large" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className={size === "large" ? "h-[clamp(3rem,4vw,4.5rem)] w-auto" : "h-9 w-auto"} />
      <span className={`font-display ${size === "large" ? "text-[clamp(1.5rem,2.3vw,2.6rem)]" : "text-[1.3rem]"} leading-none font-semibold tracking-[-0.01em] text-bone`}>
        {siteConfig.shortName}
        <span className="text-signal">{siteConfig.nameSuffix}</span>
      </span>
    </span>
  );
}

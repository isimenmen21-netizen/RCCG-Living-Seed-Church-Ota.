import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

type LogoProps = {
  /** `inverse` is used on the deep blue footer background. */
  tone?: "default" | "inverse";
  className?: string;
  eager?: boolean;
};

/**
 * Official supplied logo + a readable typographic label.
 * The logo image itself is never recreated, recoloured or cropped.
 */
export function Logo({
  tone = "default",
  className = "",
  eager = false,
}: LogoProps) {
  const inverse = tone === "inverse";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, ${siteConfig.location} — go to homepage`}
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-xl sm:gap-3 ${className}`}
    >
      <Image
        src={siteConfig.logo.src}
        alt=""
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={`size-[52px] shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:size-[60px] ${
          inverse
            ? "rounded-2xl bg-white p-1 shadow-lg shadow-black/15"
            : "rounded-full"
        }`}
      />
      <span className="flex min-w-0 flex-col">
        <span
          className={`text-[0.58rem] leading-none font-extrabold tracking-[0.24em] uppercase ${
            inverse ? "text-brand-yellow" : "text-brand-green"
          }`}
        >
          RCCG
        </span>
        <span
          className={`mt-1.5 font-display text-[1.06rem] leading-none font-semibold tracking-[-0.012em] sm:text-[1.2rem] ${
            inverse ? "text-white" : "text-brand-blue-deep"
          }`}
        >
          Living Seed Church
        </span>
        <span
          className={`mt-1.5 text-[0.54rem] leading-none font-extrabold tracking-[0.18em] whitespace-nowrap uppercase sm:text-[0.58rem] ${
            inverse ? "text-white/60" : "text-brand-blue/60"
          }`}
        >
          Seed Arena · Ota
        </span>
      </span>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

type LogoProps = {
  /** `default` sits on the navy header; `inverse` sits on the navy footer. */
  tone?: "default" | "inverse";
  className?: string;
  eager?: boolean;
};

/**
 * Official supplied logo + a readable typographic label.
 * The logo image is never recreated or redrawn, and always sits on a white
 * circular tile so it stays clear on the navy header/footer. A light CSS
 * saturation/contrast boost (`.logo-vivid`) keeps the colours vivid on screen.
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
      <span className="relative inline-flex shrink-0">
        <Image
          src={siteConfig.logo.src}
          alt=""
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="logo-vivid size-12 shrink-0 rounded-full bg-white object-contain p-0.5 shadow-lg shadow-black/25 ring-2 ring-white/35 transition-transform duration-300 group-hover:scale-[1.05] sm:size-14"
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-[0.56rem] leading-none font-extrabold tracking-[0.24em] text-brand-yellow uppercase">
          RCCG
        </span>
        <span
          className={`mt-1.5 font-display text-[1.04rem] leading-none font-bold tracking-[-0.015em] sm:text-[1.15rem] ${
            inverse ? "text-white" : "text-white"
          }`}
        >
          Living Seed Church
        </span>
        <span className="mt-1.5 text-[0.53rem] leading-none font-extrabold tracking-[0.18em] whitespace-nowrap text-white/65 uppercase sm:text-[0.57rem]">
          {siteConfig.identity} · {siteConfig.city}
        </span>
      </span>
    </Link>
  );
}

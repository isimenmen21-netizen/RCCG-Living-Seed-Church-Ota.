import type { ComponentType, SVGProps } from "react";
import { socialLinks, type SocialIconName } from "@/data/site";
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  TikTokIcon,
  XBrandIcon,
  YouTubeIcon,
} from "@/components/ui/brand-icons";

const iconMap: Record<
  SocialIconName,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XBrandIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
  telegram: TelegramIcon,
};

type SocialIconLinksProps = {
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Row of official social media links. Every icon opens in a new browser tab.
 * `tone="dark"` is meant for deep blue backgrounds; `tone="light"` for white.
 */
export function SocialIconLinks({
  tone = "dark",
  className = "",
}: SocialIconLinksProps) {
  const linkClasses =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-white hover:border-white hover:bg-white hover:text-brand-blue-deep"
      : "border-brand-blue/12 bg-white text-brand-blue hover:border-brand-blue hover:bg-brand-blue hover:text-white";

  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socialLinks.map((social) => {
        const Icon = iconMap[social.icon];
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label}${social.handle ? ` (${social.handle})` : ""} — opens in a new tab`}
              title={`${social.label}${social.handle ? ` · ${social.handle}` : ""}`}
              className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-200 ${linkClasses}`}
            >
              <Icon aria-hidden="true" className="size-[1.05rem]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

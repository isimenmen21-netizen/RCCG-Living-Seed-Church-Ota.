/**
 * Central site configuration.
 * Update the values below when official details are confirmed by the church.
 */

export const siteConfig = {
  name: "RCCG Living Seed Church",
  legalName: "The Redeemed Christian Church of God (RCCG), Living Seed Church",
  shortName: "Living Seed Church",
  identity: "Seed Arena",
  location: "Ota, Ogun State, Nigeria",
  city: "Ota",
  state: "Ogun State",
  country: "Nigeria",
  countryCode: "NG",
  tagline: "Growing in faith. Rooted in Christ.",
  description:
    "RCCG Living Seed Church, Ota (Seed Arena) is a Christ-centred family committed to worship, biblical teaching, fellowship, evangelism and spiritual growth.",
  instagramHandle: "@rccglscota",

  /**
   * Public site URL. Used for canonical links, Open Graph tags, sitemap and
   * structured data. Change this in .env.local once the final domain is live.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ??
    "https://rccglscota.org",

  logo: {
    // Official logo supplied by the church. Preserve this file as supplied.
    src: "/images/logo/rccg-living-seed-logo.jpg",
    width: 510,
    height: 510,
    alt: "RCCG Living Seed Church, Ota — Seed Arena logo with Hebrews 13:8",
  },

  images: {
    hero: {
      src: "/images/homepage/hero-worship.jpg",
      alt: "A worshipper in white raising his hands in praise during a church service, surrounded by the congregation.",
    },
    welcome: {
      src: "/images/homepage/welcome-praise.jpg",
      alt: "Women in colourful gele dancing in joyful praise during a church service.",
    },
  },

  /**
   * Official contact information.
   * Leave a field as an empty string until the church confirms it. The website
   * will show a clear "coming soon" note instead of inventing details.
   */
  contact: {
    streetAddress: "", // e.g. "12 Example Street, Ijoko Road"
    city: "Ota",
    state: "Ogun State",
    country: "Nigeria",
    phone: "", // e.g. "+234 800 000 0000"
    email: "", // e.g. "hello@example.org"
    whatsapp: "", // digits only with country code, e.g. "2348000000000"
  },
};

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Pastorate", href: "/pastorate/" },
  { label: "Ministries", href: "/ministries/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Giving", href: "/giving/" },
  { label: "Contact Us", href: "/contact/" },
];

export type SocialIconName =
  | "instagram"
  | "facebook"
  | "x"
  | "tiktok"
  | "youtube";

export type SocialLink = {
  label: string;
  handle?: string;
  href: string;
  icon: SocialIconName;
};

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@rccglscota",
    href: "https://www.instagram.com/rccglscota?gwpx=Zm5rN2w2ZW5laXFs",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1AHsduq5LE/",
    icon: "facebook",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/therccglscota?s=21",
    icon: "x",
  },
  {
    label: "TikTok",
    handle: "@rccglscota",
    href: "https://www.tiktok.com/@rccglscota?_r=1&_t=ZS-9CbpGokukSr",
    icon: "tiktok",
  },
  {
    label: "YouTube",
    handle: "@rccglscota",
    href: "https://youtube.com/@rccglscota?si=KPYXgOqN79SyHEud",
    icon: "youtube",
  },
];

/**
 * YouTube links.
 * `liveUrl` is used by every "Watch Live on YouTube" button.
 * It currently points to the official channel supplied by the church.
 * Replace it with a direct live-stream URL whenever one is available.
 */
export const youtube = {
  url: "https://youtube.com/@rccglscota?si=KPYXgOqN79SyHEud",
  liveUrl: "https://youtube.com/@rccglscota?si=KPYXgOqN79SyHEud",
};

export function getFormattedAddress(): string {
  const { streetAddress, city, state, country } = siteConfig.contact;
  return [streetAddress, city, state, country].filter(Boolean).join(", ");
}

export function getWhatsAppUrl(): string | null {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return number ? `https://wa.me/${number}` : null;
}

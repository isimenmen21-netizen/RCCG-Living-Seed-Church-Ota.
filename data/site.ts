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
    /**
     * Landing-page hero background. It sits behind the hero text with a blur
     * and navy overlay. Also included in the gallery.
     */
    hero: {
      src: "/images/homepage/hero-background.jpg",
      alt: "Members of RCCG Living Seed Church, Ota seated together with open Bibles during a service.",
    },
    welcome: {
      src: "/images/homepage/welcome-praise.jpg",
      alt: "Women in colourful gele dancing in joyful praise during a church service.",
    },
  },

  /**
   * Verified Google Maps location supplied by the church.
   * `shareUrl` is the exact link shared by the church; `embedUrl` shows the
   * same place pin ("RCCG LSC Ota") inside the embedded map interface.
   */
  map: {
    name: "RCCG LSC Ota",
    shareUrl: "https://maps.app.goo.gl/gr8M6RPZC5ykjRyZA",
    embedUrl:
      "https://www.google.com/maps?q=RCCG%20LSC%20Ota&ll=6.6812873,3.2032295&z=17&output=embed",
    latitude: 6.6812873,
    longitude: 3.2032295,
  },

  /**
   * Official contact information.
   * Leave a field as an empty string until the church confirms it. The website
   * will show a clear "coming soon" note instead of inventing details.
   */
  contact: {
    streetAddress: "2nd Floor, Gateway Mortgage Bank Building, Estate Bus Stop",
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
  children?: NavItem[];
};

/**
 * Primary navigation. Kept short on purpose: related pages live inside
 * dropdown sub-navigations (About Us, Ministries, Media & Events) so the
 * header shows five top-level items plus the Giving and Plan Your Visit
 * buttons.
 */
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about/",
    children: [
      { label: "About Us", href: "/about/" },
      { label: "Pastorate", href: "/pastorate/" },
    ],
  },
  {
    label: "Ministries",
    href: "/ministries/",
    children: [
      { label: "Ministries", href: "/ministries/" },
      { label: "Departments", href: "/departments/" },
      { label: "House Fellowship Centres", href: "/house-fellowship/" },
    ],
  },
  {
    label: "Media & Events",
    href: "/events/",
    children: [
      { label: "Events", href: "/events/" },
      { label: "Sermons", href: "/sermons/" },
      { label: "Gallery", href: "/gallery/" },
    ],
  },
  { label: "Contact Us", href: "/contact/" },
];

/** Giving is shown as a secondary button beside "Plan Your Visit". */
export const givingNavItem: NavItem = { label: "Giving", href: "/giving/" };

/** Flat list used by the footer so every page is one click away. */
export const footerNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Pastorate", href: "/pastorate/" },
  { label: "Ministries", href: "/ministries/" },
  { label: "Departments", href: "/departments/" },
  { label: "House Fellowship Centres", href: "/house-fellowship/" },
  { label: "Events", href: "/events/" },
  { label: "Sermons", href: "/sermons/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Giving", href: "/giving/" },
  { label: "Contact Us", href: "/contact/" },
];

export type SocialIconName =
  | "instagram"
  | "facebook"
  | "x"
  | "tiktok"
  | "youtube"
  | "telegram";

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
    href: "https://youtube.com/@rccglscota?si=FokR4mcCDbans6mq",
    icon: "youtube",
  },
  {
    label: "Telegram",
    handle: "Media Department",
    href: "https://t.me/lscotamediadepartment",
    icon: "telegram",
  },
];

/** Gallery link for even more pictures from the church's media department. */
export const galleryTelegramUrl = "https://t.me/lscotamediadepartment";

/**
 * YouTube links supplied by the church.
 * `liveUrl` is used by every "Watch Live on YouTube" button and the Sermons page.
 */
export const youtube = {
  url: "https://youtube.com/@rccglscota?si=FokR4mcCDbans6mq",
  liveUrl: "https://youtube.com/@rccglscota?si=FokR4mcCDbans6mq",
};

export function getFormattedAddress(): string {
  const { streetAddress, city, state, country } = siteConfig.contact;
  return [streetAddress, city, state, country].filter(Boolean).join(", ");
}

export function getWhatsAppUrl(): string | null {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return number ? `https://wa.me/${number}` : null;
}

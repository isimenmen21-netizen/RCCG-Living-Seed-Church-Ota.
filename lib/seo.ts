import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/** Shared social sharing image (1200 × 630) used on every page. */
export const defaultOgImage = {
  url: "/images/og/rccg-living-seed-ota-og.png",
  width: 1200,
  height: 630,
  alt: "RCCG Living Seed Church, Ota — Seed Arena. Growing in faith. Rooted in Christ.",
};

type PageSeoInput = {
  /** Short page title; the layout template appends the church name. */
  title: string;
  description: string;
  /** Canonical path, e.g. "/about/". */
  path: string;
  /** Full social title (defaults to "Title | RCCG Living Seed Church, Ota"). */
  socialTitle?: string;
  /** Optional shorter/different description for social cards. */
  socialDescription?: string;
};

/**
 * Builds complete per-page metadata: canonical URL, Open Graph and Twitter
 * card. Page-level `openGraph` objects replace the layout's, so every page
 * sets the shared image explicitly to keep social previews consistent.
 */
export function createPageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
}: PageSeoInput): Metadata {
  const fullSocialTitle =
    socialTitle ?? `${title} | RCCG Living Seed Church, Ota`;
  const fullSocialDescription = socialDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: siteConfig.name,
      url: path,
      title: fullSocialTitle,
      description: fullSocialDescription,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description: fullSocialDescription,
      images: [defaultOgImage.url],
    },
  };
}

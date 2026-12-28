export type Ministry = {
  /** Unique, URL-friendly identifier, e.g. "youth-ministry". */
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  isPlaceholder?: boolean;
};

/**
 * Confirmed church ministries, departments and units.
 *
 * Add official entries here using this shape:
 *
 * {
 *   id: "ministry-name",
 *   name: "Official ministry name",
 *   description: "Short description supplied by the church.",
 *   image: "/images/ministries/ministry-name.jpg",
 *   imageAlt: "Description of the ministry photograph",
 * }
 *
 * While this list is empty, the website shows clearly marked placeholders.
 */
export const ministries: Ministry[] = [];

/** Neutral placeholders shown only while `ministries` is empty. */
export const ministryPlaceholders: Ministry[] = [
  {
    id: "placeholder-1",
    name: "Ministry name to be supplied",
    description:
      "A short description of this ministry will appear here once it is confirmed by the church.",
    image: "/images/ministries/ministry-placeholder-1.svg",
    imageAlt: "Neutral placeholder artwork for a church ministry",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    name: "Ministry name to be supplied",
    description:
      "A short description of this ministry will appear here once it is confirmed by the church.",
    image: "/images/ministries/ministry-placeholder-2.svg",
    imageAlt: "Neutral placeholder artwork for a church ministry",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    name: "Ministry name to be supplied",
    description:
      "A short description of this ministry will appear here once it is confirmed by the church.",
    image: "/images/ministries/ministry-placeholder-3.svg",
    imageAlt: "Neutral placeholder artwork for a church ministry",
    isPlaceholder: true,
  },
  {
    id: "placeholder-4",
    name: "Ministry name to be supplied",
    description:
      "A short description of this ministry will appear here once it is confirmed by the church.",
    image: "/images/ministries/ministry-placeholder-4.svg",
    imageAlt: "Neutral placeholder artwork for a church ministry",
    isPlaceholder: true,
  },
  {
    id: "placeholder-5",
    name: "Ministry name to be supplied",
    description:
      "A short description of this ministry will appear here once it is confirmed by the church.",
    image: "/images/ministries/ministry-placeholder-5.svg",
    imageAlt: "Neutral placeholder artwork for a church ministry",
    isPlaceholder: true,
  },
  {
    id: "placeholder-6",
    name: "Ministry name to be supplied",
    description:
      "A short description of this ministry will appear here once it is confirmed by the church.",
    image: "/images/ministries/ministry-placeholder-6.svg",
    imageAlt: "Neutral placeholder artwork for a church ministry",
    isPlaceholder: true,
  },
];

export function getMinistriesDisplayList(): Ministry[] {
  return ministries.length > 0 ? ministries : ministryPlaceholders;
}

export function getMinistriesPreviewList(limit = 3): Ministry[] {
  return getMinistriesDisplayList().slice(0, limit);
}

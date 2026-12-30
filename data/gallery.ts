export type GalleryCategoryId =
  | "worship-services"
  | "church-programmes"
  | "special-celebrations"
  | "conferences"
  | "community-activities"
  | "church-life";

export type GalleryCategory = {
  id: GalleryCategoryId;
  label: string;
};

export const galleryCategories: GalleryCategory[] = [
  { id: "worship-services", label: "Worship Services" },
  { id: "church-programmes", label: "Church Programmes" },
  { id: "special-celebrations", label: "Special Celebrations" },
  { id: "conferences", label: "Conferences" },
  { id: "community-activities", label: "Community Activities" },
  { id: "church-life", label: "Church Life" },
];

export type GalleryAspect = "landscape" | "portrait" | "square";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategoryId;
  /** Original image dimensions, used by the lightbox. */
  width: number;
  height: number;
  /** Shape used for the cropped tile in the masonry grid. */
  aspect?: GalleryAspect;
  /** Optional CSS object-position value, e.g. "center 30%". */
  focalPoint?: string;
  /** Show on the homepage preview. */
  featured?: boolean;
};

/**
 * Official church photographs supplied for the gallery.
 *
 * To add a new photo:
 * 1. Save it in `public/images/gallery/` with a descriptive filename.
 * 2. Copy an entry below and update the details.
 *
 * Only categories that contain at least one photo appear in the gallery filters.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "together-in-the-word",
    src: "/images/gallery/together-in-the-word.jpg",
    alt: "Members of RCCG Living Seed Church, Ota seated together with open Bibles during a service.",
    caption: "Together in the Word",
    category: "worship-services",
    width: 1080,
    height: 698,
    aspect: "landscape",
    focalPoint: "center 45%",
    featured: true,
  },
  {
    id: "thanksgiving-worship",
    src: "/images/gallery/thanksgiving-worship.jpg",
    alt: "A woman worshipping with her eyes closed during a Thanksgiving Service.",
    caption: "A heart full of worship",
    category: "worship-services",
    width: 1080,
    height: 722,
    aspect: "portrait",
    focalPoint: "42% center",
    featured: true,
  },
  {
    id: "thanksgiving-congregation",
    src: "/images/gallery/thanksgiving-congregation.jpg",
    alt: "Seated congregation in colourful attire at a Thanksgiving Service.",
    caption: "Our Thanksgiving congregation",
    category: "special-celebrations",
    width: 1080,
    height: 720,
    aspect: "landscape",
    focalPoint: "center 40%",
    featured: true,
  },
  {
    id: "worship-in-unity",
    src: "/images/gallery/worship-in-unity.jpg",
    alt: "A worshipper in white raising his hands in praise during a church service, surrounded by the congregation.",
    caption: "Lifting hearts in worship",
    category: "worship-services",
    width: 1080,
    height: 719,
    aspect: "landscape",
    focalPoint: "center 38%",
    featured: true,
  },
  {
    id: "thanksgiving-service-presenters",
    src: "/images/gallery/thanksgiving-service-presenters.jpg",
    alt: "A man in a patterned outfit and a woman in a white shirt and green skirt holding a microphone during the December Thanksgiving Service.",
    caption: "Celebrating together in December",
    category: "special-celebrations",
    width: 1080,
    height: 812,
    aspect: "portrait",
    focalPoint: "center 25%",
  },
  {
    id: "love-feast-serving",
    src: "/images/gallery/love-feast-serving.jpg",
    alt: "A woman in a patterned skirt arranging food items on the Love Feast outreach table while children and other members gather nearby.",
    caption: "Love Feast: serving our community",
    category: "community-activities",
    width: 1080,
    height: 719,
    aspect: "landscape",
    focalPoint: "center 40%",
  },
  {
    id: "sharing-the-word",
    src: "/images/gallery/sharing-the-word.jpg",
    alt: "A man in a purple agbada speaking into a microphone during a Thanksgiving Service.",
    caption: "Sharing the Word",
    category: "worship-services",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "42% center",
    featured: true,
  },
  {
    id: "love-feast-keyboardist",
    src: "/images/gallery/love-feast-keyboardist.jpg",
    alt: "A smiling keyboardist playing during the Love Feast programme.",
    caption: "Serving with our gifts",
    category: "church-life",
    width: 1080,
    height: 719,
    aspect: "landscape",
    focalPoint: "38% center",
    featured: true,
  },
  {
    id: "a-precious-moment",
    src: "/images/gallery/a-precious-moment.jpg",
    alt: "A woman in yellow holding a baby wrapped in white during a Thanksgiving Service.",
    caption: "A precious moment with a little one",
    category: "special-celebrations",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "48% center",
    featured: true,
  },
  {
    id: "praise-in-colour",
    src: "/images/gallery/praise-in-colour.jpg",
    alt: "Women in yellow and patterned outfits dancing in praise during the December Thanksgiving Service.",
    caption: "Praise in colour",
    category: "special-celebrations",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "45% center",
    featured: true,
  },
  {
    id: "thanksgiving-praise",
    src: "/images/gallery/thanksgiving-praise.jpg",
    alt: "Women dancing joyfully in colourful outfits during the December Thanksgiving Service.",
    caption: "Dancing in His presence",
    category: "worship-services",
    width: 1080,
    height: 719,
    aspect: "square",
    focalPoint: "center 35%",
  },
  {
    id: "love-feast-food-packs",
    src: "/images/gallery/love-feast-food-packs.jpg",
    alt: "Bags of rice, bread, noodles and cooking oil arranged on a table for the Love Feast outreach.",
    caption: "Love Feast: packs ready to share",
    category: "community-activities",
    width: 1080,
    height: 719,
    aspect: "landscape",
    focalPoint: "center 50%",
  },
  {
    id: "praise-in-white-and-blue",
    src: "/images/gallery/praise-in-white-and-blue.jpg",
    alt: "Women in white and blue lace outfits dancing in praise during the December Thanksgiving Service.",
    caption: "Praise in white and blue",
    category: "worship-services",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "48% center",
  },
  {
    id: "church-family-celebration",
    src: "/images/gallery/church-family-celebration.jpg",
    alt: "A group of church members smiling together in purple and patterned attire at a Thanksgiving Service.",
    caption: "Our church family in celebration",
    category: "church-life",
    width: 1080,
    height: 719,
    aspect: "landscape",
    focalPoint: "center 30%",
  },
  {
    id: "love-feast-a-word",
    src: "/images/gallery/love-feast-a-word.jpg",
    alt: "A man in a white polo shirt speaking into a microphone beside the Love Feast food table.",
    caption: "A word at Love Feast",
    category: "church-programmes",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "44% center",
  },
  {
    id: "thanksgiving-and-baby",
    src: "/images/gallery/thanksgiving-and-baby.jpg",
    alt: "A man in a light blue shirt holding a baby wrapped in white during a Thanksgiving Service.",
    caption: "A special moment of thanksgiving",
    category: "special-celebrations",
    width: 1080,
    height: 719,
    aspect: "square",
    focalPoint: "center 28%",
  },
  {
    id: "ministry-in-word-and-song",
    src: "/images/gallery/ministry-in-word-and-song.jpg",
    alt: "A man in a blue shirt and a woman in a pink blazer ministering with a microphone during a Thanksgiving Service.",
    caption: "Ministry in word and song",
    category: "worship-services",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "45% center",
  },
  {
    id: "love-feast-table",
    src: "/images/gallery/love-feast-table.jpg",
    alt: "A long table of food packages and drinks prepared for the Love Feast outreach.",
    caption: "Love Feast: a table of generosity",
    category: "community-activities",
    width: 1080,
    height: 719,
    aspect: "landscape",
    focalPoint: "center 50%",
  },
  {
    id: "love-feast-prayer",
    src: "/images/gallery/love-feast-prayer.jpg",
    alt: "A man praying for a woman during the Love Feast programme, with other church members gathered nearby.",
    caption: "Praying together at Love Feast",
    category: "church-life",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "42% center",
  },
  {
    id: "joyful-praise",
    src: "/images/gallery/joyful-praise.jpg",
    alt: "Women in colourful gele dancing in praise during the December Thanksgiving Service.",
    caption: "Joyful praise",
    category: "special-celebrations",
    width: 1080,
    height: 820,
    aspect: "portrait",
    focalPoint: "center 30%",
  },
  {
    id: "love-feast-love-in-action",
    src: "/images/gallery/love-feast-love-in-action.jpg",
    alt: "A man in a grey cap holding a child during the Love Feast outreach, with food packs on the table beside them.",
    caption: "Love Feast: love in action",
    category: "community-activities",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "44% center",
  },
  {
    id: "thanksgiving-service-hosts",
    src: "/images/gallery/thanksgiving-service-hosts.jpg",
    alt: "A man in a patterned green and gold outfit and a woman in a teal dress with a microphone during the December Thanksgiving Service.",
    caption: "Joy at our December Thanksgiving Service",
    category: "special-celebrations",
    width: 1080,
    height: 754,
    aspect: "landscape",
    focalPoint: "center 25%",
  },
  {
    id: "heart-of-prayer",
    src: "/images/gallery/heart-of-prayer.jpg",
    alt: "A woman in an orange gele and patterned outfit praying during the Love Feast programme.",
    caption: "A heart of prayer",
    category: "church-life",
    width: 1080,
    height: 719,
    aspect: "portrait",
    focalPoint: "42% center",
  },
  {
    id: "worship-across-generations",
    src: "/images/gallery/worship-across-generations.jpg",
    alt: "Children and adults worshipping together during the December Thanksgiving Service.",
    caption: "Worship across generations",
    category: "church-life",
    width: 1080,
    height: 831,
    aspect: "portrait",
    focalPoint: "center 35%",
  },
];

export function getCategoryLabel(categoryId: GalleryCategoryId): string {
  return (
    galleryCategories.find((category) => category.id === categoryId)?.label ??
    "Gallery"
  );
}

export function getFeaturedGalleryImages(limit = 9): GalleryImage[] {
  const featured = galleryImages.filter((image) => image.featured);
  const others = galleryImages.filter((image) => !image.featured);
  // Featured photos come first; any remaining slots are filled from the start
  // of the gallery so the preview always reaches the requested count.
  return [...featured, ...others].slice(0, limit);
}

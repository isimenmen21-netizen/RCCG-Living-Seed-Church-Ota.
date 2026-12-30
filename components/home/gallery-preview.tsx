import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import {
  getCategoryLabel,
  getFeaturedGalleryImages,
  type GalleryAspect,
} from "@/data/gallery";
import { galleryTelegramUrl } from "@/data/site";
import { TelegramIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

const aspectClasses: Record<GalleryAspect, string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

export function GalleryPreview() {
  const images = getFeaturedGalleryImages(9);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Gallery"
            title={
              <>
                Moments of faith,{" "}
                <span className="font-light text-brand-green italic">
                  joy and family.
                </span>
              </>
            }
            description="A glimpse of God's goodness among us — from worship and thanksgiving to serving our community together."
          />
          <div className="flex shrink-0 flex-col gap-3 self-start sm:flex-row lg:self-auto">
            <ButtonLink href="/gallery/" variant="outline" withArrow>
              View Gallery
            </ButtonLink>
            <ButtonLink
              href={galleryTelegramUrl}
              variant="blue"
              icon={<TelegramIcon aria-hidden="true" className="size-4" />}
            >
              More Photos on Telegram
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {images.map((image) => (
            <Link
              key={image.id}
              href="/gallery/"
              aria-label={`View the church gallery — ${image.caption}`}
              className={`group relative mb-5 block break-inside-avoid overflow-hidden rounded-[1.5rem] bg-brand-mist shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
                aspectClasses[image.aspect ?? "landscape"]
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                style={{ objectPosition: image.focalPoint ?? "center" }}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-blue-ink/85 via-brand-blue-ink/5 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-brand-blue-deep"
              >
                <ArrowUpRight className="size-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
                <span className="block text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-yellow uppercase">
                  {getCategoryLabel(image.category)}
                </span>
                <span className="mt-1.5 block font-display text-[1.45rem] leading-tight font-semibold text-white">
                  {image.caption}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-muted">
          <Images aria-hidden="true" className="size-4 text-brand-green" />
          Tap any photo to browse the full gallery — and find even more
          pictures on our{" "}
          <a
            href={galleryTelegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded font-bold text-brand-blue transition-colors hover:text-brand-green"
          >
            Telegram media channel
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
          .
        </p>
      </div>
    </section>
  );
}

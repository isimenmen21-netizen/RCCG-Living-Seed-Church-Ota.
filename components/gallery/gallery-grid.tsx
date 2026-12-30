"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import {
  galleryCategories,
  getCategoryLabel,
  type GalleryAspect,
  type GalleryCategoryId,
  type GalleryImage,
} from "@/data/gallery";

type CategoryFilter = "all" | GalleryCategoryId;

const aspectClasses: Record<GalleryAspect, string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

type GalleryGridProps = {
  images: GalleryImage[];
};

export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const availableCategories = useMemo(
    () =>
      galleryCategories
        .map((category) => ({
          ...category,
          count: images.filter((image) => image.category === category.id)
            .length,
        }))
        .filter((category) => category.count > 0),
    [images],
  );

  const filteredImages = useMemo(
    () =>
      activeCategory === "all"
        ? images
        : images.filter((image) => image.category === activeCategory),
    [activeCategory, images],
  );

  const activeImage =
    activeIndex !== null ? (filteredImages[activeIndex] ?? null) : null;
  const isLightboxOpen = activeImage !== null;

  // Open the native modal dialog and lock page scrolling while it is visible.
  useEffect(() => {
    if (!isLightboxOpen) return;
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  // Keyboard browsing while the lightbox is open.
  useEffect(() => {
    if (!isLightboxOpen) return;
    const total = filteredImages.length;
    if (total === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % total,
        );
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + total) % total,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, filteredImages.length]);

  const closeLightbox = () => setActiveIndex(null);

  const showPrevious = () => {
    const total = filteredImages.length;
    if (total === 0) return;
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + total) % total,
    );
  };

  const showNext = () => {
    const total = filteredImages.length;
    if (total === 0) return;
    setActiveIndex((index) => (index === null ? null : (index + 1) % total));
  };

  const selectCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    setActiveIndex(null);
  };

  return (
    <div>
      {/* Category filters */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => selectCategory("all")}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-colors ${
              activeCategory === "all"
                ? "border-brand-green bg-brand-green text-white shadow-sm"
                : "border-brand-blue/15 bg-white text-brand-blue hover:border-brand-green/50 hover:bg-brand-mist"
            }`}
          >
            All Photos
            <span
              className={`text-xs font-extrabold ${
                activeCategory === "all" ? "text-white/75" : "text-muted"
              }`}
            >
              {images.length}
            </span>
          </button>

          {availableCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCategory(category.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-colors ${
                  isActive
                    ? "border-brand-green bg-brand-green text-white shadow-sm"
                    : "border-brand-blue/15 bg-white text-brand-blue hover:border-brand-green/50 hover:bg-brand-mist"
                }`}
              >
                {category.label}
                <span
                  className={`text-xs font-extrabold ${
                    isActive ? "text-white/75" : "text-muted"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold tracking-wide text-muted">
          Showing {filteredImages.length}{" "}
          {filteredImages.length === 1 ? "photo" : "photos"}
          {activeCategory !== "all"
            ? ` in ${getCategoryLabel(activeCategory)}`
            : ""}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredImages.length}{" "}
        {filteredImages.length === 1 ? "photo" : "photos"}.
      </p>

      {/* Masonry image grid */}
      <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filteredImages.map((image, index) => (
          <figure key={image.id} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open larger view: ${image.caption}`}
              className={`group relative block w-full overflow-hidden rounded-[1.5rem] bg-brand-mist text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
                aspectClasses[image.aspect ?? "landscape"]
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                style={{ objectPosition: image.focalPoint ?? "center" }}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />

              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-blue-ink/85 via-brand-blue-ink/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
              />

              <span
                aria-hidden="true"
                className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-brand-blue-deep"
              >
                <Expand className="size-4" />
              </span>

              <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
                <span className="block text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-yellow uppercase">
                  {getCategoryLabel(image.category)}
                </span>
                <span className="mt-1.5 block font-display text-[1.45rem] leading-tight font-semibold text-white">
                  {image.caption}
                </span>
              </span>
            </button>
          </figure>
        ))}
      </div>

      {/* Lightbox */}
      {activeImage ? (
        <dialog
          ref={dialogRef}
          aria-label={`Photo viewer: ${activeImage.caption}`}
          onClose={closeLightbox}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
          className="m-auto w-[min(94vw,76rem)] max-w-none bg-transparent p-0 text-white backdrop:bg-brand-blue-ink/90 backdrop:backdrop-blur-sm"
        >
          <div
            className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-brand-blue-deep shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
                  {getCategoryLabel(activeImage.category)}
                </p>
                <p className="mt-1 truncate font-display text-lg font-semibold text-white sm:text-xl">
                  {activeImage.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="text-xs font-bold text-white/60 tabular-nums">
                  {activeIndex! + 1} / {filteredImages.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white hover:text-brand-blue-deep"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center bg-black/25">
              <div className="flex max-h-[68vh] w-full items-center justify-center px-14 py-4 sm:px-20 sm:py-6">
                <Image
                  key={activeImage.id}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  sizes="90vw"
                  className="h-auto max-h-[60vh] w-auto max-w-full rounded-xl object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-brand-blue-deep/70 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-brand-blue-deep sm:left-5 sm:size-11"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-brand-blue-deep/70 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-brand-blue-deep sm:right-5 sm:size-11"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="hidden items-center justify-between gap-4 border-t border-white/10 px-6 py-3.5 text-xs font-semibold text-white/55 sm:flex">
              <span>Use the arrow keys to browse</span>
              <span>Press Esc to close</span>
            </div>
          </div>
        </dialog>
      ) : null}
    </div>
  );
}

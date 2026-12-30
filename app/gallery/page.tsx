import type { Metadata } from "next";
import Image from "next/image";
import { Images } from "lucide-react";
import { galleryImages } from "@/data/gallery";
import { galleryTelegramUrl, socialLinks } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { InstagramIcon, TelegramIcon } from "@/components/ui/brand-icons";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Browse photos from RCCG Living Seed Church, Ota (Seed Arena) — moments of worship, thanksgiving, fellowship and community outreach at our church in Ota, Ogun State.",
  path: "/gallery/",
  socialDescription:
    "Moments of faith, joy and family at Seed Arena, Ota — browse our photo gallery.",
});

const instagram = socialLinks.find((social) => social.icon === "instagram");

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Moments of faith,{" "}
            <span className="font-light text-brand-yellow italic">
              joy and family.
            </span>
          </>
        }
        description="A glimpse of God’s goodness among us at Seed Arena — from worship and thanksgiving services to serving our community together in love."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Church Life in Pictures</p>
              <h2 className="mt-5 max-w-2xl font-display text-[2rem] leading-[1.1] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
                Look back on{" "}
                <span className="font-light text-brand-green italic">
                  what God has done.
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
                Filter by category and tap any photograph to view it larger.
                Every picture here is from the life of our church family.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end xl:flex-row">
              <div className="flex items-center gap-3 text-sm font-bold text-brand-blue-deep">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
                  <Images aria-hidden="true" className="size-5" />
                </span>
                <span>
                  {galleryImages.length}{" "}
                  {galleryImages.length === 1 ? "photograph" : "photographs"}
                  <span className="block text-xs font-semibold text-muted">
                    From our church family
                  </span>
                </span>
              </div>
              <ButtonLink
                href={galleryTelegramUrl}
                variant="blue"
                size="sm"
                icon={<TelegramIcon aria-hidden="true" className="size-4" />}
              >
                More Pictures on Telegram
              </ButtonLink>
            </div>
          </div>

          <div className="mt-10">
            {galleryImages.length > 0 ? (
              <GalleryGrid images={galleryImages} />
            ) : (
              <div className="rounded-[2rem] border border-dashed border-brand-blue/20 bg-brand-mist p-8 text-center">
                <Image
                  src="/images/ministries/ministry-placeholder-1.svg"
                  alt=""
                  width={480}
                  height={320}
                  className="mx-auto h-auto w-full max-w-sm rounded-2xl"
                />
                <h2 className="mt-6 font-display text-2xl font-semibold text-brand-blue-deep">
                  Photos are on the way
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted">
                  Church photographs will appear here once they are supplied.
                  In the meantime, follow us on Instagram for the latest moments
                  from Seed Arena.
                </p>
                {instagram ? (
                  <ButtonLink
                    href={instagram.href}
                    variant="primary"
                    withArrow
                    className="mt-6"
                  >
                    Follow us on Instagram
                  </ButtonLink>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-16 lg:py-20">
        <div className="container-page">
          <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand-blue-deep px-7 py-12 text-white sm:px-10 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 -z-10 size-80 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -bottom-24 -z-10 size-72 rounded-full bg-brand-turquoise/15 blur-2xl"
            />
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-light">Stay Connected</p>
                <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] sm:text-[2.6rem]">
                  Be part of the{" "}
                  <span className="font-light text-brand-yellow italic">
                    next chapter.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/75">
                  Follow our official social channels for service highlights,
                  announcements and encouragement from the Word — and browse
                  even more photographs from our media department on Telegram.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                <ButtonLink
                  href={galleryTelegramUrl}
                  variant="light"
                  icon={<TelegramIcon aria-hidden="true" className="size-4" />}
                >
                  View More Pictures on Telegram
                </ButtonLink>
                {instagram ? (
                  <ButtonLink
                    href={instagram.href}
                    variant="outline-light"
                    icon={
                      <InstagramIcon aria-hidden="true" className="size-4" />
                    }
                  >
                    Follow on Instagram
                  </ButtonLink>
                ) : null}
                <ButtonLink href="/contact/#plan-your-visit" variant="outline-light">
                  Plan Your Visit
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

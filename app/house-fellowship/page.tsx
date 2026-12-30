import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Info,
  MapPin,
  MessagesSquare,
  UsersRound,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "House Fellowship Centres",
  description:
    "House fellowship centres are smaller gatherings of RCCG Living Seed Church, Ota (Seed Arena) for fellowship, prayer and the Word. Confirmed centre details coming soon.",
  path: "/house-fellowship/",
  socialDescription:
    "Faith closer to home — house fellowship centres at RCCG Living Seed Church, Ota (Seed Arena).",
});

const fellowshipValues = [
  {
    title: "Fellowship",
    body: "A smaller gathering of the church family where everyone can be known and encouraged.",
    icon: UsersRound,
  },
  {
    title: "Prayer and the Word",
    body: "Time set aside to pray together and discuss the Scriptures in a personal setting.",
    icon: BookOpen,
  },
  {
    title: "Care and support",
    body: "A place to share life’s joys and burdens and to bear one another’s burdens in love.",
    icon: HeartHandshake,
  },
];

export default function HouseFellowshipPage() {
  return (
    <>
      <PageHero
        eyebrow="House Fellowship Centres"
        title={
          <>
            Faith closer{" "}
            <span className="font-light text-brand-yellow italic">
              to home.
            </span>
          </>
        }
        description="House fellowship centres are smaller gatherings of our church family for fellowship, prayer and the Word. Confirmed centre details will be published here as soon as they are supplied by the church."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/contact/" variant="light" withArrow>
            Ask About a Centre
          </ButtonLink>
          <ButtonLink
            href="/contact/#plan-your-visit"
            variant="outline-light"
          >
            Plan Your Visit
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview + honest coming-soon state */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-5 size-36 rounded-[1.75rem] bg-brand-turquoise/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-7 -bottom-9 size-52 rounded-full bg-brand-green/15 blur-2xl animate-pulse-soft"
            />

            <figure className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-brand-mist shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gallery/love-feast-prayer.jpg"
                  alt="A church member praying for a woman during the Love Feast programme while others gather nearby."
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  style={{ objectPosition: "42% 35%" }}
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
                <span className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                  Praying together
                </span>
                <span className="text-xs font-semibold text-muted">
                  Life at Seed Arena
                </span>
              </figcaption>
            </figure>

            <div className="absolute -right-4 -bottom-6 hidden items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift sm:flex">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <MessagesSquare aria-hidden="true" className="size-5" />
              </span>
              <span>
                <span className="block font-display text-base leading-tight font-bold text-brand-blue-deep">
                  Closer together
                </span>
                <span className="text-xs font-semibold text-muted">
                  Fellowship · Prayer · Word
                </span>
              </span>
            </div>
          </div>

          <div>
            <p className="eyebrow">House Fellowship</p>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
              A place to belong,{" "}
              <span className="font-light text-brand-green italic">
                closer to home.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              House fellowship centres are where faith becomes personal and
              practical — a smaller group of the church family gathering for
              fellowship, prayer, Bible discussion and mutual care.
            </p>

            <div className="mt-7 flex gap-4 rounded-[1.5rem] border border-dashed border-brand-orange/40 bg-brand-orange/[0.07] p-5">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
              />
              <p className="text-sm leading-6 text-muted">
                <span className="block font-bold text-brand-blue-deep">
                  Centre directory coming soon
                </span>
                The confirmed list of house fellowship centres, meeting days,
                times, hosts and locations will be published here once it has
                been supplied by the church.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact/" variant="blue" withArrow>
                Ask About House Fellowship
              </ButtonLink>
              <ButtonLink href="/ministries/" variant="outline" withArrow>
                Explore Ministries
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="bg-brand-mist py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Life Together"
            title={
              <>
                Faith that is{" "}
                <span className="font-light text-brand-green italic">
                  shared.
                </span>
              </>
            }
            description="House fellowship centres help our church family grow closer to God and to one another throughout the week."
          />

          <div className="mt-11 grid gap-6 md:grid-cols-3">
            {fellowshipValues.map((value) => (
              <article
                key={value.title}
                className="rounded-[1.75rem] border border-brand-blue/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
                  <value.icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.015em] text-brand-blue-deep">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {value.body}
                </p>
              </article>
            ))}
          </div>

          <div className="relative isolate mt-10 overflow-hidden rounded-[1.85rem] bg-brand-blue-deep p-7 text-white shadow-card sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="absolute -top-24 -right-16 size-72 rounded-full border border-white/10" />
              <div className="absolute -bottom-28 -left-16 size-72 rounded-full bg-brand-turquoise/15 blur-3xl" />
            </div>

            <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-light">Find Your Place</p>
                <h3 className="mt-4 max-w-2xl font-display text-[1.9rem] leading-tight font-semibold tracking-[-0.022em] sm:text-[2.3rem]">
                  Not sure which centre is{" "}
                  <span className="font-light text-brand-yellow italic">
                    nearest you?
                  </span>
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                  Reach out to the church and we will be glad to help you find
                  a house fellowship centre near you once the directory is
                  available.
                </p>
                <p className="mt-4 inline-flex items-start gap-2 text-sm text-white/70">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand-turquoise"
                  />
                  RCCG Living Seed Church, Ota, Ogun State
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink href="/contact/" variant="light" withArrow>
                  Contact the Church
                </ButtonLink>
                <Link
                  href="/departments/"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.06] px-6 py-3 text-sm font-extrabold text-white transition-colors hover:border-white hover:bg-white hover:text-brand-blue-deep"
                >
                  Explore Departments
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

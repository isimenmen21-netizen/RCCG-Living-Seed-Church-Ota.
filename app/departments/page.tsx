import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HandHeart,
  HeartHandshake,
  Info,
  LayoutGrid,
  UsersRound,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "Departments",
  description:
    "Departments are the teams that serve the church family at RCCG Living Seed Church, Ota (Seed Arena). Confirmed names, descriptions and ways to join will be published here.",
  path: "/departments/",
  socialDescription:
    "Serving together at Seed Arena, Ota — the departments that help our church family worship, grow and care for one another.",
});

const departmentPlaceholders = [
  {
    id: "department-placeholder-1",
    icon: UsersRound,
    accent: "bg-brand-green/10 text-brand-green",
  },
  {
    id: "department-placeholder-2",
    icon: HandHeart,
    accent: "bg-brand-turquoise/15 text-[#0e8582]",
  },
  {
    id: "department-placeholder-3",
    icon: HeartHandshake,
    accent: "bg-brand-yellow/25 text-[#7d6400]",
  },
];

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Departments"
        title={
          <>
            Serving together,{" "}
            <span className="font-light text-brand-yellow italic">
              each with our gifts.
            </span>
          </>
        }
        description="Departments are the teams that help our church family worship, grow and care for one another. Every member has a part to play at Seed Arena."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/contact/" variant="light" withArrow>
            Ask About Serving
          </ButtonLink>
          <ButtonLink href="/ministries/" variant="outline-light" withArrow>
            Explore Ministries
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview + honest coming-soon state */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <p className="eyebrow">Our Departments</p>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
              Every member is{" "}
              <span className="font-light text-brand-green italic">
                a minister.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              From welcoming guests and leading worship to teaching children
              and caring for one another, the life of our church is carried by
              members who serve faithfully with their gifts.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              If you would like to find a place to serve, we would love to help
              you take the next step.
            </p>

            <div className="mt-7 flex gap-4 rounded-[1.5rem] border border-dashed border-brand-orange/40 bg-brand-orange/[0.07] p-5">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
              />
              <p className="text-sm leading-6 text-muted">
                <span className="block font-bold text-brand-blue-deep">
                  Department list coming soon
                </span>
                The confirmed names and descriptions of our church departments
                will be published here once they are supplied by the church.
                The cards below are clearly marked placeholders so you can see
                how the page will look.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact/" variant="blue" withArrow>
                Get in Touch
              </ButtonLink>
              <ButtonLink href="/house-fellowship/" variant="outline" withArrow>
                House Fellowship Centres
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-5 size-36 rounded-[1.75rem] bg-brand-green/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-9 -left-7 size-52 rounded-full bg-brand-yellow/25 blur-2xl animate-pulse-soft"
            />

            <figure className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-brand-mist shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gallery/love-feast-serving.jpg"
                  alt="A church member arranging food on the Love Feast outreach table while others gather nearby."
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  style={{ objectPosition: "center 40%" }}
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
                <span className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                  Serving in love
                </span>
                <span className="text-xs font-semibold text-muted">
                  Love Feast outreach
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Placeholder cards */}
      <section className="bg-brand-mist py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Coming Soon"
            title={
              <>
                The teams that{" "}
                <span className="font-light text-brand-green italic">
                  serve our family.
                </span>
              </>
            }
            description="Confirmed department names, descriptions and ways to join will appear in this space once they are supplied by the church."
          />

          <div className="mt-11 grid gap-6 md:grid-cols-3">
            {departmentPlaceholders.map((placeholder) => (
              <article
                key={placeholder.id}
                className="rounded-[1.75rem] border border-dashed border-brand-blue/20 bg-white/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:bg-white hover:shadow-card"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-2xl ${placeholder.accent}`}
                >
                  <placeholder.icon aria-hidden="true" className="size-5" />
                </span>
                <p className="mt-5 text-[0.65rem] font-extrabold tracking-[0.18em] text-muted uppercase">
                  Department placeholder
                </p>
                <h3 className="mt-2 font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.015em] text-brand-blue/65">
                  Department name to be supplied
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  A short description of this department and how to join will
                  appear here once it is confirmed by the church.
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Link
              href="/ministries/"
              className="group flex items-center justify-between gap-4 rounded-[1.5rem] border border-brand-blue/10 bg-white px-6 py-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-lift"
            >
              <span>
                <span className="flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                  <LayoutGrid aria-hidden="true" className="size-3.5" />
                  Ministries
                </span>
                <span className="mt-1.5 block font-display text-xl font-semibold text-brand-blue-deep">
                  Explore all ministries
                </span>
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-mist text-brand-blue transition-colors group-hover:bg-brand-green group-hover:text-white">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
            <Link
              href="/house-fellowship/"
              className="group flex items-center justify-between gap-4 rounded-[1.5rem] border border-brand-blue/10 bg-white px-6 py-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-lift"
            >
              <span>
                <span className="flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                  <HeartHandshake aria-hidden="true" className="size-3.5" />
                  Fellowship
                </span>
                <span className="mt-1.5 block font-display text-xl font-semibold text-brand-blue-deep">
                  House Fellowship Centres
                </span>
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-mist text-brand-blue transition-colors group-hover:bg-brand-green group-hover:text-white">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

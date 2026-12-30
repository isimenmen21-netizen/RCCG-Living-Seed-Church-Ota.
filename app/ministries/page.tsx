import type { Metadata } from "next";
import { Info, UsersRound } from "lucide-react";
import {
  getMinistriesDisplayList,
  ministries,
} from "@/data/ministries";
import { createPageMetadata } from "@/lib/seo";
import { MinistryGrid } from "@/components/ministries/ministry-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = createPageMetadata({
  title: "Ministries",
  description:
    "Discover the ministries and departments of RCCG Living Seed Church, Ota (Seed Arena) — places to belong, grow in faith and serve God with your gifts in Ota, Ogun State.",
  path: "/ministries/",
  socialDescription:
    "A place to belong. A place to serve. Explore the ministries of RCCG Living Seed Church, Ota.",
});

export default function MinistriesPage() {
  const items = getMinistriesDisplayList();
  const hasConfirmedMinistries = ministries.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Ministries"
        title={
          <>
            A place to belong.{" "}
            <span className="font-light text-brand-yellow italic">
              A place to serve.
            </span>
          </>
        }
        description="God has given every believer gifts and a calling. At Seed Arena, our ministries and units are where faith becomes family and service becomes worship."
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
            <div>
              <p className="eyebrow">Our Ministries</p>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.1] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
                Every member is{" "}
                <span className="font-light text-brand-green italic">
                  a minister.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                From worship and teaching to prayer, hospitality and outreach,
                there are many ways to grow and serve in the house of God. We
                would love to help you find where you fit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/departments/" variant="outline" size="sm" withArrow>
                  Explore Departments
                </ButtonLink>
                <ButtonLink
                  href="/house-fellowship/"
                  variant="outline"
                  size="sm"
                  withArrow
                >
                  House Fellowship Centres
                </ButtonLink>
              </div>
            </div>

            <aside className="flex gap-4 rounded-[1.75rem] border border-brand-blue/10 bg-brand-mist p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-green shadow-sm">
                <UsersRound aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg leading-snug font-semibold text-brand-blue-deep">
                  Ready to serve?
                </p>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Let us know you would like to join a ministry or unit, and a
                  leader will guide you on the next steps.
                </p>
                <ButtonLink
                  href="/contact/"
                  variant="outline"
                  size="sm"
                  withArrow
                  className="mt-4"
                >
                  Get in Touch
                </ButtonLink>
              </div>
            </aside>
          </div>

          {!hasConfirmedMinistries ? (
            <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-dashed border-brand-orange/40 bg-brand-orange/[0.07] px-5 py-4 sm:flex-row sm:items-start sm:gap-3.5">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
              />
              <p className="text-sm leading-6 text-muted">
                <span className="font-bold text-brand-blue-deep">
                  Ministries coming soon.
                </span>{" "}
                The confirmed names and descriptions of our church ministries,
                departments and units will be published here once they are
                supplied by the church. The cards below are clearly marked
                placeholders so you can see how the page will look.
              </p>
            </div>
          ) : null}

          <MinistryGrid items={items} className="mt-10" />
        </div>
      </section>

      <section className="bg-brand-mist py-16 lg:py-20">
        <div className="container-page">
          <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand-green-dark px-7 py-12 text-white sm:px-10 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 -z-10 size-80 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -bottom-24 -z-10 size-72 rounded-full bg-brand-green/70 blur-2xl"
            />
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="eyebrow text-brand-yellow">Grow With Us</p>
                <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] sm:text-[2.6rem]">
                  Take your next step{" "}
                  <span className="font-light text-brand-yellow italic">
                    in faith and service.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
                  Join us for worship this week, or reach out to learn more
                  about the life of our church family.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink
                  href="/contact/#plan-your-visit"
                  variant="light"
                >
                  Plan Your Visit
                </ButtonLink>
                <ButtonLink
                  href="/contact/"
                  variant="outline-light"
                  withArrow
                >
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

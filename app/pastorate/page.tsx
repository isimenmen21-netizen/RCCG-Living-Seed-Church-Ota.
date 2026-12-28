import type { Metadata } from "next";
import { HandHeart, Info } from "lucide-react";
import {
  getPastorateDisplayList,
  pastorateMembers,
} from "@/data/pastorate";
import { createPageMetadata } from "@/lib/seo";
import { PastorateGrid } from "@/components/pastorate/pastorate-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = createPageMetadata({
  title: "Pastorate",
  description:
    "Meet the pastorate of RCCG Living Seed Church, Ota (Seed Arena) — the pastors and leaders who shepherd our church family in Ota, Ogun State with love and faithfulness.",
  path: "/pastorate/",
  socialDescription:
    "Meet the pastors and leaders who serve our church family at Seed Arena, Ota.",
});

export default function PastoratePage() {
  const members = getPastorateDisplayList();
  const hasConfirmedProfiles = pastorateMembers.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Pastorate"
        title={
          <>
            Servants who shepherd{" "}
            <span className="font-light text-brand-yellow italic">
              with love.
            </span>
          </>
        }
        description="Our pastors and leaders are committed to serving God and His people — teaching the Word faithfully, praying for the flock and walking alongside every family at Seed Arena."
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
            <div>
              <p className="eyebrow">Meet Our Pastorate</p>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.1] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
                Shepherds after{" "}
                <span className="font-light text-brand-green italic">
                  God’s own heart.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                At RCCG Living Seed Church, Ota, we thank God for the pastors
                and leaders He has placed over our church family. They serve
                with humility, care and a deep commitment to the Word of God.
              </p>
            </div>

            <aside className="flex gap-4 rounded-[1.75rem] border border-brand-blue/10 bg-brand-mist p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-green shadow-sm">
                <HandHeart aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg leading-snug font-semibold text-brand-blue-deep">
                  Need to speak with a pastor?
                </p>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Whether you need prayer, counsel or simply want to say hello,
                  we would love to hear from you.
                </p>
                <ButtonLink
                  href="/contact/"
                  variant="outline"
                  size="sm"
                  withArrow
                  className="mt-4"
                >
                  Contact the Church
                </ButtonLink>
              </div>
            </aside>
          </div>

          {!hasConfirmedProfiles ? (
            <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-dashed border-brand-orange/40 bg-brand-orange/[0.07] px-5 py-4 sm:flex-row sm:items-start sm:gap-3.5">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
              />
              <p className="text-sm leading-6 text-muted">
                <span className="font-bold text-brand-blue-deep">
                  Profiles coming soon.
                </span>{" "}
                Official pastorate names, positions, photographs and
                biographies will be published here once they are confirmed by
                the church. The cards below are clearly marked placeholders so
                you can see how the page will look.
              </p>
            </div>
          ) : null}

          <PastorateGrid members={members} className="mt-10" />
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
                <p className="eyebrow eyebrow-light">A Family Together</p>
                <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] sm:text-[2.6rem]">
                  There is a place for you{" "}
                  <span className="font-light text-brand-yellow italic">
                    at Seed Arena.
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/75">
                  Come and worship with us this Sunday, or explore the
                  ministries where you can grow and serve.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ButtonLink
                  href="/contact/#plan-your-visit"
                  variant="light"
                  withArrow
                >
                  Plan Your Visit
                </ButtonLink>
                <ButtonLink
                  href="/ministries/"
                  variant="outline-light"
                  withArrow
                >
                  Explore Our Ministries
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

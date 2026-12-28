import type { Metadata } from "next";
import {
  Gift,
  Globe2,
  HandCoins,
  Quote,
  ShieldCheck,
  Sparkles,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  givingCategories,
  givingScripture,
  type GivingIconName,
} from "@/data/giving";
import { createPageMetadata } from "@/lib/seo";
import { GivingDetails } from "@/components/giving/giving-details";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "Giving",
  description:
    "Give cheerfully to the work of God at RCCG Living Seed Church, Ota (Seed Arena). Learn about tithes, offerings and approved giving channels in Ota, Ogun State, Nigeria.",
  path: "/giving/",
  socialDescription:
    "Let your generosity plant seeds of hope. Give through the church’s verified and approved channels.",
});

const givingIcons: Record<GivingIconName, LucideIcon> = {
  tithes: Wallet,
  offerings: HandCoins,
  donations: Gift,
  special: Sparkles,
  missions: Globe2,
};

const givingNotes = [
  {
    title: "Giving is worship",
    body: "We give in response to God’s grace — prayerfully, joyfully and without compulsion.",
  },
  {
    title: "Give through verified channels",
    body: "Only bank and payment details confirmed by the church are published on this page.",
  },
  {
    title: "No payments are taken here",
    body: "This website does not process card payments or collect your bank details.",
  },
];

export default function GivingPage() {
  return (
    <>
      <PageHero
        eyebrow="Giving"
        title={
          <>
            Give cheerfully.{" "}
            <span className="font-light text-brand-yellow italic">
              Plant seeds of hope.
            </span>
          </>
        }
        description="Every tithe, offering and gift helps advance God’s work through RCCG Living Seed Church, Ota — from weekly worship and teaching to outreach and missions."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#giving-details" variant="light" withArrow>
            Ways to Give
          </ButtonLink>
          <ButtonLink
            href="/contact/#plan-your-visit"
            variant="outline-light"
            withArrow
          >
            Plan Your Visit
          </ButtonLink>
        </div>
      </PageHero>

      {/* Why we give */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Why We Give"
            title={
              <>
                Generosity is an act of{" "}
                <span className="font-light text-brand-green italic">
                  worship.
                </span>
              </>
            }
            description="Giving is one of the ways we honour God and partner with what He is doing in our church family and beyond."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {givingCategories.map((category, index) => {
              const Icon = givingIcons[category.icon];
              const isWide = index === givingCategories.length - 1;
              return (
                <article
                  key={category.name}
                  className={`group relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1 ${
                    index === 0
                      ? "bg-brand-blue-deep text-white"
                      : "bg-white"
                  } ${isWide ? "sm:col-span-2 sm:flex sm:items-start sm:gap-6" : ""}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-16 -right-14 size-40 rounded-full transition-transform duration-500 group-hover:scale-125 ${
                      index === 0 ? "bg-white/[0.06]" : "bg-brand-green/[0.05]"
                    }`}
                  />
                  <span
                    className={`relative flex size-13 shrink-0 items-center justify-center rounded-2xl ${
                      index === 0
                        ? "bg-white/10 text-brand-yellow"
                        : "bg-brand-green/10 text-brand-green"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <div className="relative">
                    <h3
                      className={`font-display text-[1.6rem] leading-tight font-semibold ${
                        index === 0
                          ? "mt-6 text-white"
                          : isWide
                            ? "text-brand-blue-deep sm:mt-0"
                            : "mt-6 text-brand-blue-deep"
                      }`}
                    >
                      {category.name}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-7 ${
                        index === 0 ? "text-white/75" : "text-muted"
                      }`}
                    >
                      {category.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Scripture */}
          <figure className="relative mt-14 overflow-hidden rounded-[2rem] bg-brand-blue-deep px-7 py-10 text-white sm:px-12 lg:px-16 lg:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-brand-green/20 blur-3xl"
            />
            <Quote
              aria-hidden="true"
              className="relative size-9 text-brand-yellow"
            />
            <blockquote className="relative mt-5 max-w-4xl font-display text-[1.6rem] leading-snug font-medium tracking-[-0.012em] sm:text-[2rem] lg:text-[2.2rem]">
              “{givingScripture.text}”
            </blockquote>
            <figcaption className="relative mt-5 text-xs font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
              {givingScripture.reference}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ways to give */}
      <section id="giving-details" className="bg-brand-mist py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ways to Give"
            title={
              <>
                Give through{" "}
                <span className="font-light text-brand-green italic">
                  approved channels.
                </span>
              </>
            }
            description="Your giving goes directly to the church through the channels published below. Please give only through details you have verified with church leadership."
          />

          <div className="mt-11 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-10">
            <div id="giving-methods">
              <GivingDetails />
            </div>

            <aside className="space-y-4">
              <div className="rounded-[1.75rem] border border-brand-blue/10 bg-white p-6 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
                    <ShieldCheck aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-brand-blue-deep">
                    Give with confidence
                  </h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {givingNotes.map((note) => (
                    <li key={note.title}>
                      <p className="text-sm font-bold text-brand-blue-deep">
                        {note.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {note.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.75rem] border border-dashed border-brand-blue/20 bg-white/60 p-6">
                <p className="text-sm leading-7 text-muted">
                  <span className="font-bold text-brand-blue-deep">
                    A note on security:
                  </span>{" "}
                  we never collect card or bank details on this website, and we
                  will never ask you to send your card PIN, OTP or banking
                  password to anyone. If you are unsure about any giving
                  request, please{" "}
                  <a
                    href="/contact/"
                    className="font-bold text-brand-green underline decoration-brand-green/30 underline-offset-4 hover:decoration-brand-green"
                  >
                    contact the church
                  </a>{" "}
                  to confirm.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  MapPin,
  Play,
  Sparkles,
} from "lucide-react";
import { formatServiceTime, serviceDays } from "@/data/services";
import { siteConfig, youtube } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "Sermons",
  description:
    "Listen to messages from RCCG Living Seed Church, Ota (Seed Arena) and join our live services on YouTube. Watch the latest sermons and replays on our official channel.",
  path: "/sermons/",
  socialDescription:
    "Faith comes by hearing — watch the latest messages and live services from Seed Arena, Ota on YouTube.",
});

export default function SermonsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sermons"
        title={
          <>
            Faith comes by{" "}
            <span className="font-light text-brand-yellow italic">
              hearing.
            </span>
          </>
        }
        description="Catch up on the messages shared at Seed Arena and join our live services on YouTube. Whether you are near or far, you can worship and grow with us online."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink
            href={youtube.liveUrl}
            variant="light"
            icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
          >
            Watch Live on YouTube
          </ButtonLink>
          <ButtonLink href="#gatherings" variant="outline-light" withArrow>
            See Gathering Times
          </ButtonLink>
        </div>
      </PageHero>

      {/* Watch & listen */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-5 size-32 rounded-[1.75rem] bg-brand-green/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-7 -bottom-9 size-52 rounded-full bg-brand-yellow/25 blur-2xl animate-pulse-soft"
            />

            <figure className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-brand-blue-deep shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gallery/sharing-the-word.jpg"
                  alt="A minister speaking into a microphone during a Thanksgiving Service."
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  style={{ objectPosition: "42% 22%" }}
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-blue-ink/90 via-brand-blue-ink/15 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-brand-navy/80 px-3.5 py-2 text-[0.62rem] font-extrabold tracking-[0.16em] text-white uppercase backdrop-blur-md"
                >
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-yellow opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-brand-yellow" />
                  </span>
                  Live on YouTube
                </span>
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <span>
                    <span className="block text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-yellow uppercase">
                      Latest messages
                    </span>
                    <span className="mt-1.5 block font-display text-[1.6rem] leading-tight font-semibold text-white">
                      The Word, shared among us
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden size-14 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue-deep shadow-lg sm:flex"
                  >
                    <Play className="size-5 fill-current" />
                  </span>
                </span>
              </div>
            </figure>
          </div>

          <div>
            <p className="eyebrow">Watch &amp; Listen</p>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
              Every message is{" "}
              <span className="font-light text-brand-green italic">
                on YouTube.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              Our sermons, live streams and special services are shared on the
              official RCCG Living Seed Church, Ota YouTube channel. Visit the
              channel for the latest messages and replays from Seed Arena.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              There is no sermon archive hosted on this website. Tap through to
              YouTube to watch, listen and catch up on anything you missed.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink
                href={youtube.liveUrl}
                variant="primary"
                icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
              >
                Watch on YouTube
              </ButtonLink>
              <ButtonLink href="/contact/" variant="outline" withArrow>
                Ask a Question
              </ButtonLink>
            </div>

            <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-dashed border-brand-blue/20 bg-brand-mist px-4 py-3.5 text-sm leading-6 text-muted">
              <BookOpen
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand-blue"
              />
              Sermon notes, a series archive and transcripts will be added here
              once they are supplied by the church.
            </p>
          </div>
        </div>
      </section>

      {/* Gathering times */}
      <section id="gatherings" className="bg-brand-mist py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Gather With Us"
            title={
              <>
                Hear the Word{" "}
                <span className="font-light text-brand-green italic">
                  in person.
                </span>
              </>
            }
            description="The Word is shared at our weekly gatherings at Seed Arena. Everyone is welcome — come as you are."
          />

          <div className="mt-11 grid gap-6 sm:grid-cols-2">
            {serviceDays.map((group) => {
              const Icon = group.day === "Sunday" ? CalendarDays : Clock3;
              return (
                <article
                  key={group.day}
                  className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-green uppercase">
                        {group.eyebrow}
                      </p>
                      <h3 className="mt-2 font-display text-[1.9rem] leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep">
                        {group.day === "Sunday"
                          ? "Sunday at Seed Arena"
                          : "Midweek Bible Study"}
                      </h3>
                    </div>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                  </div>

                  <ul className="mt-6 flex-1 divide-y divide-line">
                    {group.services.map((service) => (
                      <li
                        key={service.id}
                        className="flex flex-col gap-1.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                      >
                        <span className="text-base font-extrabold tracking-[-0.01em] text-brand-blue-deep">
                          {service.name}
                        </span>
                        <span className="w-fit rounded-full bg-brand-green/10 px-3 py-1 text-xs font-extrabold whitespace-nowrap text-brand-green-dark">
                          {formatServiceTime(service)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="relative isolate mt-8 overflow-hidden rounded-[1.85rem] bg-brand-blue-deep p-7 text-white shadow-card sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="absolute -top-24 -right-16 size-72 rounded-full border border-white/10" />
              <div className="absolute -bottom-28 -left-16 size-72 rounded-full bg-brand-turquoise/15 blur-3xl" />
              <Sparkles className="absolute top-1/2 right-8 hidden size-28 -translate-y-1/2 text-white/[0.05] lg:block" />
            </div>

            <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-light">Plan Your First Visit</p>
                <h3 className="mt-4 max-w-2xl font-display text-[1.9rem] leading-tight font-semibold tracking-[-0.022em] sm:text-[2.3rem]">
                  We would love to{" "}
                  <span className="font-light text-brand-yellow italic">
                    welcome you.
                  </span>
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                  Find service times, directions and what to expect on your
                  first visit to Seed Arena, Ota.
                </p>
                <p className="mt-4 inline-flex items-start gap-2 text-sm text-white/70">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand-turquoise"
                  />
                  {siteConfig.shortName}, {siteConfig.location}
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
                  href={youtube.liveUrl}
                  variant="outline-light"
                  icon={
                    <YouTubeIcon aria-hidden="true" className="size-4" />
                  }
                >
                  Watch Live on YouTube
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

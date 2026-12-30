import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  CalendarDays,
  Clock3,
  Info,
  MapPin,
  Sparkles,
} from "lucide-react";
import { formatServiceTime, serviceDays } from "@/data/services";
import { siteConfig, socialLinks, youtube } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import {
  InstagramIcon,
  TelegramIcon,
  YouTubeIcon,
} from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "Events",
  description:
    "Find upcoming events, special services and weekly gatherings at RCCG Living Seed Church, Ota (Seed Arena). Confirmed event details will be published here as announced.",
  path: "/events/",
  socialDescription:
    "Gather with us at Seed Arena, Ota — upcoming events and weekly gatherings at RCCG Living Seed Church.",
});

const instagram = socialLinks.find((social) => social.icon === "instagram");
const telegram = socialLinks.find((social) => social.icon === "telegram");

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title={
          <>
            Gather. Grow.{" "}
            <span className="font-light text-brand-yellow italic">
              Celebrate.
            </span>
          </>
        }
        description="Special services, church-wide programmes and gatherings at Seed Arena will be shared here. While the calendar is being prepared, you are always welcome at our weekly gatherings."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/contact/#plan-your-visit" variant="light">
            Plan Your Visit
          </ButtonLink>
          <ButtonLink
            href={youtube.liveUrl}
            variant="outline-light"
            icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
          >
            Watch Live on YouTube
          </ButtonLink>
        </div>
      </PageHero>

      {/* Events calendar + honest coming-soon state */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <p className="eyebrow">Events Calendar</p>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
              Special events are{" "}
              <span className="font-light text-brand-green italic">
                on the way.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              Throughout the year our church family gathers for special
              services and programmes beyond the weekly rhythm. Confirmed event
              dates, themes, venues and times will be published on this page
              as soon as they are supplied by the church.
            </p>

            <div className="mt-7 flex gap-4 rounded-[1.5rem] border border-dashed border-brand-orange/40 bg-brand-orange/[0.07] p-5">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
              />
              <p className="text-sm leading-6 text-muted">
                <span className="block font-bold text-brand-blue-deep">
                  Event calendar coming soon
                </span>
                No special events have been confirmed for publication yet.
                Check back here, or follow our official channels below, for
                announcements.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {instagram ? (
                <ButtonLink
                  href={instagram.href}
                  variant="blue"
                  icon={<InstagramIcon aria-hidden="true" className="size-4" />}
                >
                  Follow on Instagram
                </ButtonLink>
              ) : null}
              {telegram ? (
                <ButtonLink
                  href={telegram.href}
                  variant="outline"
                  icon={<TelegramIcon aria-hidden="true" className="size-4" />}
                >
                  Updates on Telegram
                </ButtonLink>
              ) : null}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-6 -right-6 size-40 rounded-full bg-brand-yellow/25 blur-2xl animate-pulse-soft"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -left-6 size-44 rounded-full border border-brand-turquoise/25 animate-float-slow"
            />
            <figure className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-brand-mist shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gallery/thanksgiving-congregation.jpg"
                  alt="Seated congregation in colourful attire at a Thanksgiving Service."
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  style={{ objectPosition: "center 40%" }}
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
                <span className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                  From our church family
                </span>
                <span className="text-xs font-semibold text-muted">
                  Thanksgiving Service
                </span>
              </figcaption>
            </figure>

            <div className="absolute -right-4 -bottom-6 hidden rounded-2xl bg-brand-blue-deep px-5 py-4 text-white shadow-lift sm:block">
              <CalendarDays
                aria-hidden="true"
                className="size-5 text-brand-yellow"
              />
              <p className="mt-2 font-display text-lg leading-tight font-bold">
                Save the date
              </p>
              <p className="mt-1 text-xs text-white/70">
                New events coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly rhythm */}
      <section className="bg-brand-mist py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="While You Wait"
            title={
              <>
                Join us{" "}
                <span className="font-light text-brand-green italic">
                  every week.
                </span>
              </>
            }
            description="These weekly gatherings are confirmed and open to everyone. Special events will be added to the calendar as they are announced."
          />

          <div className="mt-11 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-6 sm:grid-cols-2">
              {serviceDays.map((group) => {
                const Icon = group.day === "Sunday" ? CalendarDays : Clock3;
                return (
                  <article
                    key={group.day}
                    className="flex flex-col rounded-[1.75rem] border border-brand-blue/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <p className="mt-5 text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-green uppercase">
                      {group.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep">
                      {group.day === "Sunday"
                        ? "Sunday at Seed Arena"
                        : "Midweek Bible Study"}
                    </h3>
                    <ul className="mt-5 divide-y divide-line">
                      {group.services.map((service) => (
                        <li
                          key={service.id}
                          className="flex flex-col gap-1.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                        >
                          <span className="text-sm font-bold text-brand-blue-deep">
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

            <aside className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-brand-blue-deep p-7 text-white shadow-card sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
              >
                <div className="absolute -top-20 -right-16 size-56 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-16 size-56 rounded-full bg-brand-turquoise/15 blur-3xl" />
                <Sparkles className="absolute right-6 bottom-24 size-28 text-white/[0.05]" />
              </div>

              <div>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-yellow text-brand-navy">
                  <Bell aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-[1.8rem] leading-tight font-semibold tracking-[-0.02em] text-white">
                  Never miss an announcement.
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                  Special events, live services and church updates are shared
                  on our official channels. Follow along to stay connected.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <ButtonLink
                  href={youtube.liveUrl}
                  variant="light"
                  icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
                >
                  Watch Live on YouTube
                </ButtonLink>
                {telegram ? (
                  <ButtonLink
                    href={telegram.href}
                    variant="outline-light"
                    icon={
                      <TelegramIcon aria-hidden="true" className="size-4" />
                    }
                  >
                    Join us on Telegram
                  </ButtonLink>
                ) : null}
              </div>
            </aside>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-brand-blue/10 bg-white px-5 py-4">
            <MapPin
              aria-hidden="true"
              className="size-4 shrink-0 text-brand-green"
            />
            <p className="text-sm leading-6 text-muted">
              Gatherings take place at {siteConfig.shortName},{" "}
              {siteConfig.location}.{" "}
              <Link
                href="/contact/#find-us"
                className="rounded font-bold text-brand-blue transition-colors hover:text-brand-green"
              >
                See the map
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

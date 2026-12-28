import {
  CalendarDays,
  Clock3,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { serviceDays, formatServiceTime } from "@/data/services";
import { siteConfig, youtube } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

const dayIcons: Record<string, LucideIcon> = {
  Sunday: CalendarDays,
  Wednesday: Clock3,
};

function SundayCard() {
  const sunday = serviceDays.find((group) => group.day === "Sunday");
  if (!sunday) return null;
  const Icon = dayIcons.Sunday;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-7 shadow-card sm:p-9">
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-16 size-56 rounded-full bg-brand-green/[0.07]"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{sunday.eyebrow}</p>
          <h3 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep sm:text-[2.35rem]">
            Sunday at Seed Arena
          </h3>
        </div>
        <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green sm:flex">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      </div>

      <ul className="relative mt-7 flex-1 divide-y divide-line">
        {sunday.services.map((service) => (
          <li
            key={service.id}
            className="grid grid-cols-1 items-center gap-2 py-5 first:pt-2 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-5"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-green/10 px-3.5 py-2 text-xs font-extrabold whitespace-nowrap text-brand-green-dark sm:text-[0.82rem]">
              <Clock3 aria-hidden="true" className="size-3.5" />
              {formatServiceTime(service)}
            </span>
            <span className="text-lg font-extrabold tracking-[-0.01em] text-brand-blue-deep sm:text-xl">
              {service.name}
            </span>
          </li>
        ))}
      </ul>

      <div className="relative mt-8 flex items-start gap-3 rounded-2xl bg-brand-mist px-4 py-3.5 text-sm leading-6 text-muted">
        <MapPin
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-brand-blue"
        />
        <p>
          Join us in person at {siteConfig.shortName}, {siteConfig.location}.
        </p>
      </div>
    </article>
  );
}

function WednesdayCard() {
  const wednesday = serviceDays.find((group) => group.day === "Wednesday");
  if (!wednesday) return null;

  return (
    <article className="relative isolate overflow-hidden rounded-[2rem] bg-brand-green-dark p-7 text-white shadow-card sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-14 -z-10 size-52 rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -bottom-20 -z-10 size-52 rounded-full bg-brand-green/60 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-6 -z-10 size-24 rounded-full border border-brand-yellow/30"
      />

      <p className="eyebrow text-brand-yellow">{wednesday.eyebrow}</p>

      {wednesday.services.map((service) => (
        <div key={service.id} className="mt-5">
          <p className="text-xs font-bold tracking-[0.16em] text-white/65 uppercase">
            From
          </p>
          <p className="mt-1 font-display text-5xl leading-none font-semibold tracking-[-0.02em] text-white sm:text-[3.4rem]">
            {service.startTime}
          </p>
          <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.01em] text-white">
            {service.name}
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-7 text-white/75">
            A midweek gathering for the Word, prayer and spiritual growth.
          </p>
        </div>
      ))}
    </article>
  );
}

function OnlineCard() {
  return (
    <article className="relative isolate overflow-hidden rounded-[2rem] bg-brand-blue p-7 text-white shadow-card sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-14 -z-10 size-48 rounded-full bg-brand-turquoise/15 blur-2xl"
      />
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-yellow">
          <YouTubeIcon aria-hidden="true" className="size-6" />
        </span>
        <div>
          <p className="text-xs font-extrabold tracking-[0.16em] text-brand-turquoise uppercase">
            Worship online
          </p>
          <h3 className="mt-2 font-display text-[1.7rem] leading-tight font-semibold text-white">
            Can&apos;t join us in person?
          </h3>
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-white/75">
        Join our church family on YouTube for our live services and stay
        connected wherever you are.
      </p>
      <ButtonLink
        href={youtube.liveUrl}
        variant="light"
        size="sm"
        withArrow
        icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
        className="mt-6"
      >
        Watch Live on YouTube
      </ButtonLink>
    </article>
  );
}

/**
 * Weekly service schedule used on the homepage. Times come from
 * `data/services.ts` so the same source feeds the hero, footer and contact page.
 */
export function ServiceOverview() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <SundayCard />
      <div className="grid gap-6">
        <WednesdayCard />
        <OnlineCard />
      </div>
    </div>
  );
}

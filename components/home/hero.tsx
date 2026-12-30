import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock3, MapPin, Sparkles } from "lucide-react";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/data/site";
import { getServiceSummary } from "@/data/services";
import { ButtonLink } from "@/components/ui/button-link";

const marqueeWords = [
  "Worship",
  "The Word",
  "Prayer",
  "Fellowship",
  "Community",
  "Purpose",
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-brand-navy text-white lg:min-h-[calc(100svh-4.5rem)]">
      {/* Blurred landing-page photograph supplied by the church */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={siteConfig.images.hero.src}
          alt=""
          fill
          preload
          sizes="100vw"
          className="hero-bg-image object-cover object-center"
        />
      </div>

      {/* Navy wash + ambient, animated brand shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(6,24,48,0.96)_0%,rgba(8,31,61,0.9)_42%,rgba(14,47,86,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_78%_22%,rgba(34,184,181,0.2),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_10%_88%,rgba(38,155,85,0.22),transparent_65%)]" />
        <div className="absolute -top-36 -left-28 size-[30rem] rounded-full bg-brand-blue/35 blur-3xl animate-pulse-soft" />
        <div className="absolute top-10 right-[7%] size-[28rem] rounded-full border border-white/[0.07] animate-float-slow" />
        <div className="absolute top-24 right-[12%] size-[20rem] rounded-full border border-brand-turquoise/20 animate-float-delayed" />
        <div className="absolute right-[22%] -bottom-28 size-[22rem] rounded-full bg-brand-turquoise/10 blur-3xl animate-pulse-soft" />
        <div className="absolute -right-24 bottom-6 size-[18rem] rounded-full border border-dashed border-brand-yellow/20 animate-spin-slower" />
        <div className="bg-grid-dots absolute inset-y-0 left-0 w-3/5 opacity-[0.07] [mask-image:linear-gradient(110deg,black,transparent_78%)]" />
      </div>

      <div className="container-page relative flex flex-1 flex-col justify-center py-12 sm:py-16 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 xl:gap-16">
          {/* Copy */}
          <div className="max-w-3xl">
            <p className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-xs font-bold tracking-[0.03em] text-white/90 backdrop-blur-md">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-yellow opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-yellow" />
              </span>
              {siteConfig.name} · {siteConfig.city}
            </p>

            <h1 className="hero-reveal hero-delay-1 mt-6 font-display text-[2.5rem] leading-[0.98] font-bold tracking-[-0.04em] sm:text-[3.5rem] md:text-6xl lg:text-[4.35rem] xl:text-[5rem]">
              <span className="block">Growing in faith.</span>
              <span className="block text-brand-yellow">Rooted in Christ.</span>
            </h1>

            <p className="hero-reveal hero-delay-2 mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
              Welcome to RCCG Living Seed Church, Ota, a place of worship,
              love, fellowship, and spiritual growth. We invite you to
              experience God’s presence and grow with a community committed to
              His Word.
            </p>

            <div className="hero-reveal hero-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact/#plan-your-visit" variant="primary">
                Plan Your Visit
              </ButtonLink>
              <ButtonLink href="/about/" variant="outline-light" withArrow>
                Discover Our Church
              </ButtonLink>
            </div>

            <div className="hero-reveal hero-delay-4 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-white/70">
              <span className="inline-flex items-center gap-2">
                <MapPin
                  aria-hidden="true"
                  className="size-4 text-brand-turquoise"
                />
                {siteConfig.location}
              </span>
              <span
                aria-hidden="true"
                className="hidden size-1 rounded-full bg-white/35 sm:block"
              />
              <span className="inline-flex items-center gap-2">
                <Sparkles
                  aria-hidden="true"
                  className="size-4 text-brand-yellow"
                />
                Everyone is welcome
              </span>
            </div>
          </div>

          {/* Weekly gathering cards */}
          <div className="hero-reveal hero-delay-2 relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.4rem] border border-white/10 animate-float-slow"
            />
            <div
              aria-hidden="true"
              className="absolute -top-6 -right-4 -z-10 size-24 rounded-full bg-brand-yellow/20 blur-2xl animate-pulse-soft"
            />

            <div className="rounded-[1.85rem] border border-white/15 bg-brand-navy/70 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-yellow uppercase">
                  Join us this week
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] font-extrabold tracking-wide text-white/85">
                  <span className="relative flex size-1.5" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-turquoise opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-brand-turquoise" />
                  </span>
                  Also on YouTube
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-green text-white">
                    <CalendarDays aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-white">Sundays</p>
                    <p className="mt-1 text-[0.82rem] leading-6 text-white/70">
                      {getServiceSummary("Sunday")}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-turquoise text-brand-navy">
                    <Clock3 aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-white">
                      Wednesdays
                    </p>
                    <p className="mt-1 text-[0.82rem] leading-6 text-white/70">
                      {getServiceSummary("Wednesday")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="text-xs font-semibold text-white/60">
                  All are welcome.
                </span>
                <a
                  href="/contact/#plan-your-visit"
                  className="inline-flex items-center gap-1.5 rounded text-xs font-extrabold text-brand-turquoise transition-colors hover:text-brand-yellow"
                >
                  Plan Your Visit
                </a>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/sermons/"
                className="group rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.12]"
              >
                <span className="flex items-center gap-2 text-[0.62rem] font-extrabold tracking-[0.16em] text-brand-turquoise uppercase">
                  <YouTubeIcon aria-hidden="true" className="size-3.5" />
                  Watch online
                </span>
                <span className="mt-2 block font-display text-base leading-tight font-bold text-white">
                  Sermons &amp; Live
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-white/60 transition-colors group-hover:text-brand-yellow">
                  Join us on YouTube
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </Link>
              <Link
                href="/events/"
                className="group rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.12]"
              >
                <span className="flex items-center gap-2 text-[0.62rem] font-extrabold tracking-[0.16em] text-brand-yellow uppercase">
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  Gather with us
                </span>
                <span className="mt-2 block font-display text-base leading-tight font-bold text-white">
                  Events &amp; Services
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-white/60 transition-colors group-hover:text-brand-yellow">
                  See what’s coming up
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling word ribbon */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-t border-white/10 bg-brand-navy/65 py-3 backdrop-blur-sm"
      >
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center gap-7 pr-7 text-[0.68rem] font-extrabold tracking-[0.22em] text-white/65 uppercase"
            >
              {[0, 1, 2].map((repeat) =>
                marqueeWords.map((word) => (
                  <span
                    key={`${group}-${repeat}-${word}`}
                    className="inline-flex items-center gap-7"
                  >
                    {word}
                    <span className="size-1.5 rounded-full bg-brand-yellow/80" />
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { MapPin } from "lucide-react";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { siteConfig, youtube } from "@/data/site";
import { getServiceSummary } from "@/data/services";
import { ButtonLink } from "@/components/ui/button-link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-blue-deep text-white">
      {/* Calm brand backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 -left-36 size-[34rem] rounded-full bg-brand-blue/60 blur-3xl" />
        <div className="absolute right-[38%] -bottom-52 size-[30rem] rounded-full bg-brand-turquoise/10 blur-3xl" />
        <div className="absolute top-16 right-10 size-[34rem] rounded-full border border-white/[0.07]" />
        <div className="absolute top-40 right-32 size-[24rem] rounded-full border border-brand-turquoise/15" />
        <div
          className="absolute inset-y-0 left-0 w-2/3 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1.2px, transparent 1.2px)",
            backgroundSize: "26px 26px",
            maskImage: "linear-gradient(110deg, black, transparent 75%)",
            WebkitMaskImage: "linear-gradient(110deg, black, transparent 75%)",
          }}
        />
      </div>

      <div className="container-page relative py-12 sm:py-16 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 xl:gap-20">
          {/* Copy */}
          <div className="max-w-2xl">
            <p className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold tracking-[0.03em] text-white/85 backdrop-blur-sm">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-yellow opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-yellow" />
              </span>
              {siteConfig.name} · {siteConfig.city}
            </p>

            <h1 className="hero-reveal hero-delay-1 mt-6 font-display text-[2.85rem] leading-[1.02] font-semibold tracking-[-0.032em] sm:text-6xl lg:text-[4.35rem] xl:text-[4.9rem]">
              Growing in faith.
              <span className="block font-light text-brand-yellow italic">
                Rooted in Christ.
              </span>
            </h1>

            <p className="hero-reveal hero-delay-2 mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
              Welcome to RCCG Living Seed Church, Ota, a place of worship,
              love, fellowship, and spiritual growth. We invite you to
              experience God’s presence and grow with a community committed to
              His Word.
            </p>

            <div className="hero-reveal hero-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href="/contact/#plan-your-visit"
                variant="primary"
                withArrow
              >
                Plan Your Visit
              </ButtonLink>
              <ButtonLink
                href="/about/"
                variant="outline-light"
                withArrow
              >
                Discover Our Church
              </ButtonLink>
            </div>

            <div className="hero-reveal hero-delay-4 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-white/65">
              <span className="inline-flex items-center gap-2">
                <MapPin
                  aria-hidden="true"
                  className="size-4 text-brand-turquoise"
                />
                {siteConfig.location}
              </span>
              <span className="hidden size-1 rounded-full bg-white/30 sm:block" />
              <span>Everyone is welcome</span>
            </div>
          </div>

          {/* Photograph with weekly service card */}
          <div className="hero-reveal hero-delay-2 relative mx-auto w-full max-w-[31rem] lg:max-w-[34rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[2.4rem] border border-white/10 sm:-inset-4"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-blue shadow-2xl shadow-black/35 ring-1 ring-white/10">
              <div className="relative aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]">
                <Image
                  src={siteConfig.images.hero.src}
                  alt={siteConfig.images.hero.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 42vw, (min-width: 640px) 31rem, 100vw)"
                  style={{ objectPosition: "center 34%" }}
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-blue-ink/90 via-brand-blue-ink/10 to-transparent"
                />
              </div>

              {/* Weekly services overlay */}
              <div className="absolute inset-x-3 bottom-3 rounded-[1.4rem] border border-white/15 bg-brand-blue-deep/85 p-4 shadow-xl backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[0.62rem] font-extrabold tracking-[0.18em] text-brand-yellow uppercase">
                    Join us this week
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] font-extrabold tracking-wide text-white/85">
                    <YouTubeIcon
                      aria-hidden="true"
                      className="size-3.5 text-brand-turquoise"
                    />
                    Also on YouTube
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-[0.8rem] leading-6 sm:text-[0.84rem]">
                  <p>
                    <span className="font-extrabold text-white">Sunday</span>
                    <span className="text-white/65">
                      {" "}
                      — {getServiceSummary("Sunday")}
                    </span>
                  </p>
                  <p>
                    <span className="font-extrabold text-white">
                      Wednesday
                    </span>
                    <span className="text-white/65">
                      {" "}
                      — {getServiceSummary("Wednesday")}
                    </span>
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <span className="text-xs font-semibold text-white/55">
                    All are welcome.
                  </span>
                  <a
                    href={youtube.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded text-xs font-extrabold text-brand-turquoise transition-colors hover:text-brand-yellow"
                  >
                    Watch Live on YouTube
                    <span className="sr-only">(opens in a new tab)</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

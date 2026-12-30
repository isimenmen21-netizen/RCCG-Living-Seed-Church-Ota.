import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

export function VisitCta() {
  return (
    <section className="bg-brand-mist py-20 lg:py-28">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-brand-blue/10 bg-brand-cream px-6 py-14 text-center sm:px-10 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -top-28 -left-20 size-80 rounded-full bg-brand-green/[0.08] blur-2xl" />
            <div className="absolute -right-24 -bottom-32 size-96 rounded-full bg-brand-yellow/20 blur-3xl" />
            <div className="absolute top-8 right-10 size-40 rounded-full border border-brand-turquoise/20" />
            <svg
              className="absolute bottom-0 left-0 h-44 w-44 text-brand-green/[0.07]"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M96 200V92"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M96 142C52 140 24 110 18 64C64 68 94 98 96 142Z"
                fill="currentColor"
              />
              <path
                d="M96 114C140 112 170 82 178 38C132 42 100 72 96 114Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <p className="eyebrow eyebrow-center">You belong here</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.025em] text-brand-blue-deep sm:text-5xl lg:text-[3.7rem]">
            There is a place{" "}
            <span className="font-light text-brand-green italic">
              for you here.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Whether you are visiting for the first time or looking for a place
            to grow in faith, we would love to welcome you to Living Seed
            Church.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact/#plan-your-visit" variant="primary">
              Plan Your Visit
            </ButtonLink>
            <ButtonLink href="/contact/" variant="outline" withArrow>
              Contact Us
            </ButtonLink>
          </div>

          <p className="mt-7 text-[0.68rem] font-extrabold tracking-[0.16em] text-muted uppercase">
            Sundays · Main Service 9:00 – 11:00 AM · Ota, Ogun State
          </p>

          {/* Verified church pin on Google Maps */}
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[1.85rem] border border-brand-blue/10 bg-white p-2 text-left shadow-card">
            <iframe
              title="Google Map showing the church pin for RCCG LSC Ota (RCCG Living Seed Church, Ota)"
              src={siteConfig.map.embedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] h-auto w-full rounded-[1.45rem] border-0 sm:aspect-[16/8]"
            />
            <div className="flex flex-col items-start justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
              <p className="inline-flex items-start gap-2 text-sm leading-6 font-semibold text-brand-blue-deep">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand-green"
                />
                Find us on Google Maps — {siteConfig.map.name}
              </p>
              <a
                href={siteConfig.map.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-blue px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-brand-blue-deep"
              >
                Open in Google Maps
                <span className="sr-only">(opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

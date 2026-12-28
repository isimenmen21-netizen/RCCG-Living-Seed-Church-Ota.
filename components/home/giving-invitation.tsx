import { HeartHandshake, Quote, Sprout } from "lucide-react";
import { givingScripture } from "@/data/giving";
import { ButtonLink } from "@/components/ui/button-link";

export function GivingInvitation() {
  return (
    <section className="bg-white pt-2 pb-20 lg:pt-4 lg:pb-28">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-brand-green-dark px-6 py-12 text-white shadow-soft sm:px-10 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -top-24 -right-20 size-[24rem] rounded-full border border-white/10" />
            <div className="absolute -right-4 -bottom-24 size-[19rem] rounded-full bg-brand-green/60 blur-2xl" />
            <div className="absolute top-10 right-24 size-36 rounded-full border border-brand-yellow/20" />
            <Sprout className="absolute -bottom-8 left-[-1.5rem] size-56 text-white/[0.055]" />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #ffffff 1.2px, transparent 1.2px)",
                backgroundSize: "24px 24px",
                maskImage: "linear-gradient(to left, black, transparent 55%)",
                WebkitMaskImage:
                  "linear-gradient(to left, black, transparent 55%)",
              }}
            />
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow text-brand-yellow">Giving & Generosity</p>
              <h2 className="mt-5 font-display text-[2.15rem] leading-[1.06] font-semibold tracking-[-0.022em] sm:text-[2.7rem] lg:text-[3.1rem]">
                Let your generosity{" "}
                <span className="block font-light text-brand-yellow italic">
                  plant seeds of hope.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
                Every gift — whether tithes, offerings or support for missions
                — helps advance God&apos;s work through RCCG Living Seed Church,
                Ota. Thank you for giving prayerfully and cheerfully.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href="/giving/" variant="light" withArrow>
                  Giving Information
                </ButtonLink>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-white/70">
                  <HeartHandshake
                    aria-hidden="true"
                    className="size-4 text-brand-yellow"
                  />
                  Give through approved church channels only.
                </span>
              </div>
            </div>

            <figure className="relative rounded-[1.75rem] border border-white/15 bg-white/[0.08] p-7 backdrop-blur-sm sm:p-8">
              <Quote
                aria-hidden="true"
                className="size-8 text-brand-yellow"
              />
              <blockquote className="mt-4 font-display text-[1.45rem] leading-snug font-medium text-white sm:text-[1.65rem]">
                “{givingScripture.text}”
              </blockquote>
              <figcaption className="mt-5 text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-yellow uppercase">
                {givingScripture.reference}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

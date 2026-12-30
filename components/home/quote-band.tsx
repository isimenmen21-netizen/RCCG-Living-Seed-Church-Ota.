import { Quote } from "lucide-react";

/**
 * Full-width quote band carrying the church's supplied welcome line:
 * “We are big enough to accommodate you and small enough to know you.”
 */
export function QuoteBand() {
  return (
    <section
      aria-label="A word from our church family"
      className="relative isolate overflow-hidden bg-brand-navy py-20 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(34,184,181,0.18),transparent_65%)]" />
        <div className="absolute -top-28 -left-24 size-[22rem] rounded-full border border-white/[0.07] animate-float-slow" />
        <div className="absolute -right-24 -bottom-32 size-[26rem] rounded-full border border-brand-yellow/15 animate-float-delayed" />
        <div className="absolute top-1/2 left-[8%] size-40 rounded-full bg-brand-green/20 blur-3xl animate-pulse-soft" />
        <div className="bg-grid-dots absolute inset-0 opacity-[0.06] [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="container-page relative">
        <figure className="mx-auto max-w-4xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] text-brand-yellow backdrop-blur-sm">
            <Quote aria-hidden="true" className="size-6" />
          </span>
          <blockquote className="mt-7 font-display text-[1.9rem] leading-[1.14] font-semibold tracking-[-0.03em] text-white sm:text-[2.6rem] lg:text-[3.4rem]">
            “We are{" "}
            <span className="text-brand-yellow">big enough</span> to accommodate
            you and{" "}
            <span className="text-brand-turquoise">small enough</span> to know
            you.”
          </blockquote>
          <figcaption className="mt-7 inline-flex items-center gap-2.5 text-[0.68rem] font-extrabold tracking-[0.2em] text-white/60 uppercase">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-brand-yellow/80"
            />
            RCCG Living Seed Church, Ota
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-brand-yellow/80"
            />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

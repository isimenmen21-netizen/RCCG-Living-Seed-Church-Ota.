import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
};

/**
 * Shared inner-page banner. Uses the deep blue brand colour with subtle,
 * non-photographic brand shapes so every page feels like one family.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-blue-deep text-white">
      {/* Decorative, non-essential brand shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 size-[31rem] rounded-full border border-white/10" />
        <div className="absolute -top-16 -right-10 size-[22rem] rounded-full border border-brand-turquoise/25" />
        <div className="absolute top-24 right-28 size-40 rounded-full bg-brand-green/20 blur-2xl" />
        <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-brand-turquoise/10 blur-3xl" />
        <svg
          className="absolute right-[-3rem] bottom-[-4rem] hidden h-[24rem] w-[24rem] text-white/[0.055] lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M200 380V150"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M200 250C120 244 64 186 52 100C136 108 194 166 200 250Z"
            fill="currentColor"
          />
          <path
            d="M200 200C276 196 332 140 346 56C264 62 204 118 200 200Z"
            fill="currentColor"
          />
          <path
            d="M200 142C140 112 112 58 118 0C180 30 208 84 200 142Z"
            fill="currentColor"
          />
        </svg>
        <div
          className="absolute inset-y-0 left-0 w-1/2 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(to right, black, transparent)",
            WebkitMaskImage: "linear-gradient(to right, black, transparent)",
          }}
        />
      </div>

      <div className="container-page relative py-14 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-white/55">
            <li>
              <Link
                href="/"
                className="rounded transition-colors hover:text-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-white/85">
              {eyebrow}
            </li>
          </ol>
        </nav>

        <div className="mt-9 max-w-4xl sm:mt-11">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.028em] sm:text-6xl lg:text-[4.25rem]">
            {title}
          </h1>
          <div className="mt-6 max-w-2xl text-base leading-8 text-white/74 sm:text-lg">
            {description}
          </div>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

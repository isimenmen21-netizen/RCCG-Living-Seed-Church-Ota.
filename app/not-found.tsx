import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-blue-deep px-6 py-24 text-center text-white sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full border border-brand-turquoise/15"
      />
      <div className="relative mx-auto max-w-2xl">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white/10 text-brand-yellow">
          <Compass aria-hidden="true" className="size-7" />
        </span>
        <p className="mt-7 text-xs font-extrabold tracking-[0.2em] text-brand-turquoise uppercase">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.025em] sm:text-6xl">
          This page could not be{" "}
          <span className="font-light text-brand-yellow italic">found.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">
          The page you are looking for may have moved or no longer exists.
          Let&apos;s get you back to the right place.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink
            href="/"
            variant="light"
            icon={<Home aria-hidden="true" className="size-4" />}
          >
            Back to Home
          </ButtonLink>
          <Link
            href="/contact/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-white hover:text-brand-blue-deep"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

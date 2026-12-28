import { Compass, Target } from "lucide-react";
import {
  missionStatements,
  visionStatements,
} from "@/data/about";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

type VisionMissionSectionProps = {
  /** Hide the "More About Our Church" button when already on the About page. */
  showCta?: boolean;
};

export function VisionMissionSection({
  showCta = true,
}: VisionMissionSectionProps) {
  return (
    <section
      id="vision-mission"
      className="relative isolate overflow-hidden bg-brand-blue-deep py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 -right-24 size-[30rem] rounded-full border border-white/[0.07]" />
        <div className="absolute top-10 right-10 size-[21rem] rounded-full border border-brand-turquoise/15" />
        <div className="absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-brand-green/10 blur-3xl" />
        <div className="absolute right-1/3 -bottom-24 size-72 rounded-full bg-brand-turquoise/10 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Vision & Mission"
          title={
            <>
              One vision. One mission.{" "}
              <span className="font-light text-brand-yellow italic">
                Every nation.
              </span>
            </>
          }
          description="The vision and mission of The Redeemed Christian Church of God guide everything we do at Seed Arena."
        />

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-2">
          {/* Vision */}
          <article className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-brand-green text-white">
                <Target aria-hidden="true" className="size-6" />
              </span>
              <div>
                <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
                  Our Vision
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:text-[1.8rem]">
                  Why we exist
                </h3>
              </div>
            </div>

            <ol className="mt-7 flex flex-1 flex-col gap-3.5">
              {visionStatements.map((statement, index) => (
                <li
                  key={statement}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.05] px-4 py-4 sm:px-5"
                >
                  <span className="font-display text-[1.7rem] leading-none font-semibold text-brand-yellow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.98rem] leading-7 font-semibold text-white/90">
                    {statement}
                  </p>
                </li>
              ))}
            </ol>
          </article>

          {/* Mission */}
          <article className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-brand-turquoise text-brand-blue-ink">
                <Compass aria-hidden="true" className="size-6" />
              </span>
              <div>
                <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
                  Our Mission
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:text-[1.8rem]">
                  How we pursue it
                </h3>
              </div>
            </div>

            <ol className="mt-7 flex flex-1 flex-col gap-3.5">
              {missionStatements.map((statement, index) => (
                <li
                  key={statement}
                  className="flex gap-4 rounded-2xl bg-white/[0.05] px-4 py-4 sm:px-5"
                >
                  <span className="font-display text-[1.7rem] leading-none font-semibold text-brand-turquoise">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.93rem] leading-7 text-white/80">
                    {statement}
                  </p>
                </li>
              ))}
            </ol>
          </article>
        </div>

        {showCta ? (
          <div className="mt-10 flex justify-center">
            <ButtonLink
              href="/about/#vision-mission"
              variant="outline-light"
              withArrow
            >
              More About Our Church
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}

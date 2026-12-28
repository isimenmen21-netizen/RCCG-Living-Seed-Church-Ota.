import {
  getMinistriesPreviewList,
  ministries,
} from "@/data/ministries";
import { MinistryGrid } from "@/components/ministries/ministry-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export function MinistriesPreview() {
  const items = getMinistriesPreviewList(3);

  return (
    <section className="bg-brand-mist py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Ministries"
            title={
              <>
                A place to belong.{" "}
                <span className="font-light text-brand-green italic">
                  A place to serve.
                </span>
              </>
            }
            description="Our church family is organised into ministries and units where members can grow, belong and serve. Confirmed details will appear here as they are supplied."
          />
          <ButtonLink
            href="/ministries/"
            variant="outline"
            withArrow
            className="shrink-0 self-start lg:self-auto"
          >
            Explore Our Ministries
          </ButtonLink>
        </div>

        <MinistryGrid items={items} className="mt-12" />

        {ministries.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-brand-blue/20 bg-white/70 px-5 py-4 text-sm leading-6 text-muted">
            The confirmed list of church ministries, departments and units will
            be published here once supplied by the church.
          </p>
        ) : null}
      </div>
    </section>
  );
}

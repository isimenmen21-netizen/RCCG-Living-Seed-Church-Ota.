import {
  getPastoratePreviewList,
  pastorateMembers,
} from "@/data/pastorate";
import { PastorateGrid } from "@/components/pastorate/pastorate-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export function PastoratePreview() {
  const members = getPastoratePreviewList(4);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Meet Our Pastorate"
            title={
              <>
                Servants who shepherd{" "}
                <span className="font-light text-brand-green italic">
                  with love.
                </span>
              </>
            }
            description="Meet the pastors and leaders who serve our church family with faithfulness, humility and a heart for God's people."
          />
          <ButtonLink
            href="/pastorate/"
            variant="outline"
            withArrow
            className="shrink-0 self-start lg:self-auto"
          >
            View All Pastorate
          </ButtonLink>
        </div>

        <PastorateGrid members={members} className="mt-12" />

        {pastorateMembers.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-brand-blue/20 bg-brand-mist/70 px-5 py-4 text-sm leading-6 text-muted">
            Pastorate names, official positions and photographs will be
            published here once they are confirmed by the church.
          </p>
        ) : null}
      </div>
    </section>
  );
}

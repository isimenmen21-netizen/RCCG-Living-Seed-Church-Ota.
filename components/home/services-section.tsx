import { ServiceOverview } from "@/components/services/service-overview";
import { SectionHeading } from "@/components/ui/section-heading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-brand-mist py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Come and worship{" "}
              <span className="font-light text-brand-green italic">
                with us.
              </span>
            </>
          }
          description="There is a place for you at Seed Arena. Join us in person in Ota, or worship with us online on YouTube."
        />

        <div className="mt-11 lg:mt-14">
          <ServiceOverview />
        </div>
      </div>
    </section>
  );
}

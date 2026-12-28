import Image from "next/image";
import type { Ministry } from "@/data/ministries";

type MinistryGridProps = {
  items: Ministry[];
  className?: string;
};

const cardAccents = [
  "bg-brand-green",
  "bg-brand-turquoise",
  "bg-brand-orange",
  "bg-brand-blue",
  "bg-brand-yellow",
  "bg-brand-purple",
];

export function MinistryGrid({ items, className = "" }: MinistryGridProps) {
  return (
    <div
      className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {items.map((ministry, index) => (
        <article
          key={ministry.id}
          className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-brand-mist">
            <Image
              src={ministry.image}
              alt={ministry.imageAlt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
            {ministry.isPlaceholder ? (
              <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[0.62rem] font-extrabold tracking-[0.15em] text-brand-blue uppercase shadow-sm">
                Image placeholder
              </span>
            ) : null}
          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div
              aria-hidden="true"
              className={`h-1 w-9 rounded-full ${cardAccents[index % cardAccents.length]}`}
            />
            <p className="mt-4 text-[0.65rem] font-extrabold tracking-[0.18em] text-muted uppercase">
              {ministry.isPlaceholder ? "Ministry placeholder" : "Ministry"}
            </p>
            <h3
              className={`mt-2 font-display text-[1.7rem] leading-tight font-semibold tracking-[-0.015em] ${
                ministry.isPlaceholder
                  ? "text-brand-blue/65"
                  : "text-brand-blue-deep"
              }`}
            >
              {ministry.name}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              {ministry.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

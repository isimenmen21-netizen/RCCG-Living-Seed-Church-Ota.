import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  Heart,
  History,
  Megaphone,
  Quote,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  beliefsIntroduction,
  beliefsNotice,
  churchValues,
  historyPlaceholder,
  type ValueIconName,
} from "@/data/about";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";
import { VisionMissionSection } from "@/components/home/vision-mission-section";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about RCCG Living Seed Church, Ota (Seed Arena) — our story, values, beliefs and the RCCG vision and mission that guide our church family in Ota, Ogun State.",
  path: "/about/",
  socialDescription:
    "A Christ-centred family in Ota, Ogun State — discover our vision, mission, values and beliefs.",
});

const valueIcons: Record<ValueIconName, LucideIcon> = {
  faith: Sparkles,
  love: Heart,
  holiness: ShieldCheck,
  service: Sprout,
  fellowship: Users,
  evangelism: Megaphone,
  growth: Sun,
};

const valueAccentClasses: Record<string, string> = {
  green: "bg-brand-green/10 text-brand-green",
  turquoise: "bg-brand-turquoise/15 text-[#0e8582]",
  blue: "bg-brand-blue/10 text-brand-blue",
  orange: "bg-brand-orange/15 text-[#b0610c]",
  purple: "bg-brand-purple/10 text-brand-purple",
  yellow: "bg-brand-yellow/25 text-[#7d6400]",
};

const familyMarks = [
  "Christ-centred worship",
  "Sound biblical teaching",
  "Genuine fellowship",
  "Evangelism & outreach",
  "Spiritual growth for every age",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Rooted in Christ.{" "}
            <span className="font-light text-brand-yellow italic">
              Growing in grace.
            </span>
          </>
        }
        description="We are RCCG Living Seed Church, Ota — Seed Arena — a family of believers gathering in Ogun State to worship God, grow in His Word and share His love with our community."
      />

      {/* Who we are */}
      <section className="overflow-hidden bg-white py-20 lg:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-20">
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 className="mt-5 font-display text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.7rem] lg:text-[3rem]">
              A planting of the Lord,{" "}
              <span className="font-light text-brand-green italic">
                a home for people.
              </span>
            </h2>
            <p className="mt-6 text-base leading-8 text-muted sm:text-[1.06rem]">
              RCCG Living Seed Church, Ota is a local church of The Redeemed
              Christian Church of God, worshipping at Seed Arena in Ota, Ogun
              State, Nigeria. We are a Christ-centred family learning to walk
              with God and with one another.
            </p>
            <p className="mt-4 text-base leading-8 text-muted sm:text-[1.06rem]">
              Whether you are exploring faith for the first time, looking for a
              church home or simply passing through Ota, there is a place for
              you here. We are committed to heartfelt worship, sound biblical
              teaching, genuine fellowship, evangelism and spiritual
              development — helping every person grow in grace and purpose.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {familyMarks.map((mark) => (
                <li
                  key={mark}
                  className="flex items-center gap-3 rounded-2xl bg-brand-mist px-4 py-3.5 text-sm font-bold text-brand-blue-deep"
                >
                  <Sprout
                    aria-hidden="true"
                    className="size-4.5 shrink-0 text-brand-green"
                  />
                  {mark}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-5 size-40 rounded-[2rem] bg-brand-yellow/25"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -left-8 size-56 rounded-full bg-brand-green/10 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-mist shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src={siteConfig.images.welcome.src}
                  alt={siteConfig.images.welcome.alt}
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  style={{ objectPosition: "center 32%" }}
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                <p className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                  Life at Seed Arena
                </p>
                <p className="text-xs font-semibold text-muted">
                  Worship · Word · Family
                </p>
              </div>
            </div>

            <figure className="relative z-10 mx-4 -mt-9 rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-lift sm:absolute sm:-bottom-10 sm:-left-6 sm:mx-0 sm:mt-0 sm:w-[17rem] sm:p-6">
              <Quote aria-hidden="true" className="size-6 text-brand-yellow" />
              <blockquote className="mt-3 font-display text-lg leading-snug font-medium text-brand-blue-deep">
                “Jesus Christ is the same yesterday and today and forever.”
              </blockquote>
              <figcaption className="mt-3.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                Hebrews 13:8
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <VisionMissionSection showCta={false} />

      {/* What we believe */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">What We Believe</p>
            <h2 className="mt-5 font-display text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.7rem]">
              Anchored in the{" "}
              <span className="font-light text-brand-green italic">
                Word of God.
              </span>
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Our faith is built on the Bible and on the person and work of
              Jesus Christ.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-brand-blue-deep px-5 py-4 text-white">
              <BookOpen
                aria-hidden="true"
                className="size-5 shrink-0 text-brand-yellow"
              />
              <p className="text-sm leading-6 font-semibold">
                “Your word is a lamp for my feet, a light on my path.”
                <span className="mt-1 block text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-turquoise uppercase">
                  Psalm 119:105
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-[2rem] border border-brand-blue/10 bg-brand-mist/70 p-7 sm:p-9">
              {beliefsIntroduction.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-8 text-ink not-first:mt-4 sm:text-[1.04rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex items-start gap-3.5 rounded-2xl border border-dashed border-brand-orange/40 bg-brand-orange/[0.07] px-5 py-4">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
              />
              <p className="text-sm leading-6 text-muted">{beliefsNotice}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-mist py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Our Values"
            title={
              <>
                The convictions that{" "}
                <span className="font-light text-brand-green italic">
                  shape our life together.
                </span>
              </>
            }
            description="These values guide how we worship, how we treat one another and how we serve our city."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {churchValues.map((value, index) => {
              const Icon = valueIcons[value.icon];
              const isWide = index === churchValues.length - 1;
              return (
                <article
                  key={value.name}
                  className={`group relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white p-7 shadow-card transition-transform duration-300 hover:-translate-y-1 ${
                    isWide ? "lg:col-span-2" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-14 size-40 rounded-full bg-brand-green/[0.05] transition-transform duration-500 group-hover:scale-125"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={`flex size-13 items-center justify-center rounded-2xl ${
                        valueAccentClasses[value.accent] ??
                        "bg-brand-green/10 text-brand-green"
                      }`}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <span className="font-display text-sm font-semibold text-brand-blue/30 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-6 font-display text-[1.55rem] leading-tight font-semibold text-brand-blue-deep">
                    {value.name}
                  </h3>
                  <p className="relative mt-3 text-sm leading-7 text-muted">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* History placeholder */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-brand-cream p-8 sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-brand-yellow/20 blur-2xl"
            />
            <div className="relative grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-blue-deep text-brand-yellow shadow-soft">
                <History aria-hidden="true" className="size-7" />
              </span>
              <div className="max-w-2xl">
                <p className="eyebrow">Our Story</p>
                <h2 className="mt-4 font-display text-[1.9rem] leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep sm:text-[2.3rem]">
                  {historyPlaceholder.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-muted">
                  {historyPlaceholder.body}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:flex-col">
                <ButtonLink href="/contact/" variant="blue" withArrow>
                  Get in Touch
                </ButtonLink>
                <ButtonLink href="/pastorate/" variant="outline" withArrow>
                  Meet the Pastorate
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

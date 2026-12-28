import Image from "next/image";
import { CheckCircle2, Quote } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

const welcomePoints = [
  "Christ-centred worship",
  "Biblical teaching for everyday life",
  "A caring, welcoming family",
  "Room to grow and serve",
];

export function WelcomeSection() {
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[0.96fr_1.04fr] lg:gap-20">
        {/* Photograph and scripture */}
        <div className="relative mx-auto w-full max-w-[34rem] pb-4 lg:mx-0 lg:pb-0">
          <div
            aria-hidden="true"
            className="absolute -top-5 -left-5 size-36 rounded-[2rem] bg-brand-green/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -bottom-10 size-56 rounded-full bg-brand-yellow/20 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-[2rem] bg-brand-mist shadow-soft">
            <div className="relative aspect-[4/3]">
              <Image
                src={siteConfig.images.welcome.src}
                alt={siteConfig.images.welcome.alt}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                style={{ objectPosition: "center 32%" }}
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4 sm:px-6">
              <p className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                Life at Seed Arena
              </p>
              <p className="text-xs font-semibold text-muted">
                Worship · Fellowship · Growth
              </p>
            </div>
          </div>

          <figure className="relative z-10 mx-4 -mt-9 rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-lift sm:absolute sm:-right-5 sm:bottom-14 sm:mx-0 sm:mt-0 sm:w-[16.5rem] sm:p-6 lg:-right-7">
            <Quote aria-hidden="true" className="size-6 text-brand-yellow" />
            <blockquote className="mt-3 font-display text-lg leading-snug font-medium text-brand-blue-deep">
              “Jesus Christ is the same yesterday and today and forever.”
            </blockquote>
            <figcaption className="mt-3.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
              Hebrews 13:8
            </figcaption>
          </figure>
        </div>

        {/* Copy */}
        <div className="max-w-xl lg:max-w-none">
          <p className="eyebrow">Welcome home</p>
          <h2 className="mt-5 font-display text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.7rem] lg:text-[3rem]">
            A church where faith takes root and{" "}
            <span className="font-light text-brand-green italic">
              lives flourish.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-muted sm:text-[1.06rem]">
            At RCCG Living Seed Church, Ota — Seed Arena — we are a
            Christ-centred family learning to walk with God and with one
            another. Whether you are new to faith or have walked with Christ
            for years, you will find a warm welcome here.
          </p>
          <p className="mt-4 text-base leading-8 text-muted sm:text-[1.06rem]">
            We are committed to heartfelt worship, sound biblical teaching,
            genuine fellowship, evangelism and spiritual development — helping
            every person grow in grace and purpose.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {welcomePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-6 font-bold text-brand-blue-deep"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-brand-green"
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <ButtonLink href="/about/" variant="blue" withArrow>
              Discover Our Story
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

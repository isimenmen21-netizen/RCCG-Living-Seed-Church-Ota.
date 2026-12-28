import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  headingId?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
  headingId,
}: SectionHeadingProps) {
  const centered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <p
          className={`eyebrow ${centered ? "eyebrow-center" : ""} ${
            isDark ? "eyebrow-light" : ""
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={headingId}
        className={`font-display text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.022em] sm:text-[2.65rem] lg:text-[3rem] ${
          eyebrow ? "mt-5" : ""
        } ${isDark ? "text-white" : "text-brand-blue-deep"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-8 sm:text-[1.06rem] ${
            centered ? "mx-auto max-w-2xl" : ""
          } ${isDark ? "text-white/72" : "text-muted"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

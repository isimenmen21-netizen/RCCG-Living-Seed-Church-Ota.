import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type ButtonVariant =
  | "primary"
  | "blue"
  | "light"
  | "outline"
  | "outline-light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "md" | "sm";
  className?: string;
  withArrow?: boolean;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  ariaLabel?: string;
  /** Marks the link as the current page for navigation highlighting. */
  currentPage?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  withArrow = false,
  icon,
  onClick,
  ariaLabel,
  currentPage = false,
}: ButtonLinkProps) {
  const classes = [
    "btn",
    `btn-${variant}`,
    size === "sm" ? "btn-sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const isExternal = /^(https?:|mailto:|tel:)/i.test(href);

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {withArrow &&
        (isExternal ? (
          <ArrowUpRight aria-hidden="true" className="size-4" />
        ) : (
          <ArrowRight aria-hidden="true" className="size-4" />
        ))}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-current={currentPage ? "page" : undefined}
    >
      {content}
    </Link>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navItems, youtube } from "@/data/site";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "@/components/ui/logo";
import { SocialIconLinks } from "@/components/ui/social-icons";

function normalizePath(path: string | null): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const currentPath = normalizePath(pathname);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleViewportChange);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50">
      {/*
        The blurred bar and the mobile menu are siblings: `backdrop-filter`
        creates a containing block for fixed-position children, so the menu
        panel must live outside it to overlay the page correctly.
      */}
      <div className="relative z-10 border-b border-brand-blue/10 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90">
        <div className="container-page flex h-20 items-center justify-between gap-3">
          <Logo eager />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? currentPath === "/"
                    : currentPath === item.href.replace(/\/+$/, "");

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-flex items-center rounded-full px-3.5 py-2 text-[0.84rem] font-bold transition-colors duration-200 ${
                        isActive
                          ? "bg-brand-green/10 text-brand-green"
                          : "text-brand-blue-deep hover:bg-brand-mist hover:text-brand-blue"
                      }`}
                    >
                      {item.label}
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand-green"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden xl:block">
            <ButtonLink
              href="/contact/#plan-your-visit"
              variant="primary"
              size="sm"
              withArrow
            >
              Plan Your Visit
            </ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-brand-blue/15 text-brand-blue-deep transition-colors hover:bg-brand-mist xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-brand-blue/10 bg-white xl:hidden"
        >
          <nav
            aria-label="Mobile"
            className="container-page flex min-h-full flex-col py-5"
          >
            <ul className="divide-y divide-line">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? currentPath === "/"
                    : currentPath === item.href.replace(/\/+$/, "");

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between py-4 text-lg font-bold transition-colors ${
                        isActive
                          ? "text-brand-green"
                          : "text-brand-blue-deep hover:text-brand-green"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] uppercase">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-brand-green"
                          />
                          You are here
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-col gap-3">
              <ButtonLink
                href="/contact/#plan-your-visit"
                variant="primary"
                withArrow
                onClick={closeMenu}
              >
                Plan Your Visit
              </ButtonLink>
              <ButtonLink
                href={youtube.liveUrl}
                variant="outline"
                icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
                onClick={closeMenu}
              >
                Watch Live on YouTube
              </ButtonLink>
            </div>

            <div className="mt-8 border-t border-line pt-6 pb-2">
              <p className="text-xs font-extrabold tracking-[0.18em] text-muted uppercase">
                Follow along
              </p>
              <SocialIconLinks tone="light" className="mt-3" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

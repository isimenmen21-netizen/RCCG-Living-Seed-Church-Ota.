"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Home,
  Images,
  Info,
  LayoutGrid,
  Menu,
  MonitorPlay,
  UsersRound,
  X,
} from "lucide-react";
import { navItems, youtube, type NavItem } from "@/data/site";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "@/components/ui/logo";
import { SocialIconLinks } from "@/components/ui/social-icons";

function normalizePath(path: string | null): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "");
}

function matchesPath(currentPath: string, href: string): boolean {
  return currentPath === normalizePath(href);
}

const submenuIcons: Record<string, typeof Home> = {
  "/about/": Info,
  "/pastorate/": UsersRound,
  "/ministries/": LayoutGrid,
  "/departments/": Building2,
  "/house-fellowship/": Home,
  "/events/": CalendarDays,
  "/sermons/": MonitorPlay,
  "/gallery/": Images,
};
const submenuBlurbs: Record<string, string> = {
  "/about/": "Who we are and what we believe",
  "/pastorate/": "Servants who shepherd with love",
  "/ministries/": "Explore every ministry and unit",
  "/departments/": "The teams that serve our church",
  "/house-fellowship/": "Faith closer to home",
  "/events/": "Upcoming gatherings and services",
  "/sermons/": "Watch and listen on YouTube",
  "/gallery/": "Moments of faith, joy and family",
};

function submenuId(label: string): string {
  return `nav-submenu-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const currentPath = normalizePath(pathname);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", handleViewportChange);
    };
  }, [mobileOpen]);

  const handleHeaderKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      closeAll();
    }
  };

  const renderDesktopItem = (item: NavItem) => {
    const hasChildren = Boolean(item.children?.length);
    const isExactActive = matchesPath(currentPath, item.href);
    const isSectionActive =
      isExactActive ||
      Boolean(
        item.children?.some((child) => matchesPath(currentPath, child.href)),
      );
    const isDropdownOpen = openDropdown === item.label;
    const highlighted = isSectionActive || isDropdownOpen;

    if (!hasChildren) {
      return (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={isSectionActive ? "page" : undefined}
            onClick={closeAll}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.82rem] font-bold tracking-[0.005em] transition-all duration-200 ${
              isSectionActive
                ? "bg-white/15 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
            {isSectionActive ? (
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brand-yellow"
              />
            ) : null}
          </Link>
        </li>
      );
    }

    return (
      <li
        key={item.href}
        className="group relative"
        onMouseEnter={() => setOpenDropdown(item.label)}
        onMouseLeave={() =>
          setOpenDropdown((current) =>
            current === item.label ? null : current,
          )
        }
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setOpenDropdown((current) =>
              current === item.label ? null : current,
            );
          }
        }}
      >
        <div
          className={`flex items-center rounded-full transition-all duration-200 ${
            highlighted
              ? "bg-white/15 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
              : "text-white/80 group-hover:bg-white/10 group-hover:text-white"
          }`}
        >
          <Link
            href={item.href}
            aria-current={isSectionActive ? "page" : undefined}
            onClick={closeAll}
            className="inline-flex items-center gap-1.5 py-2 pr-1 pl-3 text-[0.82rem] font-bold tracking-[0.005em]"
          >
            {item.label}
            {isSectionActive ? (
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brand-yellow"
              />
            ) : null}
          </Link>
          <button
            type="button"
            aria-label={`${isDropdownOpen ? "Close" : "Open"} ${item.label} submenu`}
            aria-expanded={isDropdownOpen}
            aria-controls={submenuId(item.label)}
            onClick={() =>
              setOpenDropdown((current) =>
                current === item.label ? null : item.label,
              )
            }
            className="inline-flex items-center justify-center rounded-full py-2 pr-2.5 pl-1"
          >
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 transition-transform duration-200 ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {isDropdownOpen ? (
          <div className="absolute top-full left-0 z-50 w-80 pt-3">
            <ul
              id={submenuId(item.label)}
              className="animate-dropdown overflow-hidden rounded-2xl border border-white/10 bg-brand-navy p-2 shadow-2xl shadow-black/45 ring-1 ring-black/20"
            >
              {item.children?.map((child) => {
                const Icon = submenuIcons[child.href] ?? LayoutGrid;
                const isChildActive = matchesPath(currentPath, child.href);
                return (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={closeAll}
                      className={`group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 ${
                        isChildActive
                          ? "bg-white/12 text-white"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isChildActive
                            ? "bg-brand-yellow text-brand-navy"
                            : "bg-white/10 text-brand-turquoise group-hover/item:bg-brand-turquoise group-hover/item:text-brand-navy"
                        }`}
                      >
                        <Icon aria-hidden="true" className="size-4.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold">
                          {child.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-white/55">
                          {submenuBlurbs[child.href] ?? ""}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </li>
    );
  };

  const renderMobileItem = (item: NavItem) => {
    const isSectionActive =
      matchesPath(currentPath, item.href) ||
      Boolean(
        item.children?.some((child) => matchesPath(currentPath, child.href)),
      );

    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={closeAll}
          aria-current={isSectionActive ? "page" : undefined}
          className={`flex items-center justify-between rounded-xl px-3 py-3 font-display text-lg font-semibold transition-colors ${
            isSectionActive
              ? "bg-white/10 text-white"
              : "text-white/85 hover:bg-white/5 hover:text-white"
          }`}
        >
          <span>{item.label}</span>
          {isSectionActive ? (
            <span className="flex items-center gap-2 text-[0.64rem] font-extrabold tracking-[0.16em] text-brand-yellow uppercase">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brand-yellow"
              />
              You are here
            </span>
          ) : null}
        </Link>

        {item.children?.length ? (
          <ul className="mt-1 mb-2 ml-5 space-y-1 border-l border-white/15 pl-3">
            {item.children.map((child) => {
              const isChildActive = matchesPath(currentPath, child.href);
              return (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={closeAll}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                      isChildActive
                        ? "bg-white/10 text-brand-yellow"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{child.label}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-white/35"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : null}
      </li>
    );
  };

  return (
    <header
      className="sticky top-0 z-50 text-white"
      onKeyDown={handleHeaderKeyDown}
    >
      {/*
        The blurred bar and the mobile menu are siblings: `backdrop-filter`
        creates a containing block for fixed-position children, so the menu
        panel must live outside it to overlay the page correctly.
      */}
      <div className="relative z-10 border-b border-white/10 bg-brand-navy shadow-[0_16px_40px_-22px_rgba(0,0,0,0.7)] backdrop-blur-xl supports-[backdrop-filter]:bg-brand-navy/95">
        <div className="header-container flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]">
          <Logo eager />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1.5 xl:flex"
          >
            <ul className="flex items-center gap-0.5">
              {navItems.map(renderDesktopItem)}
            </ul>
            <span
              aria-hidden="true"
              className="mx-1.5 h-6 w-px shrink-0 bg-white/15"
            />
            <div className="flex items-center gap-2">
              <ButtonLink
                href="/giving/"
                variant="outline-light"
                size="sm"
                currentPage={currentPath === "/giving"}
                onClick={closeAll}
              >
                Giving
              </ButtonLink>
              <ButtonLink
                href="/contact/#plan-your-visit"
                variant="primary"
                size="sm"
                onClick={closeAll}
              >
                Plan Your Visit
              </ButtonLink>
            </div>
          </nav>

          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/15 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-brand-green/80 via-brand-turquoise/70 to-brand-yellow/60"
        />
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="animate-menu-in fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-brand-navy sm:top-[4.5rem] xl:hidden"
        >
          <nav
            aria-label="Mobile"
            className="header-container flex min-h-full flex-col py-5"
          >
            <ul className="divide-y divide-white/10">
              {navItems.map(renderMobileItem)}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <ButtonLink
                href="/giving/"
                variant="outline-light"
                currentPage={currentPath === "/giving"}
                onClick={closeAll}
              >
                Giving
              </ButtonLink>
              <ButtonLink
                href="/contact/#plan-your-visit"
                variant="primary"
                onClick={closeAll}
              >
                Plan Your Visit
              </ButtonLink>
            </div>
            <ButtonLink
              href={youtube.liveUrl}
              variant="outline-light"
              icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
              onClick={closeAll}
              className="mt-3 w-full"
            >
              Watch Live on YouTube
            </ButtonLink>

            <div className="mt-8 border-t border-white/10 pt-6 pb-2">
              <p className="text-xs font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
                Follow along
              </p>
              <SocialIconLinks tone="dark" className="mt-3" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

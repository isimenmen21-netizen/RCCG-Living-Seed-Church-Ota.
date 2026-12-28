import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import {
  getFormattedAddress,
  navItems,
  siteConfig,
  youtube,
} from "@/data/site";
import { getServiceSummary } from "@/data/services";
import { Logo } from "@/components/ui/logo";
import { SocialIconLinks } from "@/components/ui/social-icons";

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-brand-blue-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-36 size-96 rounded-full border border-brand-turquoise/10"
      />

      <div className="container-page relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.35fr_0.8fr_1.05fr_1fr] lg:gap-10 lg:py-20">
          {/* Brand */}
          <div>
            <Logo tone="inverse" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              A Christ-centred family in Ota, gathered to worship God, grow in
              His Word and share His love. Everyone has a place at Seed Arena.
            </p>
            <p className="mt-4 text-xs font-bold tracking-[0.16em] text-brand-turquoise uppercase">
              {siteConfig.identity} · {siteConfig.city}
            </p>
            <SocialIconLinks tone="dark" className="mt-6" />
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Explore
            </h2>
            <ul className="mt-5 space-y-3.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex text-sm font-medium text-white/70 transition-colors hover:text-brand-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Visit Us
            </h2>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4.5 shrink-0 text-brand-turquoise"
                />
                <div>
                  <p className="font-semibold text-white">Church Address</p>
                  <p className="mt-1 leading-6 text-white/70">
                    {getFormattedAddress()}
                  </p>
                  {!contact.streetAddress ? (
                    <p className="mt-1 text-xs leading-5 text-white/50">
                      Full street address to be confirmed.
                    </p>
                  ) : null}
                </div>
              </li>
              <li className="flex gap-3">
                <Clock3
                  aria-hidden="true"
                  className="mt-0.5 size-4.5 shrink-0 text-brand-yellow"
                />
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-white">Sundays</p>
                    <p className="mt-1 leading-6 text-white/70">
                      {getServiceSummary("Sunday")}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Wednesdays</p>
                    <p className="mt-1 leading-6 text-white/70">
                      {getServiceSummary("Wednesday")}
                    </p>
                  </div>
                  <Link
                    href={youtube.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded text-sm font-bold text-brand-turquoise transition-colors hover:text-brand-yellow"
                  >
                    <YouTubeIcon aria-hidden="true" className="size-4" />
                    Watch Live on YouTube
                    <span className="sr-only">(opens in a new tab)</span>
                  </Link>
                </div>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Connect
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 size-4.5 shrink-0 text-brand-turquoise"
                />
                {contact.phone ? (
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="leading-6 text-white/70 transition-colors hover:text-white"
                  >
                    {contact.phone}
                  </a>
                ) : (
                  <p className="leading-6 text-white/60">
                    Official phone number coming soon.
                  </p>
                )}
              </li>
              <li className="flex gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4.5 shrink-0 text-brand-turquoise"
                />
                {contact.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all leading-6 text-white/70 transition-colors hover:text-white"
                  >
                    {contact.email}
                  </a>
                ) : (
                  <p className="leading-6 text-white/60">
                    Official email address coming soon.
                  </p>
                )}
              </li>
            </ul>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-yellow uppercase">
                Support the work
              </p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Give cheerfully through the church&apos;s approved channels.
              </p>
              <Link
                href="/giving/"
                className="mt-3 inline-flex items-center gap-1.5 rounded text-sm font-bold text-white underline decoration-brand-turquoise decoration-2 underline-offset-4 transition-colors hover:text-brand-yellow"
              >
                Giving Information
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}, Ota. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{siteConfig.identity}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{siteConfig.instagramHandle}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>Hebrews 13:8</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

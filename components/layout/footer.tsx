import Link from "next/link";
import { Clock3, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { YouTubeIcon } from "@/components/ui/brand-icons";
import {
  footerNavItems,
  getFormattedAddress,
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
    <footer className="relative overflow-hidden bg-brand-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-36 size-96 rounded-full border border-brand-turquoise/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 size-72 rounded-full bg-brand-green/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand-green/70 via-brand-turquoise/60 to-brand-yellow/50"
      />

      <div className="container-page relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.3fr_0.9fr_1.1fr_1fr] lg:gap-9 lg:py-20">
          {/* Brand */}
          <div>
            <Logo tone="inverse" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              A Christ-centred family in Ota, gathered to worship God, grow in
              His Word and share His love. Everyone has a place at Seed Arena.
            </p>
            <p className="mt-5 max-w-sm border-l-2 border-brand-yellow/80 pl-3.5 font-display text-[0.98rem] leading-6 font-medium text-white/90">
              “We are big enough to accommodate you and small enough to know
              you.”
            </p>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-brand-turquoise uppercase">
              {siteConfig.identity} · {siteConfig.city}
            </p>
            <SocialIconLinks tone="dark" className="mt-5" />
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Explore
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded text-sm font-medium text-white/70 transition-colors hover:text-brand-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h2 className="font-display text-xl font-bold text-white">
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
                  <a
                    href={siteConfig.map.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 rounded text-xs font-bold text-brand-yellow transition-colors hover:text-white"
                  >
                    View on Google Maps
                    <span className="sr-only">(opens in a new tab)</span>
                    <ExternalLink aria-hidden="true" className="size-3.5" />
                  </a>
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
            <h2 className="font-display text-xl font-bold text-white">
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
                    className="rounded leading-6 text-white/70 transition-colors hover:text-white"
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
                    className="rounded leading-6 break-all text-white/70 transition-colors hover:text-white"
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
                className="mt-3 inline-flex items-center gap-1.5 rounded text-sm font-bold text-white transition-colors hover:text-brand-yellow"
              >
                Giving Information
                <span aria-hidden="true">→</span>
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

import type { Metadata } from "next";
import {
  CalendarDays,
  Clock3,
  ExternalLink,
  HandHeart,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  Users,
} from "lucide-react";
import {
  getFormattedAddress,
  getWhatsAppUrl,
  siteConfig,
  socialLinks,
  youtube,
} from "@/data/site";
import { formatServiceTime, serviceDays } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/contact-form";
import {
  InstagramIcon,
  YouTubeIcon,
} from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact RCCG Living Seed Church, Ota (Seed Arena) in Ota, Ogun State, Nigeria. Find our location, connect on social media, send an enquiry and plan your first visit.",
  path: "/contact/",
  socialDescription:
    "We would love to hear from you. Find us in Ota, Ogun State, send a message or plan your visit to Seed Arena.",
});

const visitExpectations = [
  {
    title: "A warm welcome",
    body: "Come as you are — you will be greeted by people glad you came.",
    icon: HandHeart,
  },
  {
    title: "Christ-centred worship",
    body: "Join us as we lift our hearts to God in praise and prayer together.",
    icon: Users,
  },
  {
    title: "Practical Bible teaching",
    body: "Listen to the Word of God taught clearly and applied to everyday life.",
    icon: CalendarDays,
  },
  {
    title: "Fellowship and prayer",
    body: "Stay a little after service — we would love to meet you and pray with you.",
    icon: MessagesSquare,
  },
];

export default function ContactPage() {
  const { contact } = siteConfig;
  const whatsappUrl = getWhatsAppUrl();
  const formattedAddress = getFormattedAddress();
  const instagram = socialLinks.find((social) => social.icon === "instagram");

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            We would love to{" "}
            <span className="font-light text-brand-yellow italic">
              hear from you.
            </span>
          </>
        }
        description="Have a question, a prayer request or want to plan your first visit? Reach out to RCCG Living Seed Church, Ota — our team will be glad to help."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#contact-form" variant="light" withArrow>
            Send a Message
          </ButtonLink>
          <ButtonLink href="#plan-your-visit" variant="outline-light">
            Plan Your Visit
          </ButtonLink>
        </div>
      </PageHero>

      {/* Contact details + form */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-14">
            <div>
              <p className="eyebrow">Get in Touch</p>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
                We are here{" "}
                <span className="font-light text-brand-green italic">
                  for you.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                Whether you are new to the area, looking for a church home or
                simply need someone to pray with you, please reach out. You are
                always welcome at Seed Arena.
              </p>

              <ul className="mt-8 space-y-4">
                {/* Address */}
                <li className="flex gap-4 rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-card">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                      Visit Us
                    </p>
                    <p className="mt-1.5 text-base font-bold text-brand-blue-deep">
                      {formattedAddress}
                    </p>
                    {!contact.streetAddress ? (
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        The full street address will be published here once it
                        is confirmed by the church.
                      </p>
                    ) : null}
                  </div>
                </li>

                {/* Phone */}
                <li className="flex gap-4 rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-card">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                    <Phone aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                      Call Us
                    </p>
                    {contact.phone ? (
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="mt-1.5 inline-block rounded text-base font-bold break-all text-brand-blue-deep transition-colors hover:text-brand-green"
                      >
                        {contact.phone}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        <span className="block text-base font-bold text-brand-blue-deep">
                          Official phone number coming soon
                        </span>
                        We will publish the church’s confirmed phone line here
                        as soon as it is supplied.
                      </p>
                    )}
                  </div>
                </li>

                {/* Email */}
                <li className="flex gap-4 rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-card">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow/25 text-[#7d6400]">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                      Email Us
                    </p>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1.5 inline-block rounded text-base font-bold break-all text-brand-blue-deep transition-colors hover:text-brand-green"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        <span className="block text-base font-bold text-brand-blue-deep">
                          Official email address coming soon
                        </span>
                        A confirmed church email address will be listed here
                        once it is available.
                      </p>
                    )}
                  </div>
                </li>

                {/* WhatsApp */}
                <li className="flex gap-4 rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-card">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-turquoise/15 text-[#0e8582]">
                    <MessageCircle aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                      WhatsApp
                    </p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 rounded text-base font-bold text-brand-blue-deep transition-colors hover:text-brand-green"
                      >
                        Chat with us on WhatsApp
                        <span className="sr-only">(opens in a new tab)</span>
                        <ExternalLink
                          aria-hidden="true"
                          className="size-4"
                        />
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        <span className="block text-base font-bold text-brand-blue-deep">
                          WhatsApp line coming soon
                        </span>
                        An official WhatsApp contact will be added here once
                        confirmed.
                      </p>
                    )}
                  </div>
                </li>
              </ul>

              {/* Social */}
              <div className="mt-8 rounded-[1.5rem] bg-brand-blue-deep p-6 text-white">
                <p className="text-xs font-extrabold tracking-[0.16em] text-brand-turquoise uppercase">
                  Follow & Connect
                </p>
                <p className="mt-2 text-sm leading-7 text-white/75">
                  Join our community online for updates, highlights and
                  encouragement from the Word.
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10"
                      >
                        <span>
                          {social.label}
                          {social.handle ? (
                            <span className="block text-xs font-medium text-white/60">
                              {social.handle}
                            </span>
                          ) : null}
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                        <ExternalLink
                          aria-hidden="true"
                          className="size-4 shrink-0 text-brand-turquoise"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="contact-form">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="find-us" className="scroll-mt-24 bg-brand-mist py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow">Find Us</p>
              <h2 className="mt-5 font-display text-[2rem] leading-[1.1] font-semibold tracking-[-0.022em] text-brand-blue-deep sm:text-[2.4rem]">
                We gather in{" "}
                <span className="font-light text-brand-green italic">
                  Ota, Ogun State.
                </span>
              </h2>
              <p className="mt-4 text-base leading-8 text-muted">
                Use the map to find the church pin for{" "}
                <span className="font-semibold text-brand-blue-deep">
                  {siteConfig.map.name}
                </span>
                . For turn-by-turn directions from where you are, open the pin
                in Google Maps.
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                {formattedAddress}
                {!contact.streetAddress
                  ? " — the full street address will be published here once confirmed."
                  : null}
              </p>
              <ButtonLink
                href={siteConfig.map.shareUrl}
                variant="blue"
                withArrow
                className="mt-6"
              >
                Open in Google Maps
              </ButtonLink>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-2 shadow-card">
              <iframe
                title="Google Map showing the church pin for RCCG LSC Ota (RCCG Living Seed Church, Ota)"
                src={siteConfig.map.embedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] h-auto w-full rounded-[1.6rem] border-0 sm:aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Plan your visit */}
      <section
        id="plan-your-visit"
        className="relative isolate scroll-mt-24 overflow-hidden bg-brand-blue-deep py-20 text-white lg:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 -right-24 size-[30rem] rounded-full border border-white/[0.07]" />
          <div className="absolute top-10 right-10 size-[21rem] rounded-full border border-brand-turquoise/15" />
          <div className="absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-brand-green/10 blur-3xl" />
        </div>

        <div className="container-page">
          <SectionHeading
            tone="dark"
            eyebrow="Plan Your Visit"
            title={
              <>
                Your first visit,{" "}
                <span className="font-light text-brand-yellow italic">
                  made simple.
                </span>
              </>
            }
            description="Everything you need to know before you arrive at Seed Arena. We can’t wait to welcome you."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
            {/* Service times */}
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-green text-white">
                  <Clock3 aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
                    Weekly Services
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    When we gather
                  </h3>
                </div>
              </div>

              <div className="mt-7 space-y-6">
                {serviceDays.map((group) => (
                  <div key={group.day}>
                    <p className="text-sm font-extrabold text-brand-yellow">
                      {group.eyebrow}
                    </p>
                    <ul className="mt-3 divide-y divide-white/10 rounded-2xl bg-white/[0.04] px-4 sm:px-5">
                      {group.services.map((service) => (
                        <li
                          key={service.id}
                          className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                        >
                          <span className="text-sm font-bold text-white sm:text-base">
                            {service.name}
                          </span>
                          <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold whitespace-nowrap text-white/90">
                            {formatServiceTime(service)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-white/[0.05] px-4 py-3.5 text-sm text-white/75">
                <MapPin
                  aria-hidden="true"
                  className="size-4 shrink-0 text-brand-turquoise"
                />
                <span>
                  {siteConfig.shortName}, {siteConfig.location}
                </span>
              </div>
            </div>

            {/* What to expect */}
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-turquoise text-brand-blue-ink">
                  <HandHeart aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-turquoise uppercase">
                    What to Expect
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    Come as you are
                  </h3>
                </div>
              </div>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {visitExpectations.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-2xl bg-white/[0.05] p-5"
                  >
                    <item.icon
                      aria-hidden="true"
                      className="size-5 text-brand-yellow"
                    />
                    <p className="mt-3 text-sm font-bold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-white/70">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:flex-wrap">
                <ButtonLink href="#contact-form" variant="light" withArrow>
                  Send Us a Message
                </ButtonLink>
                <ButtonLink
                  href={youtube.liveUrl}
                  variant="outline-light"
                  icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
                >
                  Watch Live on YouTube
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Online + social note */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[2rem] border border-white/10 bg-white/[0.06] px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-display text-xl leading-snug font-semibold text-white">
                Can’t make it in person? Join us online.
              </p>
              <p className="mt-1.5 text-sm leading-6 text-white/70">
                Our services are streamed on YouTube, and you can keep up with
                church life on Instagram.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink
                href={youtube.liveUrl}
                variant="light"
                size="sm"
                icon={<YouTubeIcon aria-hidden="true" className="size-4" />}
              >
                Watch Live
              </ButtonLink>
              {instagram ? (
                <ButtonLink
                  href={instagram.href}
                  variant="outline-light"
                  size="sm"
                  icon={
                    <InstagramIcon aria-hidden="true" className="size-4" />
                  }
                >
                  Instagram
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

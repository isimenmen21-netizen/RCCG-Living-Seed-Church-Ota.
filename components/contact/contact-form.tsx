"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  ShieldAlert,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/brand-icons";
import {
  getWhatsAppUrl,
  siteConfig,
  socialLinks,
} from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "mt-2 w-full rounded-xl border border-brand-blue/15 bg-white px-4 py-3 text-sm font-medium text-ink shadow-sm outline-none transition placeholder:text-muted/55 focus:border-brand-green focus:ring-4 focus:ring-brand-green/10";

const labelClasses = "block text-sm font-bold text-brand-blue-deep";

export function ContactForm() {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const instagram = socialLinks.find((social) => social.icon === "instagram");
  const whatsappUrl = getWhatsAppUrl();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Online form delivery is not configured yet. Please contact us on Instagram instead.",
      );
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Simple client-side honeypot. Real visitors never see or fill this field.
    if (formData.get("botcheck")) {
      setStatus("success");
      return;
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Website enquiry: ${subject || "General enquiry"}`,
          from_name: `${name} (via the church website)`,
          replyto: email,
          email,
          phone,
          message,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message ||
            "We could not send your message right now. Please try again, or reach us on Instagram.",
        );
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We could not send your message right now. Please try again, or reach us on Instagram.",
      );
    }
  }

  /* ------------------------------------------------------------------ */
  /* No form-service key configured: honest notice + real alternatives   */
  /* ------------------------------------------------------------------ */
  if (!accessKey) {
    return (
      <div className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-7 shadow-card sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-brand-yellow/20 blur-2xl"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-orange/15 text-brand-orange">
              <ShieldAlert aria-hidden="true" className="size-6" />
            </span>
            <span className="rounded-full border border-brand-orange/30 bg-brand-orange/10 px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.14em] text-brand-blue-deep uppercase">
              Form delivery not active yet
            </span>
          </div>

          <h2 className="mt-6 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep">
            Send us a message.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted">
            Our online enquiry form is built and ready, but its delivery
            service has not been connected yet. We will not show a form that
            silently discards your message — so until it is active, please
            reach us directly through one of the options below.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {siteConfig.contact.email ? (
              <ButtonLink
                href={`mailto:${siteConfig.contact.email}`}
                variant="primary"
                icon={<Mail aria-hidden="true" className="size-4" />}
              >
                Email the Church
              </ButtonLink>
            ) : null}
            {whatsappUrl ? (
              <ButtonLink
                href={whatsappUrl}
                variant={siteConfig.contact.email ? "outline" : "primary"}
                icon={<MessageCircle aria-hidden="true" className="size-4" />}
                withArrow
              >
                Message us on WhatsApp
              </ButtonLink>
            ) : null}
            {instagram ? (
              <ButtonLink
                href={instagram.href}
                variant={
                  siteConfig.contact.email || whatsappUrl
                    ? "outline"
                    : "primary"
                }
                icon={<InstagramIcon aria-hidden="true" className="size-4" />}
              >
                Message us on Instagram
              </ButtonLink>
            ) : null}
          </div>

          <details className="group mt-8 rounded-2xl border border-brand-blue/10 bg-brand-mist/70 p-5 text-sm leading-7 text-muted">
            <summary className="cursor-pointer list-none font-bold text-brand-blue-deep marker:hidden">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex size-5 items-center justify-center rounded-full bg-brand-blue/10 text-xs font-extrabold text-brand-blue transition-transform group-open:rotate-45"
                >
                  +
                </span>
                How to activate this form
              </span>
            </summary>
            <div className="mt-3 space-y-2.5 border-t border-line pt-3.5">
              <p>
                Create a free form at{" "}
                <a
                  href="https://web3forms.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-brand-green underline decoration-brand-green/30 underline-offset-4 hover:decoration-brand-green"
                >
                  web3forms.com
                </a>{" "}
                using the church&apos;s official email address, then copy the
                access key it provides.
              </p>
              <p>
                Add the key to <code className="rounded bg-white px-1.5 py-0.5 text-[0.8rem] text-brand-blue-deep">.env.local</code>{" "}
                as{" "}
                <code className="rounded bg-white px-1.5 py-0.5 text-[0.8rem] text-brand-blue-deep">
                  NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
                </code>
                , rebuild and redeploy the website. Full steps are in the
                project README.
              </p>
              <p>
                To show an official email or WhatsApp option first, add the
                confirmed details to{" "}
                <code className="rounded bg-white px-1.5 py-0.5 text-[0.8rem] text-brand-blue-deep">
                  data/site.ts
                </code>
                .
              </p>
            </div>
          </details>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* Active form (Web3Forms access key present)                          */
  /* ------------------------------------------------------------------ */
  if (status === "success") {
    return (
      <div
        role="status"
        className="relative overflow-hidden rounded-[2rem] border border-brand-green/20 bg-white p-8 text-center shadow-card sm:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-brand-green/10 blur-2xl"
        />
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
          <CheckCircle2 aria-hidden="true" className="size-8" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.02em] text-brand-blue-deep sm:text-4xl">
          Thank you — your message is on its way.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-8 text-muted">
          We have received your enquiry and someone from the church will get
          back to you as soon as possible.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setStatus("idle")}
          >
            Send another message
          </button>
          {instagram ? (
            <ButtonLink
              href={instagram.href}
              variant="outline"
              icon={<InstagramIcon aria-hidden="true" className="size-4" />}
            >
              Visit our Instagram
            </ButtonLink>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-brand-blue/10 bg-white p-7 shadow-card sm:p-9">
      <p className="eyebrow">Send an enquiry</p>
      <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep sm:text-[2.35rem]">
        We would love to hear from you.
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        Fill in the form below and a member of our team will respond. Fields
        marked with <span aria-hidden="true">*</span>
        <span className="sr-only">an asterisk</span> are required.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate={false}>
        {/* Honeypot field for spam bots */}
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClasses}>
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClasses}>
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className={labelClasses}>
              Phone Number{" "}
              <span className="font-medium text-muted">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. +234 800 000 0000"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className={labelClasses}>
              Subject <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              placeholder="How can we help?"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClasses}>
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Share your question, prayer request or message with us."
            className={`${inputClasses} resize-y`}
          />
        </div>

        {status === "error" ? (
          <div
            role="alert"
            className="rounded-2xl border border-brand-orange/30 bg-brand-orange/10 px-4 py-3.5 text-sm leading-6 text-ink"
          >
            <p className="font-bold text-brand-blue-deep">
              Your message was not sent.
            </p>
            <p className="mt-1">{errorMessage}</p>
          </div>
        ) : null}

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-xs leading-5 text-muted">
            We use your details only to respond to your enquiry.
          </p>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {status === "submitting" ? (
              "Sending…"
            ) : (
              <>
                Send Enquiry
                <Send aria-hidden="true" className="size-4" />
              </>
            )}
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {status === "submitting" ? "Sending your message." : ""}
        </p>
      </form>
    </div>
  );
}

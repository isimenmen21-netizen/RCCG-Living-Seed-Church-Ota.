"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/brand-icons";
import { givingDetails, hasGivingDetails } from "@/data/giving";
import { socialLinks } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

async function copyToClipboard(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to the legacy fallback below.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function GivingDetails() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async (id: string, value: string) => {
    const copied = await copyToClipboard(value);
    if (!copied) {
      setCopyError(true);
      setCopiedId(null);
      return;
    }

    setCopyError(false);
    setCopiedId(id);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopiedId(null), 2400);
  };

  const hasBankDetails = Boolean(
    givingDetails.bankName.trim() &&
      givingDetails.accountName.trim() &&
      givingDetails.accountNumber.trim(),
  );
  const otherChannels = givingDetails.otherChannels.filter(
    (channel) => channel.label.trim() && channel.value.trim(),
  );
  const configured = hasGivingDetails();
  const instagram = socialLinks.find((social) => social.icon === "instagram");

  if (!configured) {
    return (
      <div className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-7 shadow-card sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-brand-yellow/20 blur-2xl"
        />
        <div className="relative max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex size-13 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
              <ShieldCheck aria-hidden="true" className="size-6" />
            </span>
            <span className="rounded-full border border-brand-orange/30 bg-brand-orange/10 px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.14em] text-brand-blue-deep uppercase">
              Details pending verification
            </span>
          </div>

          <h2 className="mt-6 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep sm:text-4xl">
            Verified giving details are on the way.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted">
            The church&apos;s approved bank and payment details will be
            published on this page once they have been confirmed. To protect
            every giver, we do not display unverified account numbers or
            payment links.
          </p>
          <p className="mt-3 text-base leading-8 text-muted">
            Would you like to give or speak with someone about giving in the
            meantime? Please reach out to the church through our official
            channels and a leader will guide you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href="/contact/"
              variant="primary"
              withArrow
            >
              Contact the Church
            </ButtonLink>
            {instagram ? (
              <ButtonLink
                href={instagram.href}
                variant="outline"
                icon={<InstagramIcon aria-hidden="true" className="size-4" />}
              >
                Message us on Instagram
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {hasBankDetails ? (
        <div className="overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white shadow-card">
          <div className="flex items-center gap-4 bg-brand-blue-deep px-6 py-6 text-white sm:px-8">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-yellow">
              <Landmark aria-hidden="true" className="size-6" />
            </span>
            <div>
              <p className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-turquoise uppercase">
                Bank Transfer
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold sm:text-[1.8rem]">
                Approved church account
              </h2>
            </div>
          </div>

          <dl className="divide-y divide-line px-6 sm:px-8">
            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <dt className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                Bank Name
              </dt>
              <dd className="text-base font-extrabold text-brand-blue-deep sm:text-right">
                {givingDetails.bankName}
              </dd>
            </div>

            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <dt className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                Account Name
              </dt>
              <dd className="flex flex-wrap items-center gap-3 text-base font-extrabold text-brand-blue-deep sm:justify-end sm:text-right">
                {givingDetails.accountName}
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("account-name", givingDetails.accountName)
                  }
                  aria-label="Copy account name"
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/15 bg-white px-3 py-1.5 text-[0.68rem] font-extrabold text-brand-blue transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white"
                >
                  {copiedId === "account-name" ? (
                    <>
                      <Check aria-hidden="true" className="size-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="size-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </dd>
            </div>

            <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <dt className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                Account Number
              </dt>
              <dd className="flex flex-wrap items-center gap-3 sm:justify-end">
                <span className="text-xl font-extrabold tracking-[0.08em] text-brand-blue-deep tabular-nums sm:text-2xl">
                  {givingDetails.accountNumber}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("account-number", givingDetails.accountNumber)
                  }
                  aria-label="Copy account number"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-brand-green-dark"
                >
                  {copiedId === "account-number" ? (
                    <>
                      <Check aria-hidden="true" className="size-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="size-4" />
                      Copy Account Number
                    </>
                  )}
                </button>
              </dd>
            </div>
          </dl>

          <p className="sr-only" aria-live="polite">
            {copiedId
              ? "Copied to clipboard."
              : copyError
                ? "Copy failed. Please select and copy the details manually."
                : ""}
          </p>
          {copyError ? (
            <p
              role="alert"
              className="mx-6 mb-5 rounded-xl bg-brand-orange/10 px-4 py-3 text-sm text-ink sm:mx-8"
            >
              Copying was blocked by your browser. Please select the account
              details and copy them manually.
            </p>
          ) : null}
        </div>
      ) : null}

      {otherChannels.length > 0 ? (
        <div className="rounded-[2rem] border border-brand-blue/10 bg-white p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-turquoise/15 text-brand-blue">
              <Building2 aria-hidden="true" className="size-6" />
            </span>
            <div>
              <p className="text-[0.65rem] font-extrabold tracking-[0.16em] text-brand-green uppercase">
                Other Approved Channels
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-brand-blue-deep">
                More ways to give
              </h2>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-line">
            {otherChannels.map((channel, index) => {
              const id = `channel-${index}`;
              const isLink = /^https?:\/\//i.test(channel.value);
              return (
                <li
                  key={id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold tracking-[0.14em] text-muted uppercase">
                      {channel.label}
                    </p>
                    {isLink ? (
                      <a
                        href={channel.value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 rounded text-sm font-bold break-all text-brand-green underline decoration-brand-green/30 underline-offset-4 hover:decoration-brand-green"
                      >
                        {channel.value}
                        <ExternalLink
                          aria-hidden="true"
                          className="size-3.5 shrink-0"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <p className="mt-1 text-base font-extrabold break-words text-brand-blue-deep">
                        {channel.value}
                      </p>
                    )}
                  </div>
                  {!isLink ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(id, channel.value)}
                      aria-label={`Copy ${channel.label}`}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-brand-blue/15 bg-white px-4 py-2 text-xs font-extrabold text-brand-blue transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white sm:self-auto"
                    >
                      {copiedId === id ? (
                        <>
                          <Check aria-hidden="true" className="size-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="size-4" />
                          Copy
                        </>
                      )}
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

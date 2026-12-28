"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Quote, X } from "lucide-react";
import type { PastorateMember } from "@/data/pastorate";

type PastorateGridProps = {
  members: PastorateMember[];
  className?: string;
};

export function PastorateGrid({ members, className = "" }: PastorateGridProps) {
  const [selected, setSelected] = useState<PastorateMember | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selected || !dialog) return;

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  const closeProfile = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setSelected(null);
  };

  const paragraphs = selected?.bio
    ? selected.bio
        .split(/\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    : [];

  return (
    <>
      <div
        className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
      >
        {members.map((member, index) => {
          const hasBio = Boolean(member.bio?.trim());

          return (
            <article key={member.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-brand-mist shadow-card">
                <Image
                  src={member.photo}
                  alt={member.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />

                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[0.62rem] font-extrabold tracking-[0.15em] text-brand-blue uppercase shadow-sm">
                  {member.isPlaceholder ? "Profile placeholder" : "Pastorate"}
                </span>

                {hasBio ? (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-blue-ink/85 via-brand-blue-ink/40 to-transparent p-4 pt-14">
                    <button
                      type="button"
                      onClick={() => setSelected(member)}
                      className="inline-flex w-full items-center justify-between gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-brand-blue-deep transition-colors hover:bg-brand-yellow focus-visible:outline-white"
                      aria-label={`Read profile of ${member.name}`}
                    >
                      Read profile
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                ) : null}
              </div>

              <div className="mt-5 px-0.5">
                <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-brand-green uppercase">
                  {String(index + 1).padStart(2, "0")} · Pastorate
                </p>
                <h3
                  className={`mt-2 font-display text-[1.55rem] leading-tight font-semibold tracking-[-0.015em] ${
                    member.isPlaceholder
                      ? "text-brand-blue/65"
                      : "text-brand-blue-deep"
                  }`}
                >
                  {member.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 font-semibold ${
                    member.isPlaceholder ? "text-muted" : "text-brand-blue"
                  }`}
                >
                  {member.position}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {selected ? (
        <dialog
          ref={dialogRef}
          aria-labelledby="pastorate-dialog-title"
          onClose={() => setSelected(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeProfile();
          }}
          className="m-auto max-h-[90vh] w-[min(92vw,58rem)] max-w-none overflow-hidden rounded-[2rem] bg-white p-0 text-ink shadow-2xl backdrop:bg-brand-blue-ink/80 backdrop:backdrop-blur-sm"
        >
          <div className="relative grid max-h-[90vh] overflow-y-auto md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[22rem] bg-brand-mist md:min-h-[34rem]">
              <Image
                src={selected.photo}
                alt={selected.photoAlt}
                fill
                sizes="(min-width: 768px) 38vw, 92vw"
                className="object-cover object-top"
              />
            </div>

            <div className="relative flex flex-col p-7 sm:p-10">
              <button
                type="button"
                onClick={closeProfile}
                aria-label="Close profile"
                className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full bg-brand-mist text-brand-blue-deep transition-colors hover:bg-brand-blue hover:text-white"
              >
                <X aria-hidden="true" className="size-5" />
              </button>

              <p className="eyebrow pr-12">Pastorate Profile</p>
              <h2
                id="pastorate-dialog-title"
                className="mt-5 pr-10 font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-brand-blue-deep sm:text-4xl"
              >
                {selected.name}
              </h2>
              <p className="mt-3 text-sm font-extrabold tracking-[0.08em] text-brand-green uppercase">
                {selected.position}
              </p>

              <Quote
                aria-hidden="true"
                className="mt-8 size-8 text-brand-yellow"
              />

              <div className="mt-3 space-y-4 text-[0.98rem] leading-8 text-muted">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-line pt-5">
                <p className="text-xs leading-6 text-muted">
                  {selected.name} serves with the pastorate of RCCG Living Seed
                  Church, Ota.
                </p>
              </div>
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}

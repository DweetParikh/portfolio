"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { mediaGroups, site, type Media, type MediaGroupKey } from "@/content/site";
import { useReducedMotion } from "./useReducedMotion";

const mediaClass = "block h-auto max-h-[calc(100vh-160px)] min-h-0 w-full object-contain";
const control =
  "flex h-10 min-w-11 cursor-pointer items-center justify-center border border-[#111111] px-3 font-mono text-[13px]";

export function Lightbox({
  group,
  index,
  onShow,
  onClose,
}: {
  group: MediaGroupKey;
  index: number;
  onShow: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { label, items } = mediaGroups[group];
  const item: Media = items[index];
  const { backdropLabel, hint, previous, next, close } = site.lightbox;

  /** Moves within the current group, wrapping around. */
  const step = (by: number) => onShow((index + by + items.length) % items.length);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const dialog = dialogRef.current;
      if (!dialog) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        // A focused video uses the arrow keys to seek
        if (document.activeElement instanceof HTMLVideoElement) return;
        event.preventDefault();
        const by = event.key === "ArrowLeft" ? -1 : 1;
        onShow((index + by + items.length) % items.length);
      } else if (event.key === "Tab") {
        const focusable = [...dialog.querySelectorAll<HTMLElement>("button, video[controls]")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || active === dialog)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, onShow, onClose]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      tabIndex={-1}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 outline-none"
    >
      <button
        type="button"
        aria-label={backdropLabel}
        onClick={onClose}
        className="absolute inset-0 cursor-zoom-out bg-[rgba(15,15,13,0.88)] focus-visible:-outline-offset-4"
      />

      <figure className="on-paper-white relative flex max-h-[calc(100vh-48px)] w-[min(900px,100%)] flex-col border border-[#111111] bg-[#fbfaf6] px-2.5 pt-2.5 pb-2 shadow-[8px_10px_0_rgba(0,0,0,0.35)]">
        <span
          aria-hidden="true"
          className="absolute -top-[13px] left-1/2 z-[1] h-[26px] w-[110px] -translate-x-1/2 -rotate-3 bg-[rgba(255,225,77,0.85)]"
        />

        <div className="flex min-h-0 justify-center bg-[#111111]">
          {item.type === "video" ? (
            <video
              key={item.src}
              src={item.src}
              poster={item.poster}
              aria-label={item.alt}
              controls
              autoPlay={!reducedMotion}
              playsInline
              width={item.width}
              height={item.height}
              className={mediaClass}
            />
          ) : (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 960px) 100vw, 880px"
              loading="eager"
              className={mediaClass}
            />
          )}
        </div>

        <figcaption className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-2">
          <div>
            <p className="font-hand text-2xl leading-tight font-medium text-[#e0482f]">
              {item.caption}
            </p>
            <p className="font-mono text-[11px] text-[#555555]">{hint}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[#111111]">
            <button type="button" aria-label={previous} onClick={() => step(-1)} className={control}>
              ←
            </button>
            <span aria-live="polite" className="font-mono text-[13px]">
              {label} · {index + 1} / {items.length}
            </span>
            <button type="button" aria-label={next} onClick={() => step(1)} className={control}>
              →
            </button>
            <button type="button" onClick={onClose} className={`${control} bg-marker-yellow`}>
              {close}
            </button>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}

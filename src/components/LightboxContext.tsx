"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { MediaGroupKey } from "@/content/site";
import { Lightbox } from "./Lightbox";

type View = { group: MediaGroupKey; index: number };

type OpenLightbox = (group: MediaGroupKey, index: number, trigger: HTMLElement) => void;

const LightboxContext = createContext<OpenLightbox | null>(null);

export function useLightbox() {
  const open = useContext(LightboxContext);
  if (!open) throw new Error("useLightbox must be used inside LightboxProvider");
  return open;
}

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<View | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback<OpenLightbox>((group, index, trigger) => {
    triggerRef.current = trigger;
    setView({ group, index });
  }, []);

  const close = useCallback(() => setView(null), []);
  const show = useCallback(
    (index: number) => setView((v) => v && { ...v, index }),
    [],
  );

  const isOpen = view !== null;

  // Runs after the page is no longer inert, so the trigger can take focus again
  useEffect(() => {
    if (!isOpen) {
      triggerRef.current?.focus({ preventScroll: true });
      triggerRef.current = null;
      return;
    }
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <LightboxContext.Provider value={open}>
      {/* inert keeps focus and clicks inside the viewer while it is open */}
      <div inert={isOpen}>{children}</div>
      {view && <Lightbox {...view} onShow={show} onClose={close} />}
    </LightboxContext.Provider>
  );
}

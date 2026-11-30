"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const subscribe = () => () => {};

/** False during SSR and hydration, true afterwards. */
function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";
  const { toDark, toLight, lightIcon, darkIcon } = site.themeToggle;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? toLight : toDark}
      className="relative size-11 shrink-0 cursor-pointer border-[1.5px] border-ink bg-transparent [perspective:120px]"
    >
      {/* Rendered only once mounted, so the server never guesses the theme */}
      {mounted && (
        <>
          <Image
            src={lightIcon}
            alt=""
            width={28}
            height={28}
            loading="eager"
            className="moon"
            data-active={!isDark}
          />
          <Image
            src={darkIcon}
            alt=""
            width={28}
            height={28}
            loading="eager"
            className="moon"
            data-active={isDark}
          />
        </>
      )}
    </button>
  );
}

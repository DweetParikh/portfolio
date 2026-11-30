import Image from "next/image";
import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { CodeBanner } from "./CodeBanner";
import { WinnerSticker } from "./WinnerSticker";

export function Hero() {
  const { name, subtitle, photo } = site.hero;

  return (
    <header className="relative px-6 pt-10">
      <CodeBanner />
      <WinnerSticker />

      <div className="relative -mt-12 flex items-end gap-6 pl-6 min-[760px]:-mt-[60px]">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.size}
          height={photo.size}
          sizes="140px"
          preload
          fetchPriority="high"
          className="size-28 shrink-0 rounded-full border-2 border-ink object-cover object-[center_30%] min-[760px]:size-[140px]"
        />
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.03em] min-[760px]:text-[44px]">
            {name}
          </h1>
          <p className="font-mono text-[15px] text-muted">{subtitle}</p>
        </div>
      </div>
      <EmojiStickers section="hero" />
    </header>
  );
}

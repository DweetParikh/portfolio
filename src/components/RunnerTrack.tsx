/* eslint-disable @next/next/no-img-element -- decorative stickers (spec §1) */
import { site } from "@/content/site";

/** Runner stands still for now (also the reduced-motion state). Motion arrives in Phase 3. */
export function RunnerTrack() {
  const { lotus, runner, runnerNote } = site.footer;

  return (
    <div
      aria-hidden="true"
      className="relative mt-[34px] h-[78px] w-full self-stretch overflow-hidden border-b-2 border-dashed border-tag"
    >
      <div className="absolute bottom-0.5 left-[64%] z-[1] size-[50px]">
        <img src={lotus} alt="" width={50} height={50} />
      </div>
      <span className="absolute top-0 left-[64%] -rotate-3 font-hand text-xl leading-6 font-medium whitespace-nowrap text-muted">
        {runnerNote}
      </span>
      <div className="absolute bottom-0.5 left-[20%] z-[2]">
        <img src={runner} alt="" width={54} height={54} />
      </div>
    </div>
  );
}

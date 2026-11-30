import { site } from "@/content/site";

export function MeasureBar() {
  const line = <span className="h-px flex-1 bg-rule2" />;

  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-2 px-6 py-2.5 font-mono text-xs text-faint"
    >
      <span>|←</span>
      {line}
      <span>{site.measure}</span>
      {line}
      <span>→|</span>
    </div>
  );
}

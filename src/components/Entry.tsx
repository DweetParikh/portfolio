/** Shared layout for Experience and Education entries (spec §6.8). */
export function Entry({
  logo,
  title,
  location,
  meta,
  children,
}: {
  logo: React.ReactNode;
  title: string;
  location: string;
  meta: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <article className="flex flex-col gap-2 border-t border-rule px-6 py-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex min-w-0 items-center gap-3">
          {logo}
          <h3 className="text-xl font-bold">{title}</h3>
        </div>
        <span className="text-sm whitespace-nowrap text-accent">
          {location} <span aria-hidden="true">●</span>
        </span>
      </div>
      <p className="text-[15px] text-muted">{meta}</p>
      {children}
    </article>
  );
}

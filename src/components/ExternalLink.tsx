import { site } from "@/content/site";

export function ExternalLink({
  children,
  ...props
}: React.ComponentPropsWithoutRef<"a">) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {site.newTabHint}</span>
    </a>
  );
}

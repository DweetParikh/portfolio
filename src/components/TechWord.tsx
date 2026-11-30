/** A word or tag that gets a logo pop. The pop itself arrives in Phase 3. */
export function TechWord({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block cursor-default whitespace-nowrap ${className}`}>
      {children}
    </span>
  );
}

/** Points forward in the reading direction. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-block text-accent rtl:-scale-x-100 ${className}`}>→</span>
  );
}

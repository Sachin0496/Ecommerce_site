// Minimal, calm route-transition loader — a thin pulsing bronze rule, no spinner.
export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" aria-busy="true">
      <div className="flex flex-col items-center gap-4">
        <span className="font-display text-2xl tracking-tightish text-charcoal">
          SHONA
        </span>
        <span className="h-px w-16 overflow-hidden bg-sand">
          <span className="block h-full w-full origin-left animate-pulse bg-bronze" />
        </span>
      </div>
    </div>
  );
}

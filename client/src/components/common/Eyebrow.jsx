// Small uppercase editorial label, optionally prefixed with a section index
// (e.g. "01") and a hairline tick — the editorial "01 — Collections" device.
export default function Eyebrow({ index, children, className = '' }) {
  return (
    <span className={`eyebrow inline-flex items-center gap-3 ${className}`}>
      {index && <span className="text-taupe">{index}</span>}
      {index && <span className="h-px w-8 bg-bronze/60" aria-hidden />}
      <span>{children}</span>
    </span>
  );
}

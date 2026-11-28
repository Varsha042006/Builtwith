export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70svh] flex-col items-center justify-center gap-5 bg-transparent px-6 pt-24"
    >
      <div className="relative grid h-16 w-16 place-items-center">
        <span className="absolute inset-0 animate-spin-slow rounded-full border border-brand-400/25" aria-hidden="true" />
        <span
          className="absolute inset-2 rounded-full border-t border-brand-300"
          style={{ animation: "spin 1.1s linear infinite" }}
          aria-hidden="true"
        />
        <span className="h-2 w-2 rounded-full bg-brand-300 shadow-[0_0_18px_4px_rgba(45,212,191,0.45)]" aria-hidden="true" />
      </div>
      <p className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-500">
        BUILTWITH · Loading
      </p>
    </div>
  );
}

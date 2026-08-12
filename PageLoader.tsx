/** Placeholder shown while a lazily-loaded route chunk arrives. */
export function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-5">
        <span className="font-serif text-[1.4rem] tracking-[0.34em] text-offwhite/70">LEXFORD</span>
        <span className="relative block h-px w-40 overflow-hidden bg-white/12">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-gold-sweep bg-gradient-to-r from-transparent via-gold to-transparent" />
        </span>
        <span className="sr-only">Loading page</span>
      </div>
    </div>
  );
}

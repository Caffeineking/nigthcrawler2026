import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <div className="text-xs uppercase tracking-[0.2em] text-neon-copper">404</div>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        We lost this one in the dark
      </h1>
      <p className="mt-4 max-w-lg text-muted">
        That page isn't on the map. Try one of the cities we cover instead.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-neon-copper px-6 py-3 text-sm font-semibold text-ink-950 shadow-glow transition-all hover:bg-neon-amber hover:scale-105"
      >
        Back home
      </Link>
    </section>
  );
}

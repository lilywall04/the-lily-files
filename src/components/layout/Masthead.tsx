import Link from "next/link";

export default function Masthead() {
  return (
    <header className="mx-auto max-w-7xl px-6 pt-6">
      <div className="flex justify-between border-b border-ink/20 pb-3 text-[10px] uppercase tracking-[0.2em] text-burgundy">
        <span>Vol. 01 — The College Years</span>
        <span>Est. 2026</span>
      </div>

      <div className="py-10 text-center">
        <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-burgundy">
          The official unofficial blog
        </p>

        <Link href="/">
          <h1 className="font-serif text-6xl tracking-tight sm:text-8xl md:text-9xl">
            the lily files.
          </h1>
        </Link>

        <p className="mt-4 font-serif text-lg italic text-burgundy">
          Life, lately. And everything in between.
        </p>
      </div>
    </header>
  );
}
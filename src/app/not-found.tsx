import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="font-serif text-8xl italic text-burgundy md:text-9xl">
        404
      </p>

      <h2 className="mt-6 font-serif text-4xl">
        Well, this is awkward.
      </h2>

      <p className="mt-5 text-muted">
        The page you&apos;re looking for seems to have
        disappeared.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-burgundy px-6 py-3 text-xs uppercase tracking-widest text-paper hover:bg-ink"
      >
        <ArrowLeft size={16} />
        Back to the files
      </Link>

      <p className="mt-10 font-handwritten text-3xl text-burgundy">
        xoxo, Lily.
      </p>
    </div>
  );
}

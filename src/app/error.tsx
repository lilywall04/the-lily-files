"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <span className="font-handwritten text-3xl text-burgundy">
        A little technical difficulty...
      </span>

      <h1 className="mt-4 font-serif text-4xl text-ink">
        Something went wrong.
      </h1>

      <p className="mt-4 text-muted">
        We couldn&apos;t load this page right now.
        Please give it another try.
      </p>

      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center gap-2 bg-burgundy px-6 py-3 text-sm text-white transition hover:opacity-90"
      >
        <RefreshCw size={16} />
        Try again
      </button>
    </section>
  );
}
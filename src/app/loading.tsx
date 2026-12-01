export default function Loading() {
  return (
    <div
      role="status"
      className="mx-auto max-w-7xl px-6 py-12"
    >
      <span className="sr-only">
        Loading page content...
      </span>

      <div
        aria-hidden="true"
        className="motion-safe:animate-pulse"
      >
        <div className="mx-auto mb-6 h-4 w-40 bg-blush" />

        <div className="mx-auto mb-12 h-14 w-64 bg-blush" />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index}>
              <div className="aspect-[4/3] bg-blush" />

              <div className="mt-5 h-3 w-24 bg-blush" />

              <div className="mt-4 h-6 w-3/4 bg-blush" />

              <div className="mt-4 h-3 w-full bg-blush" />

              <div className="mt-2 h-3 w-2/3 bg-blush" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

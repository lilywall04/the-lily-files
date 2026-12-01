import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "The Scoop", href: "/scoop" },
  { name: "The Lab", href: "/the-lab" },
  { name: "Photo Diary", href: "/photo-diary" },
  { name: "About", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink bg-blush/40">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="font-serif text-3xl">
              the lily files.
            </Link>

            <p className="mt-3 text-sm text-muted">
              Life, lately. And everything in between.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xs uppercase
              tracking-widest text-burgundy"
            >
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-burgundy"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-4 text-xs uppercase
              tracking-widest text-burgundy"
            >
              Behind the screen
            </h2>

            <Link
              href="/admin"
              className="text-sm hover:text-burgundy"
            >
              The Editor&apos;s Desk
            </Link>

            <p className="mt-5 font-handwritten
              text-3xl text-burgundy"
            >
              Until next time...
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap
          justify-between gap-4 border-t
          border-ink/20 pt-5 text-xs text-muted"
        >
          <span>
            © 2026 The Lily Files
          </span>

          <span>
            Independently written. Occasionally dramatic.
          </span>
        </div>
      </div>
    </footer>
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Suspense, useState } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "The Scoop", href: "/scoop" },
  { name: "Spotted", href: "/spotted" },
  { name: "The Lab", href: "/the-lab" },
  { name: "Photo Diary", href: "/photo-diary" },
  { name: "Obsessions", href: "/obsessions" },
  { name: "About", href: "/about" },
  { label: "Archive", href: "/archive" },
];

function NavbarContent() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href ||
        pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Main navigation"
      className="mx-auto max-w-7xl border-y border-ink"
    >
      {/* Desktop navigation */}
      <div className="hidden items-center justify-center gap-8 px-4 py-4 md:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={
              isActive(link.href) ? "page" : undefined
            }
            className={`text-xs uppercase tracking-widest hover:text-burgundy ${
              isActive(link.href)
                ? "font-bold text-burgundy"
                : "text-ink"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Mobile navigation */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex w-full items-center justify-between px-6 py-4"
        >
          <span className="text-xs uppercase tracking-widest">
            Explore the files
          </span>

          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {isOpen && (
          <div
            id="mobile-navigation"
            className="flex flex-col gap-5 border-t border-ink/20 px-6 py-6"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={
                  isActive(link.href) ? "page" : undefined
                }
                className={`text-xs uppercase tracking-widest hover:text-burgundy ${
                  isActive(link.href)
                    ? "font-bold text-burgundy"
                    : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <div className="h-14 border-b border-gold/30 bg-paper" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  href?: string;
  linkText?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  href,
  linkText = "View all",
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end
      justify-between gap-4 border-b border-ink pb-4"
    >
      <div>
        {subtitle && (
          <p className="mb-2 text-[10px] uppercase
            tracking-[0.25em] text-burgundy"
          >
            {subtitle}
          </p>
        )}

        <h2 className="font-serif text-3xl md:text-4xl">
          {title}
        </h2>
      </div>

      {href && (
        <Link
          href={href}
          className="flex items-center gap-1 text-xs
            uppercase tracking-widest text-burgundy
            hover:underline"
        >
          {linkText}
          <ArrowUpRight size={14} />
        </Link>
      )}
    </div>
  );
}

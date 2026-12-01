interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
}

export default function PageHeader({
  title,
  eyebrow,
  description,
}: PageHeaderProps) {
  return (
    <header className="mb-12 border-b border-ink/30 pb-10 text-center">
      {eyebrow && (
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-burgundy">
          {eyebrow}
        </p>
      )}

      <h2 className="font-serif text-5xl md:text-7xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted">
          {description}
        </p>
      )}
    </header>
  );
}

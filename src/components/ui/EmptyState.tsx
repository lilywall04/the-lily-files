import { FileText } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "Nothing to see here... yet.",
  description = "Check back later for more updates.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center border border-dashed border-gold/60 px-6 py-16 text-center">
      <FileText
        size={36}
        strokeWidth={1}
        className="mb-5 text-burgundy"
        aria-hidden="true"
      />

      <h3 className="font-serif text-2xl">
        {title}
      </h3>

      <p className="mt-3 text-sm text-muted">
        {description}
      </p>
    </div>
  );
}

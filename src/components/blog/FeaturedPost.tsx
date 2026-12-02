import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { categoryLabels, formatDate } from "@/lib/formatters";
import type { Post } from "@/types";

interface FeaturedPostProps {
  post: Post;
}

export default function FeaturedPost({
  post,
}: FeaturedPostProps) {
  return (
    <article>
      <ImagePlaceholder
        src={post.coverImage}
        alt={post.imageAlt}
        aspectRatio="wide"
      />

      <div className="py-6">
        <p className="mb-4 text-xs uppercase
          tracking-[0.25em] text-burgundy"
        >
          Featured Story / {categoryLabels[post.category]}
        </p>

        <h2 className="font-serif text-4xl
          leading-tight md:text-6xl"
        >
          {post.title}
        </h2>

        <p className="mt-4 text-xs uppercase
          tracking-widest text-muted"
        >
          {formatDate(post.publishedAt)}
        </p>

        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          {post.excerpt}
        </p>

        <Link
          href={`/scoop/${post.slug}`}
          className="mt-6 inline-flex items-center gap-2
            bg-burgundy px-6 py-3 text-xs uppercase
            tracking-widest text-paper hover:bg-ink"
        >
          Read the full story
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

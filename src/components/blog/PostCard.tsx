import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { categoryLabels, formatDate } from "@/lib/formatters";
import type { Post } from "@/types";

interface PostCardProps {
  post: Post;
}

export default function PostCard({
  post,
}: PostCardProps) {
  return (
    <article className="group">
      <Link
        href={`/scoop/${post.slug}`}
        className="block"
      >
        <ImagePlaceholder
          src={post.coverImage}
          alt={post.imageAlt}
          aspectRatio="landscape"
        />

        <div className="py-4">
          <div className="mb-3 flex flex-wrap items-center
            gap-2 text-[10px] uppercase tracking-widest
            text-burgundy"
          >
            <span>{categoryLabels[post.category]}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.publishedAt ?? undefined}>
              {formatDate(post.publishedAt)}
            </time>
          </div>

          <h3 className="font-serif text-2xl
            group-hover:text-burgundy"
          >
            {post.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>

          <span className="mt-4 inline-flex items-center
            gap-1 text-xs uppercase tracking-widest
            text-burgundy"
          >
            Read story
            <ArrowUpRight size={14} />
          </span>
        </div>
      </Link>
    </article>
  );
}

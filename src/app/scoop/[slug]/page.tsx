import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import PostCard from "@/components/blog/PostCard";
import SectionHeading from "@/components/ui/SectionHeading";

import {
  getPostBySlug,
  getPostsByCategory,
  getPublishedPosts,
  categoryLabels,
  formatDate,
} from "@/lib/posts";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = await getPublishedPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Story not found | The Lily Files",
    };
  }

  return {
    title: `${post.title} | The Lily Files`,
    description: post.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = (
    await getPostsByCategory(post.category)
  )
    .filter((item) => item.id !== post.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link
        href="/scoop"
        className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-burgundy hover:underline"
      >
        <ArrowLeft size={16} />
        Back to The Scoop
      </Link>

      <article className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-burgundy">
            {categoryLabels[post.category]}
          </p>

          <h2 className="mt-5 font-serif text-5xl leading-tight md:text-7xl">
            {post.title}
          </h2>

          <time
            dateTime={post.publishedAt ?? undefined}
            className="mt-5 block text-sm text-muted"
          >
            {formatDate(post.publishedAt)}
          </time>

          <p className="mt-5 text-lg italic text-muted">
            {post.excerpt}
          </p>
        </header>

        <ImagePlaceholder
          src={post.coverImage}
          alt={post.imageAlt}
          aspectRatio="wide"
        />

        <div className="mx-auto max-w-3xl py-12">
          <div className="whitespace-pre-wrap text-lg leading-loose">
            {post.content}
          </div>

          <p className="mt-10 font-handwritten text-4xl text-burgundy">
            xoxo, Lily.
          </p>

          {post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-gold/40 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-gold/60 px-3 py-1 text-xs text-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mt-12">
          <SectionHeading
            title="You might also like..."
            subtitle="Related stories"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

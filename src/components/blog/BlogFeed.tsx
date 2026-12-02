"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import PostCard from "@/components/blog/PostCard";
import EmptyState from "@/components/ui/EmptyState";
import { categoryLabels } from "@/lib/formatters";
import type { Post, PostCategory } from "@/types";

interface BlogFeedProps {
  posts: Post[];
}

type CategoryFilter = PostCategory | "all";
type SortOrder = "newest" | "oldest";

export default function BlogFeed({
  posts,
}: BlogFeedProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState<CategoryFilter>("all");
  const [sort, setSort] =
    useState<SortOrder>("newest");

  const filteredPosts = posts
    .filter((post) => {
      const query = search.trim().toLowerCase();

      const matchesSearch = [
        post.title,
        post.excerpt,
        post.content,
        categoryLabels[post.category],
        ...post.tags,
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesCategory =
        category === "all" ||
        post.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      const dateA = new Date(
        a.publishedAt ?? 0
      ).getTime();

      const dateB = new Date(
        b.publishedAt ?? 0
      ).getTime();

      return sort === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setSort("newest");
  }

  return (
    <div>
      {/* Search and sorting */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search blog posts"
            placeholder="Search the files..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="w-full border border-gold/60 bg-transparent py-3 pl-12 pr-4 text-sm"
          />
        </div>

        <select
          aria-label="Sort blog posts"
          value={sort}
          onChange={(event) =>
            setSort(event.target.value as SortOrder)
          }
          className="border border-gold/60 bg-paper px-4 py-3 text-sm"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory("all")}
          aria-pressed={category === "all"}
          className={`border px-4 py-2 text-xs uppercase tracking-wider ${
            category === "all"
              ? "border-burgundy bg-burgundy text-paper"
              : "border-gold/60 hover:border-burgundy"
          }`}
        >
          All stories
        </button>

        {Object.entries(categoryLabels).map(
          ([value, label]) => (
            <button
              key={value}
              onClick={() =>
                setCategory(value as PostCategory)
              }
              aria-pressed={category === value}
              className={`border px-4 py-2 text-xs uppercase tracking-wider ${
                category === value
                  ? "border-burgundy bg-burgundy text-paper"
                  : "border-gold/60 hover:border-burgundy"
              }`}
            >
              {label}
            </button>
          )
        )}
      </div>

      {/* Results information */}
      <div className="mb-8 flex items-center justify-between border-b border-gold/40 pb-4">
        <p
          aria-live="polite"
          className="text-sm text-muted"
        >
          {filteredPosts.length}{" "}
          {filteredPosts.length === 1
            ? "story"
            : "stories"} found
        </p>

        <button
          onClick={resetFilters}
          className="text-xs uppercase tracking-wider text-burgundy hover:underline"
        >
          Reset filters
        </button>
      </div>

      {/* Blog results */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No stories found."
          description="Try another search or reset your filters."
        />
      )}
    </div>
  );
}

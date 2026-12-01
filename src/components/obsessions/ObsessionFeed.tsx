"use client";

import { useState } from "react";
import ObsessionCard from "@/components/obsessions/ObsessionCard";
import EmptyState from "@/components/ui/EmptyState";
import type { Obsession } from "@/types";

interface ObsessionFeedProps {
  obsessions: Obsession[];
}

export default function ObsessionFeed({
  obsessions,
}: ObsessionFeedProps) {
  const [category, setCategory] =
    useState<string | null>(null);

  const categories = Array.from(
    new Set(
      obsessions.map((item) => item.category)
    )
  ).sort();

  const filteredObsessions =
    category === null
      ? obsessions
      : obsessions.filter(
          (item) => item.category === category
        );

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setCategory(null)}
          aria-pressed={category === null}
          className={`border px-5 py-2 text-xs uppercase tracking-widest ${
            category === null
              ? "border-burgundy bg-burgundy text-paper"
              : "border-gold/50 hover:border-burgundy"
          }`}
        >
          Everything
        </button>

        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`border px-5 py-2 text-xs uppercase tracking-widest ${
              category === item
                ? "border-burgundy bg-burgundy text-paper"
                : "border-gold/50 hover:border-burgundy"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mb-6 text-sm text-muted"
      >
        {filteredObsessions.length}{" "}
        {filteredObsessions.length === 1
          ? "favorite"
          : "favorites"}
      </p>

      {filteredObsessions.length > 0 ? (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {filteredObsessions.map((obsession) => (
            <ObsessionCard
              key={obsession.id}
              obsession={obsession}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nothing here yet."
          description="More favorites are coming soon."
        />
      )}
    </div>
  );
}

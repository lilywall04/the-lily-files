"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const announcements = [
  "Spotted: The Lily Files is officially live.",
  "A little ambitious, a little dramatic.",
  "Currently accepting plot twists.",
  "Stay tuned. Things are getting interesting.",
  "XOXO, Lily.",
];

export default function NewsTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Latest announcements"
      className="flex items-center overflow-hidden bg-burgundy text-paper"
    >
      <div className="z-10 shrink-0 border-r border-paper/30 bg-burgundy px-4 py-3">
        <span className="text-[10px] font-bold uppercase tracking-widest">
          Breaking
        </span>
      </div>

      <div className="flex-1 overflow-hidden">
        <div
          className="animate-ticker flex w-max whitespace-nowrap"
          style={{
            animationPlayState: paused ? "paused" : undefined,
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {announcements.map((announcement) => (
                <span
                  key={announcement}
                  className="px-6 text-xs tracking-wider"
                >
                  ✦ {announcement}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Play announcements" : "Pause announcements"
        }
        className="shrink-0 px-4 py-3"
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </section>
  );
}
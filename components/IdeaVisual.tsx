"use client";

import { useState } from "react";
import type { Idea } from "@/lib/types";

const GRADIENTS = [
  "from-emerald-200 to-lime-100",
  "from-sky-200 to-emerald-100",
  "from-amber-200 to-rose-100",
  "from-violet-200 to-sky-100",
  "from-lime-200 to-amber-100",
];

function pick(id: string) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return GRADIENTS[h % GRADIENTS.length];
}

// Shows the real thumbnail when there is one, otherwise a gradient with an
// emoji. A video gets a play badge either way.
export function IdeaVisual({
  idea,
  className = "",
}: {
  idea: Idea;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImg = idea.thumbnail && !failed;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${pick(
        idea.id
      )} ${className}`}
    >
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={idea.thumbnail}
          alt={idea.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-5xl">
          <span aria-hidden>{idea.emoji ?? "♻️"}</span>
        </div>
      )}
      {idea.type === "video" && (
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-medium text-white">
          ▶ Video
        </span>
      )}
    </div>
  );
}

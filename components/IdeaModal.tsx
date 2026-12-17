"use client";

import { useEffect, useState } from "react";
import type { Idea } from "@/lib/types";
import { IdeaVisual } from "./IdeaVisual";
import { Difficulty } from "./IdeaTile";
import { SafetyBadges } from "./SafetyBadges";

export function IdeaModal({
  idea,
  impact,
  onClose,
  onDone,
}: {
  idea: Idea;
  impact: { gramsDiverted: number; co2eGrams: number };
  onClose: () => void;
  onDone: () => void;
}) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={idea.title}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <IdeaVisual idea={idea} className="aspect-video w-full" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 p-5">
          <h2 className="text-xl font-bold">{idea.title}</h2>

          <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600">
            <span>{idea.minutes} min</span>
            <Difficulty level={idea.difficulty} />
            <span className="capitalize">{idea.type}</span>
          </div>

          <SafetyBadges safety={idea.safety} />

          <div className="text-sm">
            <span className="font-medium">You&apos;ll need: </span>
            {idea.toolsNeeded.length > 0
              ? idea.toolsNeeded.join(", ")
              : "no special tools"}
          </div>

          <button
            disabled={done}
            onClick={() => {
              onDone();
              setDone(true);
            }}
            className="w-full rounded-full bg-emerald-600 px-4 py-2.5 font-medium text-white transition hover:bg-emerald-700 disabled:bg-emerald-100 disabled:text-emerald-800"
          >
            {done
              ? `Added to your impact (+${impact.gramsDiverted} g)`
              : "I'm making this"}
          </button>

          <div className="border-t border-stone-200 pt-3 text-sm">
            <span className="text-stone-500">Source: </span>
            <a
              href={idea.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-900"
            >
              {idea.sourceName} ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

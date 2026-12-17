import type { Idea } from "@/lib/types";
import { IdeaVisual } from "./IdeaVisual";
import { SafetyBadges } from "./SafetyBadges";

export function Difficulty({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span
      aria-label={`Difficulty ${level} of 3`}
      className="tracking-widest text-emerald-600"
    >
      {"●".repeat(level)}
      <span className="text-stone-300">{"●".repeat(3 - level)}</span>
    </span>
  );
}

export function IdeaTile({
  idea,
  onSelect,
}: {
  idea: Idea;
  onSelect: (idea: Idea) => void;
}) {
  return (
    <button
      onClick={() => onSelect(idea)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <IdeaVisual idea={idea} className="aspect-[4/3] w-full shrink-0" />
      <div className="flex-1 space-y-2 p-3">
        <h3 className="font-semibold leading-snug">{idea.title}</h3>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span>{idea.minutes} min</span>
          <span aria-hidden>·</span>
          <Difficulty level={idea.difficulty} />
        </div>
        <SafetyBadges safety={idea.safety} compact />
      </div>
    </button>
  );
}

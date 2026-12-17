import type { Analysis, Idea } from "@/lib/types";
import { IdeaTile } from "./IdeaTile";

export function IdeaGrid({
  analysis,
  ideas,
  loading,
  onSelect,
  onOpenFilters,
}: {
  analysis: Analysis;
  ideas: Idea[];
  loading: boolean;
  onSelect: (idea: Idea) => void;
  onOpenFilters: () => void;
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[4/5] animate-pulse rounded-2xl bg-stone-200"
          />
        ))}
      </div>
    );
  }

  if (ideas.length === 0) {
    if (analysis.bestFate !== "reuse") {
      return (
        <div className="rounded-2xl bg-amber-50 p-5 text-sm text-amber-900 ring-1 ring-amber-200">
          <p className="font-semibold">DIY isn&apos;t the best move for this one.</p>
          <p className="mt-1">{analysis.disposalTip}</p>
        </div>
      );
    }
    return (
      <div className="rounded-2xl bg-white p-5 text-sm ring-1 ring-stone-200">
        <p className="font-semibold">No ideas match your current filters.</p>
        <p className="mt-1 text-stone-600">
          Try more tools, more time, or a higher skill level.
        </p>
        <button
          onClick={onOpenFilters}
          className="mt-3 rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Adjust filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {ideas.map((idea) => (
        <IdeaTile key={idea.id} idea={idea} onSelect={onSelect} />
      ))}
    </div>
  );
}

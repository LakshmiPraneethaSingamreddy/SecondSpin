import type { Tally } from "@/lib/types";

export function Header({
  tally,
  onOpenFilters,
}: {
  tally: Tally;
  onOpenFilters: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-stone-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span aria-hidden className="inline-block text-xl">♻️</span>
            <span className="text-lg font-extrabold tracking-tight">
              SecondSpin
            </span>
          </div>
          <p className="truncate text-xs text-stone-500">
            Scan it. Spin it. Not trash yet.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800"
            title="Estimated waste you've diverted"
          >
            {tally.items} {tally.items === 1 ? "item" : "items"} · {tally.grams} g
          </div>
          <button
            onClick={onOpenFilters}
            aria-label="Open your constraints"
            className="rounded-full bg-white px-3 py-1.5 text-sm font-medium ring-1 ring-stone-300 hover:ring-stone-400"
          >
            ⚙ Filters
          </button>
        </div>
      </div>
    </header>
  );
}

import type { Analysis } from "@/lib/types";
import { FateChip } from "./FateChip";

export function ResultCard({
  analysis,
  photoUrl,
}: {
  analysis: Analysis;
  photoUrl: string | null;
}) {
  return (
    <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200 sm:flex">
      <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-stone-100 to-emerald-50 sm:aspect-auto sm:w-48 sm:shrink-0">
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoUrl}
            alt="Your photo"
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden className="text-6xl">
            {analysis.emoji ?? "♻️"}
          </span>
        )}
      </div>

      <div className="flex-1 space-y-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl font-bold">{analysis.item}</h2>
          <FateChip fate={analysis.bestFate} />
        </div>

        <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-600">
          <div>
            <dt className="inline font-medium text-stone-800">Material: </dt>
            <dd className="inline">{analysis.material}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-stone-800">Condition: </dt>
            <dd className="inline capitalize">{analysis.condition}</dd>
          </div>
        </dl>

        <p className="text-sm">{analysis.fateReason}</p>

        <p className="rounded-xl bg-stone-50 p-3 text-xs text-stone-600">
          <span className="font-medium text-stone-800">
            {analysis.bestFate === "reuse"
              ? "Not reusing it? "
              : "If no safe reuse is practical: "}
          </span>
          {analysis.disposalTip}
        </p>

        <p className="text-xs text-stone-500">
          ≈ {analysis.impact.gramsDiverted} g waste diverted ·{" "}
          ≈ {analysis.impact.co2eGrams} g CO₂e avoided (estimate)
        </p>
      </div>
    </section>
  );
}

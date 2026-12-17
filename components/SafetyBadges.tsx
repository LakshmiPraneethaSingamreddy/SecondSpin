import type { Idea } from "@/lib/types";

export function SafetyBadges({
  safety,
  compact = false,
}: {
  safety: Idea["safety"];
  compact?: boolean;
}) {
  const base = `inline-flex items-center rounded-full font-medium ${
    compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
  }`;
  return (
    <div className="flex flex-wrap gap-1.5">
      {safety.kidSafe && (
        <span className={`${base} bg-emerald-50 text-emerald-700`}>
          Kid-safe
        </span>
      )}
      {safety.adultNeeded && (
        <span className={`${base} bg-amber-50 text-amber-800`}>
          Adult needed
        </span>
      )}
      {safety.foodSafe ? (
        <span className={`${base} bg-sky-50 text-sky-700`}>Food-safe</span>
      ) : (
        !compact && (
          <span className={`${base} bg-stone-100 text-stone-600`}>
            Not for food
          </span>
        )
      )}
    </div>
  );
}

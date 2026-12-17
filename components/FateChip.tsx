import type { Fate } from "@/lib/types";

export const FATE_META: Record<
  Fate,
  { label: string; emoji: string; cls: string }
> = {
  reuse: {
    label: "Reuse it",
    emoji: "🔁",
    cls: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  },
  repair: {
    label: "Repair it",
    emoji: "🛠️",
    cls: "bg-sky-100 text-sky-800 ring-sky-200",
  },
  donate: {
    label: "Donate it",
    emoji: "🎁",
    cls: "bg-violet-100 text-violet-800 ring-violet-200",
  },
  recycle: {
    label: "Recycle it",
    emoji: "♻️",
    cls: "bg-lime-100 text-lime-800 ring-lime-200",
  },
  dispose: {
    label: "Dispose safely",
    emoji: "🗑️",
    cls: "bg-amber-100 text-amber-900 ring-amber-200",
  },
};

export function FateChip({ fate }: { fate: Fate }) {
  const m = FATE_META[fate];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ring-1 ${m.cls}`}
    >
      <span aria-hidden>{m.emoji}</span>
      {m.label}
    </span>
  );
}

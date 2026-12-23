"use client";

import { useEffect } from "react";
import { ALL_TOOLS, type Constraints } from "@/lib/types";

const TIMES = [15, 30, 60, 120, 240];
const SKILLS: { v: 1 | 2 | 3; label: string }[] = [
  { v: 1, label: "Beginner" },
  { v: 2, label: "Comfortable" },
  { v: 3, label: "Pro" },
];

const chip = (on: boolean) =>
  `rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition ${
    on
      ? "bg-emerald-600 text-white ring-emerald-600"
      : "bg-white text-stone-700 ring-stone-300 hover:ring-stone-400"
  }`;

export function ConstraintsDrawer({
  open,
  onClose,
  value,
  onChange,
}: {
  open: boolean;
  onClose: () => void;
  value: Constraints;
  onChange: (c: Constraints) => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleTool = (t: string) =>
    onChange({
      ...value,
      tools: value.tools.includes(t)
        ? value.tools.filter((x) => x !== t)
        : [...value.tools, t],
    });

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/40" onClick={onClose}>
      <aside
        className="h-full w-full max-w-sm space-y-6 overflow-y-auto bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
        aria-label="Your constraints"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">What do you have?</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full px-2 py-1 text-stone-500 hover:bg-stone-100"
          >
            ✕
          </button>
        </div>

        <section>
          <h3 className="mb-2 text-sm font-semibold text-stone-700">Tools</h3>
          <p className="mb-2 text-xs text-stone-500">
            Select any tools to show ideas that use at least one. Select none to show all ideas.
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_TOOLS.map((t) => (
              <button
                key={t}
                onClick={() => toggleTool(t)}
                className={`${chip(value.tools.includes(t))} capitalize`}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-2 text-sm font-semibold text-stone-700">
            Time available
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onChange({ ...value, maxMinutes: null })}
              aria-label="Any amount of time"
              className={chip(value.maxMinutes === null)}
            >
              Any
            </button>
            {TIMES.map((m) => (
              <button
                key={m}
                onClick={() => onChange({ ...value, maxMinutes: m })}
                className={chip(value.maxMinutes === m)}
              >
                {m < 60 ? `${m} min` : `${m / 60} h`}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-2 text-sm font-semibold text-stone-700">
            Skill level
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onChange({ ...value, skill: null })}
              aria-label="Any skill level"
              className={chip(value.skill === null)}
            >
              Any
            </button>
            {SKILLS.map((s) => (
              <button
                key={s.v}
                onClick={() => onChange({ ...value, skill: s.v })}
                className={chip(value.skill === s.v)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
            <input
              type="checkbox"
              checked={value.withKids}
              onChange={(e) => onChange({ ...value, withKids: e.target.checked })}
              className="h-4 w-4 accent-emerald-600"
            />
            Making this with kids (kid-safe ideas only)
          </label>
        </section>

        <button
          onClick={onClose}
          className="w-full rounded-full bg-stone-900 px-4 py-2.5 font-medium text-white hover:bg-stone-800"
        >
          Done
        </button>
      </aside>
    </div>
  );
}

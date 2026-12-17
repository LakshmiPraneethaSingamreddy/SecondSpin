"use client";

import { useRef, useState } from "react";
import { SAMPLE_LABELS } from "@/lib/mock";

export function Uploader({
  onFile,
  onSample,
}: {
  onFile: (f: File) => void;
  onSample: (id: string) => void;
}) {
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = (f?: File | null) => {
    if (f && f.type.startsWith("image/")) onFile(f);
  };

  return (
    <div className="space-y-5">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          pick(e.dataTransfer.files?.[0]);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed px-6 py-14 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
          drag
            ? "border-emerald-500 bg-emerald-50"
            : "border-stone-300 bg-white hover:border-emerald-400"
        }`}
      >
        <span aria-hidden className="text-5xl">📷</span>
        <p className="text-lg font-semibold">Snap or drop a photo</p>
        <p className="text-sm text-stone-500">
          Point at anything you&apos;re about to throw away
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>

      <div>
        <p className="mb-2 text-center text-xs uppercase tracking-wide text-stone-400">
          or try a sample
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {SAMPLE_LABELS.map((s) => (
            <button
              key={s.id}
              onClick={() => onSample(s.id)}
              className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium ring-1 ring-stone-300 transition hover:ring-emerald-500"
            >
              <span aria-hidden>{s.emoji}</span> {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

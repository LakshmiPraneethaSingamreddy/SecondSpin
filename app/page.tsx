"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Uploader } from "@/components/Uploader";
import { ResultCard } from "@/components/ResultCard";
import { IdeaGrid } from "@/components/IdeaGrid";
import { IdeaModal } from "@/components/IdeaModal";
import { ConstraintsDrawer } from "@/components/ConstraintsDrawer";
import { analyzeImage, fetchIdeas, filterIdeas } from "@/lib/api";
import { downscaleImage } from "@/lib/image";
import { useLocalStorage } from "@/lib/useLocalStorage";
import {
  DEFAULT_CONSTRAINTS,
  type Analysis,
  type Constraints,
  type Idea,
  type Tally,
} from "@/lib/types";

export default function Home() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loadingIdeas, setLoadingIdeas] = useState(false);
  const [selected, setSelected] = useState<Idea | null>(null);
  const [drawer, setDrawer] = useState(false);

  const [constraints, setConstraints] = useLocalStorage<Constraints>(
    "ss:constraints-v3",
    DEFAULT_CONSTRAINTS
  );
  const visibleIdeas = useMemo(
    () => filterIdeas(ideas, constraints),
    [ideas, constraints]
  );
  const [tally, setTally] = useLocalStorage<Tally>("ss:tally", {
    items: 0,
    grams: 0,
    co2e: 0,
  });

  // Fetch once per analysis; constraint changes filter the result locally.
  useEffect(() => {
    if (!analysis) return;
    let cancelled = false;
    setLoadingIdeas(true);
    fetchIdeas(analysis)
      .then((list) => {
        if (!cancelled) setIdeas(list);
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setIdeas([]);
          setError(
            cause instanceof Error
              ? cause.message
              : "Couldn't load ideas. Please try again."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingIdeas(false);
      });
    return () => {
      cancelled = true;
    };
  }, [analysis]);

  async function run(input: { file?: File; sampleId?: string }) {
    setError(null);
    setAnalyzing(true);
    setAnalysis(null);
    setIdeas([]);
    try {
      let blob: Blob | undefined;
      if (input.file) {
        blob = await downscaleImage(input.file);
        setPhotoUrl(URL.createObjectURL(blob));
      } else {
        setPhotoUrl(null);
      }
      setAnalysis(await analyzeImage({ blob, sampleId: input.sampleId }));
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Couldn't analyze that photo. Please try another one."
      );
    } finally {
      setAnalyzing(false);
    }
  }

  function reset() {
    setAnalysis(null);
    setPhotoUrl(null);
    setIdeas([]);
    setLoadingIdeas(false);
    setSelected(null);
    setError(null);
  }

  function addImpact() {
    if (!analysis) return;
    setTally((t) => ({
      items: t.items + 1,
      grams: t.grams + analysis.impact.gramsDiverted,
      co2e: t.co2e + analysis.impact.co2eGrams,
    }));
  }

  return (
    <>
      <Header tally={tally} onOpenFilters={() => setDrawer(true)} />

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200"
          >
            {error}
          </div>
        )}

        {!analysis && !analyzing && (
          <>
            <div className="space-y-2 pt-4 text-center">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Waste isn&apos;t done until you say so.
              </h1>
              <p className="text-stone-600">
                Scan an item. We&apos;ll tell you whether to reuse, repair,
                donate, recycle or bin it, and show DIY ideas that fit the tools
                you actually have.
              </p>
            </div>
            <Uploader
              onFile={(file) => run({ file })}
              onSample={(sampleId) => run({ sampleId })}
            />
          </>
        )}

        {analyzing && (
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-white py-16 shadow-sm ring-1 ring-stone-200">
            <span aria-hidden className="inline-block animate-spin text-5xl">
              ♻️
            </span>
            <p className="font-medium">Spinning up your item&hellip;</p>
          </div>
        )}

        {analysis && (
          <>
            <ResultCard analysis={analysis} photoUrl={photoUrl} />

            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  {analysis.bestFate === "reuse"
                    ? "Give it a second spin"
                    : "Optional reuse ideas"}
                </h2>
                <button
                  onClick={() => setDrawer(true)}
                  className="text-sm font-medium text-emerald-700 hover:underline"
                >
                  Adjust filters
                </button>
              </div>
              {analysis.bestFate !== "reuse" && visibleIdeas.length > 0 && (
                <p className="text-sm text-stone-600">
                  These projects are optional; they don&apos;t change the
                  recommended next step above.
                </p>
              )}
              <IdeaGrid
                analysis={analysis}
                ideas={visibleIdeas}
                hasIdeasBeforeFilters={ideas.length > 0}
                loading={loadingIdeas}
                onSelect={setSelected}
                onOpenFilters={() => setDrawer(true)}
              />
            </section>

            <div className="pt-2 text-center">
              <button
                onClick={reset}
                className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-800"
              >
                Scan another item
              </button>
            </div>
          </>
        )}
      </main>

      <ConstraintsDrawer
        open={drawer}
        onClose={() => setDrawer(false)}
        value={constraints}
        onChange={setConstraints}
      />

      {selected && analysis && (
        <IdeaModal
          idea={selected}
          impact={analysis.impact}
          onClose={() => setSelected(null)}
          onDone={addImpact}
        />
      )}
    </>
  );
}

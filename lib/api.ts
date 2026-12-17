import type { Analysis, Constraints, Idea } from "./types";
import { MOCK_IDEAS, SAMPLES } from "./mock";

// THE SWAP POINT.
// Day 2: replace the bodies of these two functions with
//   fetch("/api/analyze", { method: "POST", body: formData })
//   fetch("/api/ideas",   { method: "POST", body: JSON.stringify({ analysis, constraints }) })
// Nothing else in the UI needs to change.

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function analyzeImage(input: {
  blob?: Blob;
  sampleId?: string;
}): Promise<Analysis> {
  await sleep(1400);
  const id =
    input.sampleId ??
    // real photos get a pseudo-random reusable sample until the backend exists
    (input.blob && input.blob.size % 2 === 1 ? "jar" : "bottle");
  return SAMPLES[id];
}

export async function fetchIdeas(
  analysis: Analysis,
  c: Constraints
): Promise<Idea[]> {
  await sleep(900);
  return (MOCK_IDEAS[analysis.id] ?? []).filter(
    (idea) =>
      idea.toolsNeeded.every((t) => c.tools.includes(t)) &&
      idea.minutes <= c.maxMinutes &&
      idea.difficulty <= c.skill &&
      (!c.withKids || idea.safety.kidSafe)
  );
}

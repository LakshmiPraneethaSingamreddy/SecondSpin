import type { Analysis, Constraints, Idea } from "./types";
import { ALL_TOOLS } from "./types";
import { MOCK_IDEAS, SAMPLES } from "./mock";
import {
  analysisSchema,
  apiErrorSchema,
  ideasResponseSchema,
} from "./schemas";
import type { ZodType } from "zod";

const IDEA_SEARCH_CONSTRAINTS: Constraints = {
  tools: ALL_TOOLS,
  maxMinutes: 240,
  skill: 3,
  withKids: false,
};

async function readResponse<T>(
  response: Response,
  schema: ZodType<T>,
  fallbackMessage: string
): Promise<T> {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error(fallbackMessage);
  }

  if (!response.ok) {
    const apiError = apiErrorSchema.safeParse(payload);
    throw new Error(
      apiError.success ? apiError.data.error.message : fallbackMessage
    );
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new Error(fallbackMessage);
  }
  return parsed.data;
}

function filterIdeas(ideas: Idea[], constraints: Constraints) {
  return ideas.filter(
    (idea) =>
      (constraints.tools.length === 0 ||
        idea.toolsNeeded.length === 0 ||
        idea.toolsNeeded.some((tool) => constraints.tools.includes(tool))) &&
      (constraints.maxMinutes === null ||
        idea.minutes <= constraints.maxMinutes) &&
      (constraints.skill === null || idea.difficulty <= constraints.skill) &&
      (!constraints.withKids || idea.safety.kidSafe)
  );
}

export async function analyzeImage(input: {
  blob?: Blob;
  sampleId?: string;
}): Promise<Analysis> {
  if (input.sampleId) {
    const sample = SAMPLES[input.sampleId];
    if (!sample) throw new Error("That sample item is not available.");
    await new Promise((resolve) => setTimeout(resolve, 1400));
    return sample;
  }

  if (!input.blob) throw new Error("Choose an image to analyze.");

  const formData = new FormData();
  const extension =
    input.blob.type === "image/png"
      ? "png"
      : input.blob.type === "image/webp"
        ? "webp"
        : "jpg";
  formData.append("image", input.blob, `upload.${extension}`);

  let response: Response;
  try {
    response = await fetch("/api/analyze", {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Could not reach image analysis. Check your connection.");
  }

  return readResponse(
    response,
    analysisSchema,
    "Image analysis returned an invalid response."
  );
}

export async function fetchIdeas(analysis: Analysis): Promise<Idea[]> {
  if (analysis.id in SAMPLES) {
    return MOCK_IDEAS[analysis.id] ?? [];
  }

  let response: Response;
  try {
    response = await fetch("/api/ideas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        analysis,
        constraints: IDEA_SEARCH_CONSTRAINTS,
      }),
    });
  } catch {
    throw new Error("Could not reach idea search. Check your connection.");
  }

  return readResponse(
    response,
    ideasResponseSchema,
    "Idea search returned an invalid response."
  );
}

export { filterIdeas };

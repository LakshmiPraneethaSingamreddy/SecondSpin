import { z } from "zod";

const fateSchema = z.enum(["reuse", "repair", "donate", "recycle", "dispose"]);
const conditionSchema = z.enum(["clean", "dirty", "damaged"]);
const toolSchema = z.enum([
  "scissors",
  "glue",
  "tape",
  "paint",
  "knife",
  "drill",
]);

export function isSafeHttpsUrl(value: string) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      host.length > 0 &&
      host !== "localhost" &&
      !host.endsWith(".localhost") &&
      !host.endsWith(".local") &&
      !/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host) &&
      !host.includes(":")
    );
  } catch {
    return false;
  }
}

const safeUrlSchema = z.string().url().refine(isSafeHttpsUrl);

export const analysisSchema = z
  .object({
    id: z.string().min(1).max(100),
    item: z.string().trim().min(1).max(120),
    emoji: z.string().max(16).optional(),
    material: z.string().trim().min(1).max(120),
    resinCode: z.string().max(3).optional(),
    condition: conditionSchema,
    bestFate: fateSchema,
    fateReason: z.string().trim().min(1).max(600),
    disposalTip: z.string().trim().min(1).max(600),
    ideaSearchQueries: z
      .object({
        articles: z.string().trim().max(180),
        videos: z.string().trim().max(180),
      })
      .strict(),
    impact: z.object({
      gramsDiverted: z.number().finite().min(0).max(100000),
      co2eGrams: z.number().finite().min(0).max(100000),
    }).strict(),
  })
  .strict();

export const analysisPayloadSchema = analysisSchema.omit({ id: true });

export const analysisModelPayloadSchema = analysisPayloadSchema.extend({
  emoji: z.string().max(16).nullable(),
  resinCode: z.string().max(3).nullable(),
});

export const ideaSchema = z
  .object({
    id: z.string().min(1).max(100),
    title: z.string().trim().min(1).max(200),
    thumbnail: safeUrlSchema.optional(),
    emoji: z.string().max(16).optional(),
    sourceUrl: safeUrlSchema,
    sourceName: z.string().trim().min(1).max(120),
    type: z.enum(["article", "video"]),
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    minutes: z.number().int().min(1).max(1440),
    toolsNeeded: z.array(toolSchema).max(6),
    safety: z
      .object({
        foodSafe: z.boolean(),
        kidSafe: z.boolean(),
        adultNeeded: z.boolean(),
      })
      .strict(),
  })
  .strict();

export const ideasResponseSchema = z.array(ideaSchema).max(12);

export const constraintsSchema = z
  .object({
    tools: z.array(toolSchema).max(6),
    maxMinutes: z.number().int().min(1).max(1440).nullable(),
    skill: z.union([z.literal(1), z.literal(2), z.literal(3)]).nullable(),
    withKids: z.boolean(),
  })
  .strict();

export const ideasRequestSchema = z
  .object({
    analysis: analysisSchema,
    constraints: constraintsSchema,
  })
  .strict();

export const apiErrorSchema = z
  .object({
    error: z
      .object({
        code: z.string(),
        message: z.string(),
      })
      .strict(),
  })
  .strict();

export const ideaCurationSchema = z
  .object({
    ideas: z
      .array(
        z
          .object({
            candidateId: z.string().min(1).max(100),
            difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
            minutes: z.number().int().min(1).max(1440),
            toolsNeeded: z.array(toolSchema).max(6),
            safety: z
              .object({
                foodSafe: z.boolean(),
                kidSafe: z.boolean(),
                adultNeeded: z.boolean(),
              })
              .strict(),
          })
          .strict()
      )
      .max(12),
  })
  .strict();

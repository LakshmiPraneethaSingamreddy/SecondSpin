export type Fate = "reuse" | "repair" | "donate" | "recycle" | "dispose";

export type Analysis = {
  id: string; // sample id on Day 1; can be a request id once the backend exists
  item: string;
  emoji?: string;
  material: string;
  resinCode?: string;
  condition: "clean" | "dirty" | "damaged";
  bestFate: Fate;
  fateReason: string;
  disposalTip: string;
  impact: { gramsDiverted: number; co2eGrams: number }; // estimates
};

export type Idea = {
  id: string;
  title: string;
  thumbnail?: string; // og:image or video thumbnail; falls back to a gradient
  emoji?: string;
  sourceUrl: string;
  sourceName: string;
  type: "article" | "video";
  difficulty: 1 | 2 | 3;
  minutes: number;
  toolsNeeded: string[];
  safety: { foodSafe: boolean; kidSafe: boolean; adultNeeded: boolean };
};

export type Constraints = {
  tools: string[];
  maxMinutes: number;
  skill: 1 | 2 | 3;
  withKids: boolean;
};

export type Tally = { items: number; grams: number; co2e: number };

export const ALL_TOOLS = ["scissors", "glue", "tape", "paint", "knife", "drill"];

export const DEFAULT_CONSTRAINTS: Constraints = {
  tools: ["scissors", "glue", "tape"],
  maxMinutes: 60,
  skill: 2,
  withKids: false,
};

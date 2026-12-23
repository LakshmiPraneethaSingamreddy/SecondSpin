import type { Analysis, Idea } from "./types";

// Day 1 mock data. All source links are placeholders (example.com).
// Tomorrow these come from the real /api/analyze and /api/ideas routes.

export const SAMPLE_LABELS = [
  { id: "bottle", label: "Plastic bottle", emoji: "🧴" },
  { id: "jar", label: "Glass jar", emoji: "🫙" },
  { id: "pizza", label: "Greasy pizza box", emoji: "🍕" },
  { id: "battery", label: "AA batteries", emoji: "🔋" },
];

export const SAMPLES: Record<string, Analysis> = {
  bottle: {
    id: "bottle",
    item: "Plastic water bottle",
    emoji: "🧴",
    material: "PET plastic (#1)",
    resinCode: "1",
    condition: "clean",
    bestFate: "reuse",
    fateReason:
      "Clean PET is sturdy and easy to cut, so it is worth more reused at home than recycled.",
    disposalTip:
      "If you don't reuse it: rinse it, keep the cap on, and put it in curbside recycling.",
    ideaSearchQueries: {
      articles: "plastic bottle pencil holder planter upcycle DIY instructions",
      videos: "plastic bottle self watering planter upcycle tutorial",
    },
    impact: { gramsDiverted: 25, co2eGrams: 80 },
  },
  jar: {
    id: "jar",
    item: "Glass food jar",
    emoji: "🫙",
    material: "Glass",
    condition: "clean",
    bestFate: "reuse",
    fateReason:
      "Glass jars are airtight and durable, which makes them better as storage than as cullet.",
    disposalTip:
      "If you don't reuse it: remove the lid, rinse, and put it in glass recycling.",
    ideaSearchQueries: {
      articles: "glass jar storage planter reuse DIY project ideas",
      videos: "glass jar upcycle planter lantern DIY tutorial",
    },
    impact: { gramsDiverted: 180, co2eGrams: 120 },
  },
  pizza: {
    id: "pizza",
    item: "Greasy pizza box",
    emoji: "🍕",
    material: "Corrugated cardboard (food-soiled)",
    condition: "dirty",
    bestFate: "dispose",
    fateReason:
      "Grease soaks into the fibers and contaminates the paper recycling stream.",
    disposalTip:
      "Tear off the clean lid and recycle it. Compost the greasy base if your area accepts it, otherwise bin it.",
    ideaSearchQueries: { articles: "", videos: "" },
    impact: { gramsDiverted: 60, co2eGrams: 40 },
  },
  battery: {
    id: "battery",
    item: "AA batteries",
    emoji: "🔋",
    material: "Alkaline cells (metal casing)",
    condition: "damaged",
    bestFate: "recycle",
    fateReason:
      "Batteries can start fires in bins and trucks, and their metals can be recovered.",
    disposalTip:
      "Never put them in the bin. Tape the terminals and take them to a battery drop-off point.",
    ideaSearchQueries: { articles: "", videos: "" },
    impact: { gramsDiverted: 23, co2eGrams: 90 },
  },
};

const src = (path: string) => `https://example.com/mock/${path}`;

export const MOCK_IDEAS: Record<string, Idea[]> = {
  bottle: [
    {
      id: "b1",
      title: "Self-watering herb planter",
      emoji: "🌿",
      sourceUrl: src("self-watering-planter"),
      sourceName: "example.com (mock)",
      type: "video",
      difficulty: 1,
      minutes: 15,
      toolsNeeded: ["scissors"],
      safety: { foodSafe: false, kidSafe: true, adultNeeded: false },
    },
    {
      id: "b2",
      title: "Backyard bird feeder",
      emoji: "🐦",
      sourceUrl: src("bird-feeder"),
      sourceName: "example.com (mock)",
      type: "article",
      difficulty: 1,
      minutes: 20,
      toolsNeeded: ["scissors", "tape"],
      safety: { foodSafe: false, kidSafe: true, adultNeeded: false },
    },
    {
      id: "b3",
      title: "Desk pencil organizer",
      emoji: "✏️",
      sourceUrl: src("desk-organizer"),
      sourceName: "example.com (mock)",
      type: "article",
      difficulty: 1,
      minutes: 30,
      toolsNeeded: ["scissors", "glue"],
      safety: { foodSafe: false, kidSafe: true, adultNeeded: false },
    },
    {
      id: "b4",
      title: "Coin piggy bank",
      emoji: "🐷",
      sourceUrl: src("piggy-bank"),
      sourceName: "example.com (mock)",
      type: "video",
      difficulty: 2,
      minutes: 40,
      toolsNeeded: ["scissors", "paint"],
      safety: { foodSafe: false, kidSafe: true, adultNeeded: false },
    },
    {
      id: "b5",
      title: "Hanging vertical garden",
      emoji: "🪴",
      sourceUrl: src("vertical-garden"),
      sourceName: "example.com (mock)",
      type: "article",
      difficulty: 3,
      minutes: 120,
      toolsNeeded: ["knife", "drill"],
      safety: { foodSafe: false, kidSafe: false, adultNeeded: true },
    },
    {
      id: "b6",
      title: "Kitchen funnel and scoop",
      emoji: "🥄",
      sourceUrl: src("funnel-scoop"),
      sourceName: "example.com (mock)",
      type: "video",
      difficulty: 1,
      minutes: 10,
      toolsNeeded: ["scissors"],
      safety: { foodSafe: true, kidSafe: false, adultNeeded: true },
    },
  ],
  jar: [
    {
      id: "j1",
      title: "Pantry storage jars with labels",
      emoji: "🏷️",
      sourceUrl: src("pantry-jars"),
      sourceName: "example.com (mock)",
      type: "video",
      difficulty: 1,
      minutes: 10,
      toolsNeeded: [],
      safety: { foodSafe: true, kidSafe: true, adultNeeded: false },
    },
    {
      id: "j2",
      title: "Windowsill herb jar",
      emoji: "🌱",
      sourceUrl: src("herb-jar"),
      sourceName: "example.com (mock)",
      type: "article",
      difficulty: 1,
      minutes: 20,
      toolsNeeded: [],
      safety: { foodSafe: false, kidSafe: true, adultNeeded: false },
    },
    {
      id: "j3",
      title: "Painted tea-light lantern",
      emoji: "🏮",
      sourceUrl: src("jar-lantern"),
      sourceName: "example.com (mock)",
      type: "video",
      difficulty: 2,
      minutes: 40,
      toolsNeeded: ["glue", "paint"],
      safety: { foodSafe: false, kidSafe: false, adultNeeded: true },
    },
    {
      id: "j4",
      title: "Homemade soy candle",
      emoji: "🕯️",
      sourceUrl: src("jar-candle"),
      sourceName: "example.com (mock)",
      type: "article",
      difficulty: 2,
      minutes: 45,
      toolsNeeded: ["scissors"],
      safety: { foodSafe: false, kidSafe: false, adultNeeded: true },
    },
    {
      id: "j5",
      title: "Pump soap dispenser",
      emoji: "🧼",
      sourceUrl: src("soap-dispenser"),
      sourceName: "example.com (mock)",
      type: "article",
      difficulty: 3,
      minutes: 30,
      toolsNeeded: ["drill"],
      safety: { foodSafe: false, kidSafe: false, adultNeeded: true },
    },
  ],
  // pizza and battery intentionally have no DIY ideas: the decision engine
  // should steer people to correct disposal instead.
};

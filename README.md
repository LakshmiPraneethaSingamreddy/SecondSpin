# SecondSpin

**Scan it. Spin it. Not trash yet.**
Waste isn't done until you say so.

Snap a photo of an item. SecondSpin decides its best fate (reuse, repair,
donate, recycle, dispose) and, when reuse wins, shows DIY ideas filtered by the
tools, time and skill you actually have, each with safety badges and a source link.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Open it on your phone via your LAN IP to test the camera flow.

## Status: Day 1 (frontend, mocked)

Everything runs on mock data in `lib/mock.ts`. The two functions in
`lib/api.ts` (`analyzeImage`, `fetchIdeas`) are the only swap point for the
backend. Source links in the mock data are placeholders (`example.com`).

Try the sample buttons: the bottle and jar show DIY tiles; the pizza box and
batteries show the "DIY isn't the best move" path.

## Structure

```
app/            page, layout, global css
components/     Uploader, ResultCard, IdeaGrid/Tile/Modal, ConstraintsDrawer, ...
lib/types.ts    the data contract (Analysis, Idea, Constraints)
lib/mock.ts     mock items and ideas
lib/api.ts      swap point for the real backend
lib/image.ts    client-side downscale to ~1024px
```

## Roadmap

- Day 2: `/api/analyze` (vision LLM + Zod) and `/api/ideas` (search + YouTube + og:image + LLM ranking)
- Day 3: constraint-aware ranking, safety badges from real data, error states
- Day 4: polish, demo video, submit

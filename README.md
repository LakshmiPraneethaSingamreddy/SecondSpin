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

## Status: Day 2 (API integration)

The sample buttons still use mock data in `lib/mock.ts`. Uploaded photos use
the OpenAI vision API, and idea searches use Tavily Search and the YouTube Data
API. Configure the server-side keys in `.env.local` using `.env.example` as a
template. Never use `NEXT_PUBLIC_` prefixes for these keys.

The API limits uploads to JPEG, PNG, or WebP images no larger than 5 MB.
Idea results are fetched once per analyzed item and filtered locally as the
user changes constraints. Image analysis also generates separate article and
video search queries. Safe reuse ideas can be shown as optional even when the
recommended fate is recycle; they do not replace the recommended next step.

## Structure

```
app/            page, layout, global css
components/     Uploader, ResultCard, IdeaGrid/Tile/Modal, ConstraintsDrawer, ...
lib/types.ts    the data contract (Analysis, Idea, Constraints)
lib/schemas.ts  runtime validation for API payloads and responses
app/api/        OpenAI analysis and Tavily/YouTube idea routes
lib/mock.ts     mock items and ideas
lib/api.ts      swap point for the real backend
lib/image.ts    client-side downscale to ~1024px
```

## Roadmap

- Day 3: validate provider credentials and real-photo results; improve idea safety data
- Day 4: polish, demo video, submit

The in-memory API rate limit is suitable for local testing only. Use a shared
rate-limit store before deploying multiple server instances.

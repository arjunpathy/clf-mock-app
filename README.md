# CLF-C02 mock exam

A mobile-friendly practice app for the AWS Certified Cloud Practitioner (CLF-C02) exam. Questions come in batches of 20, drawn from a question bank weighted the same way as the real exam (Cloud Concepts, Security & Compliance, Cloud Technology & Services, Billing/Pricing/Support). Your attempt history — which questions you got, your answers, and your score per domain — is saved on your device.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: Next.js (auto-detected). No environment variables needed.
4. Deploy.

Or, with the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## How it works

- **Batching**: `lib/batch.ts` shuffles the full question pool once, then hands out 20 questions at a time. When the pool runs out it reshuffles and starts a new cycle, so you keep seeing every question but in a new order each pass.
- **History**: `lib/storage.ts` saves each completed batch (questions asked, your selected options, whether each was correct, and domain breakdown) to `localStorage`, so it persists across visits on the same device/browser. Nothing is sent to a server.
- **Adding questions**: extend the `QUESTIONS` array in `data/questions.ts`. Each question needs a unique `id`, a `domain` (`CC` | `SEC` | `TECH` | `BILL`), a `type` (`single` or `multi`), `options`, the correct `answer` indices, and an `explanation`.

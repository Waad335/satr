# SATR (ستر)

**Check before you trust.** · **اتأكد قبل ما تثق.**

SATR helps people understand suspicious messages, links, and job offers, in Arabic and English, with the reasons shown.

## Status

Milestone **M1 — Foundation** (see `docs/roadmap.md`). Analyzers are not built yet.

## Getting started

```bash
npm install          # .npmrc sets legacy-peer-deps (see docs/architecture.md, ADR-004)
cp .env.example .env.local
npm run dev          # http://localhost:3000 → redirects to /ar or /en
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint (Next.js rules + TypeScript) |
| `npm run typecheck` | TypeScript, strict mode |
| `npm test` | Unit tests (Vitest) |
| `npm run build` | Production build |

## Documentation

- `docs/product-brief.md` — scope, user journeys, principles, SOS
- `docs/architecture.md` — ADRs, risk engine design, security boundaries
- `docs/privacy-and-data.md` — what we store and why
- `docs/threat-intel-sources.md` — provider register (terms checked before integration)
- `docs/roadmap.md` — milestones and acceptance criteria

## Important

SATR gives educational risk indicators. It never guarantees that something is safe, and it does not replace official channels.

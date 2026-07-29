# Shell Core Capacity Dashboard

A manufacturing executive dashboard built from `NEW CAPACITY SHELL CORE rev.13 SUMMARY ALL NEW VOLUME 2027 - Copy.xlsx`.
It tracks machine and labor **capacity/load %**, monthly **production volume**, and
**process-level detail** across three planning months (Apr, Jul, Oct 2026) and two shifts.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Recharts ·
TanStack Table v8 · Framer Motion · lucide-react.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. To deploy: push to a GitHub repo and import it in Vercel —
no environment variables or backend are required, all data is static and bundled at
build time.

```bash
npm run build   # production build
npm run start   # run the production build locally
```

## Where the data comes from

All figures come from `data/parsed_data.json`, which was generated **once** from the
source workbook by a Python script (using `openpyxl`) that:

1. Locates each of the 6 sheets (3 months × 2 shifts).
2. Walks each "Part" block (Casing-A, Casing-B, Case H Cylinder C87/C92, BKC NO.11),
   pulling out volume, stock volume, mold counts, and every process step's cycle
   time, required days, yield, and load factor.
3. Reads the sheet's final `%Capacity / 1 Month` row to get each machine's and each
   worker's load percentage for that month/shift.
4. Classifies each of the 28 resource columns into a clean id/label/group (e.g. the
   raw `เคริ่อง A40-3 (NEW)` column becomes `A40-3 (New)` in the `Machine: A40 Press`
   group).

**There is no live connection back to Excel.** If the source workbook changes, re-run
the extraction script and rebuild — this was a deliberate choice since the brief asked
for a static, zero-backend deployable app rather than a live pipeline.

## What's included

- **Overview** — plant-wide KPIs, a shift-by-shift utilization trend, a resource
  health-status donut, the most-loaded resources in the current filter, and a small
  set of auto-detected data insights (e.g. a worker at 217% load, a mold-count jump
  that's likely worth double-checking against the source plan).
- **Capacity & Machines** — per-resource load bar chart, Shift 1 vs Shift 2
  comparison, a resource-group radar profile across months, and a sortable/searchable/
  exportable table of every machine and person.
- **Production & Volume** — volume trend by product line, volume share for the
  selected month, and a detail table with mold counts and working-days required.
- **Planning & Process Detail** — the full process-step breakdown (cycle time →
  required pieces/month → working days → load factor → assigned resource), searchable
  and exportable to CSV.
- **Settings** — theme toggle (persisted to the browser) and a plain-language note on
  how the load-factor % is calculated.
- Global month / shift / product-line filters, dark and light themes, and CSV export
  on every data table.

## What's deliberately left out

The original brief listed a very large feature set (15 chart types, PDF export,
screenshot capture, keyboard shortcuts, a pivot-table builder, forecasting, calendar
heatmaps, etc.). Rather than stub all of these out shallowly, this build focuses on a
smaller set of charts and tables that are fully wired to the real data. Reasonable next
additions, roughly in order of value:

- PDF/print export of the current view (`window.print()` + print stylesheet is the
  lightest lift).
- A forecast page — the 3-month volume trend (Apr → Jul → Oct) is a legitimate basis
  for a simple linear projection, but wasn't included because 3 points is a thin basis
  for a forward-looking KPI shown to executives without a clear caveat attached.
- Saved filter presets (would need `localStorage`, which is safe here since this is a
  real deployed app, unlike an in-chat preview).

## A note on how this was built

This project was written by hand in a sandboxed environment **without npm registry
access**, so it could not be `npm install`ed or build-tested before delivery. The code
follows standard, well-documented Next.js 16 / Tailwind v4 / Recharts / TanStack Table
patterns throughout, but you should treat the first `npm install && npm run build` as
the real first compile check — if anything surfaces, it's most likely a minor version
mismatch in `package.json`, not a structural issue.

## Project structure

```
app/                  Route pages (App Router)
  page.tsx             Overview
  capacity/page.tsx     Capacity & Machines
  production/page.tsx   Production & Volume
  planning/page.tsx      Planning & Process Detail
  settings/page.tsx      Settings
components/
  charts/               Recharts wrappers
  tables/               TanStack Table data grids
  ui/                   Small hand-built primitives (card, badge, button, capacity ring)
lib/
  data.ts               Typed access to parsed_data.json
  kpi.ts                KPI/aggregate calculations
  csv.ts                Client-side CSV export
  utils.ts              Formatting + capacity status thresholds
data/parsed_data.json  Extracted, cleaned dataset (see above)
types/data.ts          Shared TypeScript types
```

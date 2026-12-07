# FreedomFund — Financial Freedom Website

A clean, dependency-free static website about financial freedom: what it means,
the system to get there, and interactive tools to run your own numbers.

## What's inside

- **The 5 pillars** — track, spend intentionally, clear expensive debt, build a safety net, invest the gap
- **A 7-step roadmap** — from knowing your numbers to reaching your FI number
- **FI number calculator** — 25× annual expenses, with an estimate of how long consistent monthly investing takes to get there (compound growth, monthly)
- **50/30/20 budget splitter** — needs / wants / savings & debt for any take-home income
- **Monthly freedom checklist** and an FAQ (4% rule, debt vs. investing, savings rate)

## Run it locally

No build step. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and structure |
| `styles.css` | Styling (responsive, no frameworks) |
| `script.js` | Calculators and checklist logic |

## View it live

If GitHub Pages is enabled for this repository (Settings → Pages → deploy from `main`),
the site is published at `https://nadliw45.github.io/financial-freedom/`.

> Education only — not financial advice.

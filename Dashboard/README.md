# Zippto Night Owl Executive Analytics Dashboard

A React + TypeScript + Vite dashboard for the Zippto Night Owl case analysis.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/pages/`: Overview, City Economics, Hourly Analysis, Experiment, Customer Insights, Scenarios, Methodology
- `src/components/`: reusable layout and KPI/decision components
- `src/data/`: validated case outputs and chart data
- `src/context/`: shared dashboard filters
- `public/assets/`: supporting methodology, validation and decision documents

## Data and interpretation

The dashboard uses the cleaned, validated analytical outputs included in `src/data/`. Read the Methodology page and the supporting documents under `public/assets/aistudio/` before interpreting causal or scenario claims. Store-cost scenarios are assumption-dependent; the observational data do not establish the causal effect of launching night delivery.

## Configuration

No environment variables are required for the dashboard's core views. `.env.example` contains placeholders only and should not be populated with secrets unless a feature explicitly requires them.

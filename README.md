# Zippto Night Owl | Executive Analytics & Decision Support

**Project:** An 8-week analysis of late-night delivery economics, customer behaviour, and a free-delivery growth experiment.

**Live dashboard:** [Open the Zippto Night Owl Dashboard](https://zipptoanalyticsdashboard.ai.studio)

## Project overview

This project evaluates the economics and operational performance of Zippto's midnight-to-4 AM delivery operations. It examines customer behaviour, city-level profitability, delivery performance, refunds, and the impact of a free-delivery experiment.

The objective is to support a practical business decision: whether to continue subsidising night deliveries, modify the operating model, or reconsider the economics of the service.

## Repository contents

- `Dashboard/` — Complete React, TypeScript and Vite dashboard source.
- `Dashboard/README.md` — Instructions for running and building the dashboard locally.
- `analysis/official/Official_12_Answers.md` — Final answers to the official 12 questions.
- `analysis/official/Official_12_Validation_Log.md` — Validation status, checks and analytical caveats.
- `analysis/final/Final_Decision_Summary.md` — Executive recommendation and proposed holdback experiment.
- `analysis/final/Final_Validated_Findings.md` — Detailed findings, statistical evidence and limitations.
- `analysis/final/CFO_Decision_Memo.md` — Business decision memo for executive review.
- `data/README.md` — Dataset availability and reproduction notes.

## Executive conclusion

The analysis does not support unconditional expansion of the current night-delivery model or continued blanket free delivery.

The recommended decision is to **withdraw the blanket night-delivery fee waiver for subsidised users in stages**, while retaining a randomised 10% holdback for four weeks as a safety monitor.

The analysis estimates that free delivery reduces total contribution by ₹7.47 per assigned user over eight weeks. The estimated night-only contribution impact is more negative, at ₹12.48 per user.

Store consolidation, shorter operating hours and shutting down night operations are not recommended at this stage. These decisions require verified avoidable-cost and customer-retention evidence that the available data do not establish.

## Key findings

- 316,981 delivered orders remained after cleaning.
- Night orders represented 16.89% of delivered orders since launch.
- Night average order value was ₹475.08, compared with ₹575.30 during the day.
- Night contribution after store costs was -₹21.52 per order, compared with ₹97.17 during the day.
- Free delivery increased night orders per assigned user by 14.85%, but reduced night contribution per user.
- Hyderabad recorded the most negative city-level night contribution per order.

See the official answer sheet and final validated findings for definitions and qualifications.

## Important analytical caveats

- The experiment evaluates a fee waiver among users who already had night delivery. It does not establish the causal effect of launching night delivery.
- Total-contribution evidence is weaker than night-only contribution evidence after multiple-testing correction.
- Customer backlash, retention changes and behaviour after fee withdrawal remain unmeasured.
- Store and operating-hour scenarios are assumption-dependent sensitivities, not forecasts or probabilities.
- Failure to detect statistically significant differences in store demand does not prove equal demand or establish that remaining stores can absorb displaced orders.
- Four weeks of holdback monitoring cannot establish every longer-term effect, including retention and total-contribution benefit.

## Reproducing the dashboard locally

Requirements: Node.js 20+ and npm.

From the `Dashboard/` directory:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To create and preview a production build:

```bash
npm run build
npm run preview
```

For further setup details, see [`Dashboard/README.md`](Dashboard/README.md).

## Data handling

The original competition dataset and row-level derived extracts are not included in this public repository. Reproduction of the underlying analysis requires the authorised competition dataset.

See `data/README.md` for details.

## Project status

The live dashboard is deployed, and its complete application source is included in this repository. The official answer summary, validation log, final findings and decision documentation are also included.

The raw competition dataset is intentionally excluded. The repository does not currently include the complete executable SQL and notebook analysis package.

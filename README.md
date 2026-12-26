# Zippto Night Owl | Executive Analytics & Decision Support

**Project:** An 8-week analysis of late-night delivery economics, customer behaviour, and a free-delivery growth experiment.

**Live dashboard:** [https://zipptoanalyticsdash.ai.studio](https://zipptoanalyticsdashboard.ai.studio)

## Repository contents

- `analysis/official/Official_12_Answers.md` — official 12-question answer summary.
- `analysis/official/Official_12_Validation_Log.md` — validation status and caveats.
- `analysis/final/Final_Decision_Summary.md` — decision recommendation and holdback design.
- `analysis/final/Final_Validated_Findings.md` — final findings and limitations.
- `dashboard/README.md` — live dashboard link and source packaging status.
- `data/README.md` — data availability and redistribution note.

## Executive conclusion

The analysis does not support unconditional expansion of the current night-delivery model. The final recommendation is to end the blanket night fee waiver for subsidised users in stages, with a randomised 10% holdback for four weeks as a safety monitor. Store consolidation, shorter hours, and shutting down night operations are not supported without verified avoidable-cost and demand-retention evidence.

## Important analytical caveats

- The experiment tests a fee waiver among users who already had night delivery. It does not establish the causal effect of launching night delivery.
- Total-contribution evidence is weaker than night-only contribution evidence after multiplicity correction.
- Customer backlash after fee withdrawal remains unmeasured.
- Store and hour scenarios are assumption-dependent sensitivities, not forecasts or probabilities.
- Failure to detect a statistically significant departure from equal store demand does not prove equal demand or prove that remaining stores can absorb displaced orders.

## Data handling

The raw competition dataset and row-level derived extracts are not included. Reproduction requires the authorized competition dataset. See `data/README.md`.

## Current repository status

This is an initial documentation commit containing the executive answer summary and final decision/findings documents. The complete dashboard source, executable SQL, notebooks, and supporting audit files have not yet been committed. The separate CFO memo is also not included in this version.

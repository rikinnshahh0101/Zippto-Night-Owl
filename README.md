# Zippto Night Owl | Executive Analytics & Decision Support

**Project:** An 8-week analysis of late-night delivery economics, customer behaviour, and a free-delivery growth experiment.

**Live dashboard:** https://zipptoanalyticsdash.ai.studio

## Project contents

- `dashboard/` — dashboard source and setup information.
- `analysis/official/` — the 12 official question answers, supporting SQL, validation notebook, and validation log.
- `analysis/v3_2_1/` — final V3.2.1 decision summary, model and reporting audits, validated findings, experiment design, and scenario outputs.
- `data/README.md` — data availability and redistribution note.

## Executive conclusion

The analysis does not support unconditional expansion of the current night-delivery model. The recommended direction is a controlled redesign: focus on viable markets and operating windows, test changes with a holdback, and judge performance on fully allocated contribution rather than order growth alone. The V3.2.1 decision summary and audit documents contain the detailed assumptions, caveats, and sensitivity analysis.

## Dashboard

The live dashboard is linked above. The source project is a React + TypeScript + Vite application. See `dashboard/README.md` for source packaging and setup details.

## Analysis reproducibility

The official-answer and V3.2.1 folders include notebooks, SQL, scripts where included, requirements files, and validation notes. The original input dataset is intentionally not committed. Obtain it through the competition's authorized distribution channel and place it in the expected `input/` location described by the relevant analysis README before attempting a full rerun.

## Data and interpretation safeguards

- Raw order-level data and original input archives are not redistributed in this repository.
- The analysis distinguishes transaction contribution from contribution after store-level fixed costs.
- Experiment findings apply to the tested free-delivery assignment among users with night availability; they do not, by themselves, establish the causal effect of launching night delivery.
- Scenario outputs are assumption-dependent sensitivities, not forecasts or probabilities.
- See the V3.2.1 model and reporting audits for limitations and metric definitions.

## Submission status

This repository contains the available final analysis artifacts. A separate CFO memo is not included in this version.

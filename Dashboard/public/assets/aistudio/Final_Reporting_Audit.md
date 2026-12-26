# V3.2.1 final reporting audit

Narrow correction pass on the V3.2 package. No EDA was repeated; the official 12 answers were re-derived from the raw ZIP and are unchanged (asserted).

## Consistent messages (identical in every V3.2.1 document)
1. Blanket free delivery has a negative estimated contribution effect: total -7.47 per user over 8 weeks (Welch -13.77 to -1.16).
2. The night-only contribution evidence is stronger than the total-contribution evidence: night -12.48 per user (p < 0.001); total p = 0.020, Holm 0.102.
3. Fee withdrawal is reversible, but customer backlash remains unmeasured.
4. Store consolidation and shorter hours remain conditional on verified avoidable costs.
5. The late-evening segment requires confirmation (familywise p 0.106 across nine definitions).
6. The causal effect of launching night delivery has not been established: the experiment tests a fee waiver among users who already had night delivery.

## 1. Scenario grid interpretation
V3.2 stated that 3/3/2/2 + 03:00 beat fee restoration in 62% of grid cells and 3/3/2/2 alone in 60%. Corrected: 62% of the 125 and 60% of the 25 **enumerated parameter combinations** have a higher total than fee-only. These are not probabilities of success. The combinations are not sampled from empirical distributions, are not equally likely, and no expected value should be read from averaging them. The break-even thresholds (which assumptions a scenario requires) remain the quantities to use. Changes: audit §1, scenario CSV (columns `assumption_label`, `grid_note`), decision matrix.

## 2. Store demand distribution
| | Night stores (4 per city) |
|---|---|
| Largest over smallest store | 1.047 to 1.065 |
| Relative dispersion (CV) | 1.6 to 2.2% (chance alone would give 1.7 to 2.4%) |
| Chi-square p against equal split | 0.21 to 0.71 |
| Smallest single-store excess detectable at 80% power | 6 to 8% |

Store-level counts and shares with 95% intervals are in `Final_Store_Demand_Distribution_by_store.csv`. Day stores (7 per city) show the same picture (p 0.09 to 0.96).
- **Limitations of the test:** a chi-square test against equality has power only for departures large relative to its sample size; non-rejection is not equivalence. The data cannot exclude a store carrying up to the upper bound of its interval.
- **Do the data establish equal demand?** No. Failure to detect a statistically significant departure from equal demand does not prove that stores have equal demand or that remaining stores can absorb displaced orders.
- **Why the distribution cannot establish migration or spare capacity:** counts show where orders were handled under the current network, not how demand would move if a store closed. Customers' consecutive orders use the same store 14.8% of the time against 14.3% under uniform choice, so there is no observable catchment; the observed store-night range (10 to 66 orders, median 31) is not a capacity limit. Store coordinates, capacity and customer locations are needed.
- Existing scenarios are unchanged; their assumptions are now labelled (proportional demand, migration at average margin, no capacity penalty).

## 3. Withdrawal holdback
Outcome hierarchy, harm threshold, and confidence-interval decision rules are specified in `Final_Experiment_Design.md` §1. Key results for a 10% holdback over 4 weeks (`Final_Holdback_Decision_Design.csv`):

| Quantity | Expected | Standard error | Detectable (80% power) |
|---|---|---|---|
| Night contribution per user (primary) | +6.2 | 1.22 | 3.4 |
| Total contribution per user (secondary) | +3.7 | 4.54 | 12.7 |
| Daytime contribution per user (guardrail) | -2.5 | 4.38 | loss of 12.3 |

Harm threshold for daytime contribution: 6.2 per user over 4 weeks. The interval half-width (8.6) exceeds it, so daytime non-inferiority cannot be shown in 4 weeks. Daytime order counts are not used as a substitute. A longer test does not rescue the total-contribution claim: about 61 weeks at 50/50 and 142 at 20% (extrapolated), so the decision rests on the night-only result plus a daytime guardrail.

## 4. Consistency check across documents
Contradictions found in V3.2 and resolved:
| # | Contradiction | Resolution |
|---|---|---|
| 1 | Grid percentages could be read as likelihoods | Reworded; labelled as enumerated combinations |
| 2 | "Consistent with an equal split" used to say alternatives "differ little" | Non-significance no longer treated as equality; required sentence added |
| 3 | Daytime orders per user (0.14) used as a harm rule | Replaced by a daytime-contribution threshold with CI rules |
| 4 | Audit compared a daytime loss with the total-contribution MDE (15.0) | Daytime-specific detectable loss (12.3) used |
| 5 | Holdback said to "reveal" backlash without limits | Detectable and non-detectable effects listed |
| 6 | Power beyond 8 weeks used a square-root rule; the data give exponents of 0.74 (total) and 0.63 (segment) | Recomputed: segment detectable effect at 12 and 16 weeks 31.8 and 38.0 (was 30.2, 34.9); 20% availability holdout at 12 weeks 15.2 (was 13.8); 4-week figures were conservative |
| 7 | Matrix rows "Continue" and "Extend free delivery" labelled "Randomised evidence" | Relabelled: observed cost-sheet loss; projection from the fee comparison |
| 8 | "Gurugram and Hyderabad are over-served" | Restated as below break-even density on the cost-sheet basis |
| 9 | The causal effect of launching night delivery absent from the design and matrix | Added to every document; matrix has `linked_statements` |
| 10 | "+157k to +263k" blended two outcomes | Night-only (+263k) and total (+157k) stated separately |

Automated checks (notebook): the six statements appear in the audit, findings, experiment design and decision summary; the matrix links each to a row; the required store-demand sentence is present; forbidden phrasings are absent; document numbers match the CSVs.

## 5. Remaining limitations
Outcome hierarchy not pre-registered; backlash after withdrawal unmeasured; variance-growth exponents are extrapolated beyond 8 weeks; avoidable store cost, store locations and capacity are absent; late-evening result unconfirmed; the causal effect of night delivery itself untested.

# V3.2.1 experiment design (updated copy of V3.2; changes in Final_Change_Log.md)

## Consistent messages (identical in every V3.2.1 document)
1. Blanket free delivery has a negative estimated contribution effect: total -7.47 per user over 8 weeks (Welch -13.77 to -1.16).
2. The night-only contribution evidence is stronger than the total-contribution evidence: night -12.48 per user (p < 0.001); total p = 0.020, Holm 0.102.
3. Fee withdrawal is reversible, but customer backlash remains unmeasured.
4. Store consolidation and shorter hours remain conditional on verified avoidable costs.
5. The late-evening segment requires confirmation (familywise p 0.106 across nine definitions).
6. The causal effect of launching night delivery has not been established: the experiment tests a fee waiver among users who already had night delivery.


All numbers: two-sided 5%, 80% power, user-level SDs from the 8-week data (SD of total contribution per user 330; night contribution 88); SD scales with the square root of duration. Exclude or report separately the first two weeks. Outcome hierarchies below are to be **registered before launch**.

## 1. Withdrawal holdback (start now)
- **Hypothesis:** withdrawing the fee waiver raises night contribution without a backlash or daytime loss large enough to offset it.
- **Treatment / control:** withdraw for 90% of the 21,098 subsidised users; keep 10% on free delivery for 4 weeks. **Unit:** user, stratified by city and pre-launch frequency. D = withdrawn minus holdback.
- **Primary outcome:** night contribution per user (before store cost). Expected D = +6.2 over 4 weeks.
- **Secondary outcomes (reported, not decision-making alone):** night orders per user, total contribution per user (expected +3.7), night conversion.
- **Guardrails:** daytime contribution per user (non-inferiority, below); complaints, uninstalls, refund value, delivery time (thresholds registered before launch). Daytime order counts are monitored but not converted into a contribution loss, because no defensible empirical conversion exists (daytime margin per order varies with basket and refunds); the guardrail is measured directly in contribution.
- **Harm threshold for daytime contribution:** delta = 6.2 per user over 4 weeks, the daytime loss that would cancel the expected night-only gain (12.48 per user over 8 weeks, CI 10.80 to 14.16, scaled to the window). It marks where withdrawal stops paying; it is not an acceptable loss.
- **Decision rules (95% confidence intervals of D, not point estimates):**
  1. *Continue under monitoring* if the lower bound of the primary outcome is above 0 and no stop rule fires. This is not confirmation of a net benefit.
  2. *Stop and reverse* if the upper bound of the primary outcome is 0 or below; or the upper bound of the daytime contribution difference is below -delta (a daytime loss larger than the night gain is established); or a registered guardrail is breached.
  3. *Extend 4 weeks* if the primary interval includes 0 and no stop rule fires.
- **What 4 weeks can detect:** a night-contribution change of 3.4 per user or more (power to show the expected effect, if it holds, about 100%); a daytime contribution loss above 12.3 per user; large guardrail breaches.
- **What 4 weeks cannot detect:** a daytime loss up to 8.6 per user (the interval half-width), which exceeds delta, so daytime non-inferiority cannot be shown; the total contribution benefit (expected 3.7, MDE 12.7, power to show it 13%); a daytime loss equal to delta would trigger the stop rule only 2% of the time (twice delta: 30%); retention; segment effects.
- **Is a longer test required?** To show daytime non-inferiority (margin delta, 80% power, true effect zero), about 7.5 weeks at a 50/50 split, 17.5 at 20% and 53 at 10%. To show the total benefit at 80% power, roughly 61 weeks at 50/50 and 142 at 20%, and not feasible at 10% (extrapolated with the empirical variance growth, and the waiver effect is fading, so these are indicative). A holdout therefore cannot realistically establish the total gain; the decision rests on the night-only result plus a daytime non-inferiority guardrail. A 50/50 split for 8 weeks would cost about 132k of night-basis gain. Adjusting for pre-launch covariates (R-squared 0.33 for total, 0.35 for daytime contribution) would reduce standard errors by about 18%; the tables do not assume it.

## 2. Night availability holdout (resolves the largest uncertainty)
- **Hypothesis:** access to night delivery raises daytime and total contribution by at least the threshold in `V3_2_availability_decision_thresholds.csv` (at a = 1: 15.0 per user per 8 weeks).
- **Treatment / control:** night hidden vs available, same fee. **Unit:** user (feasible: individual-level exposure in the app), stratified by city.
- **Primary:** total contribution per user before store cost. **Secondary:** day orders, all orders, 12-week retention. **Guardrails:** complaints, churn, app opens.
- **Statistics:** a 20% holdback has MDE 11.3 over 8 weeks and 15.2 over 12 (V3.2 showed 13.8 using a square-root rule; variance grows with weeks to the power 0.74); a 10% holdback 15.0 over 8 weeks. Intention to treat; only about 21% use night, so effects are diluted. Run only after the cost data show a is high enough for the result to matter (a > 0.69).

## 3. Confirmatory late-evening promotion
- **Hypothesis:** waiving the night fee for users with at least two orders from 21:00 in the prior 8 weeks raises total contribution.
- **Treatment / control:** waiver vs INR 25 fee, 50/50 within the eligible group, eligibility recomputed at launch. **Unit:** user.
- **Primary (pre-specified):** total contribution per eligible user over 12 weeks, ANCOVA with prior contribution and city. **Guardrails:** night contribution (expected negative; the total must still be positive), orders per user, 12-week retention (active in the last 4 weeks), refund rate, delivery time.
- **Statistics:** eligible pool about 5,978. Detectable effect with the whole pool: 24.7 (8 weeks), 31.8 (12), 38.0 (16), against an observed 24.6 that is probably inflated (variance growth exponent 0.63). If the true effect is half, about 8,864 per arm are needed at 12 weeks, more than the pool: widen eligibility, accept an inconclusive result, or run longer. Register one definition only.

## 4. Fee levels (Bengaluru, Mumbai)
- **Hypothesis:** an intermediate fee beats both 0 and 25. **Arms:** 0, 15, 25. **Unit:** user. **Primary:** night contribution per user; **secondary:** night orders, conversion, day orders; **guardrail:** total orders.
- **Statistics:** about 9,000 users per arm; 8 weeks. Holm across arms.

## 5. Hour-specific pricing
- **Hypothesis:** a higher fee at 00:00 and a lower fee at 02:00-03:00 improves night contribution. **Unit:** user (consistent schedule). **Primary:** night contribution per user. **Guardrail:** shifting between hours. Exploratory; effects are likely small relative to noise.

## 6. Store and hour pilots (after cost and location data)
- **Hypothesis:** closing one night store in Gurugram or Hyderabad, or closing 03:00, improves contribution while retaining enough orders.
- **Design:** pilot city, matched comparison city, 8 weeks; staged by night where operationally possible. **Primary:** city night contribution including verified cost. **Secondary:** retained orders (r_store, r_hour). **Guardrails:** delivery time, refunds, cancellations, daytime orders.
- **Statistics:** four cities give almost no power for randomisation; the pilot estimates the retention and avoidable-cost inputs rather than testing a hypothesis.

**Order:** (1) now: the withdrawal holdback; (2) in parallel: cost and location data; (3) then the late-evening confirmatory test and the availability holdout; (4) pilots only once avoidable cost is verified. The experiment that resolves the most important remaining uncertainty is the availability holdout, but its result matters only if avoidable store cost turns out to be high.

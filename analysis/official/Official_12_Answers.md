# Zippto Night Owl: official 12-question answer sheet (V1.1)

India AI Open Round 2. Questions are answered in the original order. Calculations are from DuckDB SQL and independently re-derived in pandas, as documented in the validation log.

## Definitions
- Night = orders placed between 00:00 and 04:00 IST (hours 0 to 3); everything else is day.
- Since launch = orders placed on or after 28 September 2026 00:00 IST (weeks 9 to 16; 56 nights).
- Cleaned data = delivered orders only; duplicates, test orders and city spellings fixed; timestamps in IST; refunds are separate negative rows linked by order ID.
- Costs from supplied cost sheet: 22% margin on goods, ₹7 packaging, ₹2,300 per night-enabled store per night, and rider costs by hour.

## Final answer summary

| # | Official question | Final answer | Unit |
|---|---|---|---|
| 1 | How many delivered orders are there after cleaning (all 16 weeks)? | 316,981 | orders |
| 2 | What is net GMV by city since launch? | Bengaluru ₹32,123,771.74; Mumbai ₹29,164,027.49; Gurugram ₹17,017,372.66; Hyderabad ₹16,815,852.52 | INR, ranked |
| 3 | What share of orders since launch are night orders? | 16.89% | % of delivered orders |
| 4 | What is average order value of night and day orders since launch? | Night ₹475.08; day ₹575.30 | INR/order |
| 5 | What is on-time % for night and day orders since launch? | Night 80.31%; day 66.58% | % of delivered orders |
| 6 | What is contribution margin per order for night and day, including store cost? | Night -₹21.52; day ₹97.17 | INR/order |
| 7 | Which city has most negative contribution margin per night order? | Hyderabad (-₹52.14) | INR/night order |
| 8 | What is night repeat rate? | 85.72% | % of night customers |
| 9 | What is refund rate (refunded GMV as % of GMV)? | Night 2.719%; day 1.810% | % of GMV |
| 10 | How many duplicate order rows removed? | 3,579 | rows |
| 11 | How many raw rows have timestamps stamped in UTC? | 102,224 | rows |
| 12 | How many night orders per assigned user did free-delivery and control groups place, and what is lift? | Free delivery 0.7467 vs control 0.6501; lift +14.85% | orders/user; % |

Additional cleaning statistic, not part of Q10: 123 duplicate refund records were removed separately from the 3,579 duplicate order rows.

See the original SQL and validation log for exact query definitions and qualifications. Q10 counts duplicate order rows only; duplicate refund records are separate.

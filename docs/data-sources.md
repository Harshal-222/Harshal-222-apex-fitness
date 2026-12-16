# Data sources and verification

## Food composition (`data/foods.js`)
Values are per 100 g in the stated state (dry, cooked or as eaten). The application currently marks all entries `to-verify` until a row-by-row audit is completed.

| Source | Used for |
|---|---|
| USDA FoodData Central (fdc.nal.usda.gov) | Most pulses, nuts, grains, vegetables, dairy |
| IFCT 2017, ICMR-NIN | Paneer (spot-checked) |
| Typical Indian brand pack labels | Soya chunks (spot-checked against several brand and retailer figures) |

## Honest status
- `spot-checked`: compared with a published figure during development (soya chunks, paneer).
- `unverified`: entered from reference values and **not yet compared row by row**. The site labels these "To verify".

## Team task before submission
1. Open the source table for each `unverified` row and compare kcal, protein, carbs, fat and fibre.
2. Fix any difference in `data/foods.js` and change `status` to `spot-checked`.
3. Record the exact food name or code you matched in the row `note`.
4. Never type a value you cannot find in a source.

## Other facts used in the text
- Protein ranges: ICMR-NIN 2020, ISSN 2017 position stand, Morton et al. 2018.
- Hydration: EFSA total water adequate intake (2.5 L men, 2.0 L women, drinks plus food).
- Sleep: AASM/SRS consensus (at least 7 hours for adults).
Re-check each against the original document and add page or table references.

## Prices
No prices are stored. The budget tool uses prices the visitor enters.

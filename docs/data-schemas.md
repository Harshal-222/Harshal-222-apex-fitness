# Data schemas (draft, for team review)
Every record carries `source` and `lastVerified`. Gyms, trainers and products also carry `dataStatus`: `sample` or `verified`.

- **food**: id, name, category, vegetarian (bool), basis ("per 100 g"), kcal, protein_g, carbs_g, fat_g, fibre_g, servings[{label, grams}], source, lastVerified
- **exercise**: id, name, muscles[], equipment[], level, type, steps[], mistakes[], variations[], safety
- **routine**: id, goal, level, daysPerWeek, days[{name, items[{exerciseId, sets, reps}]}]
- **article**: id, title, category, summary, body, sources[], date
- **gym**: id, name, area, city, facilities[], plans[{name, months, price|null}], hours, contact, dataStatus
- **trainer**: id, name, specialties[], experience, credentials|null, dataStatus
- **product**: id, category, name, specs{}, priceRange|null, link|null, dataStatus

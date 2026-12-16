/* Evidence-cited training, nutrition, recovery articles and platform FAQs */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  FP.data.articles = [
    { id: 'overload', title: 'Progressive overload in plain words', source: 'Strength training principle',
      body: 'Muscle and strength adapt when training gradually asks a little more than what your body is accustomed to. You can add weight, add a rep, add a set, or slow the lowering phase. Change one variable at a time and keep technique consistent.' },
    { id: 'veg-protein', title: 'How much protein do active adults need?', source: 'ICMR-NIN 2020, ISSN position stand',
      body: 'The baseline intake for sedentary healthy adults is around 0.83 g per kg body weight per day. People doing regular resistance training often use higher targets; roughly 1.4–2.0 g/kg/day is a commonly cited range, adjusted for total energy intake, training, and individual needs. Vegetarian options include soya, paneer, curd, dals, and tofu.' },
    { id: 'rpe', title: 'Using Reps in Reserve (RIR) to gauge effort', source: 'Autoregulated resistance training',
      body: 'Leaving 1 to 3 controlled reps in reserve on most working sets builds hypertrophy and strength while protecting recovery. Save absolute failure sets for low-risk isolation movements like curls or lateral raises.' },
    { id: 'warmup', title: 'Structuring a focused 8-minute warm-up', source: 'Applied strength practice',
      body: 'Spend 5 to 8 minutes raising core temperature with light cardio and dynamic joint mobility, then perform two lighter ramp-up sets of your primary lift before loading working weight.' },
    { id: 'sleep', title: 'Sleep and neuromuscular recovery', source: 'AASM and Sleep Research Society consensus',
      body: 'Adults are advised to sleep at least 7 hours consistently. Recovery, hormonal balance, reaction time, and perceived effort during heavy sessions depend heavily on regular sleep duration.' },
    { id: 'hydration', title: 'Hydration and electrolyte balance', source: 'EFSA Dietary Reference Values',
      body: 'Moderate conditions call for roughly 2.0 to 2.5 L of total daily fluid, increasing in hot Indian summers or heavy sweat sessions. Pair water with regular salted meals or electrolytes after long workouts.' },
    { id: 'creatine', title: 'Creatine monohydrate: what the evidence says', source: 'ISSN Position Stand on Creatine',
      body: 'Creatine monohydrate at 3 to 5 g daily is one of the most thoroughly studied performance aids for strength, repeated sprint power, and lean mass support—especially helpful for vegetarians whose baseline dietary creatine is low.' },
    { id: 'home-gym', title: 'Planning a compact home strength setup', source: 'Practical equipment guide',
      body: 'An adjustable dumbbell pair and resistance bands can cover many movement patterns in a small space. A bench is useful but not essential; measure your room and choose equipment around your training plan.' }
  ];
  FP.data.faqs = [
    { q: 'Where are my workout logs, meal plans, and saved items stored?', a: 'Workout logs, meal plans, and saved items are stored in this browser on this device. They are not synced to an account. Export a JSON backup from the Progress page before clearing browser data or changing devices.' },
    { q: 'How are dish nutrition totals calculated?', a: 'Dish totals are calculated from per-100 g reference entries. Some entries still require row-by-row source verification; treat displayed totals as estimates, not clinical or laboratory measurements.' },
    { q: 'How does the 3D Anatomy Lab work?', a: 'The 3D lab renders sculpted muscle and 46-part skeletal GLB models in WebGL. Click any anatomical region to pin a leader-line callout and filter matching exercises.' },
    { q: 'Where do Gear Shop specifications and prices come from?', a: 'Product links point to merchant or brand websites. Listed prices and some specifications are reference examples and may be outdated; confirm the current listing, variant, and price with the seller.' }
  ];
})();

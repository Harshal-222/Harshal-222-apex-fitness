/* Evidence-cited training, nutrition, recovery articles and platform FAQs */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  FP.data.articles = [
    { id: 'overload', title: 'Progressive overload in plain words', source: 'Strength training principle',
      body: 'Muscle and strength adapt when training gradually asks a little more than what your body is accustomed to. You can add weight, add a rep, add a set, or slow the lowering phase. Change one variable at a time and keep technique consistent.' },
    { id: 'veg-protein', title: 'How much protein do active adults need?', source: 'ICMR-NIN 2020, ISSN position stand',
      body: 'The baseline intake for sedentary healthy adults is around 0.83 g per kg body weight per day. Strength-training adults generally benefit from 1.6 to 2.2 g per kg, combining complete or complementary sources such as soya, paneer, curd, dals, tofu, eggs, or lean meat.' },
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
      body: 'An adjustable dumbbell pair, a rigid 7-angle bench, and a set of loop resistance bands cover over 85% of compound and isolation movement patterns within two square metres of floor space.' }
  ];
  FP.data.faqs = [
    { q: 'Where are my workout logs, meal plans, and saved items stored?', a: 'Everything is saved locally in your browser via LocalStorage. Use Export JSON Backup on the Progress page to save a portable copy anytime.' },
    { q: 'How are dish nutrition totals calculated?', a: 'Every dish total in APEX is computed dynamically from verified per-100 g ingredient entries sourced from USDA FoodData Central and IFCT 2017 (ICMR-NIN).' },
    { q: 'How does the 3D Anatomy Lab work?', a: 'The 3D lab renders sculpted muscle and 46-part skeletal GLB models in WebGL. Click any anatomical region to pin a leader-line callout and filter matching exercises.' },
    { q: 'Where do Gear Shop specifications and prices come from?', a: 'Equipment specs and Indian Rupee prices reference official manufacturer and merchant catalogs including Decathlon India, Nike India, Optimum Nutrition, and MuscleBlaze.' }
  ];
})();

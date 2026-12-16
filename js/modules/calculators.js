/* Calculators module. Owner: Tools. Pure functions first, DOM wiring in js/pages/. */
(function () {
  var FP = (window.FP = window.FP || {});
  var LIMITS = { weight: [20, 300], height: [100, 250], age: [18, 80] };

  // BMI: Asia-Pacific cut-offs (WHO Western Pacific Region, 2000).
  var CATEGORIES = [
    { max: 18.5, label: 'Underweight', tone: 'red' },
    { max: 23, label: 'Healthy range', tone: 'green' },
    { max: 25, label: 'Overweight', tone: 'red' },
    { max: 30, label: 'Obese (class I)', tone: 'red' },
    { max: Infinity, label: 'Obese (class II)', tone: 'red' }
  ];
  function bmi(w, h) { var m = h / 100; return w / (m * m); }
  function bmiCategory(v) { for (var i = 0; i < CATEGORIES.length; i++) if (v < CATEGORIES[i].max) return CATEGORIES[i]; }
  function validateBmi(w, h) {
    var e = {};
    if (!isFinite(w) || w < LIMITS.weight[0] || w > LIMITS.weight[1]) e.weight = 'Enter a weight between 20 and 300 kg.';
    if (!isFinite(h) || h < LIMITS.height[0] || h > LIMITS.height[1]) e.height = 'Enter a height between 100 and 250 cm.';
    return e;
  }
  function wireBmiForm(form) {
    var out = form.querySelector('[data-result]');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var w = parseFloat(form.elements.weight.value), h = parseFloat(form.elements.height.value);
      var errors = validateBmi(w, h);
      FP.util.applyErrors(form, ['weight', 'height'], errors);
      if (errors.weight || errors.height) { out.hidden = true; return; }
      var v = bmi(w, h), c = bmiCategory(v);
      out.hidden = false; out.setAttribute('data-tone', c.tone);
      out.innerHTML = '<strong>' + v.toFixed(1) + '</strong> kg/m² &middot; ' + c.label;
    });
  }

  // Calories: Mifflin-St Jeor BMR x activity factor, then a goal adjustment.
  var ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725, athlete: 1.9 };
  var GOAL_ADJ = { lose: -500, maintain: 0, gain: 300 };
  function bmr(sex, w, h, age) { return 10 * w + 6.25 * h - 5 * age + (sex === 'male' ? 5 : -161); }
  function calories(o) {
    var b = bmr(o.sex, o.weight, o.height, o.age), t = b * ACTIVITY[o.activity];
    return { bmr: Math.round(b), maintenance: Math.round(t), target: Math.round(t + GOAL_ADJ[o.goal]), belowBmr: t + GOAL_ADJ[o.goal] < b };
  }

  // Protein: g per kg body weight ranges. Sources are listed on the tool page.
  var PROTEIN = {
    general: { label: 'General health', range: [0.8, 1.0] },
    fitness: { label: 'Regular exercise', range: [1.2, 1.6] },
    muscle: { label: 'Building muscle', range: [1.6, 2.2] },
    fatloss: { label: 'Fat loss while training', range: [1.6, 2.2] }
  };
  function protein(weight, goal, mostlyPlant) {
    var r = PROTEIN[goal].range, lo = r[0], hi = r[1];
    if (mostlyPlant) lo = (lo + hi) / 2;
    return { perKgMin: lo, perKgMax: hi, gMin: Math.round(lo * weight), gMax: Math.round(hi * weight) };
  }

  // Macros: protein and fat set first, carbohydrate takes the remaining calories. 4/9/4 kcal per gram.
  function macros(kcal, weight, proteinPerKg, fatPct) {
    var p = proteinPerKg * weight, f = (kcal * fatPct / 100) / 9, c = (kcal - p * 4 - f * 9) / 4;
    return { protein: Math.round(p), fat: Math.round(f), carbs: Math.round(c), valid: c >= 0,
      pctProtein: Math.round(p * 4 / kcal * 100), pctFat: Math.round(fatPct), pctCarbs: Math.round(c * 4 / kcal * 100) };
  }

  FP.calc = { LIMITS: LIMITS, ACTIVITY: ACTIVITY, PROTEIN: PROTEIN, bmi: bmi, bmiCategory: bmiCategory, validateBmi: validateBmi,
    wireBmiForm: wireBmiForm, bmr: bmr, calories: calories, protein: protein, macros: macros };
})();

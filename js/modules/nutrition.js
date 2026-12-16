/* Nutrition helpers over FP.data.foods & FP.data.dishes. Pure functions, no DOM. */
(function () {
  var FP = (window.FP = window.FP || {});
  var N = (FP.nutrition = {});

  N.byId = function (foods, id) { for (var i = 0; i < foods.length; i++) if (foods[i].id === id) return foods[i]; return null; };
  N.scale = function (food, grams) {
    var k = grams / 100;
    return { kcal: food.kcal * k, protein: food.protein * k, carbs: food.carbs * k, fat: food.fat * k, fibre: food.fibre == null ? null : food.fibre * k };
  };
  N.proteinPer100kcal = function (food) { return food.kcal ? (food.protein / food.kcal * 100) : 0; };

  N.tokens = function (q) { return String(q || '').toLowerCase().split(/\s+/).filter(Boolean); };
  N.filter = function (foods, o) {
    o = o || {};
    var t = N.tokens(o.query);
    return foods.filter(function (f) {
      if (o.category && f.category !== o.category) return false;
      if (o.vegan && f.diet !== 'vegan') return false;
      if (o.state && f.state !== o.state) return false;
      var hay = (f.name + ' ' + f.alt + ' ' + f.category).toLowerCase();
      return t.every(function (w) { return hay.indexOf(w) >= 0; });
    });
  };
  N.sort = function (foods, key) {
    var out = foods.slice();
    var val = { name: function (f) { return f.name.toLowerCase(); }, protein: function (f) { return -f.protein; }, kcal: function (f) { return f.kcal; },
      density: function (f) { return -N.proteinPer100kcal(f); } }[key] || function (f) { return f.name.toLowerCase(); };
    return out.sort(function (a, b) { var x = val(a), y = val(b); return x < y ? -1 : x > y ? 1 : 0; });
  };

  N.sumPlan = function (items, foods) {
    var t = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
    items.forEach(function (it) {
      var f = N.byId(foods, it.id); if (!f) return;
      var s = N.scale(f, it.grams);
      t.kcal += s.kcal; t.protein += s.protein; t.carbs += s.carbs; t.fat += s.fat; t.fibre += s.fibre || 0;
    });
    return t;
  };

  /* Compute exact dish nutrition from verified ingredients in foods.js */
  N.dishTotals = function (dish, foods, portionMult) {
    var m = portionMult == null ? 1 : Number(portionMult) || 1;
    var t = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0, totalGrams: 0, breakdown: [] };
    (dish.ingredients || []).forEach(function (ing) {
      var f = N.byId(foods, ing.id);
      var g = ing.grams * m;
      t.totalGrams += g;
      if (!f) return;
      var s = N.scale(f, g);
      t.kcal += s.kcal;
      t.protein += s.protein;
      t.carbs += s.carbs;
      t.fat += s.fat;
      t.fibre += s.fibre || 0;
      t.breakdown.push({ label: ing.label || f.name, foodName: f.name, grams: g, kcal: s.kcal, protein: s.protein, carbs: s.carbs, fat: s.fat, fibre: s.fibre || 0, source: f.source });
    });
    return t;
  };

  N.dishPer100g = function (dish, foods) {
    var tot = N.dishTotals(dish, foods, 1);
    var k = tot.totalGrams ? (100 / tot.totalGrams) : 0;
    return {
      kcal: tot.kcal * k,
      protein: tot.protein * k,
      carbs: tot.carbs * k,
      fat: tot.fat * k,
      fibre: tot.fibre * k,
      totalGrams: 100
    };
  };

  N.costPer20gProtein = function (food, pricePerKg) { return 20 / (food.protein / 100) * pricePerKg / 1000; };
  N.proteinPerTenRupees = function (food, pricePerKg) { return (10000 / pricePerKg) * food.protein / 100; };
})();

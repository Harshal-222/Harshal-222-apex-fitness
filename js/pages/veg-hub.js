/* Daily Meal Builder (4 meal slots, dishes + ingredients, live portions), Protein Ranking, Rupee Cost Tool & Reference Templates */
(function () {
  var hub = document.getElementById('hub'); if (!hub) return;
  var N = FP.nutrition, U = FP.util, foods = FP.data.foods, dishes = FP.data.dishes || [], L = FP.data.stateLabels;
  var SLOTS = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

  /* ----- Protein ranking ----- */
  var rMetric = document.getElementById('r-metric'), rState = document.getElementById('r-state'), rList = document.getElementById('r-list');
  function renderRank() {
    var per = rMetric.value === 'kcal';
    var list = N.filter(foods, { state: rState.value === 'all' ? '' : rState.value });
    var val = function (f) { return per ? N.proteinPer100kcal(f) : f.protein; };
    list.sort(function (a, b) { return val(b) - val(a); });
    list = list.slice(0, 12);
    var max = list.length ? val(list[0]) : 1;
    rList.innerHTML = list.map(function (f) {
      return '<div class="bar-row"><span>' + U.esc(f.name) + '<span class="tag">' + L[f.state] + '</span></span>' +
        '<span class="bar" aria-hidden="true"><span style="width:' + (val(f) / max * 100).toFixed(0) + '%"></span></span>' +
        '<span class="num"><strong>' + val(f).toFixed(1) + ' g</strong> <span class="note">' + Math.round(f.kcal) + ' kcal</span></span></div>';
    }).join('');
  }
  [rMetric, rState].forEach(function (el) { el.addEventListener('change', renderRank); });
  renderRank();

  /* ----- Rupee Budget Calculator ----- */
  var BUDGET = ['soya-chunks', 'toor-dal-dry', 'moong-dry', 'masoor-dal-dry', 'chana-dry', 'rajma-dry', 'besan', 'paneer', 'curd', 'milk', 'tofu', 'peanuts', 'peanut-butter', 'oats'];
  var bBody = document.getElementById('b-rows'), bOut = document.getElementById('b-out'), bErr = document.getElementById('b-err');
  var prices = FP.storage.get('prices', {}); if (!prices || typeof prices !== 'object' || Array.isArray(prices)) prices = {};
  bBody.innerHTML = BUDGET.map(function (id) {
    var f = N.byId(foods, id);
    return '<tr><td>' + U.esc(f.name) + '</td><td><input type="number" min="1" max="10000" step="any" data-price="' + id + '" value="' + (prices[id] || '') + '" aria-label="Price per kg in INR for ' + U.esc(f.name) + '" style="width:7.5rem"></td></tr>';
  }).join('');
  function renderBudget() {
    var rows = [], bad = false;
    bBody.querySelectorAll('[data-price]').forEach(function (inp) {
      var raw = inp.value.trim(), id = inp.getAttribute('data-price');
      if (raw === '') { delete prices[id]; inp.setAttribute('aria-invalid', 'false'); return; }
      var v = Number(raw);
      if (!isFinite(v) || v < 1 || v > 10000) { bad = true; inp.setAttribute('aria-invalid', 'true'); return; }
      inp.setAttribute('aria-invalid', 'false'); prices[id] = v;
      var f = N.byId(foods, id); rows.push({ f: f, cost: N.costPer20gProtein(f, v), per10: N.proteinPerTenRupees(f, v) });
    });
    bErr.textContent = bad ? 'Prices must be between 1 and 10000 INR per kg.' : '';
    FP.storage.set('prices', prices);
    rows.sort(function (a, b) { return a.cost - b.cost; });
    bOut.innerHTML = rows.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Most affordable protein first</th><th class="num">Cost of 20 g protein</th><th class="num">Protein per ₹10</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + U.esc(r.f.name) + '</td><td class="num">₹' + r.cost.toFixed(1) + '</td><td class="num">' + r.per10.toFixed(1) + ' g</td></tr>'; }).join('') + '</tbody></table></div>' :
      '<p class="note">Enter at least one local price to rank protein cost efficiency.</p>';
  }
  bBody.addEventListener('input', renderBudget); renderBudget();

  /* ----- Reference Templates ----- */
  var pOut = document.getElementById('plans-out');
  function totalsRow(t) { return '<tr><th scope="row" colspan="2">Day total</th><th class="num">' + Math.round(t.protein) + ' g</th><th class="num">' + Math.round(t.kcal) + '</th></tr>'; }
  pOut.innerHTML = FP.data.plans.map(function (p) {
    var all = [], rows = '';
    p.meals.forEach(function (m) {
      m.items.forEach(function (it, i) {
        var f = N.byId(foods, it.id), s = N.scale(f, it.grams); all.push(it);
        rows += '<tr><td>' + (i === 0 ? '<strong>' + m.name + '</strong>' : '') + '</td><td>' + U.esc(f.name) + ', ' + it.grams + ' g</td><td class="num">' + s.protein.toFixed(1) + ' g</td><td class="num">' + Math.round(s.kcal) + '</td></tr>';
      });
    });
    var t = N.sumPlan(all, foods);
    return '<div class="card" style="margin-bottom:var(--s-3)"><h3>' + U.esc(p.title) + '</h3><p class="note">' + U.esc(p.blurb) + '</p><div class="table-wrap"><table class="table"><thead><tr><th>Meal</th><th>Food</th><th class="num">Protein</th><th class="num">kcal</th></tr></thead><tbody>' +
      rows + '</tbody><tfoot>' + totalsRow(t) + '</tfoot></table></div><p class="note">Carbs ' + Math.round(t.carbs) + ' g · Fat ' + Math.round(t.fat) + ' g · Fibre ' + Math.round(t.fibre) + ' g (computed from USDA/IFCT food rows).</p></div>';
  }).join('');

  /* ----- 4-Slot Daily Meal Builder ----- */
  var slotSel = document.getElementById('b-slot'), dishSel = document.getElementById('b-dish'), multSel = document.getElementById('b-mult'),
    bf = document.getElementById('b-food'), bg = document.getElementById('b-grams'), bgErr = document.getElementById('b-grams-err'),
    slotsOut = document.getElementById('b-slots-out'), tot = document.getElementById('b-totals'),
    tk = document.getElementById('b-kcal'), tp = document.getElementById('b-protein'), tErr = document.getElementById('b-target-err');

  var mealplan = FP.storage.get('mealplan', null);
  if (!Array.isArray(mealplan)) {
    /* Migrate legacy flat plan items if present */
    var oldPlan = FP.storage.get('plan', []);
    mealplan = Array.isArray(oldPlan) ? oldPlan.map(function (it) { return { type: 'food', id: it.id, grams: Number(it.grams) || 100, slot: 'Lunch' }; }) : [];
  }
  mealplan = mealplan.filter(function (it) {
    if (!it || SLOTS.indexOf(it.slot) < 0) return false;
    if (it.type === 'dish') return dishes.some(function (d) { return d.id === it.id; });
    return !!N.byId(foods, it.id);
  });

  dishSel.innerHTML = dishes.map(function (d) { return '<option value="' + d.id + '">' + U.esc(d.name) + ' (' + U.esc(d.mealType) + ')</option>'; }).join('');
  bf.innerHTML = N.sort(foods, 'name').map(function (f) { return '<option value="' + f.id + '">' + U.esc(f.name) + '</option>'; }).join('');
  var calc = FP.storage.get('calc', {}); if (calc && calc.kcal) tk.value = calc.kcal;

  function itemMacros(it) {
    if (it.type === 'dish') {
      var d = dishes.filter(function (x) { return x.id === it.id; })[0];
      if (!d) return { name: it.id, amount: '', kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
      var t = N.dishTotals(d, foods, it.mult || 1);
      return { name: d.name, amount: (it.mult || 1) + '× (' + Math.round(t.totalGrams) + ' g)', kcal: t.kcal, protein: t.protein, carbs: t.carbs, fat: t.fat, fibre: t.fibre };
    }
    var f = N.byId(foods, it.id);
    var s = N.scale(f, it.grams);
    return { name: f.name, amount: it.grams + ' g', kcal: s.kcal, protein: s.protein, carbs: s.carbs, fat: s.fat, fibre: s.fibre || 0 };
  }

  function meter(label, val, target) {
    if (!target) return '<p style="margin:0 0 8px">' + label + ': <strong>' + Math.round(val) + '</strong></p>';
    return '<p style="margin:0 0 8px">' + label + ': <strong>' + Math.round(val) + '</strong> of ' + target + ' (' + Math.round(val / target * 100) + '%)<br><progress max="' + target + '" value="' + Math.min(val, target) + '"></progress></p>';
  }

  function renderBuilder() {
    var totals = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
    slotsOut.innerHTML = SLOTS.map(function (slot) {
      var slotItems = [];
      mealplan.forEach(function (it, idx) { if (it.slot === slot) slotItems.push({ it: it, idx: idx }); });
      var slotKcal = 0, slotProt = 0;
      var listHtml = slotItems.length ? slotItems.map(function (pair) {
        var m = itemMacros(pair.it);
        slotKcal += m.kcal; slotProt += m.protein;
        totals.kcal += m.kcal; totals.protein += m.protein; totals.carbs += m.carbs; totals.fat += m.fat; totals.fibre += m.fibre;
        var adjHtml = pair.it.type === 'dish'
          ? '<select data-adj-mult="' + pair.idx + '" aria-label="Adjust portion" style="width:auto;padding:4px 8px;font-size:.78rem">' +
              [0.5, 1, 1.5, 2].map(function (v) { return '<option value="' + v + '"' + (Number(pair.it.mult || 1) === v ? ' selected' : '') + '>' + v + '×</option>'; }).join('') +
            '</select>'
          : '<input type="number" min="1" max="2000" value="' + pair.it.grams + '" data-adj-grams="' + pair.idx + '" aria-label="Adjust grams" style="width:70px;padding:4px 8px;font-size:.78rem">';
        return '<li style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)">' +
          '<div><strong style="font-size:.9rem">' + U.esc(m.name) + '</strong><br><span class="note">' + Math.round(m.kcal) + ' kcal · ' + m.protein.toFixed(1) + ' g P</span></div>' +
          '<div style="display:flex;align-items:center;gap:6px">' + adjHtml +
            '<button type="button" class="btn btn--ghost btn--sm" data-rm="' + pair.idx + '" aria-label="Remove ' + U.esc(m.name) + '">✕</button>' +
          '</div></li>';
      }).join('') : '<p class="note" style="margin:0">No items added to ' + slot + ' yet.</p>';

      return '<div class="card" style="background:var(--surface-2)">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
          '<h3 style="margin:0">' + slot + '</h3>' +
          '<span class="note">' + Math.round(slotKcal) + ' kcal · ' + slotProt.toFixed(1) + ' g protein</span>' +
        '</div>' +
        (slotItems.length ? '<ul style="list-style:none;margin:0;padding:0">' + listHtml + '</ul>' : listHtml) +
      '</div>';
    }).join('');

    var kt = Number(tk.value) || 0, pt = Number(tp.value) || 0;
    var bad = (tk.value.trim() !== '' && (kt < 500 || kt > 6000)) || (tp.value.trim() !== '' && (pt < 10 || pt > 400));
    tErr.textContent = bad ? 'Calorie target: 500 to 6000. Protein target: 10 to 400 g.' : '';
    if (bad) { kt = 0; pt = 0; }

    tot.innerHTML = meter('Daily Calories', totals.kcal, kt) + meter('Daily Protein (g)', totals.protein, pt) +
      '<p class="note" style="margin:0">Carbs ' + Math.round(totals.carbs) + ' g · Fat ' + Math.round(totals.fat) + ' g · Fibre ' + Math.round(totals.fibre) + ' g</p>';
    FP.storage.set('mealplan', mealplan);
  }

  document.getElementById('b-add-dish').addEventListener('click', function () {
    mealplan.push({ type: 'dish', id: dishSel.value, slot: slotSel.value, mult: Number(multSel.value) || 1 });
    renderBuilder();
  });
  document.getElementById('b-add').addEventListener('click', function () {
    var v = Number(bg.value);
    if (bg.value.trim() === '' || !isFinite(v) || v < 1 || v > 2000) { bgErr.textContent = 'Enter a weight between 1 and 2000 g.'; bg.setAttribute('aria-invalid', 'true'); return; }
    bgErr.textContent = ''; bg.setAttribute('aria-invalid', 'false');
    mealplan.push({ type: 'food', id: bf.value, grams: v, slot: slotSel.value });
    bg.value = ''; renderBuilder();
  });

  slotsOut.addEventListener('click', function (e) {
    var rm = e.target.getAttribute('data-rm');
    if (rm !== null) { mealplan.splice(Number(rm), 1); renderBuilder(); }
  });
  slotsOut.addEventListener('change', function (e) {
    var mIdx = e.target.getAttribute('data-adj-mult');
    if (mIdx !== null) { mealplan[Number(mIdx)].mult = Number(e.target.value) || 1; renderBuilder(); return; }
    var gIdx = e.target.getAttribute('data-adj-grams');
    if (gIdx !== null) {
      var val = Number(e.target.value);
      if (isFinite(val) && val >= 1 && val <= 2000) { mealplan[Number(gIdx)].grams = val; renderBuilder(); }
    }
  });
  document.getElementById('b-clear').addEventListener('click', function () { mealplan = []; renderBuilder(); });
  [tk, tp].forEach(function (el) { el.addEventListener('input', renderBuilder); });
  renderBuilder();
})();

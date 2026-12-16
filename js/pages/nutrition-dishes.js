/* Dish Explorer & Nutritional Info modal (Per Portion / Per 100g toggle, ingredients, Meal Builder integration) */
(function () {
  var grid = document.getElementById('dish-grid'); if (!grid) return;
  var N = FP.nutrition, U = FP.util, foods = FP.data.foods, dishes = FP.data.dishes || [];
  var root = document.body.dataset.root || '';
  var q = document.getElementById('d-q'), cuisine = document.getElementById('d-cuisine'), meal = document.getElementById('d-meal'),
    diet = document.getElementById('d-diet'), highP = document.getElementById('d-highp'), budgetBtn = document.getElementById('d-budget'),
    cnt = document.getElementById('d-count'), modal = document.getElementById('dish-modal'), dmTitle = document.getElementById('dm-title'),
    dmMeta = document.getElementById('dm-meta'), dmBody = document.getElementById('dm-body');

  var state = { highProtein: false, budgetOnly: false };

  function matchesDiet(d, filterVal) {
    if (!filterVal) return true;
    if (filterVal === 'vegan') return d.diet === 'vegan';
    if (filterVal === 'vegetarian') return d.diet === 'vegetarian' || d.diet === 'vegan';
    return d.diet === filterVal;
  }

  function render() {
    var tokens = N.tokens(q.value);
    var out = dishes.filter(function (d) {
      var tot = N.dishTotals(d, foods, 1);
      if (cuisine.value && d.cuisine !== cuisine.value) return false;
      if (meal.value && d.mealType !== meal.value) return false;
      if (!matchesDiet(d, diet.value)) return false;
      if (state.highProtein && tot.protein < 20) return false;
      if (state.budgetOnly && d.budget !== 'budget') return false;
      var hay = (d.name + ' ' + d.cuisine + ' ' + d.description + ' ' + d.ingredients.map(function (i) { return i.label; }).join(' ')).toLowerCase();
      return tokens.every(function (w) { return hay.indexOf(w) >= 0; });
    });

    cnt.textContent = 'Showing ' + out.length + ' of ' + dishes.length + ' dishes · nutrition values are estimates from reference data';
    grid.innerHTML = out.length ? out.map(function (d) {
      var t = N.dishTotals(d, foods, 1);
      var saved = FP.favs && FP.favs.has('dishes', d.id);
      return '<article class="dish-card">' +
        '<div class="dish-card__media">' +
          '<img data-asset loading="lazy" src="' + root + d.image + '" alt="' + U.esc(d.name) + '">' +
        '</div>' +
        '<div class="dish-card__body">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">' +
            '<span class="eyebrow" style="margin:0">' + U.esc(d.cuisine) + ' · ' + U.esc(d.mealType) + '</span>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fav-dish="' + d.id + '" aria-pressed="' + saved + '">' + (saved ? 'Saved' : 'Save') + '</button>' +
          '</div>' +
          '<h3 style="margin:0">' + U.esc(d.name) + '</h3>' +
          '<p class="note" style="margin:0">' + U.esc(d.servingLabel) + ' · ' + U.esc(d.prepTime) + '</p>' +
          '<div class="dish-card__macros">' +
            '<div><strong>' + Math.round(t.kcal) + '</strong><span>kcal</span></div>' +
            '<div><strong>' + t.protein.toFixed(1) + 'g</strong><span>Protein</span></div>' +
            '<div><strong>' + t.carbs.toFixed(1) + 'g</strong><span>Carbs</span></div>' +
            '<div><strong>' + t.fat.toFixed(1) + 'g</strong><span>Fat</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">' +
            '<button type="button" class="btn btn--sm" style="flex:1" data-open-dish="' + d.id + '">Nutritional info</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('') : '<p class="note">No dishes match those filters. Try clearing one filter.</p>';
  }

  function openDish(id) {
    var d = dishes.filter(function (x) { return x.id === id; })[0];
    if (!d || !modal) return;
    var mode = 'portion'; // 'portion' | '100g'
    var mult = 1;

    function drawModal() {
      var perPortion = N.dishTotals(d, foods, mult);
      var stats = mode === '100g' ? N.dishPer100g(d, foods) : perPortion;
      var maxMacro = Math.max(stats.carbs, stats.fat, stats.protein, 1);

      dmMeta.textContent = d.cuisine + ' · ' + d.mealType + ' · ' + d.diet;
      dmTitle.textContent = d.name;

      dmBody.innerHTML =
        '<div style="display:grid;gap:var(--s-3);grid-template-columns:repeat(auto-fit,minmax(240px,1fr));align-items:center;margin-bottom:var(--s-3)">' +
          '<figure class="media" style="aspect-ratio:4/3"><img src="' + root + d.image + '" alt="' + U.esc(d.name) + '"></figure>' +
          '<div>' +
            '<p>' + U.esc(d.description) + '</p>' +
            '<div class="field" style="margin-bottom:var(--s-2)">' +
              '<label for="dm-mult">Portion size (' + Math.round(perPortion.totalGrams) + ' g)</label>' +
              '<select id="dm-mult">' +
                '<option value="0.5"' + (mult === 0.5 ? ' selected' : '') + '>0.5× Light portion</option>' +
                '<option value="1"' + (mult === 1 ? ' selected' : '') + '>1× Standard (' + U.esc(d.servingLabel) + ')</option>' +
                '<option value="1.5"' + (mult === 1.5 ? ' selected' : '') + '>1.5× Large portion</option>' +
                '<option value="2"' + (mult === 2 ? ' selected' : '') + '>2× Double portion</option>' +
              '</select>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<select id="dm-slot" aria-label="Meal slot" style="width:auto">' +
                ['Breakfast', 'Lunch', 'Snack', 'Dinner'].map(function (s) {
                  return '<option value="' + s + '"' + (s === d.mealType ? ' selected' : '') + '>' + s + '</option>';
                }).join('') +
              '</select>' +
              '<button type="button" class="btn btn--sm" id="dm-add-plan">Add to daily meal plan</button>' +
            '</div>' +
            '<p class="msg" id="dm-msg" role="status"></p>' +
          '</div>' +
        '</div>' +
        '<div class="macro-panel">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:var(--s-2)">' +
            '<h3 style="margin:0">Nutritional info</h3>' +
            '<div class="macro-toggle" role="group" aria-label="Serving basis">' +
              '<button type="button" data-basis="portion"' + (mode === 'portion' ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>Per Portion</button>' +
              '<button type="button" data-basis="100g"' + (mode === '100g' ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>Per 100g</button>' +
            '</div>' +
          '</div>' +
          '<div class="macro-tiles">' +
            '<div class="macro-tile"><span>Carbs</span><div class="macro-tile__bar"><i style="width:' + Math.min(100, stats.carbs / maxMacro * 100).toFixed(0) + '%"></i></div><strong>' + stats.carbs.toFixed(1) + 'g</strong></div>' +
            '<div class="macro-tile"><span>Fat</span><div class="macro-tile__bar"><i style="width:' + Math.min(100, stats.fat / maxMacro * 100).toFixed(0) + '%"></i></div><strong>' + stats.fat.toFixed(1) + 'g</strong></div>' +
            '<div class="macro-tile"><span>Protein</span><div class="macro-tile__bar"><i style="width:' + Math.min(100, stats.protein / maxMacro * 100).toFixed(0) + '%"></i></div><strong>' + stats.protein.toFixed(1) + 'g</strong></div>' +
            '<div class="macro-tile"><span>Calories</span><div class="macro-tile__bar"><i style="width:' + Math.min(100, stats.kcal / 900 * 100).toFixed(0) + '%"></i></div><strong>' + Math.round(stats.kcal) + ' kcal</strong></div>' +
          '</div>' +
          '<div class="macro-detail-list">' +
            '<div class="macro-detail-row"><div class="macro-detail-row__head"><span>Dietary Fibre</span><strong>' + stats.fibre.toFixed(1) + ' g</strong></div><div class="macro-detail-row__track"><i style="width:' + Math.min(100, stats.fibre / 30 * 100).toFixed(0) + '%"></i></div></div>' +
            '<div class="macro-detail-row"><div class="macro-detail-row__head"><span>Protein per 100 kcal</span><strong>' + (stats.kcal ? (stats.protein / stats.kcal * 100).toFixed(1) : '0.0') + ' g</strong></div><div class="macro-detail-row__track"><i style="width:' + Math.min(100, (stats.kcal ? stats.protein / stats.kcal * 100 : 0) / 15 * 100).toFixed(0) + '%"></i></div></div>' +
          '</div>' +
          '<details style="margin-top:var(--s-3)"><summary><strong>Ingredients breakdown (' + perPortion.breakdown.length + ' reference items)</strong></summary>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>Ingredient</th><th class="num">Amount</th><th class="num">Protein</th><th class="num">kcal</th><th>Source</th></tr></thead><tbody>' +
            perPortion.breakdown.map(function (b) {
              return '<tr><td>' + U.esc(b.label) + '</td><td class="num">' + Math.round(b.grams) + ' g</td><td class="num">' + b.protein.toFixed(1) + ' g</td><td class="num">' + Math.round(b.kcal) + '</td><td>' + U.esc(b.source) + '</td></tr>';
            }).join('') +
            '</tbody></table></div>' +
          '</details>' +
        '</div>';

      dmBody.querySelectorAll('[data-basis]').forEach(function (b) {
        b.addEventListener('click', function () {
          mode = b.getAttribute('data-basis');
          drawModal();
        });
      });
      document.getElementById('dm-mult').addEventListener('change', function (ev) {
        mult = Number(ev.target.value) || 1;
        drawModal();
      });
      document.getElementById('dm-add-plan').addEventListener('click', function () {
        var slot = document.getElementById('dm-slot').value;
        var plan = FP.storage.get('mealplan', []);
        if (!Array.isArray(plan)) plan = [];
        plan.push({ type: 'dish', id: d.id, slot: slot, mult: mult });
        FP.storage.set('mealplan', plan);
        document.getElementById('dm-msg').innerHTML = 'Added to <strong>' + slot + '</strong>. <a href="vegetarian.html#meals"><u>View Daily Meal Builder →</u></a>';
      });
    }

    drawModal();
    modal.hidden = false;
  }

  grid.addEventListener('click', function (ev) {
    var fav = ev.target.closest('[data-fav-dish]');
    if (fav) {
      var id = fav.getAttribute('data-fav-dish');
      var d = dishes.filter(function (x) { return x.id === id; })[0];
      FP.favs && FP.favs.toggle('dishes', id, d ? { name: d.name } : null);
      render();
      return;
    }
    var open = ev.target.closest('[data-open-dish]');
    if (open) openDish(open.getAttribute('data-open-dish'));
  });

  if (modal) {
    document.getElementById('dm-close').addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (ev) { if (ev.target === modal) modal.hidden = true; });
  }

  [q, cuisine, meal, diet].forEach(function (el) {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });
  highP.addEventListener('click', function () {
    state.highProtein = !state.highProtein;
    highP.setAttribute('aria-pressed', String(state.highProtein));
    render();
  });
  budgetBtn.addEventListener('click', function () {
    state.budgetOnly = !state.budgetOnly;
    budgetBtn.setAttribute('aria-pressed', String(state.budgetOnly));
    render();
  });
  document.getElementById('d-reset').addEventListener('click', function () {
    q.value = ''; cuisine.value = ''; meal.value = ''; diet.value = '';
    state.highProtein = false; state.budgetOnly = false;
    highP.setAttribute('aria-pressed', 'false');
    budgetBtn.setAttribute('aria-pressed', 'false');
    render();
  });

  render();
})();

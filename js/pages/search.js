/* Global site search across dishes, ingredients, exercises, equipment products, and pages */
(function () {
  var out = document.getElementById('s-out'); if (!out) return;
  var N = FP.nutrition, U = FP.util, root = document.body.dataset.root || '';
  var q = U.param('q').trim().slice(0, 60);
  var box = document.getElementById('s-q'); box.value = q;
  if (!q) { out.innerHTML = '<p class="note">Search for a dish, ingredient, exercise, equipment item, or calculator (for example "paneer", "squat", "metcon", or "macros").</p>'; return; }

  var t = N.tokens(q);
  function match(hay) { var low = hay.toLowerCase(); return t.every(function (w) { return low.indexOf(w) >= 0; }); }

  var dishes = (FP.data.dishes || []).filter(function (d) { return match(d.name + ' ' + d.cuisine + ' ' + d.description); });
  var foods = N.sort(N.filter(FP.data.foods || [], { query: q }), 'protein');
  var exs = (FP.data.exercises || []).filter(function (e) { return match(e.name + ' ' + e.muscle + ' ' + e.equipment); });
  var prods = (FP.data.products || []).filter(function (p) { return match(p.name + ' ' + p.brand + ' ' + p.category + ' ' + p.summary); });
  var pages = (FP.data.pages || []).filter(function (p) { return match(p.title + ' ' + p.desc); });

  function sec(title, itemsHtml) {
    return '<div class="card" style="margin-bottom:var(--s-3)"><h2 style="margin-bottom:var(--s-2)">' + title + '</h2>' + itemsHtml + '</div>';
  }

  var html = '';
  if (dishes.length) html += sec('Dishes (' + dishes.length + ')', '<ul>' + dishes.map(function (d) {
    var tot = N.dishTotals(d, FP.data.foods, 1);
    return '<li><a href="' + root + 'pages/nutrition/index.html">' + U.esc(d.name) + '</a> <span class="note">' + Math.round(tot.kcal) + ' kcal · ' + tot.protein.toFixed(1) + ' g protein</span></li>';
  }).join('') + '</ul>');

  if (foods.length) html += sec('Ingredients (' + foods.length + ')', '<ul>' + foods.slice(0, 10).map(function (f) {
    return '<li><a href="' + root + 'pages/nutrition/foods.html?q=' + encodeURIComponent(f.name.split(',')[0]) + '">' + U.esc(f.name) + '</a> <span class="note">' + f.protein + ' g protein, ' + f.kcal + ' kcal per 100 g</span></li>';
  }).join('') + '</ul>');

  if (exs.length) html += sec('Exercises (' + exs.length + ')', '<ul>' + exs.map(function (e) {
    return '<li><a href="' + root + 'pages/train/index.html">' + U.esc(e.name) + '</a> <span class="note">' + U.esc(e.muscle) + ' · ' + U.esc(e.equipment) + '</span></li>';
  }).join('') + '</ul>');

  if (prods.length) html += sec('Gear Shop (' + prods.length + ')', '<ul>' + prods.map(function (p) {
    return '<li><a href="' + root + 'pages/shop/index.html">' + U.esc(p.name) + '</a> <span class="note">' + U.esc(p.brand) + ' · ₹' + Number(p.price).toLocaleString('en-IN') + '</span></li>';
  }).join('') + '</ul>');

  html += sec('Pages (' + pages.length + ')', pages.length ? '<ul>' + pages.map(function (p) {
    return '<li><a href="' + root + p.url + '">' + U.esc(p.title) + '</a> <span class="note">' + U.esc(p.desc) + '</span></li>';
  }).join('') + '</ul>' : '<p class="note">No matching pages.</p>');

  out.innerHTML = html;
  out.setAttribute('aria-live', 'polite');
})();

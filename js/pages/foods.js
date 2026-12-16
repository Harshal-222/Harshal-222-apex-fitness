(function () {
  var app = document.getElementById('foods-app'); if (!app) return;
  var N = FP.nutrition, U = FP.util, foods = FP.data.foods, L = FP.data.stateLabels;
  var q = document.getElementById('f-q'), cat = document.getElementById('f-cat'), vegan = document.getElementById('f-vegan'),
    sort = document.getElementById('f-sort'), amount = document.getElementById('f-amount'), amountErr = document.getElementById('f-amount-err'),
    body = document.getElementById('f-rows'), count = document.getElementById('f-count'), cmp = document.getElementById('f-compare'),
    head = document.getElementById('f-amount-head');
  var grams = 100, selected = [];

  Array.from(new Set(foods.map(function (f) { return f.category; }))).forEach(function (c) {
    var o = document.createElement('option'); o.value = c; o.textContent = c; cat.appendChild(o);
  });
  if (U.param('q')) q.value = U.param('q').slice(0, 60);

  function n(v, d) { return v == null ? '–' : v.toFixed(d === undefined ? 1 : d); }
  function row(f) {
    var s = N.scale(f, grams), on = selected.indexOf(f.id) >= 0;
    return '<tr><td><input type="checkbox" data-cmp="' + f.id + '"' + (on ? ' checked' : '') + ' aria-label="Compare ' + U.esc(f.name) + '"></td>' +
      '<td><strong>' + U.esc(f.name) + '</strong><span class="tag">' + L[f.state] + '</span>' + (f.diet === 'vegan' ? '<span class="tag tag--ok">vegan</span>' : '') +
      (f.alt ? '<br><span class="note">' + U.esc(f.alt) + '</span>' : '') + (f.note ? '<br><span class="note">' + U.esc(f.note) + '</span>' : '') + '</td>' +
      '<td class="num">' + n(s.protein) + '</td><td class="num">' + n(s.kcal, 0) + '</td><td class="num">' + n(s.carbs) + '</td><td class="num">' + n(s.fat) + '</td><td class="num">' + n(s.fibre) +
      '</td><td class="num">' + N.proteinPer100kcal(f).toFixed(1) + '</td><td>' + U.esc(f.source) + '<br><span class="note">Reference value · verify before relying on it</span></td></tr>';
  }
  function renderCompare() {
    if (selected.length < 2) { cmp.innerHTML = '<p class="note">Select two to four ingredients to compare them side by side.</p>'; return; }
    var list = selected.map(function (id) { return N.byId(foods, id); });
    function line(label, fn) { return '<tr><th scope="row">' + label + '</th>' + list.map(function (f) { return '<td class="num">' + fn(f) + '</td>'; }).join('') + '</tr>'; }
    cmp.innerHTML = '<div class="table-wrap"><table class="table"><thead><tr><th></th>' + list.map(function (f) { return '<th class="num">' + U.esc(f.name) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      line('Protein (g)', function (f) { return n(N.scale(f, grams).protein); }) + line('Calories', function (f) { return n(N.scale(f, grams).kcal, 0); }) +
      line('Carbs (g)', function (f) { return n(N.scale(f, grams).carbs); }) + line('Fat (g)', function (f) { return n(N.scale(f, grams).fat); }) +
      line('Fibre (g)', function (f) { return n(N.scale(f, grams).fibre); }) + line('Protein per 100 kcal (g)', function (f) { return N.proteinPer100kcal(f).toFixed(1); }) +
      '</tbody></table></div>';
  }
  function render() {
    var list = N.sort(N.filter(foods, { query: q.value, category: cat.value, vegan: vegan.checked }), sort.value);
    head.textContent = 'Values scaled to ' + grams + ' g';
    body.innerHTML = list.length ? list.map(row).join('') : '<tr><td colspan="9" class="note">No foods match. Try a shorter search or clear filters.</td></tr>';
    count.textContent = 'Showing ' + list.length + ' of ' + foods.length + ' reference entries · verification in progress';
    renderCompare();
  }
  amount.addEventListener('input', function () {
    var v = Number(amount.value);
    if (amount.value.trim() === '' || !isFinite(v) || v < 1 || v > 2000) {
      amountErr.textContent = 'Enter an amount between 1 and 2000 g.'; amount.setAttribute('aria-invalid', 'true'); return;
    }
    amountErr.textContent = ''; amount.setAttribute('aria-invalid', 'false'); grams = v; render();
  });
  [q, cat, vegan, sort].forEach(function (el) { el.addEventListener('input', render); el.addEventListener('change', render); });
  document.getElementById('f-reset').addEventListener('click', function () {
    q.value = ''; cat.value = ''; vegan.checked = false; sort.value = 'name'; amount.value = 100; grams = 100; amountErr.textContent = ''; selected = []; render();
  });
  body.addEventListener('change', function (e) {
    var id = e.target.getAttribute('data-cmp'); if (!id) return;
    if (e.target.checked) {
      if (selected.length >= 4) { e.target.checked = false; count.textContent = 'You can compare up to 4 ingredients.'; return; }
      selected.push(id);
    } else selected = selected.filter(function (x) { return x !== id; });
    renderCompare();
  });
  render();
})();

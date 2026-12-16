(function () {
  var f = document.getElementById('calc-form'); if (!f) return;
  var U = FP.util, C = FP.calc, out = f.querySelector('[data-result]');
  var saved = FP.storage.get('calc', {});
  if (saved.kcal) f.elements.kcal.value = saved.kcal;
  if (saved.weight) f.elements.weight.value = saved.weight;
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = {};
    var kcal = U.readNum(f, 'kcal', 800, 6000, e), w = U.readNum(f, 'weight', 20, 300, e),
      p = U.readNum(f, 'protein', 0.8, 3, e), fat = U.readNum(f, 'fat', 15, 40, e);
    var names = ['kcal', 'weight', 'protein', 'fat'];
    if (!U.applyErrors(f, names, e)) { out.hidden = true; return; }
    var m = C.macros(kcal, w, p, fat);
    if (!m.valid) { e.fat = 'Protein and fat use more than the calorie target. Lower one of them.'; U.applyErrors(f, names, e); out.hidden = true; return; }
    out.hidden = false; out.setAttribute('data-tone', 'green');
    out.innerHTML = '<table class="table"><tr><th></th><th>Grams</th><th>Calories</th><th>Share</th></tr>' +
      '<tr><td>Protein</td><td>' + m.protein + ' g</td><td>' + m.protein * 4 + '</td><td>' + m.pctProtein + '%</td></tr>' +
      '<tr><td>Fat</td><td>' + m.fat + ' g</td><td>' + m.fat * 9 + '</td><td>' + m.pctFat + '%</td></tr>' +
      '<tr><td>Carbohydrate</td><td>' + m.carbs + ' g</td><td>' + m.carbs * 4 + '</td><td>' + m.pctCarbs + '%</td></tr></table>';
  });
})();

(function () {
  var f = document.getElementById('calc-form'); if (!f) return;
  var U = FP.util, C = FP.calc, out = f.querySelector('[data-result]');
  var saved = FP.storage.get('calc', {});
  ['sex', 'age', 'weight', 'height', 'activity', 'goal'].forEach(function (n) { if (saved[n] !== undefined) f.elements[n].value = saved[n]; });
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = {};
    var age = U.readNum(f, 'age', 18, 80, e, { int: true }), w = U.readNum(f, 'weight', 20, 300, e), h = U.readNum(f, 'height', 100, 250, e);
    if (!U.applyErrors(f, ['age', 'weight', 'height'], e)) { out.hidden = true; return; }
    var o = { sex: f.elements.sex.value, age: age, weight: w, height: h, activity: f.elements.activity.value, goal: f.elements.goal.value };
    var r = C.calories(o);
    FP.storage.set('calc', { sex: o.sex, age: age, weight: w, height: h, activity: o.activity, goal: o.goal, kcal: r.target });
    out.hidden = false; out.setAttribute('data-tone', r.belowBmr ? 'red' : 'green');
    out.innerHTML = '<strong>' + r.target.toLocaleString() + '</strong> kcal per day target' +
      '<p class="note">Estimated BMR: ' + r.bmr.toLocaleString() + ' kcal &middot; Maintenance: ' + r.maintenance.toLocaleString() + ' kcal</p>' +
      (r.belowBmr ? '<p><b>This target is below your estimated BMR.</b> Choose a smaller deficit, or speak to a doctor or dietitian first.</p>' : '') +
      '<p><a href="macros.html">Split this target into protein, fat and carbs</a></p>';
  });
})();

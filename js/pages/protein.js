(function () {
  var f = document.getElementById('calc-form'); if (!f) return;
  var U = FP.util, C = FP.calc, out = f.querySelector('[data-result]');
  var saved = FP.storage.get('calc', {});
  if (saved.weight) f.elements.weight.value = saved.weight;
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = {}, w = U.readNum(f, 'weight', 20, 300, e);
    if (!U.applyErrors(f, ['weight'], e)) { out.hidden = true; return; }
    var r = C.protein(w, f.elements.goal.value, f.elements.plant.checked);
    out.hidden = false; out.setAttribute('data-tone', 'green');
    out.innerHTML = '<strong>' + r.gMin + ' to ' + r.gMax + ' g</strong> protein per day' +
      '<p class="note">' + r.perKgMin.toFixed(1) + ' to ' + r.perKgMax.toFixed(1) + ' g per kg body weight. Over 4 meals that is about ' +
      Math.round(r.gMin / 4) + ' to ' + Math.round(r.gMax / 4) + ' g per meal.</p>' +
      (f.elements.plant.checked ? '<p class="note">Showing the upper half of the range because plant proteins are generally less digestible. This is a practical rule of thumb, not an exact correction.</p>' : '');
  });
})();

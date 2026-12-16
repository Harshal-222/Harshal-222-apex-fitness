(function () {
  var form = document.getElementById('plan-form'); if (!form) return;
  var U = FP.util, ex = FP.data.exercises, routines = FP.data.routines, DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var plan = FP.storage.get('planner', {}); if (!plan || typeof plan !== 'object' || Array.isArray(plan)) plan = {};
  DAYS.forEach(function (d) { if (!Array.isArray(plan[d])) plan[d] = []; });
  var status = document.querySelector('[data-status]'), out = document.getElementById('week-out'), summary = document.getElementById('week-summary');
  function opts(arr) { return arr.map(function (o) { return '<option value="' + o[0] + '">' + U.esc(o[1]) + '</option>'; }).join(''); }
  var dayOpts = opts(DAYS.map(function (d) { return [d, d]; }));
  form.elements.day.innerHTML = dayOpts;
  form.elements.exercise.innerHTML = opts(ex.slice().sort(function (a, b) { return a.name < b.name ? -1 : 1; }).map(function (x) { return [x.id, x.name + ' (' + x.muscle + ')']; }));
  var rf = document.getElementById('routine-form');
  var ro = []; routines.forEach(function (r, i) { r.days.forEach(function (d, j) { ro.push([i + '|' + j, r.title + ': ' + d.name]); }); });
  rf.elements.routine.innerHTML = opts(ro); rf.elements.day.innerHTML = dayOpts;
  function name(id) { var x = ex.filter(function (z) { return z.id === id; })[0]; return x || { name: id, muscle: '' }; }
  function save() { status.textContent = FP.storage.set('planner', plan) ? '' : 'Could not save. Browser storage may be blocked or full.'; }

  function render() {
    out.innerHTML = DAYS.map(function (d) {
      var items = plan[d];
      return '<div class="card"><h3>' + d + '</h3>' + (items.length ? '<ul>' + items.map(function (it, i) {
        return '<li>' + U.esc(name(it.id).name) + ': ' + it.sets + ' x ' + U.esc(it.reps) + ' <button type="button" class="btn btn--ghost btn--sm" data-rm="' + d + '|' + i + '" aria-label="Remove ' + U.esc(name(it.id).name) + ' from ' + d + '">Remove</button></li>';
      }).join('') + '</ul>' : '<p class="note">Rest day or nothing planned.</p>') + '</div>';
    }).join('');
    var sets = {}, total = 0;
    DAYS.forEach(function (d) { plan[d].forEach(function (it) { var mu = name(it.id).muscle || 'Other'; sets[mu] = (sets[mu] || 0) + it.sets; total += it.sets; }); });
    var keys = Object.keys(sets).sort();
    document.getElementById('week-total').textContent = total;
    if (keys.length) FP.chart.bars(summary, keys.map(function (k) { return { label: k.slice(0, 5), value: sets[k] }; }), 'planned sets per muscle group this week');
    else summary.innerHTML = '<p class="note">Add exercises to see your weekly sets by muscle group.</p>';
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault(); var e = {};
    var sets = U.readNum(form, 'sets', 1, 20, e, { int: true }), reps = form.elements.reps.value.trim();
    if (!/^\d{1,3}(-\d{1,3})?$/.test(reps)) e.reps = 'Use a number or a range such as 8-12.';
    if (!U.applyErrors(form, ['sets', 'reps'], e)) return;
    plan[form.elements.day.value].push({ id: form.elements.exercise.value, sets: sets, reps: reps });
    save(); render(); form.elements.sets.value = ''; form.elements.reps.value = '';
  });
  rf.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var p = rf.elements.routine.value.split('|'), day = routines[+p[0]].days[+p[1]], target = rf.elements.day.value;
    day.items.forEach(function (it) {
      var m = /^(\d+)\s*x\s*(\d+(?:-\d+)?)/.exec(it[1]);
      plan[target].push({ id: it[0], sets: m ? +m[1] : 3, reps: m ? m[2] : '8-12' });
    });
    save(); render();
  });
  out.addEventListener('click', function (ev) {
    var v = ev.target.getAttribute('data-rm'); if (!v) return; var p = v.split('|');
    plan[p[0]].splice(+p[1], 1); save(); render();
  });
  var clr = document.getElementById('plan-clear'), armed = false;
  clr.addEventListener('click', function () {
    if (!armed) { armed = true; clr.textContent = 'Click again to clear the week'; setTimeout(function () { armed = false; clr.textContent = 'Clear week'; }, 5000); return; }
    DAYS.forEach(function (d) { plan[d] = []; }); armed = false; clr.textContent = 'Clear week'; save(); render();
  });
  render();
})();

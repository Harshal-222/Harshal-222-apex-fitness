(function () {
  var f = document.getElementById('goal-form'); if (!f) return;
  var U = FP.util, body = document.getElementById('goal-rows'), status = document.querySelector('[data-status]');
  var goals = FP.storage.get('goals', []); if (!Array.isArray(goals)) goals = [];

  function latestWeight() {
    var w = FP.storage.get('weight', []);
    if (!Array.isArray(w) || !w.length) return null;
    w = w.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id; });
    return Number(w[0].weight);
  }
  function current(g) { if (g.linked) { var lw = latestWeight(); return lw === null ? Number(g.start) : lw; } return Number(g.current); }
  function pct(g) { var p = (current(g) - g.start) / (g.target - g.start); return Math.round(Math.max(0, Math.min(1, p)) * 100); }
  function save() { status.textContent = FP.storage.set('goals', goals) ? '' : 'Could not save. Browser storage may be blocked or full.'; }

  function render() {
    body.innerHTML = goals.length ? goals.map(function (g) {
      var unit = g.unit ? ' ' + U.esc(g.unit) : '';
      var cur = g.linked ? current(g) + unit + ' (from weight log)' :
        '<input type="number" step="any" value="' + Number(g.current) + '" data-cur="' + g.id + '" aria-label="Current value for ' + U.esc(g.title) + '" style="width:6rem"> ' +
        '<button type="button" class="btn btn--ghost btn--sm" data-upd="' + g.id + '">Update</button>';
      return '<tr><td>' + U.esc(g.title) + '</td><td>' + g.start + ' to ' + g.target + unit + '</td><td>' + cur + '</td>' +
        '<td><progress max="100" value="' + pct(g) + '" aria-label="Progress"></progress> ' + pct(g) + '%</td><td>' + (g.deadline || '–') + '</td>' +
        '<td><button type="button" class="btn btn--ghost btn--sm" data-del="' + g.id + '" aria-label="Delete goal ' + U.esc(g.title) + '">Delete</button></td></tr>';
    }).join('') : '<tr><td colspan="6" class="note">No goals yet.</td></tr>';
  }

  f.elements.linked.addEventListener('change', function () {
    if (f.elements.linked.checked) f.elements.unit.value = 'kg';
  });
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = {}, title = f.elements.title.value.trim(), unit = f.elements.unit.value.trim(), dl = f.elements.deadline.value;
    if (title.length < 2 || title.length > 60) e.title = 'Enter a goal name (2 to 60 characters).';
    if (unit.length > 10) e.unit = 'Keep the unit under 10 characters.';
    var start = U.readNum(f, 'start', 0, 100000, e), target = U.readNum(f, 'target', 0, 100000, e),
      cur = U.readNum(f, 'current', 0, 100000, e, { optional: true });
    if (!e.start && !e.target && start === target) e.target = 'Target must differ from the start value.';
    if (dl && dl < U.today()) e.deadline = 'Deadline cannot be in the past.';
    if (!U.applyErrors(f, ['title', 'unit', 'start', 'target', 'current', 'deadline'], e)) return;
    goals.push({ id: Date.now(), title: title, unit: unit, start: start, target: target, current: cur === null ? start : cur, linked: f.elements.linked.checked, deadline: dl });
    save(); render(); f.reset();
  });
  body.addEventListener('click', function (ev) {
    var del = ev.target.getAttribute('data-del'), upd = ev.target.getAttribute('data-upd');
    if (del) { goals = goals.filter(function (g) { return String(g.id) !== del; }); save(); render(); }
    if (upd) {
      var input = body.querySelector('[data-cur="' + upd + '"]'), v = Number(input.value);
      if (input.value.trim() === '' || !isFinite(v) || v < 0 || v > 100000) { status.textContent = 'Enter a current value between 0 and 100000.'; return; }
      goals.forEach(function (g) { if (String(g.id) === upd) g.current = v; });
      save(); render();
    }
  });
  render();
})();

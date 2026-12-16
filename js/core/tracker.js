/* Generic LocalStorage log: add entries via a form, list them in a table, delete them. Owner: Tracking. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.tracker = function (cfg) {
    var form = cfg.form, tbody = cfg.tbody, status = document.querySelector('[data-status]');
    var entries = FP.storage.get(cfg.key, []);
    if (!Array.isArray(entries)) entries = [];

    function sorted() {
      return entries.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id; });
    }
    function persist() {
      var ok = FP.storage.set(cfg.key, entries);
      if (status) status.textContent = ok ? '' : 'Could not save. Browser storage may be blocked or full.';
    }
    function render() {
      var list = sorted();
      tbody.innerHTML = list.length ? list.map(function (e) {
        return '<tr>' + cfg.row(e).map(function (c) { return '<td>' + c + '</td>'; }).join('') +
          '<td><button type="button" class="btn btn--ghost btn--sm" data-del="' + e.id + '" aria-label="Delete entry from ' + e.date + '">Delete</button></td></tr>';
      }).join('') : '<tr><td colspan="' + (cfg.cols + 1) + '" class="note">No entries yet.</td></tr>';
      if (cfg.onRender) cfg.onRender(list);
    }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var res = cfg.read(form);
      if (!FP.util.applyErrors(form, cfg.fields, res.errors)) return;
      var entry = res.values; entry.id = Date.now();
      entries.push(entry); persist(); render();
      form.reset(); form.elements.date.value = FP.util.today();
    });
    tbody.addEventListener('click', function (ev) {
      var id = ev.target.getAttribute && ev.target.getAttribute('data-del');
      if (!id) return;
      entries = entries.filter(function (e) { return String(e.id) !== id; });
      persist(); render();
    });
    form.elements.date.value = FP.util.today();
    form.elements.date.max = FP.util.today();
    render();
  };
})();

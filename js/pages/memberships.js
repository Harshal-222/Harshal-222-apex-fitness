(function () {
  var U = FP.util, gyms = FP.data.gyms;
  var opts = gyms.map(function (g) { return '<option value="' + g.id + '">' + U.esc(g.name) + ' (' + U.esc(g.area) + ')</option>'; }).join('');
  document.querySelectorAll('select[name="gym"]').forEach(function (s) { s.innerHTML = opts; });
  function save(type, data, form) {
    var all = FP.storage.get('requests', []); if (!Array.isArray(all)) all = [];
    all.push(Object.assign({ type: type, id: Date.now() }, data));
    var ok = FP.storage.set('requests', all);
    form.querySelector('[data-msg]').textContent = ok ? 'Saved locally in this browser. Live submission requires a studio booking backend.' : 'Could not save. Browser storage may be blocked or full.';
    if (ok) form.reset();
  }
  var enq = document.getElementById('enquiry-form'), trial = document.getElementById('trial-form');
  if (enq) {
    enq.addEventListener('submit', function (ev) {
      ev.preventDefault(); var e = {};
      var d = { name: U.readText(enq, 'name', 2, 60, e, 'Name'), email: enq.elements.email.value.trim(), gym: enq.elements.gym.value, message: U.readText(enq, 'message', 10, 300, e, 'Message') };
      if (!U.isEmail(d.email)) e.email = 'Enter a valid email address.';
      if (U.applyErrors(enq, ['name', 'email', 'message'], e)) save('membership-enquiry', d, enq);
    });
    trial.elements.date.min = U.today();
    trial.addEventListener('submit', function (ev) {
      ev.preventDefault(); var e = {};
      var d = { name: U.readText(trial, 'name', 2, 60, e, 'Name'), email: trial.elements.email.value.trim(), gym: trial.elements.gym.value, date: trial.elements.date.value };
      if (!U.isEmail(d.email)) e.email = 'Enter a valid email address.';
      if (!d.date) e.date = 'Choose a preferred date.'; else if (d.date < U.today()) e.date = 'Choose today or a future date.';
      if (U.applyErrors(trial, ['name', 'email', 'date'], e)) save('trial-request', d, trial);
    });
  }
  var cf = document.getElementById('compare-form'), out = document.getElementById('compare-out');
  if (cf) cf.addEventListener('submit', function (ev) {
    ev.preventDefault(); var e = {}, rows = [], names = [];
    for (var i = 1; i <= 3; i++) {
      names.push('price' + i, 'months' + i, 'fee' + i);
      var pr = cf.elements['price' + i].value.trim(), mo = cf.elements['months' + i].value.trim();
      if (pr === '' && mo === '') continue;
      var price = U.readNum(cf, 'price' + i, 1, 1000000, e), months = U.readNum(cf, 'months' + i, 1, 60, e, { int: true }), fee = U.readNum(cf, 'fee' + i, 0, 100000, e, { optional: true }) || 0;
      var label = cf.elements['name' + i].value.trim().slice(0, 30) || 'Offer ' + i;
      if (!e['price' + i] && !e['months' + i] && !e['fee' + i]) rows.push({ label: label, price: price, months: months, fee: fee, per: (price + fee) / months });
    }
    var ok = U.applyErrors(cf, names, e);
    if (!ok) { out.innerHTML = ''; return; }
    if (!rows.length) { out.innerHTML = '<p class="status">Fill in the price and months for at least one quote.</p>'; return; }
    rows.sort(function (a, b) { return a.per - b.per; });
    out.innerHTML = '<div class="table-wrap"><table class="table"><thead><tr><th>Offer</th><th class="num">Total paid</th><th class="num">Per month</th></tr></thead><tbody>' +
      rows.map(function (r, i) { return '<tr><td>' + U.esc(r.label) + (i === 0 && rows.length > 1 ? ' <span class="tag tag--ok">Lowest per month</span>' : '') + '</td><td class="num">₹' + (r.price + r.fee).toLocaleString('en-IN') + '</td><td class="num">₹' + r.per.toFixed(0) + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="note">Total includes any joining fee. Also compare floor facilities, hours, and cancellation terms.</p>';
  });
})();

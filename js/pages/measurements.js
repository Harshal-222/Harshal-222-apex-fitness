(function () {
  var f = document.getElementById('log-form'); if (!f) return;
  var U = FP.util, parts = ['chest', 'waist', 'hips', 'arm', 'thigh'];
  FP.tracker({
    key: 'measure', form: f, tbody: document.getElementById('log-rows'), fields: ['date'].concat(parts), cols: 6,
    read: function (form) {
      var e = {}, v = { date: U.readDate(form, e) }, any = false;
      parts.forEach(function (p) { v[p] = U.readNum(form, p, 10, 250, e, { optional: true }); if (v[p] !== null) any = true; });
      if (!any && !Object.keys(e).length) e.chest = 'Enter at least one measurement.';
      return { errors: e, values: v };
    },
    row: function (e) { return [e.date].concat(parts.map(function (p) { return e[p] == null ? '–' : Number(e[p]) + ' cm'; })); }
  });
})();

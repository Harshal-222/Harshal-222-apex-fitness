(function () {
  var f = document.getElementById('log-form'); if (!f) return;
  var U = FP.util;
  FP.tracker({
    key: 'weight', form: f, tbody: document.getElementById('log-rows'), fields: ['date', 'weight'], cols: 2,
    read: function (form) {
      var e = {}, d = U.readDate(form, e), w = U.readNum(form, 'weight', 20, 300, e);
      return { errors: e, values: { date: d, weight: w } };
    },
    row: function (e) { return [e.date, Number(e.weight).toFixed(1) + ' kg']; },
    onRender: function (list) {
      FP.chart.line(document.getElementById('chart'), list.slice().reverse().map(function (e) { return { label: e.date, y: Number(e.weight) }; }), 'weight in kg');
    }
  });
})();

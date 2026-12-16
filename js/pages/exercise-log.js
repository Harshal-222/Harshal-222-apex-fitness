(function () {
  var f = document.getElementById('log-form'); if (!f) return;
  var U = FP.util;
  var pre = U.param('ex');
  if (pre && f.elements.exercise) f.elements.exercise.value = pre.slice(0, 60);
  FP.tracker({
    key: 'exlog', form: f, tbody: document.getElementById('log-rows'), fields: ['date', 'exercise', 'sets', 'reps', 'load'], cols: 5,
    read: function (form) {
      var e = {}, d = U.readDate(form, e), name = form.elements.exercise.value.trim();
      if (name.length < 2 || name.length > 60) e.exercise = 'Enter an exercise name (2 to 60 characters).';
      var sets = U.readNum(form, 'sets', 1, 20, e, { int: true }), reps = U.readNum(form, 'reps', 1, 100, e, { int: true }),
        load = U.readNum(form, 'load', 0, 500, e);
      return { errors: e, values: { date: d, exercise: name, sets: sets, reps: reps, load: load } };
    },
    row: function (e) { return [e.date, U.esc(e.exercise), Number(e.sets), Number(e.reps), Number(e.load) === 0 ? 'Bodyweight' : Number(e.load) + ' kg']; }
  });
})();

/* Progress dashboard: weight trend, weekly training bars, 16-week activity heatmap, streak & Personal Records (PRs). */
(function () {
  var root = document.getElementById('dash'); if (!root) return;
  var KEYS = ['weight', 'measure', 'exlog', 'goals', 'calc', 'plan'], LISTS = ['weight', 'measure', 'exlog', 'goals'];
  var msg = document.querySelector('[data-status]');
  var U = FP.util;
  function list(k) { var v = FP.storage.get(k, []); return Array.isArray(v) ? v : []; }

  function isoDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function render() {
    var w = list('weight').slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id; });
    var latest = w.length ? Number(w[w.length - 1].weight) : null, change = w.length > 1 ? latest - Number(w[0].weight) : null;
    document.getElementById('s-weight').textContent = latest === null ? '—' : latest.toFixed(1) + ' kg';
    document.getElementById('s-change').textContent = change === null ? 'Log at least two weigh-ins to track weight change.' :
      (change > 0 ? '+' : '') + change.toFixed(1) + ' kg since first entry (' + w[0].date + ')';

    var ex = list('exlog'), days = {}, vol = 0, prs = {};
    ex.forEach(function (x) {
      var sets = Number(x.sets) || 0, reps = Number(x.reps) || 0, load = Number(x.load) || 0;
      if (typeof x.date === 'string') {
        days[x.date] = (days[x.date] || 0) + 1;
        vol += sets * reps * load;
      }
      var name = (x.exercise || '').trim();
      if (name) {
        var key = name.toLowerCase();
        var est1rm = load > 0 ? load * (1 + reps / 30) : 0;
        var setVol = sets * reps * load;
        if (!prs[key]) prs[key] = { name: name, maxLoad: load, best1rm: est1rm, maxVol: setVol, date: x.date };
        else {
          if (load > prs[key].maxLoad) { prs[key].maxLoad = load; prs[key].date = x.date; }
          if (est1rm > prs[key].best1rm) prs[key].best1rm = est1rm;
          if (setVol > prs[key].maxVol) prs[key].maxVol = setVol;
        }
      }
    });

    var dayKeys = Object.keys(days).sort();
    document.getElementById('s-sessions').textContent = ex.length;
    document.getElementById('s-goals').textContent = list('goals').length;
    document.getElementById('s-days').textContent = dayKeys.length;
    document.getElementById('s-volume').textContent = Math.round(vol).toLocaleString() + ' kg';

    /* Current consecutive day streak ending today or yesterday */
    var streak = 0;
    var cursor = new Date();
    if (!days[isoDate(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (days[isoDate(cursor)]) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    var stEl = document.getElementById('s-streak');
    if (stEl) stEl.textContent = streak + ' d';

    /* 16-week Activity Heatmap */
    var hm = document.getElementById('activity-heatmap');
    if (hm) {
      var today = new Date();
      var dayIdx = (today.getDay() + 6) % 7; // Mon=0
      var thisMon = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayIdx);
      var startMon = new Date(thisMon.getFullYear(), thisMon.getMonth(), thisMon.getDate() - 15 * 7);
      var cells = '';
      for (var i = 0; i < 16 * 7; i++) {
        var d = new Date(startMon.getFullYear(), startMon.getMonth(), startMon.getDate() + i);
        var k = isoDate(d);
        var count = days[k] || 0;
        var lvl = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : 3;
        cells += '<div class="heatmap__cell" data-level="' + lvl + '" title="' + k + ': ' + count + ' logged exercise' + (count === 1 ? '' : 's') + '"></div>';
      }
      hm.innerHTML = cells;
      var rangeEl = document.getElementById('heatmap-range');
      if (rangeEl) rangeEl.textContent = isoDate(startMon) + ' — ' + isoDate(today);
    }

    /* Personal Records Grid */
    var prGrid = document.getElementById('pr-grid');
    if (prGrid) {
      var prList = Object.keys(prs).map(function (k) { return prs[k]; }).sort(function (a, b) { return b.maxLoad - a.maxLoad; });
      prGrid.innerHTML = prList.length ? prList.slice(0, 6).map(function (p) {
        return '<div class="pr-card">' +
          '<span class="note" style="display:block;margin-bottom:4px">' + U.esc(p.date || '') + '</span>' +
          '<h3 style="margin:0 0 6px">' + U.esc(p.name) + '</h3>' +
          '<strong>' + (p.maxLoad > 0 ? p.maxLoad.toFixed(1) + ' kg' : 'Bodyweight') + '</strong>' +
          '<span class="note">' + (p.best1rm > 0 ? 'Est. 1RM ' + Math.round(p.best1rm) + ' kg · Best set ' + Math.round(p.maxVol) + ' kg' : 'Bodyweight volume record') + '</span>' +
        '</div>';
      }).join('') : '<p class="note" style="margin:0">Log your first lift in the <a href="exercise-log.html"><u>Exercise log</u></a> to unlock automatic personal records.</p>';
    }

    var wk = document.getElementById('week-chart');
    if (wk) {
      var now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)), weeks = [];
      for (var j = 7; j >= 0; j--) { var s = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() - 7 * j); weeks.push({ s: s, n: 0, label: s.getDate() + '/' + (s.getMonth() + 1) }); }
      dayKeys.forEach(function (k) { var p = k.split('-'), dt = new Date(+p[0], +p[1] - 1, +p[2]);
        for (var idx = weeks.length - 1; idx >= 0; idx--) if (dt >= weeks[idx].s) { if (dt < new Date(weeks[idx].s.getFullYear(), weeks[idx].s.getMonth(), weeks[idx].s.getDate() + 7)) weeks[idx].n++; break; } });
      FP.chart.bars(wk, weeks.map(function (wItem) { return { label: wItem.label, value: wItem.n }; }), 'training days per week, last 8 weeks');
    }
    FP.chart.line(document.getElementById('chart'), w.map(function (e) { return { label: e.date, y: Number(e.weight) }; }), 'weight in kg');
  }

  var exp = document.getElementById('export-btn');
  exp.addEventListener('click', function () {
    var data = { app: 'apex-fitness', exported: new Date().toISOString(), data: {} };
    KEYS.forEach(function (k) { data.data[k] = FP.storage.get(k, null); });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    a.download = 'apex-fitness-backup-' + FP.util.today() + '.json';
    a.click(); URL.revokeObjectURL(a.href);
  });
  document.getElementById('import-file').addEventListener('change', function (ev) {
    var file = ev.target.files[0]; if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var obj = JSON.parse(reader.result);
        if ((obj.app !== 'apex-fitness' && obj.app !== 'fitness-platform') || typeof obj.data !== 'object' || obj.data === null) throw new Error('bad');
        var clean = {};
        KEYS.forEach(function (k) {
          var v = obj.data[k];
          if (LISTS.indexOf(k) >= 0) { if (Array.isArray(v)) clean[k] = v.filter(function (x) { return x && typeof x === 'object' && typeof x.date !== 'number'; }); }
          else if (v !== undefined) clean[k] = v;
        });
        Object.keys(clean).forEach(function (k) { FP.storage.set(k, clean[k]); });
        msg.textContent = 'Backup imported successfully.'; render();
      } catch (err) { msg.textContent = 'That file is not a valid APEX backup.'; }
      ev.target.value = '';
    };
    reader.readAsText(file);
  });
  var clearBtn = document.getElementById('clear-btn'), armed = false;
  clearBtn.addEventListener('click', function () {
    if (!armed) { armed = true; clearBtn.textContent = 'Click again to delete all logs'; setTimeout(function () { armed = false; clearBtn.textContent = 'Delete all'; }, 5000); return; }
    KEYS.forEach(function (k) { FP.storage.remove(k); }); armed = false; clearBtn.textContent = 'Delete all'; msg.textContent = 'All browser tracking data cleared.'; render();
  });
  render();
})();

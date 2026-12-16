/* Training page: 3D Anatomy sync, SVG body map, progressive Exercise Detail modal, Quick Log & Video Vault. */
(function () {
  var list = document.getElementById('ex-list'); if (!list) return;
  var U = FP.util, ex = FP.data.exercises;
  var root = document.body.dataset.root || '';
  var evMap = (FP.data && FP.data.exerciseVideos) || {};
  var q = document.getElementById('ex-q'), m = document.getElementById('ex-muscle'), e = document.getElementById('ex-equip'), l = document.getElementById('ex-level'), c = document.getElementById('ex-count');
  var modal = document.getElementById('ex-modal'), modalTitle = document.getElementById('ex-modal-title'), modalMeta = document.getElementById('ex-modal-meta'), modalBody = document.getElementById('ex-modal-body');

  function fill(sel, key) {
    Array.from(new Set(ex.map(function (x) { return x[key]; }))).sort().forEach(function (v) {
      var o = document.createElement('option'); o.value = v; o.textContent = v; sel.appendChild(o);
    });
  }
  fill(m, 'muscle'); fill(e, 'equipment'); fill(l, 'level');

  var chips = document.getElementById('muscle-chips');
  chips.innerHTML = ['All'].concat(Array.from(m.options).slice(1).map(function (o) { return o.value; })).map(function (v) {
    return '<button type="button" class="chip" data-m="' + (v === 'All' ? '' : v) + '" aria-pressed="false">' + v + '</button>';
  }).join('');

  function syncMap() {
    chips.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === m.value)); });
    document.querySelectorAll('.bodymap .mz').forEach(function (z) { z.classList.toggle('is-on', z.getAttribute('data-muscle') === m.value); });
  }

  function sync3D(muscle) {
    if (FP.anatomy3d && FP.anatomy3d.instances.length) {
      FP.anatomy3d.instances[0].focusMuscle(muscle || 'Full');
    }
  }

  function render() {
    var t = (q.value || '').toLowerCase().split(/\s+/).filter(Boolean);
    var out = ex.filter(function (x) {
      return (!m.value || x.muscle === m.value) && (!e.value || x.equipment === e.value) && (!l.value || x.level === l.value) &&
        t.every(function (w) { return (x.name + ' ' + x.muscle + ' ' + x.equipment).toLowerCase().indexOf(w) >= 0; });
    });
    c.textContent = 'Showing ' + out.length + ' of ' + ex.length + ' exercises' + (m.value ? ' for ' + m.value : '');
    list.innerHTML = out.length ? out.map(function (x) {
      var vid = evMap[x.id];
      var saved = FP.favs && FP.favs.has('exercises', x.id);
      return '<article class="ex-card">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">' +
            '<span class="eyebrow" style="margin-bottom:4px">' + U.esc(x.muscle) + ' · ' + U.esc(x.equipment) + '</span>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fav-ex="' + x.id + '" aria-pressed="' + saved + '">' + (saved ? 'Saved' : 'Save') + '</button>' +
          '</div>' +
          '<h3 style="margin-bottom:6px">' + U.esc(x.name) + '</h3>' +
          '<p class="note" style="margin-bottom:0">' + U.esc(x.steps[0]) + '</p>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--line)">' +
          '<span class="tag" style="margin:0">' + U.esc(x.level) + (vid ? ' · Form Film' : '') + '</span>' +
          '<button type="button" class="btn btn--sm" data-open-ex="' + x.id + '">Inspect form →</button>' +
        '</div>' +
      '</article>';
    }).join('') : '<p class="note">No exercises match. Clear a filter and try again.</p>';
    syncMap();
  }

  function openExercise(id) {
    var x = ex.filter(function (z) { return z.id === id; })[0];
    if (!x || !modal) return;
    var vid = evMap[x.id];
    modalMeta.textContent = x.muscle + ' · ' + x.equipment + ' · ' + x.level;
    modalTitle.textContent = x.name;
    var vidHtml = vid
      ? '<div class="ex-video-card" style="margin-bottom:var(--s-3)"><video controls loop muted playsinline src="' + root + vid.src + '" aria-label="' + U.esc(x.name) + ' form demonstration"></video>' +
        '<div class="ex-video-card__foot"><span>' + U.esc(vid.label) + '</span><span><button type="button" class="btn btn--ghost btn--sm" data-modal-rate="0.5">0.5x Slow</button> <button type="button" class="btn btn--ghost btn--sm" data-modal-rate="1">1x</button></span></div></div>'
      : '';
    modalBody.innerHTML = vidHtml +
      '<h3>Execution cues</h3><ol style="margin-bottom:var(--s-3)">' + x.steps.map(function (s) { return '<li>' + U.esc(s) + '</li>'; }).join('') + '</ol>' +
      '<p class="note" style="margin-bottom:var(--s-3)">' + U.esc(FP.data.safety) + '</p>' +
      '<div style="padding-top:var(--s-3);border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px">' +
        '<a class="btn btn--sm" href="../track/exercise-log.html?ex=' + encodeURIComponent(x.name) + '">Log a set for this lift</a>' +
        '<a class="btn btn--ghost btn--sm" href="../tools/planner.html">Add to weekly planner</a>' +
      '</div>';
    modal.hidden = false;
  }

  list.addEventListener('click', function (ev) {
    var favBtn = ev.target.closest('[data-fav-ex]');
    if (favBtn) {
      var id = favBtn.getAttribute('data-fav-ex');
      var x = ex.filter(function (z) { return z.id === id; })[0];
      FP.favs && FP.favs.toggle('exercises', id, x ? { name: x.name } : null);
      render();
      return;
    }
    var openBtn = ev.target.closest('[data-open-ex]');
    if (openBtn) openExercise(openBtn.getAttribute('data-open-ex'));
  });

  if (modal) {
    document.getElementById('ex-modal-close').addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (ev) { if (ev.target === modal) modal.hidden = true; });
    modalBody.addEventListener('click', function (ev) {
      var rateBtn = ev.target.closest('[data-modal-rate]');
      if (!rateBtn) return;
      var v = modalBody.querySelector('video');
      if (v) { v.playbackRate = Number(rateBtn.getAttribute('data-modal-rate')) || 1; v.play().catch(function () {}); }
    });
  }

  [q, e, l].forEach(function (el) { el.addEventListener('input', render); el.addEventListener('change', render); });
  m.addEventListener('change', function () { render(); sync3D(m.value); });
  document.getElementById('ex-reset').addEventListener('click', function () {
    q.value = ''; m.value = ''; e.value = ''; l.value = ''; render(); sync3D('');
  });
  chips.addEventListener('click', function (ev) {
    var v = ev.target.getAttribute('data-m'); if (v === null) return;
    m.value = v; render(); sync3D(v);
  });

  function pick(z) {
    var v = z.getAttribute('data-muscle');
    m.value = m.value === v ? '' : v;
    render();
    sync3D(m.value);
  }
  document.querySelectorAll('.bodymap .mz').forEach(function (z) {
    z.addEventListener('click', function () { pick(z); });
    z.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(z); } });
  });

  if (FP.anatomy3d && FP.anatomy3d.instances.length) {
    FP.anatomy3d.instances.forEach(function (inst) {
      inst.onMusclePick(function (muscle) {
        m.value = muscle || '';
        render();
      });
    });
  }

  render();

  var counts = {}; ex.forEach(function (x) { counts[x.muscle] = (counts[x.muscle] || 0) + 1; });
  FP.chart.bars(document.getElementById('muscle-stats'), Object.keys(counts).sort().map(function (k) { return { label: k, value: counts[k] }; }), 'exercises per muscle group in the library');

  document.getElementById('routines-out').innerHTML = FP.data.routines.map(function (r) {
    return '<div class="card" style="margin-bottom:var(--s-3)"><h3>' + U.esc(r.title) + '</h3><p><span class="tag" style="margin:0">' + r.goal + '</span><span class="tag">' + r.level + '</span></p><p class="note">' + U.esc(r.schedule) + '</p>' +
      r.days.map(function (d) {
        return '<h4 style="margin:var(--s-3) 0 var(--s-1)">' + d.name + '</h4><ul>' + d.items.map(function (it) {
          var x = ex.filter(function (z) { return z.id === it[0]; })[0];
          return '<li>' + U.esc(x ? x.name : it[0]) + ': ' + it[1] + '</li>';
        }).join('') + '</ul>';
      }).join('') + '<a class="btn btn--sm" href="../tools/planner.html">Load into workout planner</a></div>';
  }).join('') + '<p class="note">' + U.esc(FP.data.safety) + '</p>';

  document.getElementById('guides-out').innerHTML = FP.data.guides.map(function (g) {
    return '<details class="card" id="guide-' + g.id + '"><summary><strong>' + g.title + '</strong></summary><p>' + U.esc(g.body) + '</p></details>';
  }).join('');

  var vaultGrid = document.getElementById('video-vault-grid');
  var vaultFilter = document.getElementById('video-vault-filters');
  var videos = (FP.data && FP.data.videos) || [];
  var activeCat = 'all';

  function renderVault() {
    if (!vaultGrid) return;
    var items = videos.filter(function (v) { return activeCat === 'all' || v.category === activeCat; });
    vaultGrid.innerHTML = items.map(function (v) {
      return '<article class="card" style="padding:var(--s-3)">' +
        '<div class="ex-video-card" style="margin-bottom:var(--s-2)">' +
        '<video controls loop muted playsinline preload="none" poster="' + root + v.poster + '" src="' + root + v.src + '" aria-label="' + U.esc(v.title) + '"></video>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">' +
        '<h3 style="margin:0">' + U.esc(v.title) + '</h3><span class="tag">' + U.esc(v.badge) + '</span></div>' +
        '<p class="note" style="margin-bottom:4px">' + U.esc(v.desc) + '</p>' +
        '<p class="note" style="font-size:.72rem;opacity:.75;margin:0">' + U.esc(v.license) + '</p>' +
        '</article>';
    }).join('');
  }
  if (vaultFilter) {
    vaultFilter.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-vcat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-vcat');
      vaultFilter.querySelectorAll('[data-vcat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      renderVault();
    });
  }
  renderVault();
})();

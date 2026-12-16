/* Shop: Official Brand Stores + Spec Filtering, Sorting, Favourites, Details Modal & Comparison */
(function () {
  var pl = document.getElementById('prod-list'); if (!pl) return;
  var U = FP.util, prods = FP.data.products || [], eq = FP.data.equipment || [], stores = FP.data.brandStores || [];
  var root = document.body.dataset.root || '';

  var storesOut = document.getElementById('brand-stores-row');
  if (storesOut && stores.length) {
    storesOut.innerHTML = stores.map(function (s) {
      return '<a class="chip" href="' + U.esc(s.url) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">' +
        '<strong>' + U.esc(s.name) + '</strong> <span style="opacity:.68;font-weight:400">· ' + U.esc(s.note) + ' ↗</span></a>';
    }).join('');
  }

  var pq = document.getElementById('p-q'), pcat = document.getElementById('p-cat'), pbrand = document.getElementById('p-brand'),
    psort = document.getElementById('p-sort'), pcnt = document.getElementById('p-count'),
    tray = document.getElementById('compare-tray'), trayText = document.getElementById('compare-tray-text'),
    cmpOut = document.getElementById('prod-compare-out'), modal = document.getElementById('prod-modal'),
    pmBrand = document.getElementById('pm-brand'), pmTitle = document.getElementById('pm-title'), pmBody = document.getElementById('pm-body');

  var compareIds = [];

  function fmtINR(v) { return '₹' + Number(v).toLocaleString('en-IN'); }

  Array.from(new Set(prods.map(function (p) { return p.category; }))).forEach(function (v) {
    var o = document.createElement('option'); o.value = v; o.textContent = v; pcat.appendChild(o);
  });
  Array.from(new Set(prods.map(function (p) { return p.brand; }))).sort().forEach(function (v) {
    var o = document.createElement('option'); o.value = v; o.textContent = v; pbrand.appendChild(o);
  });

  function renderCompare() {
    if (tray) {
      tray.hidden = compareIds.length === 0;
      trayText.textContent = compareIds.length + ' of 3 items selected for comparison';
    }
    if (!cmpOut) return;
    if (compareIds.length < 2) {
      cmpOut.innerHTML = '<p class="note">Select 2 or 3 items in the catalog using Compare to inspect specs side by side.</p>';
      return;
    }
    var items = compareIds.map(function (id) { return prods.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    var specKeys = [];
    items.forEach(function (it) {
      Object.keys(it.specs || {}).forEach(function (k) { if (specKeys.indexOf(k) < 0) specKeys.push(k); });
    });
    cmpOut.innerHTML = '<div class="table-wrap"><table class="table"><thead><tr><th>Specification</th>' +
      items.map(function (it) { return '<th>' + U.esc(it.name) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      '<tr><th scope="row">Brand</th>' + items.map(function (it) { return '<td>' + U.esc(it.brand) + '</td>'; }).join('') + '</tr>' +
      '<tr><th scope="row">Price (INR)</th>' + items.map(function (it) { return '<td><strong>' + fmtINR(it.price) + '</strong></td>'; }).join('') + '</tr>' +
      '<tr><th scope="row">Official Store</th>' + items.map(function (it) { return '<td><a href="' + U.esc(it.url) + '" target="_blank" rel="noopener noreferrer">' + U.esc(it.source) + ' ↗</a></td>'; }).join('') + '</tr>' +
      specKeys.map(function (k) {
        return '<tr><th scope="row">' + U.esc(k) + '</th>' + items.map(function (it) { return '<td>' + U.esc((it.specs && it.specs[k]) || '—') + '</td>'; }).join('') + '</tr>';
      }).join('') +
      '</tbody></table></div>';
  }

  function renderProducts() {
    var tokens = (pq.value || '').toLowerCase().split(/\s+/).filter(Boolean);
    var out = prods.filter(function (p) {
      if (pcat.value && p.category !== pcat.value) return false;
      if (pbrand.value && p.brand !== pbrand.value) return false;
      var hay = (p.name + ' ' + p.brand + ' ' + p.category + ' ' + p.summary + ' ' + JSON.stringify(p.specs)).toLowerCase();
      return tokens.every(function (w) { return hay.indexOf(w) >= 0; });
    });

    if (psort.value === 'price-asc') out.sort(function (a, b) { return a.price - b.price; });
    else if (psort.value === 'price-desc') out.sort(function (a, b) { return b.price - a.price; });
    else if (psort.value === 'name') out.sort(function (a, b) { return a.name.localeCompare(b.name); });

    pcnt.textContent = out.length + ' items';
    pl.innerHTML = out.length ? out.map(function (p) {
      var saved = FP.favs && FP.favs.has('products', p.id);
      var cmpOn = compareIds.indexOf(p.id) >= 0;
      var specList = Object.keys(p.specs || {}).slice(0, 3).map(function (k) {
        return '<li><strong>' + U.esc(k) + ':</strong> ' + U.esc(p.specs[k]) + '</li>';
      }).join('');
      return '<article class="product-card">' +
        '<div class="product-card__media"><img data-asset loading="lazy" src="' + root + p.image + '" alt="' + U.esc(p.name) + '"></div>' +
        '<div class="product-card__body">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
            '<span class="product-card__brand">' + U.esc(p.brand) + '</span>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-fav-prod="' + p.id + '" aria-pressed="' + saved + '">' + (saved ? 'Saved' : 'Save') + '</button>' +
          '</div>' +
          '<h3 style="margin:0">' + U.esc(p.name) + '</h3>' +
          '<p class="note">Reference price · confirm current price and variant with seller</p>' +\n          '<div class="product-card__price">' + fmtINR(p.price) + (p.mrp && p.mrp > p.price ? '<span class="product-card__mrp">' + fmtINR(p.mrp) + '</span>' : '') + '</div>' +
          '<ul class="product-card__specs">' + specList + '</ul>' +
          '<div class="product-card__actions">' +
            '<a class="btn btn--sm" style="flex:1" href="' + U.esc(p.url) + '" target="_blank" rel="noopener noreferrer">Shop ' + U.esc(p.brand === 'Optimum Nutrition' ? 'ON' : p.brand) + ' ↗</a>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-open-prod="' + p.id + '">Specs</button>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-cmp-prod="' + p.id + '" aria-pressed="' + cmpOn + '">' + (cmpOn ? '✓' : 'Compare') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('') : '<p class="note">No products match your filters. Try clearing one filter.</p>';
    renderCompare();
  }

  function openProduct(id) {
    var p = prods.filter(function (x) { return x.id === id; })[0];
    if (!p || !modal) return;
    pmBrand.textContent = p.brand + ' · ' + p.category;
    pmTitle.textContent = p.name;
    var specsHtml = Object.keys(p.specs || {}).map(function (k) {
      return '<tr><th scope="row">' + U.esc(k) + '</th><td>' + U.esc(p.specs[k]) + '</td></tr>';
    }).join('');
    pmBody.innerHTML =
      '<div style="display:grid;gap:var(--s-3);grid-template-columns:repeat(auto-fit,minmax(240px,1fr));align-items:center;margin-bottom:var(--s-3)">' +
        '<figure class="media" style="aspect-ratio:4/3"><img src="' + root + p.image + '" alt="' + U.esc(p.name) + '"></figure>' +
        '<div>' +
          '<p class="note">Reference price · confirm current price and variant with seller</p>' +\n          '<div class="product-card__price" style="font-size:1.7rem;margin-bottom:8px">' + fmtINR(p.price) + (p.mrp && p.mrp > p.price ? '<span class="product-card__mrp">' + fmtINR(p.mrp) + '</span>' : '') + '</div>' +
          '<p>' + U.esc(p.summary) + '</p>' +
          '<p class="note">Store: ' + U.esc(p.source) + '</p>' +
          '<div class="cta-row"><a class="btn btn--sm" href="' + U.esc(p.url) + '" target="_blank" rel="noopener noreferrer">Shop on ' + U.esc(p.source) + ' ↗</a></div>' +
        '</div>' +
      '</div>' +
      '<div class="table-wrap"><table class="table"><tbody>' + specsHtml + '</tbody></table></div>';
    modal.hidden = false;
  }

  pl.addEventListener('click', function (ev) {
    var fav = ev.target.closest('[data-fav-prod]');
    if (fav) {
      var id = fav.getAttribute('data-fav-prod');
      var p = prods.filter(function (x) { return x.id === id; })[0];
      FP.favs && FP.favs.toggle('products', id, p ? { name: p.name } : null);
      renderProducts();
      return;
    }
    var cmp = ev.target.closest('[data-cmp-prod]');
    if (cmp) {
      var cid = cmp.getAttribute('data-cmp-prod');
      var idx = compareIds.indexOf(cid);
      if (idx >= 0) compareIds.splice(idx, 1);
      else if (compareIds.length < 3) compareIds.push(cid);
      renderProducts();
      return;
    }
    var open = ev.target.closest('[data-open-prod]');
    if (open) openProduct(open.getAttribute('data-open-prod'));
  });

  if (modal) {
    document.getElementById('pm-close').addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (ev) { if (ev.target === modal) modal.hidden = true; });
  }
  document.getElementById('compare-clear-btn').addEventListener('click', function () { compareIds = []; renderProducts(); });
  document.getElementById('compare-open-btn').addEventListener('click', function () {
    var tab = document.getElementById('t-compare');
    if (tab) tab.click();
    cmpOut.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('p-reset').addEventListener('click', function () {
    pq.value = ''; pcat.value = ''; pbrand.value = ''; psort.value = 'featured'; renderProducts();
  });
  [pq, pcat, pbrand, psort].forEach(function (el) { el.addEventListener('input', renderProducts); el.addEventListener('change', renderProducts); });
  renderProducts();

  /* Buying Guides Tab */
  var el = document.getElementById('eq-list');
  if (el && eq.length) {
    var q = document.getElementById('eq-q'), c = document.getElementById('eq-cat'), cnt = document.getElementById('eq-count');
    Array.from(new Set(eq.map(function (x) { return x.category; }))).forEach(function (v) {
      var o = document.createElement('option'); o.value = v; o.textContent = v; c.appendChild(o);
    });
    function renderGuides() {
      var t = (q.value || '').toLowerCase().split(/\s+/).filter(Boolean);
      var out = eq.filter(function (x) {
        var list = x.check || x.checks || [];
        return (!c.value || x.category === c.value) &&
          t.every(function (w) { return (x.name + ' ' + x.category + ' ' + list.join(' ')).toLowerCase().indexOf(w) >= 0; });
      });
      cnt.textContent = out.length + ' buying guides';
      el.innerHTML = out.map(function (x) {
        var list = x.check || x.checks || [];
        var forTxt = x.use || x.forWho || '';
        return '<article class="card card--blue"><span class="eyebrow">' + U.esc(x.category) + '</span>' +
          '<h3>' + U.esc(x.name) + '</h3>' +
          '<p class="note"><strong>For:</strong> ' + U.esc(forTxt) + '</p>' +
          '<ul>' + list.map(function (k) { return '<li>' + U.esc(k) + '</li>'; }).join('') + '</ul></article>';
      }).join('');
    }
    q.addEventListener('input', renderGuides); c.addEventListener('change', renderGuides); renderGuides();
  }
})();

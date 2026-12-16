/* APEX Shared Navigation: Minimal Brand Bar + 3-Dots Utility Menu (Account, Saved, Theme, Search & Explore) */
(function () {
  var FP = (window.FP = window.FP || {});
  var root = document.body.dataset.root || '';
  var section = document.body.dataset.section || '';
  var page = document.body.dataset.page || '';

  if (FP.theme) FP.theme.apply(FP.theme.getSaved());

  FP.icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 20v-9.5z"/><circle cx="12" cy="14" r="2" fill="currentColor"/></svg>',
    train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>',
    nutrition: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c5.5 0 8.5 4.2 8.5 9.2a8.5 8.5 0 1 1-17 0C3.5 7.2 6.5 3 12 3z"/><path d="M12 8v9M12 12l3.5-2.5"/></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="3.5"/><path d="M8.5 7V5.8a3.5 3.5 0 0 1 7 0V7"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="6" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="18" r="1.5" fill="currentColor"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  var NAV = [
    { id: 'train', label: 'Training', href: 'pages/train/index.html' },
    { id: 'nutrition', label: 'Nutrition', href: 'pages/nutrition/index.html' },
    { id: 'vegetarian', label: 'Veg Hub', href: 'pages/nutrition/vegetarian.html' },
    { id: 'shop', label: 'Shop', href: 'pages/shop/index.html' },
    { id: 'tools', label: 'Tools', href: 'pages/tools/index.html' },
    { id: 'track', label: 'Progress', href: 'pages/track/index.html' }
  ];

  var SECONDARY = [
    { id: 'foods', label: 'Food Database', href: 'pages/nutrition/foods.html', group: 'Explore' },
    { id: 'planner', label: 'Workout Planner', href: 'pages/tools/planner.html', group: 'Explore' },
    { id: 'discover', label: 'Gyms & Coaches', href: 'pages/discover/index.html', group: 'Explore' },
    { id: 'memberships', label: 'Memberships', href: 'pages/memberships/index.html', group: 'Explore' },
    { id: 'learn', label: 'Knowledge Base', href: 'pages/learn/index.html', group: 'Explore' },
    { id: 'account', label: 'Account & Backup', href: 'pages/account.html', group: 'Platform' },
    { id: 'about', label: 'About APEX', href: 'pages/about.html', group: 'Platform' },
    { id: 'contact', label: 'Contact', href: 'pages/contact.html', group: 'Platform' }
  ];

  function isCurrent(id) {
    if (id === section) return true;
    if (id === 'nutrition' && section === 'foods') return true;
    if (id === 'shop' && (section === 'discover' || section === 'memberships')) return true;
    return false;
  }

  function link(i) {
    return '<a href="' + root + i.href + '"' + (isCurrent(i.id) ? ' aria-current="page"' : '') + '>' + i.label + '</a>';
  }

  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function getAuthUser() {
    if (!FP.storage) return null;
    var p = FP.storage.get('profile', null);
    return p && p.name ? p : null;
  }

  var apexMark = '<span class="brand__mark" aria-hidden="true">' +
    '<svg viewBox="0 0 64 64" fill="none">' +
    '<path d="M32 6L7 54h17l4.5-8.5H19L32 21l7.2 13.5 5.4-9.8L32 6z" fill="currentColor"/>' +
    '<path d="M46.5 29L35 54h22L46.5 29zm-.4 14.5l3.6 6.5h-7.2l3.6-6.5z" fill="currentColor"/>' +
    '<path d="M23.5 54L41 21.5" stroke="var(--accent)" stroke-width="3.6" stroke-linecap="square"/>' +
    '</svg></span>';

  var rgbDots = '<span class="brand__rgb" aria-hidden="true">' +
    '<span class="brand__dot brand__dot--r"></span>' +
    '<span class="brand__dot brand__dot--g"></span>' +
    '<span class="brand__dot brand__dot--b"></span>' +
    '</span>';

  var favCount = FP.favs ? FP.favs.count() : 0;

  /* Clean flagship header: Brand + Primary Nav + single 3-Dots Menu */
  var header = '<header class="site-header"><div class="site-header__inner">' +
    '<a class="brand" href="' + root + 'index.html">' + apexMark + '<span>APEX</span>' + rgbDots + '</a>' +
    '<nav class="nav" aria-label="Main">' + NAV.map(link).join('') + '</nav>' +
    '<div class="header-actions">' +
      '<button class="menu-dots-btn" id="dots-menu-btn" type="button" aria-expanded="false" aria-controls="dots-popover" aria-label="Menu" title="Menu">' + FP.icons.more + '</button>' +
    '</div></div></header>';

  /* Everything utility-related (Search, Sign In, Saved, Theme Toggle, Explore links) lives cleanly inside the 3-Dots Menu */
  var dotsPopover = '<div class="dots-popover" id="dots-popover" hidden role="menu" aria-label="Menu">' +
    '<form class="search" role="search" action="' + root + 'pages/search.html" method="get" style="display:flex;gap:6px;margin-bottom:10px">' +
      '<label class="sr-only" for="dp-search">Search</label>' +
      '<input id="dp-search" name="q" type="search" placeholder="Search gear, dishes, exercises…" maxlength="60" style="flex:1;padding:.5rem .8rem;border-radius:99px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font-size:.82rem">' +
      '<button class="btn btn--sm" type="submit">Go</button>' +
    '</form>' +
    '<div class="dots-popover__group" style="padding-bottom:6px;border-bottom:1px solid var(--line)">' +
      '<span class="dots-popover__label">Account &amp; Controls</span>' +
      '<button type="button" class="dots-item" id="auth-open-btn">' +
        '<span id="auth-label">Sign in</span>' +
        '<span class="dots-popover__meta" id="auth-meta">Account</span>' +
      '</button>' +
      '<button type="button" class="dots-item" id="fav-open-btn">' +
        '<span>Saved items</span>' +
        '<span class="dots-popover__badge" id="fav-badge"' + (favCount ? '' : ' hidden') + '>' + favCount + '</span>' +
      '</button>' +
      '<button type="button" class="dots-item" id="theme-toggle">' +
        '<span>Appearance</span>' +
        '<span class="dots-popover__meta" id="theme-label"></span>' +
      '</button>' +
    '</div>' +
    '<div class="dots-popover__group"><span class="dots-popover__label">Explore</span>' +
      SECONDARY.filter(function (i) { return i.group === 'Explore'; }).map(link).join('') +
    '</div>' +
    '<div class="dots-popover__group" style="margin-bottom:0;padding-top:6px;border-top:1px solid var(--line)"><span class="dots-popover__label">Platform</span>' +
      SECONDARY.filter(function (i) { return i.group === 'Platform'; }).map(link).join('') +
    '</div>' +
  '</div>';

  var sheet = '<div class="sheet" id="sheet" hidden>' +
    '<form class="search" role="search" action="' + root + 'pages/search.html" method="get">' +
      '<label class="sr-only" for="ms">Search</label>' +
      '<input id="ms" name="q" type="search" placeholder="Search gear, dishes, exercises…" maxlength="60">' +
      '<button class="btn btn--sm" type="submit">Go</button>' +
    '</form>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:var(--s-3)">' +
      '<button type="button" class="btn btn--ghost btn--sm" id="sheet-auth-btn">Sign in</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" id="sheet-fav-btn">Saved (' + favCount + ')</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" id="sheet-theme-btn">Theme</button>' +
    '</div>' +
    '<nav aria-label="All sections"><a href="' + root + 'index.html"><span>Home</span></a>' +
    NAV.concat(SECONDARY).map(function (i) {
      return '<a href="' + root + i.href + '"' + (isCurrent(i.id) ? ' aria-current="page"' : '') + '><span>' + i.label + '</span></a>';
    }).join('') + '</nav></div>';

  var drawer = '<div class="drawer-backdrop" id="fav-drawer" hidden>' +
    '<aside class="drawer" role="dialog" aria-modal="true" aria-label="Saved items">' +
      '<div class="drawer__head"><h2 style="margin:0;font-size:1.3rem">Saved items</h2><button type="button" class="icon-btn" id="fav-close-btn" aria-label="Close saved items">✕</button></div>' +
      '<div id="fav-drawer-body"></div>' +
    '</aside></div>';

  var authModal = '<div class="modal-backdrop" id="auth-modal" hidden>' +
    '<div class="modal modal--sm" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">' +
      '<div class="modal__head">' +
        '<div><span class="eyebrow" style="margin-bottom:4px">APEX Account</span><h2 id="auth-modal-title" style="margin:0">Sign in</h2></div>' +
        '<button type="button" class="icon-btn" id="auth-close-btn" aria-label="Close sign in">✕</button>' +
      '</div>' +
      '<div id="auth-modal-body"></div>' +
    '</div></div>';

  var tabbar = '<nav class="tabbar" aria-label="Quick navigation">' +
    '<a href="' + root + 'index.html"' + (page === 'home' ? ' aria-current="page"' : '') + '>' + FP.icons.home + '<span>Home</span></a>' +
    '<a href="' + root + NAV[0].href + '"' + (section === 'train' ? ' aria-current="page"' : '') + '>' + FP.icons.train + '<span>Training</span></a>' +
    '<a href="' + root + NAV[1].href + '"' + (section === 'nutrition' || section === 'vegetarian' || section === 'foods' ? ' aria-current="page"' : '') + '>' + FP.icons.nutrition + '<span>Nutrition</span></a>' +
    '<a href="' + root + NAV[3].href + '"' + (section === 'shop' ? ' aria-current="page"' : '') + '>' + FP.icons.shop + '<span>Shop</span></a>' +
    '<button type="button" id="more-btn" aria-expanded="false" aria-controls="sheet">' + FP.icons.more + '<span>Menu</span></button></nav>';

  var footer = '<footer class="site-footer"><div class="site-footer__in">' +
    '<div><div style="display:flex;align-items:center;gap:.55rem;margin-bottom:.65rem">' + apexMark + '<strong style="font-family:var(--font-display);font-size:1.1rem;letter-spacing:.06em">APEX</strong>' + rgbDots + '</div>' +
      '<p>Performance training, 3D anatomy, Indian and global nutrition, and verified gear comparisons.</p></div>' +
    '<div><h3>Training</h3>' + [NAV[0], NAV[4], SECONDARY[1], NAV[5]].map(link).join('') + '</div>' +
    '<div><h3>Nutrition</h3>' + [NAV[1], NAV[2], SECONDARY[0], SECONDARY[4]].map(link).join('') + '</div>' +
    '<div><h3>Shop &amp; Gyms</h3>' + [NAV[3], SECONDARY[2], SECONDARY[3], SECONDARY[5]].map(link).join('') + '</div></div>' +
    '<div class="site-footer__in" style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--line)"><p>APEX Performance. All workout logs, meal plans, saved items, and preferences are stored locally in your browser.</p></div></footer>';

  var h = document.getElementById('site-header'), f = document.getElementById('site-footer');
  if (h) h.outerHTML = header + dotsPopover + sheet + drawer + authModal + tabbar;
  if (f) f.outerHTML = footer;

  var dotsBtn = document.getElementById('dots-menu-btn');
  var dotsPop = document.getElementById('dots-popover');
  var sheetEl = document.getElementById('sheet');
  var moreBtn = document.getElementById('more-btn');

  function setDotsOpen(open) {
    if (!dotsPop || !dotsBtn) return;
    dotsPop.hidden = !open;
    dotsBtn.setAttribute('aria-expanded', String(open));
  }
  function setSheetOpen(open) {
    if (!sheetEl) return;
    sheetEl.hidden = !open;
    if (moreBtn) moreBtn.setAttribute('aria-expanded', String(open));
  }

  /* Theme toggle inside 3-dots menu & sheet */
  var themeBtn = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');
  var sheetThemeBtn = document.getElementById('sheet-theme-btn');
  function syncThemeBtn() {
    if (!FP.theme) return;
    var dark = FP.theme.effective() === 'dark';
    if (themeLabel) themeLabel.textContent = dark ? 'Dark' : 'Light';
    if (sheetThemeBtn) sheetThemeBtn.textContent = dark ? 'Dark' : 'Light';
  }
  [themeBtn, sheetThemeBtn].forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      FP.theme.toggle();
      syncThemeBtn();
    });
  });
  window.addEventListener('apex:theme', syncThemeBtn);
  syncThemeBtn();

  /* Auth / Login Modal inside 3-dots menu & sheet */
  var authOpenBtn = document.getElementById('auth-open-btn');
  var sheetAuthBtn = document.getElementById('sheet-auth-btn');
  var authLabel = document.getElementById('auth-label');
  var authMeta = document.getElementById('auth-meta');
  var authModalEl = document.getElementById('auth-modal');
  var authCloseBtn = document.getElementById('auth-close-btn');
  var authTitleEl = document.getElementById('auth-modal-title');
  var authBodyEl = document.getElementById('auth-modal-body');

  function syncAuthHeader() {
    var u = getAuthUser();
    if (u) {
      var first = u.name.trim().split(/\s+/)[0];
      if (authLabel) authLabel.textContent = u.name;
      if (authMeta) authMeta.textContent = 'Signed in';
      if (sheetAuthBtn) sheetAuthBtn.textContent = first;
    } else {
      if (authLabel) authLabel.textContent = 'Sign in';
      if (authMeta) authMeta.textContent = 'Account';
      if (sheetAuthBtn) sheetAuthBtn.textContent = 'Sign in';
    }
  }

  function renderAuthModal(tab) {
    if (!authBodyEl) return;
    var u = getAuthUser();
    if (u) {
      authTitleEl.textContent = 'Account';
      authBodyEl.innerHTML =
        '<div style="display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;background:var(--surface-2);margin-bottom:var(--s-3)">' +
          '<div style="width:44px;height:44px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font-family:var(--font-display);font-size:1.2rem;font-weight:700">' + escHtml(u.name.charAt(0).toUpperCase()) + '</div>' +
          '<div><strong style="display:block">' + escHtml(u.name) + '</strong><span class="note">' + escHtml(u.email) + (u.goal ? ' · ' + escHtml(u.goal) : '') + '</span></div>' +
        '</div>' +
        '<div style="display:grid;gap:8px">' +
          '<a class="btn" href="' + root + 'pages/track/index.html">Open Progress &amp; PRs</a>' +
          '<a class="btn btn--ghost" href="' + root + 'pages/account.html">Profile &amp; JSON Backup</a>' +
          '<button type="button" class="btn btn--ghost" id="auth-signout-btn">Sign out</button>' +
        '</div>';
      var outBtn = document.getElementById('auth-signout-btn');
      if (outBtn) {
        outBtn.addEventListener('click', function () {
          FP.storage.remove('profile');
          syncAuthHeader();
          window.dispatchEvent(new CustomEvent('apex:auth', { detail: null }));
          renderAuthModal('signin');
        });
      }
      return;
    }

    var mode = tab || 'signin';
    authTitleEl.textContent = mode === 'register' ? 'Create account' : 'Sign in';
    authBodyEl.innerHTML =
      '<div class="macro-toggle" style="width:100%;display:grid;grid-template-columns:1fr 1fr;margin-bottom:var(--s-3)">' +
        '<button type="button" data-auth-tab="signin" aria-pressed="' + (mode === 'signin') + '">Sign in</button>' +
        '<button type="button" data-auth-tab="register" aria-pressed="' + (mode === 'register') + '">Create account</button>' +
      '</div>' +
      '<form id="modal-auth-form" novalidate>' +
        (mode === 'register'
          ? '<div class="field"><label for="ma-name">Full name</label><input id="ma-name" name="name" type="text" placeholder="Aarav Sharma" required></div>'
          : '') +
        '<div class="field"><label for="ma-email">Email</label><input id="ma-email" name="email" type="email" placeholder="you@example.com" required></div>' +
        '<div class="field"><label for="ma-pass">Password</label><input id="ma-pass" name="password" type="password" placeholder="••••••••" required></div>' +
        (mode === 'register'
          ? '<div class="field"><label for="ma-goal">Primary goal</label><select id="ma-goal" name="goal"><option value="Build strength">Build strength</option><option value="Lean muscle &amp; hypertrophy">Lean muscle &amp; hypertrophy</option><option value="Fat loss &amp; conditioning">Fat loss &amp; conditioning</option><option value="Vegetarian performance">Vegetarian performance</option></select></div>'
          : '') +
        '<p class="status" id="ma-err" role="status" style="margin-bottom:10px"></p>' +
        '<button type="submit" class="btn" style="width:100%">' + (mode === 'register' ? 'Create APEX Account' : 'Sign in to APEX') + '</button>' +
      '</form>';

    authBodyEl.querySelectorAll('[data-auth-tab]').forEach(function (b) {
      b.addEventListener('click', function () { renderAuthModal(b.getAttribute('data-auth-tab')); });
    });

    var form = document.getElementById('modal-auth-form');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var err = document.getElementById('ma-err');
        var email = (form.elements.email.value || '').trim();
        var pass = (form.elements.password.value || '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          err.textContent = 'Enter a valid email address.';
          return;
        }
        if (pass.length < 4) {
          err.textContent = 'Password must be at least 4 characters.';
          return;
        }
        var name = form.elements.name ? form.elements.name.value.trim() : email.split('@')[0];
        if (mode === 'register' && name.length < 2) {
          err.textContent = 'Enter your full name.';
          return;
        }
        var goal = form.elements.goal ? form.elements.goal.value : 'Build strength';
        var profile = { name: name, email: email, goal: goal, signedInAt: new Date().toISOString() };
        FP.storage.set('profile', profile);
        syncAuthHeader();
        window.dispatchEvent(new CustomEvent('apex:auth', { detail: profile }));
        authModalEl.hidden = true;
      });
    }
  }

  [authOpenBtn, sheetAuthBtn].forEach(function (btn) {
    if (!btn || !authModalEl) return;
    btn.addEventListener('click', function () {
      setDotsOpen(false);
      setSheetOpen(false);
      renderAuthModal('signin');
      authModalEl.hidden = false;
    });
  });
  if (authCloseBtn && authModalEl) {
    authCloseBtn.addEventListener('click', function () { authModalEl.hidden = true; });
    authModalEl.addEventListener('click', function (e) { if (e.target === authModalEl) authModalEl.hidden = true; });
  }
  window.addEventListener('apex:auth', syncAuthHeader);
  syncAuthHeader();

  /* Saved Drawer inside 3-dots menu & sheet */
  var favOpen = document.getElementById('fav-open-btn');
  var sheetFavBtn = document.getElementById('sheet-fav-btn');
  var favClose = document.getElementById('fav-close-btn');
  var favDrawer = document.getElementById('fav-drawer');
  var favBody = document.getElementById('fav-drawer-body');
  var favBadge = document.getElementById('fav-badge');

  function renderDrawer() {
    if (!FP.favs || !favBody) return;
    var all = FP.favs.all();
    var meta = FP.storage.get('fav_meta', {});
    var total = FP.favs.count();
    if (favBadge) {
      favBadge.textContent = total;
      favBadge.hidden = total === 0;
    }
    if (sheetFavBtn) sheetFavBtn.textContent = 'Saved (' + total + ')';
    if (!total) {
      favBody.innerHTML = '<p class="note">No saved items yet. Save gear in the Shop, dishes in Nutrition, or exercises in Training.</p>';
      return;
    }
    function group(title, kind, href) {
      var list = all[kind];
      if (!list.length) return '';
      return '<div style="margin-bottom:var(--s-3)"><h3 style="margin-bottom:8px">' + title + ' (' + list.length + ')</h3>' +
        list.map(function (id) {
          var m = meta[kind + ':' + id] || { name: id };
          return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px">' +
            '<a href="' + root + href + '" style="text-decoration:none;font-weight:600;font-size:.9rem">' + escHtml(m.name || id) + '</a>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-unfav="' + kind + '|' + id + '">Remove</button></div>';
        }).join('') + '</div>';
    }
    favBody.innerHTML =
      group('Equipment & Gear', 'products', 'pages/shop/index.html') +
      group('Dishes & Meals', 'dishes', 'pages/nutrition/index.html') +
      group('Exercises', 'exercises', 'pages/train/index.html');
  }
  if (favBody) {
    favBody.addEventListener('click', function (e) {
      var v = e.target.getAttribute('data-unfav');
      if (!v) return;
      var p = v.split('|');
      FP.favs.toggle(p[0], p[1]);
      renderDrawer();
    });
  }
  [favOpen, sheetFavBtn].forEach(function (btn) {
    if (!btn || !favDrawer) return;
    btn.addEventListener('click', function () {
      setDotsOpen(false);
      setSheetOpen(false);
      renderDrawer();
      favDrawer.hidden = false;
    });
  });
  if (favClose && favDrawer) {
    favClose.addEventListener('click', function () { favDrawer.hidden = true; });
    favDrawer.addEventListener('click', function (e) { if (e.target === favDrawer) favDrawer.hidden = true; });
  }
  window.addEventListener('apex:favs', renderDrawer);
  renderDrawer();

  if (dotsBtn && dotsPop) {
    dotsBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      setDotsOpen(dotsPop.hidden);
    });
    document.addEventListener('click', function (ev) {
      if (!dotsPop.hidden && !dotsPop.contains(ev.target) && ev.target !== dotsBtn) {
        setDotsOpen(false);
      }
    });
  }
  if (moreBtn) {
    moreBtn.addEventListener('click', function () { setSheetOpen(sheetEl.hidden); });
  }

  if (FP._esc) document.removeEventListener('keydown', FP._esc);
  FP._esc = function (e) {
    if (e.key === 'Escape') {
      setDotsOpen(false);
      setSheetOpen(false);
      if (favDrawer) favDrawer.hidden = true;
      if (authModalEl) authModalEl.hidden = true;
    }
  };
  document.addEventListener('keydown', FP._esc);
  if (sheetEl) sheetEl.addEventListener('click', function (e) { if (e.target.closest('a')) setSheetOpen(false); });

  /* Media graceful fallback */
  FP.scanMedia = function (scope) {
    (scope || document).querySelectorAll('img[data-asset], video[data-asset]').forEach(function (el) {
      if (el.dataset.scanned) return;
      el.dataset.scanned = '1';
      el.addEventListener('error', function () { el.style.opacity = '0.2'; }, { once: true });
    });
  };
  FP.scanMedia(document);

  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.carousel__track'), prev = c.querySelector('[data-prev]'), next = c.querySelector('[data-next]');
    if (!track || !prev || !next) return;
    function sync() { prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
    function go(dir) { if (track.scrollBy) track.scrollBy({ left: dir * track.clientWidth * 0.82, behavior: 'smooth' }); }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', sync);
    sync();
  });
})();

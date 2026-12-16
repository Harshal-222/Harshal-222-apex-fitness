/* Safe LocalStorage wrapper & shared Favourites/Theme helpers. Classic scripts, works from file:// and HTTP. */
(function () {
  var FP = (window.FP = window.FP || {});
  var PREFIX = 'fp:';
  FP.storage = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    remove: function (key) { try { localStorage.removeItem(PREFIX + key); } catch (e) {} }
  };

  /* Theme preference: null/'auto' defaults to light on editorial/nutrition/market and dark on training.
     Explicit 'light' or 'dark' overrides globally and persists across reloads. */
  FP.theme = {
    getSaved: function () {
      var v = FP.storage.get('theme', null);
      return v === 'light' || v === 'dark' ? v : null;
    },
    effective: function () {
      var saved = FP.theme.getSaved();
      if (saved) return saved;
      var env = (document.body && document.body.dataset && document.body.dataset.env) || 'home';
      return env === 'training' ? 'dark' : 'light';
    },
    apply: function (mode) {
      if (mode === 'light' || mode === 'dark') {
        document.documentElement.setAttribute('data-theme', mode);
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      window.dispatchEvent(new CustomEvent('apex:theme', { detail: { mode: FP.theme.effective() } }));
    },
    toggle: function () {
      var next = FP.theme.effective() === 'dark' ? 'light' : 'dark';
      FP.storage.set('theme', next);
      FP.theme.apply(next);
      return next;
    }
  };
  FP.theme.apply(FP.theme.getSaved());

  /* Shared favourites across Shop, Nutrition Dishes & Exercises */
  FP.favs = {
    all: function () {
      var f = FP.storage.get('favourites', null);
      if (!f || typeof f !== 'object') {
        f = { products: [], dishes: [], exercises: [] };
        var oldWish = FP.storage.get('wishlist', []);
        if (Array.isArray(oldWish) && oldWish.length) f.products = oldWish.slice();
      }
      if (!Array.isArray(f.products)) f.products = [];
      if (!Array.isArray(f.dishes)) f.dishes = [];
      if (!Array.isArray(f.exercises)) f.exercises = [];
      return f;
    },
    has: function (kind, id) {
      return FP.favs.all()[kind].indexOf(id) >= 0;
    },
    toggle: function (kind, id, meta) {
      var f = FP.favs.all();
      var idx = f[kind].indexOf(id);
      if (idx >= 0) f[kind].splice(idx, 1);
      else f[kind].push(id);
      if (meta) {
        var labels = FP.storage.get('fav_meta', {});
        if (idx < 0) labels[kind + ':' + id] = meta;
        FP.storage.set('fav_meta', labels);
      }
      FP.storage.set('favourites', f);
      window.dispatchEvent(new CustomEvent('apex:favs', { detail: f }));
      return idx < 0;
    },
    count: function () {
      var f = FP.favs.all();
      return f.products.length + f.dishes.length + f.exercises.length;
    }
  };
})();

/* Accessible tabs. Markup: [data-tabs] > [role=tablist] > button[role=tab][aria-controls]; panels [role=tabpanel]. Supports #hash and arrow keys. */
(function () {
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); if (history.replaceState && !(window.FP && window.FP.preview)) history.replaceState(null, '', '#' + t.getAttribute('aria-controls')); });
      t.addEventListener('keydown', function (e) {
        var next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (next === null) return;
        e.preventDefault(); select(tabs[(next + tabs.length) % tabs.length], true);
      });
    });
    var hash = (window.FP && window.FP.preview) ? '#' + (window.FP.tab || '').replace('#', '') : location.hash;
    var wanted = tabs.filter(function (t) { return '#' + t.getAttribute('aria-controls') === hash; })[0];
    select(wanted || tabs[0]);
  });
})();

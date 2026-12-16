/* Small shared helpers: dates, escaping, form validation. */
(function () {
  var FP = (window.FP = window.FP || {});
  var U = (FP.util = {});
  U.today = function () {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  U.esc = function (s) {
    var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(s).replace(/[&<>"']/g, function (c) { return map[c]; });
  };
  U.setError = function (form, name, msg) {
    var input = form.elements[name];
    var span = form.querySelector('[data-error="' + name + '"]');
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (span) span.textContent = msg || '';
  };
  U.applyErrors = function (form, names, errors) {
    names.forEach(function (n) { U.setError(form, n, errors[n] || ''); });
    var firstBad = names.filter(function (n) { return errors[n]; })[0];
    if (firstBad) form.elements[firstBad].focus();
    return !firstBad;
  };
  U.readNum = function (form, name, min, max, errors, opt) {
    opt = opt || {};
    var raw = form.elements[name].value.trim();
    if (raw === '') { if (!opt.optional) errors[name] = 'This field is required.'; return null; }
    var v = Number(raw);
    if (!isFinite(v) || v < min || v > max || (opt.int && !Number.isInteger(v)))
      errors[name] = 'Enter ' + (opt.int ? 'a whole number' : 'a number') + ' between ' + min + ' and ' + max + '.';
    return v;
  };
  U.param = function (name) {
    if (FP.preview) return (FP.params && FP.params[name]) || '';
    return new URLSearchParams(location.search).get(name) || '';
  };
  U.media = function (rel, w, h, alt, cls) {
    var root = document.body.dataset.root || '';
    return '<figure class="media ' + (cls || '') + '"><img data-asset loading="lazy" src="' + root + rel + '" width="' + w + '" height="' + h + '" alt="' + U.esc(alt) + '"></figure>';
  };
  U.isEmail = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s); };
  U.readText = function (form, name, min, max, errors, label) {
    var v = form.elements[name].value.trim();
    if (v.length < min || v.length > max) errors[name] = (label || 'This field') + ' must be ' + min + ' to ' + max + ' characters.';
    return v;
  };
  U.readDate = function (form, errors) {
    var raw = form.elements.date.value;
    if (!raw) errors.date = 'Choose a date.';
    else if (raw > U.today()) errors.date = 'Date cannot be in the future.';
    return raw;
  };
})();

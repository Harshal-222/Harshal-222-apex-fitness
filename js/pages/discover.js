(function () {
  var gl = document.getElementById('gym-list'); if (!gl) return;
  var U = FP.util, gyms = FP.data.gyms, trainers = FP.data.trainers;
  var city = document.getElementById('g-city'), fac = document.getElementById('g-fac'), cnt = document.getElementById('g-count');
  Array.from(new Set(gyms.map(function (g) { return g.city; }))).forEach(function (v) { var o = document.createElement('option'); o.value = v; o.textContent = v; city.appendChild(o); });
  Array.from(new Set([].concat.apply([], gyms.map(function (g) { return g.facilities; })))).sort().forEach(function (v) { var o = document.createElement('option'); o.value = v; o.textContent = v; fac.appendChild(o); });
  function render() {
    var out = gyms.filter(function (g) { return (!city.value || g.city === city.value) && (!fac.value || g.facilities.indexOf(fac.value) >= 0); });
    cnt.textContent = 'Showing ' + out.length + ' of ' + gyms.length + ' sample listings';
    gl.innerHTML = out.length ? out.map(function (g, i) {
      var img = i % 2 ? U.media('assets/images/gyms/gyms-premium.webp', 1200, 900, g.name) : U.media('assets/images/gyms/gyms-interior.webp', 1200, 900, g.name);
      return '<article class="card" style="padding:0;overflow:hidden">' + img.replace('class="media "', 'class="media" style="border-radius:0;border:0;aspect-ratio:4/3"') + '<div style="padding:var(--s-4)">' +
        '<span class="tag">Sample listing · not verified</span><span class="eyebrow">' + U.esc(g.area) + ', ' + U.esc(g.city) + '</span>' +
        '<h3>' + U.esc(g.name) + '</h3>' +
        '<p>' + g.facilities.map(function (f) { return '<span class="tag" style="margin:0 4px 4px 0">' + U.esc(f) + '</span>'; }).join('') + '</p>' +
        '<p class="note">Plans: ' + g.plans.join(', ') + ' · Hours: ' + U.esc(g.hours) + '</p>' +
        '<a class="btn btn--sm" href="../memberships/index.html#enquiry">Draft membership enquiry</a></div></article>';
    }).join('') : '<p class="note">No gyms match these filters.</p>';
    FP.scanMedia(gl);
  }
  [city, fac].forEach(function (el) { el.addEventListener('change', render); });
  render();
  var tl = document.getElementById('t-list');
  tl.innerHTML = trainers.map(function (t, i) {
    var imgs = [
      U.media('assets/images/trainers/trainer-personal.webp', 1000, 1200, t.name),
      U.media('assets/images/trainers/trainer-group.webp', 1200, 900, t.name),
      U.media('assets/images/home/home-training-athlete.webp', 1152, 864, t.name)
    ];
    var img = imgs[i % imgs.length];
    return '<article class="card" style="padding:0;overflow:hidden">' + img.replace('class="media "', 'class="media" style="border-radius:0;border:0;aspect-ratio:4/3"') + '<div style="padding:var(--s-4)">' +
      '<span class="tag">Sample profile · not verified</span><span class="eyebrow">' + U.esc(t.area || 'Indore') + '</span>' +
      '<h3>' + U.esc(t.name) + '</h3><p>' +
      t.specialties.map(function (s) { return '<span class="tag" style="margin:0 4px 4px 0">' + U.esc(s) + '</span>'; }).join('') + '</p>' +
      '<p class="note" style="margin:0">' + U.esc(t.format) + '</p></div></article>';
  }).join('');
  FP.scanMedia(tl);
})();

(function () {
  var a = document.getElementById('articles-out'); if (!a) return;
  var U = FP.util;
  a.innerHTML = FP.data.articles.map(function (x) {
    return '<details class="card"><summary><strong>' + U.esc(x.title) + '</strong></summary><p>' + U.esc(x.body) + '</p><p class="note">Basis: ' + U.esc(x.source) + '</p></details>';
  }).join('');
  document.getElementById('faq-out').innerHTML = FP.data.faqs.map(function (x) {
    return '<details class="card"><summary><strong>' + U.esc(x.q) + '</strong></summary><p>' + U.esc(x.a) + '</p></details>';
  }).join('');
})();

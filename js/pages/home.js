/* APEX Homepage: Hero video toggle, Featured Brand Drops Carousel, Veg Hub protein strip, Rest Timer & Hydration */
(function () {
  var U = FP.util;

  /* 1. Hero Video Play/Pause */
  var vid = document.getElementById('home-hero-video');
  var toggleBtn = document.getElementById('hero-video-toggle');
  if (vid && toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      if (vid.paused) {
        vid.play().catch(function () {});
        toggleBtn.textContent = 'Pause';
        toggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        vid.pause();
        toggleBtn.textContent = 'Play';
        toggleBtn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  /* 2. Featured Shop & Brand Drops Carousel (HRX, Nike, Adidas, Puma, Gymshark, UA, Lululemon, Decathlon) */
  var shopTrack = document.getElementById('home-shop-track');
  if (shopTrack && FP.data && FP.data.products) {
    var picks = FP.data.products.slice(0, 9);
    shopTrack.innerHTML = picks.map(function (p) {
      return '<article class="carousel__item">' +
        '<div class="cat-card">' +
          '<a href="pages/shop/index.html" style="text-decoration:none;display:block">' +
            '<figure class="media"><img data-asset loading="lazy" src="' + p.image + '" alt="' + U.esc(p.name) + '"></figure>' +
          '</a>' +
          '<div class="in">' +
            '<span class="product-card__brand">' + U.esc(p.brand) + '</span>' +
            '<h3 style="margin:4px 0">' + U.esc(p.name) + '</h3>' +
            '<p style="margin:0 0 10px;font-weight:700;color:var(--ink)">₹' + Number(p.price).toLocaleString('en-IN') + '</p>' +
            '<div style="display:flex;gap:6px">' +
              '<a class="btn btn--sm" style="flex:1" href="' + U.esc(p.url) + '" target="_blank" rel="noopener noreferrer">Shop ' + U.esc(p.brand) + ' ↗</a>' +
              '<a class="btn btn--ghost btn--sm" href="pages/shop/index.html">Specs</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    if (FP.scanMedia) FP.scanMedia(shopTrack);
    shopTrack.dispatchEvent(new Event('scroll'));
  }

  /* 3. Veg Hub Ready-to-Eat Strictly Vegetarian/Vegan High Protein Strip */
  var box = document.getElementById('home-protein');
  if (box && FP.data && FP.data.foods) {
    var foods = FP.data.foods.filter(function (f) {
      return f.state === 'ready' && f.protein >= 10 && f.kcal < 320 && (f.diet === 'vegetarian' || f.diet === 'vegan');
    });
    foods.sort(function (a, b) { return b.protein - a.protein; });
    box.innerHTML = foods.slice(0, 4).map(function (f) {
      return '<div class="big-stat"><strong>' + f.protein + ' g</strong><span class="note">' + U.esc(f.name) + ' · ' + f.kcal + ' kcal / 100 g</span></div>';
    }).join('');
  }

  /* 4. Nothing Rest Timer Widget */
  var timerVal = document.getElementById('n-timer-val');
  var timerToggle = document.getElementById('n-timer-toggle');
  var btn60 = document.getElementById('n-timer-60');
  var btn90 = document.getElementById('n-timer-90');
  var btnReset = document.getElementById('n-timer-reset');
  if (timerVal && timerToggle) {
    var duration = 90;
    var remaining = 90;
    var iv = null;

    function fmtTime(sec) {
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    function drawTimer() {
      timerVal.textContent = fmtTime(remaining);
      timerToggle.textContent = iv ? 'Pause' : (remaining === 0 ? 'Done' : 'Start');
    }
    function stopTimer() {
      if (iv) { clearInterval(iv); iv = null; }
      drawTimer();
    }
    function setDuration(sec) {
      stopTimer();
      duration = sec;
      remaining = sec;
      drawTimer();
    }
    timerToggle.addEventListener('click', function () {
      if (iv) { stopTimer(); return; }
      if (remaining <= 0) remaining = duration;
      iv = setInterval(function () {
        remaining--;
        if (remaining <= 0) { remaining = 0; stopTimer(); }
        else { drawTimer(); }
      }, 1000);
      drawTimer();
    });
    if (btn60) btn60.addEventListener('click', function () { setDuration(60); });
    if (btn90) btn90.addEventListener('click', function () { setDuration(90); });
    if (btnReset) btnReset.addEventListener('click', function () { setDuration(duration); });
    drawTimer();
  }

  /* 5. Nothing Hydration Widget */
  var waterCountEl = document.getElementById('n-water-count');
  var waterLitresEl = document.getElementById('n-water-litres');
  var waterBarsEl = document.getElementById('n-water-bars');
  var waterAdd = document.getElementById('n-water-add');
  var waterSub = document.getElementById('n-water-sub');
  if (waterCountEl && waterBarsEl) {
    var today = new Date().toISOString().slice(0, 10);
    var saved = FP.storage.get('hydration', { date: today, glasses: 3 });
    if (!saved || saved.date !== today) saved = { date: today, glasses: 0 };
    var glasses = Math.max(0, Math.min(8, Number(saved.glasses) || 0));

    function renderWater() {
      waterCountEl.textContent = glasses + ' / 8';
      if (waterLitresEl) waterLitresEl.textContent = (glasses * 0.3).toFixed(1) + ' / 2.4 L';
      var bars = '';
      for (var i = 0; i < 8; i++) {
        bars += '<span' + (i < glasses ? ' class="is-on"' : '') + '></span>';
      }
      waterBarsEl.innerHTML = bars;
      FP.storage.set('hydration', { date: today, glasses: glasses });
    }
    if (waterAdd) waterAdd.addEventListener('click', function () { if (glasses < 8) { glasses++; renderWater(); } });
    if (waterSub) waterSub.addEventListener('click', function () { if (glasses > 0) { glasses--; renderWater(); } });
    renderWater();
  }

  /* 6. Subtle Ambient Snow Particles on Dark Hero & Closing Banner */
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    document.querySelectorAll('canvas[data-snow]').forEach(function (canvas) {
      var ctx = canvas.getContext('2d');
      if (!ctx) return;
      var w = 0, h = 0, flakes = [];
      function resize() {
        var r = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: window.innerWidth, height: 600 };
        w = canvas.width = Math.max(1, Math.floor(r.width));
        h = canvas.height = Math.max(1, Math.floor(r.height));
        var target = Math.min(48, Math.max(22, Math.floor((w * h) / 26000)));
        if (flakes.length !== target) {
          flakes = [];
          for (var i = 0; i < target; i++) {
            flakes.push({
              x: Math.random() * w,
              y: Math.random() * h,
              r: 0.9 + Math.random() * 1.4,
              vy: 0.18 + Math.random() * 0.34,
              vx: (Math.random() - 0.5) * 0.18,
              alpha: 0.14 + Math.random() * 0.24,
              phase: Math.random() * Math.PI * 2
            });
          }
        }
      }
      resize();
      window.addEventListener('resize', resize);
      function tick() {
        if (!document.hidden) {
          ctx.clearRect(0, 0, w, h);
          for (var i = 0; i < flakes.length; i++) {
            var f = flakes[i];
            f.phase += 0.012;
            f.y += f.vy;
            f.x += f.vx + Math.sin(f.phase) * 0.12;
            if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
            if (f.x > w + 4) f.x = -4;
            if (f.x < -4) f.x = w + 4;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,' + f.alpha.toFixed(2) + ')';
            ctx.fill();
          }
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
})();

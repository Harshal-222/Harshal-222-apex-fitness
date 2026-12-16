/* Interactive Rotary Click-Wheel & Nothing Dot-Matrix OLED Readout Component.
   Supports rotary pointer dragging, wheel scroll, and cardinal click-wheel buttons. */
(function () {
  var FP = (window.FP = window.FP || {});

  var MODES = [
    { id: 'turntable', tag: '01 · 3D BIO-ENGINE', title: 'ANATOMY LAB', val: '0° ORBIT', sub: 'Spin dial to scrub 3D muscle & skeleton rotation', actionLabel: 'Open 3D Lab', href: 'pages/train/index.html' },
    { id: 'bmi', tag: '02 · TELEMETRY', title: 'BMI TARGET', val: '18.5–22.9', sub: 'Asia-Pacific healthy adult range · Quick check beside', actionLabel: 'BMI Tool', href: 'pages/tools/bmi.html' },
    { id: 'protein', tag: '03 · VEG HUB', title: 'PLANT PROTEIN', val: '1.6–2.2 g/kg', sub: 'Daily hypertrophy protein range for active adults', actionLabel: 'Open Veg Hub', href: 'pages/nutrition/vegetarian.html' },
    { id: 'volume', tag: '04 · TRAINING', title: 'WEEKLY SETS', val: '10–18 SETS', sub: 'Target weekly working sets per major muscle group', actionLabel: 'Week Planner', href: 'pages/tools/planner.html' }
  ];

  function initDeck(deck) {
    var kind = deck.dataset.ipodDeck || 'home';
    var screenTag = deck.querySelector('[data-ipod-tag]');
    var screenVal = deck.querySelector('[data-ipod-val]');
    var screenSub = deck.querySelector('[data-ipod-sub]');
    var screenLink = deck.querySelector('[data-ipod-link]');
    var wheel = deck.querySelector('.ipod-wheel');
    var ticks = deck.querySelector('.ipod-wheel__ticks');
    var centerBtn = deck.querySelector('.ipod-wheel__center');

    var modeIdx = 0;
    var angle = 0;
    var dragging = false;
    var lastAngle = 0;
    var root = document.body.dataset.root || '';

    function render() {
      if (kind === 'turntable') {
        var deg = Math.round(((angle % 360) + 360) % 360);
        if (screenTag) screenTag.textContent = 'TURNTABLE · 3D VIEW';
        if (screenVal) screenVal.textContent = deg + '°';
        if (screenSub) screenSub.textContent = 'Drag dial to rotate 3D model · Press center to switch Muscle / Skeleton / X-Ray';
        if (ticks) ticks.style.transform = 'rotate(' + angle + 'deg)';
        FP.anatomy3d && FP.anatomy3d.instances.forEach(function (inst) { inst.setAzimuthDeg(angle); });
        return;
      }
      var m = MODES[modeIdx];
      if (screenTag) screenTag.textContent = m.tag + ' · ' + m.title;
      if (screenVal) screenVal.textContent = m.id === 'turntable' ? Math.round(((angle % 360) + 360) % 360) + '°' : m.val;
      if (screenSub) screenSub.textContent = m.sub;
      if (screenLink) {
        screenLink.textContent = m.actionLabel;
        screenLink.setAttribute('href', root + m.href);
      }
      if (ticks) ticks.style.transform = 'rotate(' + angle + 'deg)';
    }

    function stepMode(delta) {
      if (kind === 'turntable') {
        angle += delta * 24;
      } else {
        modeIdx = (modeIdx + delta + MODES.length) % MODES.length;
        angle += delta * 36;
      }
      render();
    }

    function pointerAngle(ev) {
      var rect = wheel.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      return Math.atan2(ev.clientY - cy, ev.clientX - cx) * (180 / Math.PI);
    }

    wheel.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest('button')) return;
      dragging = true;
      lastAngle = pointerAngle(ev);
      wheel.setPointerCapture && wheel.setPointerCapture(ev.pointerId);
    });
    wheel.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var cur = pointerAngle(ev);
      var diff = cur - lastAngle;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      angle += diff;
      lastAngle = cur;
      if (kind === 'home' && Math.abs(diff) > 14) {
        modeIdx = (modeIdx + (diff > 0 ? 1 : -1) + MODES.length) % MODES.length;
      }
      if (kind === 'home' && FP.anatomy3d && FP.anatomy3d.instances.length && MODES[modeIdx].id === 'turntable') {
        FP.anatomy3d.instances[0].setAzimuthDeg(angle);
      }
      render();
    });
    ['pointerup', 'pointercancel'].forEach(function (evName) {
      wheel.addEventListener(evName, function () { dragging = false; });
    });

    wheel.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      angle += ev.deltaY > 0 ? 15 : -15;
      if (kind === 'home' && FP.anatomy3d && FP.anatomy3d.instances.length) {
        FP.anatomy3d.instances[0].setAzimuthDeg(angle);
      }
      render();
    }, { passive: false });

    deck.querySelectorAll('[data-wheel-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-wheel-act');
        if (act === 'prev') stepMode(-1);
        else if (act === 'next') stepMode(1);
        else if (act === 'menu') { modeIdx = 0; angle = 0; render(); }
        else if (act === 'play') {
          if (kind === 'turntable' && FP.anatomy3d && FP.anatomy3d.instances.length) {
            var order = ['muscle', 'skeleton', 'xray'];
            deck._specIdx = ((deck._specIdx || 0) + 1) % order.length;
            FP.anatomy3d.instances.forEach(function (inst) { inst.setSpecimen(order[deck._specIdx]); });
          } else {
            stepMode(1);
          }
        }
      });
    });

    if (centerBtn) {
      centerBtn.addEventListener('click', function () {
        if (kind === 'turntable' && FP.anatomy3d && FP.anatomy3d.instances.length) {
          var order = ['muscle', 'skeleton', 'xray'];
          deck._specIdx = ((deck._specIdx || 0) + 1) % order.length;
          FP.anatomy3d.instances.forEach(function (inst) { inst.setSpecimen(order[deck._specIdx]); });
        } else {
          stepMode(1);
        }
      });
    }

    render();
  }

  document.querySelectorAll('[data-ipod-deck]').forEach(initDeck);
})();

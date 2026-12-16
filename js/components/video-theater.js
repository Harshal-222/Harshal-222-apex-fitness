/* Nothing-Glyph Video Theater: reel switching, slow-motion form playback, loop, and local custom video testing. */
(function () {
  var FP = (window.FP = window.FP || {});

  function mountTheater(rootEl) {
    var rootPath = document.body.dataset.root || '';
    var video = rootEl.querySelector('video');
    if (!video) return;

    var speedBtns = rootEl.querySelectorAll('[data-speed]');
    var reelBtns = rootEl.querySelectorAll('[data-reel]');
    var loopBtn = rootEl.querySelector('[data-loop-toggle]');
    var fileInp = rootEl.querySelector('[data-video-upload]');
    var titleEl = rootEl.querySelector('[data-theater-title]');
    var descEl = rootEl.querySelector('[data-theater-desc]');

    speedBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rate = Number(btn.getAttribute('data-speed')) || 1;
        video.playbackRate = rate;
        speedBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      });
    });

    if (loopBtn) {
      loopBtn.addEventListener('click', function () {
        video.loop = !video.loop;
        loopBtn.setAttribute('aria-pressed', String(video.loop));
        loopBtn.textContent = 'Loop: ' + (video.loop ? 'On' : 'Off');
      });
    }

    reelBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vidId = btn.getAttribute('data-reel');
        var item = (FP.data && FP.data.videos || []).filter(function (v) { return v.id === vidId; })[0];
        if (!item) return;
        reelBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        video.pause();
        video.src = rootPath + item.src;
        if (item.poster) video.poster = rootPath + item.poster;
        if (titleEl) titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.desc + ' · ' + item.license;
        video.load();
        video.play().catch(function () {});
      });
    });

    if (fileInp) {
      fileInp.addEventListener('change', function (ev) {
        var file = ev.target.files[0];
        if (!file) return;
        var blobUrl = URL.createObjectURL(file);
        reelBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        video.src = blobUrl;
        if (titleEl) titleEl.textContent = file.name + ' (Local Preview)';
        if (descEl) descEl.textContent = 'Previewing your local video directly in the browser. Drop files into assets/videos/ to save permanently.';
        video.load();
        video.play().catch(function () {});
      });
    }
  }

  FP.videoTheater = {
    mountAll: function () {
      document.querySelectorAll('[data-video-theater]').forEach(mountTheater);
    }
  };
  FP.videoTheater.mountAll();
})();

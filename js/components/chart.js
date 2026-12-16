/* Minimal SVG line chart, no libraries. pts: [{label, y}] in date order. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.chart = {
    bars: function (el, items, unit) {
      var max = Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1]));
      var W = 600, H = 200, L = 30, B = 34, T = 14, n = items.length, bw = (W - L - 10) / n;
      var g = items.map(function (it, i) {
        var h = (H - B - T) * it.value / max, x = L + i * bw + bw * 0.15;
        return '<rect class="chart__bar" x="' + x.toFixed(1) + '" y="' + (H - B - h).toFixed(1) + '" width="' + (bw * 0.7).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3"/>' +
          '<text class="chart__txt" x="' + (x + bw * 0.35).toFixed(1) + '" y="' + (H - B - h - 4).toFixed(1) + '" text-anchor="middle">' + it.value + '</text>' +
          '<text class="chart__txt" x="' + (x + bw * 0.35).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + it.label + '</text>';
      }).join('');
      el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bar chart of ' + unit + '"><line class="chart__axis" x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - 6) + '" y2="' + (H - B) + '"/>' + g + '</svg>';
    },
    line: function (el, pts, unit) {
      if (pts.length < 2) { el.innerHTML = '<p class="note">Add at least two entries to see the chart.</p>'; return; }
      var W = 600, H = 220, L = 48, R = 16, T = 16, B = 34;
      var ys = pts.map(function (p) { return p.y; });
      var min = Math.min.apply(null, ys), max = Math.max.apply(null, ys);
      if (min === max) { min -= 1; max += 1; }
      var pad = (max - min) * 0.1; min -= pad; max += pad;
      function x(i) { return L + (W - L - R) * i / (pts.length - 1); }
      function y(v) { return T + (H - T - B) * (1 - (v - min) / (max - min)); }
      var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.y).toFixed(1); }).join(' ');
      var dots = pts.map(function (p, i) { return '<circle class="chart__dot" cx="' + x(i).toFixed(1) + '" cy="' + y(p.y).toFixed(1) + '" r="3.5"/>'; }).join('');
      el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart of ' + unit + ' from ' + pts[0].y + ' to ' + pts[pts.length - 1].y + '">' +
        '<line class="chart__axis" x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '"/>' +
        '<path class="chart__line" d="' + d + '"/>' + dots +
        '<text class="chart__txt" x="4" y="' + (T + 8) + '">' + (max - pad).toFixed(1) + '</text>' +
        '<text class="chart__txt" x="4" y="' + (H - B) + '">' + (min + pad).toFixed(1) + '</text>' +
        '<text class="chart__txt" x="' + L + '" y="' + (H - 8) + '">' + pts[0].label + '</text>' +
        '<text class="chart__txt" x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end">' + pts[pts.length - 1].label + '</text></svg>';
    }
  };
})();

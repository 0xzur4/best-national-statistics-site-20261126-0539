/* NusaStat charts: every chart on the site is drawn here, on canvas, with no
   libraries and no network. Each function takes a canvas element and plain
   data, and draws axes, labels and values so the chart reads on its own. */

(function () {
  'use strict';

  var PALETTE = ['#0b5d3b', '#c2703d', '#d9a441', '#3f6d8a', '#8a6d1a', '#a63a2a',
    '#4a7a5c', '#7a5a8a', '#2f6f6b', '#96613a', '#6b7a4a', '#5b7a99'];
  var INK = '#1f2a22';
  var MUTED = '#5c6656';
  var GRID = '#e3d9c6';

  function setupCanvas(canvas, heightCss) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 640;
    var h = heightCss || 260;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }

  function niceMax(max) {
    if (max <= 0) return 1;
    var step = Math.pow(10, Math.floor(Math.log10(max)));
    var scaled = max / step;
    var nice = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
    return nice * step;
  }

  function fmtShort(n) {
    var v = Number(n) || 0;
    if (Math.abs(v) >= 1000000000000) return (v / 1000000000000).toFixed(1).replace(/\.0$/, '') + 'T';
    if (Math.abs(v) >= 1000000000) return (v / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    if (Math.abs(v) >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (Math.abs(v) >= 1000) return (v / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(Math.round(v * 10) / 10);
  }

  /* Gridlines span min..max so a chart with a raised floor (HDI, life
     expectancy) labels its axis with real values, not 0..max. */
  function gridlines(ctx, w, h, padL, padT, padB, min, max, format) {
    ctx.font = '11px sans-serif';
    ctx.fillStyle = MUTED;
    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
      var y = padT + (h - padB - padT) * (1 - f);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - 8, y);
      ctx.stroke();
      ctx.fillText(format(min + (max - min) * f), 4, y + 4);
    });
  }

  /* Line chart: points is [{label, value}], valueLabel formats the axis. */
  function drawLine(canvas, points, opts) {
    var o = opts || {};
    var s = setupCanvas(canvas, o.height || 260);
    var ctx = s.ctx;
    var values = points.map(function (p) { return p.value; });
    var min = o.min !== undefined ? o.min : Math.min.apply(null, values.concat([0]));
    var max = o.max !== undefined ? o.max : niceMax(Math.max.apply(null, values));
    if (max <= min) max = min + 1;
    var padL = o.padL || 52, padB = 26, padT = 16;
    var chartW = s.w - padL - 12, chartH = s.h - padB - padT;
    gridlines(ctx, s.w, s.h, padL, padT, padB, min, max, o.format || fmtShort);
    var x = function (i) { return padL + (points.length === 1 ? chartW / 2 : (i / (points.length - 1)) * chartW); };
    var y = function (v) { return padT + chartH - ((v - min) / (max - min)) * chartH; };
    ctx.strokeStyle = o.color || PALETTE[0];
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    points.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(x(i), y(p.value));
      else ctx.lineTo(x(i), y(p.value));
    });
    ctx.stroke();
    ctx.fillStyle = o.color || PALETTE[0];
    points.forEach(function (p, i) {
      ctx.beginPath();
      ctx.arc(x(i), y(p.value), 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = INK;
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    points.forEach(function (p, i) {
      ctx.fillText(String(p.label), x(i), s.h - 8);
      if (o.showValues) {
        ctx.fillStyle = MUTED;
        ctx.fillText(o.format ? o.format(p.value) : fmtShort(p.value), x(i), y(p.value) - 8);
        ctx.fillStyle = INK;
      }
    });
    ctx.textAlign = 'left';
    if (o.zeroLine && min < 0 && max > 0) {
      ctx.strokeStyle = '#b0a88f';
      ctx.beginPath();
      ctx.moveTo(padL, y(0));
      ctx.lineTo(s.w - 8, y(0));
      ctx.stroke();
    }
  }

  /* Grouped bars: rows is [{label, a, b}], aLabel/bLabel name the two series. */
  function drawGroupedBars(canvas, rows, aLabel, bLabel, opts) {
    var o = opts || {};
    var s = setupCanvas(canvas, o.height || 260);
    var ctx = s.ctx;
    var max = 0;
    rows.forEach(function (r) { max = Math.max(max, r.a, r.b); });
    max = niceMax(max);
    var padL = o.padL || 52, padB = 26, padT = 16;
    var chartW = s.w - padL - 12, chartH = s.h - padB - padT;
    gridlines(ctx, s.w, s.h, padL, padT, padB, 0, max, o.format || fmtShort);
    var n = rows.length, slot = chartW / n, barW = Math.min(24, (slot - 16) / 2);
    rows.forEach(function (r, i) {
      var x0 = padL + i * slot + (slot - barW * 2 - 6) / 2;
      var hA = (r.a / max) * chartH, hB = (r.b / max) * chartH;
      ctx.fillStyle = o.colorA || PALETTE[0];
      ctx.fillRect(x0, padT + chartH - hA, barW, hA);
      ctx.fillStyle = o.colorB || PALETTE[1];
      ctx.fillRect(x0 + barW + 6, padT + chartH - hB, barW, hB);
      ctx.fillStyle = INK;
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(r.label), padL + i * slot + slot / 2, s.h - 8);
      ctx.textAlign = 'left';
    });
  }

  /* Single-series vertical bars. */
  function drawBars(canvas, entries, opts) {
    var o = opts || {};
    var s = setupCanvas(canvas, o.height || 260);
    var ctx = s.ctx;
    var max = 0;
    entries.forEach(function (e) { max = Math.max(max, e.value); });
    var min = o.min !== undefined ? o.min : 0;
    if (o.min !== undefined) max = niceMax(Math.max.apply(null, entries.map(function (e) { return e.value; })));
    else max = niceMax(max);
    if (max <= min) max = min + 1;
    var padL = o.padL || 52, padB = 26, padT = 16;
    var chartW = s.w - padL - 12, chartH = s.h - padB - padT;
    gridlines(ctx, s.w, s.h, padL, padT, padB, min, max, o.format || fmtShort);
    var n = entries.length, slot = chartW / n, barW = Math.min(34, slot * 0.6);
    entries.forEach(function (e, i) {
      var h = ((e.value - min) / (max - min)) * chartH;
      var x0 = padL + i * slot + (slot - barW) / 2;
      ctx.fillStyle = o.color || PALETTE[i % PALETTE.length];
      ctx.fillRect(x0, padT + chartH - h, barW, Math.max(1, h));
      ctx.fillStyle = INK;
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(e.label), padL + i * slot + slot / 2, s.h - 8);
      if (o.showValues) {
        ctx.fillStyle = MUTED;
        ctx.fillText(o.format ? o.format(e.value) : fmtShort(e.value), padL + i * slot + slot / 2, padT + chartH - h - 6);
      }
      ctx.textAlign = 'left';
    });
    if (o.zeroLine && min < 0) {
      ctx.strokeStyle = '#b0a88f';
      var zy = padT + chartH - ((0 - min) / (max - min)) * chartH;
      ctx.beginPath();
      ctx.moveTo(padL, zy);
      ctx.lineTo(s.w - 8, zy);
      ctx.stroke();
    }
  }

  /* Donut chart with a centre total. */
  function drawDonut(canvas, entries, opts) {
    var o = opts || {};
    var s = setupCanvas(canvas, o.height || 240);
    var ctx = s.ctx;
    var total = 0;
    entries.forEach(function (e) { total += e.value; });
    if (!total) {
      ctx.fillStyle = MUTED;
      ctx.font = '14px sans-serif';
      ctx.fillText('No data to show.', 12, 30);
      return;
    }
    var cx = 92, cy = s.h / 2, r = Math.min(80, s.h / 2 - 12), inner = 50, start = -Math.PI / 2;
    entries.forEach(function (e, i) {
      var sweep = (e.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + sweep);
      ctx.closePath();
      ctx.fillStyle = PALETTE[i % PALETTE.length];
      ctx.fill();
      start += sweep;
    });
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(o.centre || fmtShort(total), cx, cy - 2);
    ctx.fillStyle = MUTED;
    ctx.font = '12px sans-serif';
    ctx.fillText(o.centreLabel || 'total', cx, cy + 16);
    ctx.textAlign = 'left';
  }

  /* Horizontal bars with labels on the left and values on the right. */
  function drawHbars(canvas, entries, opts) {
    var o = opts || {};
    var s = setupCanvas(canvas, Math.max(180, entries.length * 34 + 30));
    var ctx = s.ctx;
    var max = 0;
    entries.forEach(function (e) { max = Math.max(max, e.value); });
    if (!max) {
      ctx.fillStyle = MUTED;
      ctx.font = '14px sans-serif';
      ctx.fillText('No data to show.', 12, 30);
      return;
    }
    ctx.font = '12px sans-serif';
    entries.forEach(function (e, i) {
      var y = 14 + i * 34;
      ctx.fillStyle = INK;
      ctx.fillText(e.label, 4, y + 12);
      var barX = o.labelWidth || 132, barW = s.w - barX - 76;
      ctx.fillStyle = '#ece4d3';
      ctx.fillRect(barX, y, barW, 16);
      ctx.fillStyle = o.color || PALETTE[i % PALETTE.length];
      ctx.fillRect(barX, y, Math.max(2, (e.value / max) * barW), 16);
      ctx.fillStyle = INK;
      ctx.fillText(o.format ? o.format(e.value) : fmtShort(e.value), barX + barW + 8, y + 12);
    });
  }

  /* Population pyramid: male bars to the left, female to the right. */
  function drawPyramid(canvas, bands, opts) {
    var o = opts || {};
    var s = setupCanvas(canvas, Math.max(300, bands.length * 24 + 46));
    var ctx = s.ctx;
    var max = 0;
    bands.forEach(function (b) { max = Math.max(max, b.male, b.female); });
    var mid = s.w / 2;
    var half = mid - 52;
    ctx.font = '11px sans-serif';
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'center';
    ctx.fillText('Male (millions)', mid - half / 2 - 20, 14);
    ctx.fillText('Female (millions)', mid + half / 2 + 20, 14);
    bands.forEach(function (b, i) {
      var y = 22 + i * 24;
      var wM = (b.male / max) * half;
      var wF = (b.female / max) * half;
      ctx.fillStyle = PALETTE[3];
      ctx.fillRect(mid - 8 - wM, y, wM, 15);
      ctx.fillStyle = PALETTE[1];
      ctx.fillRect(mid + 8, y, wF, 15);
      ctx.fillStyle = INK;
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.band, mid, y + 12);
      ctx.fillStyle = MUTED;
      ctx.textAlign = 'right';
      ctx.fillText(b.male.toFixed(1), mid - 8 - wM - 4, y + 12);
      ctx.textAlign = 'left';
      ctx.fillText(b.female.toFixed(1), mid + 8 + wF + 4, y + 12);
    });
    ctx.textAlign = 'left';
  }

  window.NusaCharts = {
    drawLine: drawLine,
    drawGroupedBars: drawGroupedBars,
    drawBars: drawBars,
    drawDonut: drawDonut,
    drawHbars: drawHbars,
    drawPyramid: drawPyramid,
    fmtShort: fmtShort,
    PALETTE: PALETTE
  };
})();

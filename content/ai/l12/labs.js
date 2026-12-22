// Lecture 12 labs. Each lab mounts into <div class="lab" data-lab="name">.
labs.confusionLab = function (el, u) {
  var scenarios = [
    { name: "Spam filter", pos: "Spam (1)", neg: "Not Spam (0)" },
    { name: "Cancer screening", pos: "Malignant (1)", neg: "Benign (0)" },
    { name: "Student risk", pos: "At-Risk (1)", neg: "Safe (0)" },
    { name: "Fraud detector", pos: "Fraud (1)", neg: "Normal (0)" }
  ];
  var rows, sc, sol;

  function fresh() {
    sc = scenarios[Math.floor(Math.random() * scenarios.length)];
    var n = Math.random() < 0.5 ? 6 : 8;
    // Guarantee at least 1 TP, 1 TN, 1 FP, 1 FN so Precision and Recall are always well-defined
    var base = [
      { a: 1, p: 1 },
      { a: 0, p: 0 },
      { a: 0, p: 1 },
      { a: 1, p: 0 }
    ];
    while (base.length < n) {
      var a = Math.random() < 0.5 ? 1 : 0;
      var p = Math.random() < 0.72 ? a : 1 - a;
      base.push({ a: a, p: p });
    }
    rows = u.shuffle(base);
    var tp = 0, tn = 0, fp = 0, fn = 0;
    rows.forEach(function (r) {
      if (r.a === 1 && r.p === 1) tp++;
      else if (r.a === 0 && r.p === 0) tn++;
      else if (r.a === 0 && r.p === 1) fp++;
      else fn++;
    });
    var acc = ((tp + tn) / n) * 100;
    var prec = (tp / (tp + fp)) * 100;
    var rec = (tp / (tp + fn)) * 100;
    var f1 = (2 * prec * rec) / (prec + rec);
    sol = { n: n, tp: tp, tn: tn, fp: fp, fn: fn, acc: acc, prec: prec, rec: rec, f1: f1 };
    paint(false, "");
  }

  function lbl(v) {
    return v === 1 ? sc.pos : sc.neg;
  }

  function cellCode(r) {
    if (r.a === 1 && r.p === 1) return "TP";
    if (r.a === 0 && r.p === 0) return "TN";
    if (r.a === 0 && r.p === 1) return "FP";
    return "FN";
  }

  function paint(showSteps, msg) {
    var hdr = rows.map(function (_, i) { return "<th>#" + (i + 1) + "</th>"; }).join("");
    var act = rows.map(function (r) { return "<td>" + lbl(r.a) + "</td>"; }).join("");
    var prd = rows.map(function (r) { return "<td>" + lbl(r.p) + "</td>"; }).join("");
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Confusion Matrix &amp; Classification Metrics (' + u.esc(sc.name) + ')</div>' +
      '<table class="data"><thead><tr><th>Case</th>' + hdr + '</tr></thead><tbody>' +
      '<tr><td><b>Actual</b></td>' + act + '</tr>' +
      '<tr><td><b>Predicted</b></td>' + prd + '</tr></tbody></table>' +
      '<div class="lab-row">TP <input type="number" step="1" data-k="tp" style="width:4.5em"> ' +
      'TN <input type="number" step="1" data-k="tn" style="width:4.5em"> ' +
      'FP <input type="number" step="1" data-k="fp" style="width:4.5em"> ' +
      'FN <input type="number" step="1" data-k="fn" style="width:4.5em"></div>' +
      '<div class="lab-row">Accuracy (%) <input type="number" step="any" data-k="acc" style="width:5.5em"> ' +
      'Precision (%) <input type="number" step="any" data-k="prec" style="width:5.5em"> ' +
      'Recall (%) <input type="number" step="any" data-k="rec" style="width:5.5em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button>' +
      '<button class="btn small" data-a="steps">Show steps</button>' +
      '<button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  function steps() {
    var tags = rows.map(function (r, i) { return "#" + (i + 1) + ": <b>" + cellCode(r) + "</b>"; }).join(" · ");
    return '<ol class="steps">' +
      '<li><b>Classify each case:</b> ' + tags + '</li>' +
      '<li><b>Counts:</b> $TP = ' + sol.tp + '$, $TN = ' + sol.tn + '$, $FP = ' + sol.fp + '$, $FN = ' + sol.fn + '$ (Total $= ' + sol.n + '$)</li>' +
      '<li><b>Accuracy:</b> $\\dfrac{TP + TN}{N} = \\dfrac{' + sol.tp + ' + ' + sol.tn + '}{' + sol.n + '} = \\mathbf{' + u.round(sol.acc, 1) + '\\%}$</li>' +
      '<li><b>Precision:</b> $\\dfrac{TP}{TP + FP} = \\dfrac{' + sol.tp + '}{' + sol.tp + ' + ' + sol.fp + '} = \\mathbf{' + u.round(sol.prec, 1) + '\\%}$</li>' +
      '<li><b>Recall:</b> $\\dfrac{TP}{TP + FN} = \\dfrac{' + sol.tp + '}{' + sol.tp + ' + ' + sol.fn + '} = \\mathbf{' + u.round(sol.rec, 1) + '\\%}$ ' +
      '(Bonus $F_1 = \\mathbf{' + u.round(sol.f1, 1) + '\\%}$)</li></ol>';
  }

  function check() {
    var keys = ["tp", "tn", "fp", "fn", "acc", "prec", "rec"];
    var vals = {};
    keys.forEach(function (k) { vals[k] = el.querySelector('[data-k="' + k + '"]').value.trim(); });
    var eqInt = function (v, target) { return v !== "" && Math.abs(parseFloat(v) - target) < 0.001; };
    var nearPct = function (v, target) { return v !== "" && Math.abs(parseFloat(v) - target) <= 0.16; };
    var res = [
      ["TP", eqInt(vals.tp, sol.tp)],
      ["TN", eqInt(vals.tn, sol.tn)],
      ["FP", eqInt(vals.fp, sol.fp)],
      ["FN", eqInt(vals.fn, sol.fn)],
      ["Accuracy", nearPct(vals.acc, sol.acc)],
      ["Precision", nearPct(vals.prec, sol.prec)],
      ["Recall", nearPct(vals.rec, sol.rec)]
    ];
    var all = res.every(function (r) { return r[1]; });
    var msg = all
      ? '<div class="ok-msg">✅ All 7 values correct! (Bonus F1 = ' + u.round(sol.f1, 1) + '%)</div>'
      : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>';
    paint(false, msg);
    keys.forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = vals[k]; });
  }

  fresh();
};

labs.regMetricsLab = function (el, u) {
  var ys, yhats, sol;

  function fresh() {
    var n = Math.random() < 0.5 ? 4 : 5;
    ys = [];
    yhats = [];
    var absSum = 0, sqSum = 0;
    for (var i = 0; i < n; i++) {
      var y = (i + 1) * 10 + u.rand(0, 6, 2);
      var err = [-4, -3, -2, -1, 1, 2, 3, 4][Math.floor(Math.random() * 8)];
      var yh = y - err;
      ys.push(y);
      yhats.push(yh);
      absSum += Math.abs(err);
      sqSum += err * err;
    }
    var mae = absSum / n;
    var mse = sqSum / n;
    var rmse = Math.sqrt(mse);
    sol = { n: n, absSum: absSum, sqSum: sqSum, mae: mae, mse: mse, rmse: rmse };
    paint(false, "");
  }

  function paint(showSteps, msg) {
    var hdr = ys.map(function (_, i) { return "<th>#" + (i + 1) + "</th>"; }).join("");
    var act = ys.map(function (v) { return "<td>" + v + "</td>"; }).join("");
    var prd = yhats.map(function (v) { return "<td>" + v + "</td>"; }).join("");
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Regression Metrics (MAE, MSE &amp; RMSE)</div>' +
      '<table class="data"><thead><tr><th>Sample</th>' + hdr + '</tr></thead><tbody>' +
      '<tr><td><b>Actual $y$</b></td>' + act + '</tr>' +
      '<tr><td><b>Predicted $\\hat{y}$</b></td>' + prd + '</tr></tbody></table>' +
      '<div class="lab-row">MAE <input type="number" step="any" data-k="mae" style="width:5.5em"> ' +
      'MSE <input type="number" step="any" data-k="mse" style="width:5.5em"> ' +
      'RMSE (2 d.p.) <input type="number" step="any" data-k="rmse" style="width:5.5em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button>' +
      '<button class="btn small" data-a="steps">Show steps</button>' +
      '<button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }

  function steps() {
    var absList = ys.map(function (y, i) { return Math.abs(y - yhats[i]); });
    var sqList = absList.map(function (e) { return e * e; });
    return '<ol class="steps">' +
      '<li><b>Absolute errors $|y - \\hat{y}|$:</b> ' + absList.join(", ") + ' (Sum $= ' + sol.absSum + '$)</li>' +
      '<li><b>MAE:</b> $\\dfrac{' + sol.absSum + '}{' + sol.n + '} = \\mathbf{' + u.round(sol.mae, 2) + '}$</li>' +
      '<li><b>Squared errors $(y - \\hat{y})^2$:</b> ' + sqList.join(", ") + ' (Sum $= ' + sol.sqSum + '$)</li>' +
      '<li><b>MSE:</b> $\\dfrac{' + sol.sqSum + '}{' + sol.n + '} = \\mathbf{' + u.round(sol.mse, 2) + '}$</li>' +
      '<li><b>RMSE:</b> $\\sqrt{' + u.round(sol.mse, 2) + '} \\approx \\mathbf{' + u.round(sol.rmse, 2) + '}$</li></ol>';
  }

  function check() {
    var keys = ["mae", "mse", "rmse"];
    var vals = {};
    keys.forEach(function (k) { vals[k] = el.querySelector('[data-k="' + k + '"]').value.trim(); });
    var near = function (v, target) { return v !== "" && Math.abs(parseFloat(v) - target) <= 0.025; };
    var res = [
      ["MAE", near(vals.mae, sol.mae)],
      ["MSE", near(vals.mse, sol.mse)],
      ["RMSE", near(vals.rmse, sol.rmse)]
    ];
    var all = res.every(function (r) { return r[1]; });
    var msg = all
      ? '<div class="ok-msg">✅ All correct! (MAE = ' + u.round(sol.mae, 2) + ', MSE = ' + u.round(sol.mse, 2) + ', RMSE = ' + u.round(sol.rmse, 2) + ')</div>'
      : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>';
    paint(false, msg);
    keys.forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = vals[k]; });
  }

  fresh();
};

// ---- helper (local to this lecture's labs bundle): one-at-a-time sorter with per-item explanations ----
function l12Sorter(el, u, cfg) {
  var order, i, score, answered, picked;
  function start() { order = u.shuffle(cfg.items); i = 0; score = 0; answered = false; picked = ""; paint(); }
  function paint() {
    var it = order[i];
    var btns = cfg.cats.map(function (c) {
      var cls = "btn small";
      if (answered && c === it.a) cls += " primary"; else if (answered && c === picked) cls += " on";
      return '<button class="' + cls + '" data-c="' + u.esc(c) + '" style="min-height:36px">' + u.esc(c) + "</button>";
    }).join("");
    var fb = "";
    if (answered) {
      fb = (picked === it.a ? '<div class="ok-msg">✅ ' + u.esc(it.a) + "</div>" : '<div class="bad-msg">' + (picked ? "❌ Not " + u.esc(picked) + " — it is " : "Answer: ") + u.esc(it.a) + "</div>") + "<p>" + it.why + "</p>";
    }
    var last = i + 1 === order.length;
    el.innerHTML = '<div class="lab-title">' + cfg.title + "</div><div>" + cfg.intro + "</div>" +
      '<div class="muted" style="font-size:.85rem">Item ' + (i + 1) + " of " + order.length + " · score " + score + "</div>" +
      '<div style="margin:.5rem 0;padding:.6rem .8rem;border:1px solid var(--line2);border-radius:10px"><b>' + it.t + "</b></div>" +
      '<div class="lab-row">' + btns + "</div>" +
      '<div class="lab-row">' + (answered ? (last ? "" : '<button class="btn small primary" data-a="next" style="min-height:34px">Next →</button>')
        : '<button class="btn small" data-a="show" style="min-height:34px">Show answer</button>') +
      '<button class="btn small" data-a="restart" style="min-height:34px">Restart (shuffle)</button></div>' +
      '<div class="lab-out">' + fb + (answered && last ? '<div class="ok-msg">Finished: ' + score + " / " + order.length + " correct.</div>" : "") + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-c]"), function (b) {
      b.onclick = function () { if (answered) return; picked = b.getAttribute("data-c"); answered = true; if (picked === it.a) score++; paint(); u.tex(el); };
    });
    var nx = el.querySelector('[data-a="next"]'); if (nx) nx.onclick = function () { i++; answered = false; picked = ""; paint(); u.tex(el); };
    var sh = el.querySelector('[data-a="show"]'); if (sh) sh.onclick = function () { answered = true; picked = ""; paint(); u.tex(el); };
    el.querySelector('[data-a="restart"]').onclick = function () { start(); u.tex(el); };
  }
  start();
}

// ---- 12.3: step through K-means yourself (Assign → Update → repeat until nothing changes) ----
labs.kmeansStepper = function (el, u) {
  var fixed = [
    { name: "Slide p. 34: {1, 2, 8, 9}", pts: [1, 2, 8, 9], c: [1, 8] },
    { name: "Review Q3: {2, 4, 10, 12}", pts: [2, 4, 10, 12], c: [2, 10] }
  ];
  var pts, cents, prevAsg, asg, truth, phase, iter, msg, label, mode = 0;
  function nearest(x, c) { return Math.abs(x - c[0]) <= Math.abs(x - c[1]) ? 0 : 1; }
  function tie(p, c) { return p.some(function (x) { return Math.abs(Math.abs(x - c[0]) - Math.abs(x - c[1])) < 1e-9; }); }
  function means(p, a) {
    return [0, 1].map(function (k) { var s = 0, n = 0; p.forEach(function (x, i) { if (a[i] === k) { s += x; n++; } }); return n ? s / n : null; });
  }
  function validRun(p, c) {          // no ties and no empty cluster on any iteration
    var cc = c.slice(), last = null;
    for (var it = 0; it < 10; it++) {
      if (tie(p, cc)) return false;
      var a = p.map(function (x) { return nearest(x, cc); });
      if (a.indexOf(0) < 0 || a.indexOf(1) < 0) return false;
      if (last && a.join() === last.join()) return it >= 2;
      last = a; cc = means(p, a);
    }
    return false;
  }
  function gen() {
    for (var tries = 0; tries < 500; tries++) {
      var n = 5 + Math.floor(Math.random() * 2), set = {};
      while (Object.keys(set).length < n) set[u.rand(0, 20, 1)] = 1;
      var p = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
      var c = [p[0], p[1]];
      if (validRun(p, c)) return { name: "New points", pts: p, c: c };
    }
    return fixed[0];
  }
  function load(m) {
    mode = m;
    var pr = m < fixed.length ? fixed[m] : gen();
    label = pr.name; pts = pr.pts.slice(); cents = pr.c.slice(); prevAsg = null; iter = 1; startAssign(); msg = "";
    paint();
  }
  function startAssign() { asg = pts.map(function () { return -1; }); truth = pts.map(function (x) { return nearest(x, cents); }); phase = "assign"; }
  function f(x) { return String(u.round(x, 2)); }
  function line() {
    var lo = Math.min.apply(null, pts.concat(cents)) - 1, hi = Math.max.apply(null, pts.concat(cents)) + 1;
    var W = 320, L = 14, R = 14, sx = function (v) { return L + (v - lo) / (hi - lo) * (W - L - R); }, g = [];
    g.push('<line x1="' + L + '" y1="46" x2="' + (W - R) + '" y2="46" class="s-line" stroke-width="2"/>');
    pts.forEach(function (x, i) {
      var cls = asg[i] === 0 ? "f-accent" : asg[i] === 1 ? "f-warn" : "f-muted";
      g.push('<circle cx="' + sx(x).toFixed(1) + '" cy="46" r="7" class="' + cls + '"/>');
      g.push('<text x="' + sx(x).toFixed(1) + '" y="72" text-anchor="middle" font-size="11">' + x + "</text>");
    });
    cents.forEach(function (c, k) {
      var X = sx(c);
      g.push('<polygon points="' + (X - 7).toFixed(1) + ",12 " + (X + 7).toFixed(1) + ",12 " + X.toFixed(1) + ',26" class="' + (k ? "f-warn" : "f-accent") + '"/>');
      g.push('<text x="' + X.toFixed(1) + '" y="9" text-anchor="middle" font-size="10" font-weight="700">c' + (k + 1) + "=" + f(c) + "</text>");
    });
    return '<svg viewBox="0 0 ' + W + ' 80" width="' + W + '" style="max-width:100%;height:auto" role="img" aria-label="points and centroids on a number line">' + g.join("") + "</svg>";
  }
  function paint() {
    var body = "";
    if (phase === "assign") {
      body = "<div><b>Iteration " + iter + " · Assign:</b> tap each point to send it to its <b>nearest</b> centroid (tap again to switch).</div>" +
        '<div class="lab-row">' + pts.map(function (x, i) {
          var t = asg[i] < 0 ? "?" : "C" + (asg[i] + 1);
          var dot = '<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="5" class="' + (asg[i] === 0 ? "f-accent" : asg[i] === 1 ? "f-warn" : "f-muted") + '"/></svg>';
          return '<button class="btn small" data-i="' + i + '" style="min-height:38px;min-width:4.6em;justify-content:center">' + dot + " " + x + " → " + t + "</button>";
        }).join("") + "</div>" +
        '<div class="lab-row"><button class="btn small primary" data-a="checkA" style="min-height:34px">Check assignment</button><button class="btn small" data-a="showA" style="min-height:34px">Show assignment</button></div>';
    } else if (phase === "update") {
      body = "<div><b>Iteration " + iter + " · Update:</b> move each centroid to the <b>mean</b> of its points.</div>" +
        '<div class="lab-row">new c1 = <input type="number" step="any" data-k="c0"> new c2 = <input type="number" step="any" data-k="c1"></div>' +
        '<div class="lab-row"><button class="btn small primary" data-a="checkU" style="min-height:34px">Check means</button><button class="btn small" data-a="showU" style="min-height:34px">Show means</button></div>';
    } else if (phase === "next") {
      body = '<div class="lab-row"><button class="btn small primary" data-a="next" style="min-height:34px">Next iteration → re-assign</button></div>';
    } else {
      body = '<div class="ok-msg">✅ Converged after ' + iter + " assignment rounds: C1 = {" + pts.filter(function (x, i) { return asg[i] === 0; }).join(", ") + "} (c1 = " + f(cents[0]) +
        "), C2 = {" + pts.filter(function (x, i) { return asg[i] === 1; }).join(", ") + "} (c2 = " + f(cents[1]) + ").</div>";
    }
    el.innerHTML = '<div class="lab-title">🎯 Simulate: run K-means (K = 2) by hand, one step at a time</div>' +
      '<div class="lab-row"><button class="btn small' + (mode === 0 ? " on" : "") + '" data-m="0" style="min-height:34px">' + fixed[0].name + "</button>" +
      '<button class="btn small' + (mode === 1 ? " on" : "") + '" data-m="1" style="min-height:34px">' + fixed[1].name + "</button>" +
      '<button class="btn small' + (mode === 2 ? " on" : "") + '" data-m="2" style="min-height:34px">New points (needs 2+ rounds)</button></div>' +
      "<div>Points: {" + pts.join(", ") + "} · current centroids c1 = " + f(cents[0]) + ", c2 = " + f(cents[1]) + "</div>" +
      line() + body + '<div class="lab-out">' + msg + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-m]"), function (b) { b.onclick = function () { load(+b.getAttribute("data-m")); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-i]"), function (b) {
      b.onclick = function () { var i = +b.getAttribute("data-i"); asg[i] = asg[i] === 0 ? 1 : 0; msg = ""; paint(); };
    });
    var a;
    if ((a = el.querySelector('[data-a="checkA"]'))) a.onclick = function () {
      var bad = pts.filter(function (x, i) { return asg[i] !== truth[i]; });
      if (bad.length) {
        msg = '<div class="bad-msg">❌ Check: ' + bad.map(function (x) { return x + " (|" + x + " − " + f(cents[0]) + "| = " + f(Math.abs(x - cents[0])) + " vs |" + x + " − " + f(cents[1]) + "| = " + f(Math.abs(x - cents[1])) + ")"; }).join("; ") + ". Each point joins the centroid with the smaller distance.</div>";
        paint(); return;
      }
      afterAssign("✅ ");
    };
    if ((a = el.querySelector('[data-a="showA"]'))) a.onclick = function () { asg = truth.slice(); afterAssign("👀 "); };
    if ((a = el.querySelector('[data-a="checkU"]'))) a.onclick = function () {
      var m = means(pts, asg), g0 = el.querySelector('[data-k="c0"]').value, g1 = el.querySelector('[data-k="c1"]').value;
      var ok0 = g0 !== "" && Math.abs(+g0 - m[0]) < 0.011, ok1 = g1 !== "" && Math.abs(+g1 - m[1]) < 0.011;
      if (ok0 && ok1) { doUpdate("✅ "); return; }
      msg = '<div class="bad-msg">' + (ok0 ? "✅ c1" : "❌ c1") + " · " + (ok1 ? "✅ c2" : "❌ c2") + " — add up the points in each cluster and divide by how many there are (2 decimals is fine).</div>";
      paint(); el.querySelector('[data-k="c0"]').value = g0; el.querySelector('[data-k="c1"]').value = g1;
    };
    if ((a = el.querySelector('[data-a="showU"]'))) a.onclick = function () { doUpdate("👀 "); };
    if ((a = el.querySelector('[data-a="next"]'))) a.onclick = function () { iter++; startAssign(); msg = ""; paint(); };
  }
  function afterAssign(prefix) {
    var why = pts.map(function (x, i) { return x + "→C" + (asg[i] + 1); }).join(", ");
    if (prevAsg && prevAsg.join() === asg.join()) {
      phase = "done";
      msg = '<div class="ok-msg">' + prefix + why + "</div><p>The assignments are <b>identical</b> to the previous round, so the centroids will not move → the algorithm has <b>converged</b>. Remember: the result depends on the initial centroids (K-means is sensitive to initialization, slides pp. 33–34).</p>";
    } else {
      phase = "update";
      msg = '<div class="ok-msg">' + prefix + why + "</div>" + (prevAsg ? "<p>Some points changed cluster, so we must update the centroids again.</p>" : "");
    }
    prevAsg = asg.slice(); paint();
  }
  function doUpdate(prefix) {
    var m = means(pts, asg);
    var parts = [0, 1].map(function (k) {
      var mem = pts.filter(function (x, i) { return asg[i] === k; });
      return "c" + (k + 1) + " = (" + mem.join(" + ") + ") / " + mem.length + " = " + f(m[k]);
    });
    cents = m; phase = "next";
    msg = '<div class="ok-msg">' + prefix + parts.join(" · ") + "</div><p>Now repeat <b>Assign</b> with the new centroids and see whether any point switches cluster.</p>";
    paint();
  }
  load(0);
};

// ---- 12.3: which learning paradigm / task fits the scenario? ----
labs.taskSorter = function (el, u) {
  var Rg = "Regression", Cl = "Classification", Cu = "Clustering (unsupervised)", Se = "Semi-supervised", RL = "Reinforcement";
  l12Sorter(el, u, {
    title: "🗂️ Practice: which kind of learning is this?",
    intro: "Tap the best fit. Ask: labels given? → number on a ruler (regression) or a named bucket (classification). No labels → clustering. Few labels + many unlabeled → semi-supervised. Rewards from acting in an environment → reinforcement.",
    cats: [Rg, Cl, Cu, Se, RL],
    items: [
      { t: "Predicting house prices from house size", a: Rg, why: "The target is a continuous number (e.g. 200,000 USD) → Regression (Past 223 Q14)." },
      { t: "Predicting a student's final mark out of 100", a: Rg, why: "Continuous numeric target → Regression (slide p. 24)." },
      { t: "Predicting tomorrow's temperature", a: Rg, why: "Temperature is a number on a scale, not a category → Regression." },
      { t: "Predicting whether a patient has diabetes (yes / no)", a: Cl, why: "Discrete class label → Classification (Past 223 Q9 &amp; 2024 Q6)." },
      { t: "Labelling emails as Spam or Not Spam", a: Cl, why: "Two predefined classes → Classification." },
      { t: "Logistic regression on tumor size → Benign (0) or Malignant (1)", a: Cl, why: "Trap: despite the word “regression”, logistic regression outputs a class probability and a 0/1 decision → Classification." },
      { t: "Grouping patients by tumor features when no diagnosis labels exist", a: Cu, why: "Only inputs X, no labels y, goal = natural groups → Unsupervised clustering (e.g. K-means). “Uses no labeled output” = unsupervised (Past 223 Q10)." },
      { t: "Finding natural groups among unlabeled data points with K = 3", a: Cu, why: "No targets; K-means discovers clusters → Unsupervised learning." },
      { t: "100 labelled X-ray scans + 10,000 unlabelled scans (labelling needs experts)", a: Se, why: "A small labelled set combined with a large unlabelled set, because labelling is expensive → Semi-supervised (slide p. 35)." },
      { t: "An agent learns a policy by interacting with an environment and receiving rewards or penalties", a: RL, why: "Learning from reward/penalty feedback through interaction → Reinforcement learning (Past 2024 Q1)." },
      { t: "A game-playing program improves by trial and error, never being told the correct move", a: RL, why: "No answer key, only rewards for outcomes → Reinforcement learning." }
    ]
  });
};

// ---- 12.4: change the confusion-matrix cells and watch all four metrics react ----
labs.metricExplorer = function (el, u) {
  var presets = [
    ["Slide p. 43 (6 samples)", { tp: 2, fp: 2, fn: 1, tn: 1 }],
    ["Past 223 Q30 (spam)", { tp: 2, fp: 1, fn: 0, tn: 1 }],
    ["99 healthy + 1 cancer, model says “all healthy” (p. 44)", { tp: 0, fp: 0, fn: 1, tn: 99 }]
  ];
  var c, pi = 0;
  function load(k) { pi = k; var p = presets[k][1]; c = { tp: p.tp, fp: p.fp, fn: p.fn, tn: p.tn }; paint(); }
  function pct(n, d) { return d === 0 ? null : n / d * 100; }
  function show(x) { return x === null ? "undefined (0 denominator)" : u.round(x, 1) + "%"; }
  function bar(x) {
    var w = x === null ? 0 : x;
    return '<svg viewBox="0 0 120 12" width="80" style="max-width:100%" aria-hidden="true"><rect x="0" y="1" width="120" height="10" rx="3" class="f-card"/><rect x="0" y="1" width="' + (1.2 * w).toFixed(1) + '" height="10" rx="3" class="f-accent"/></svg>';
  }
  function paint() {
    var n = c.tp + c.tn + c.fp + c.fn;
    var acc = pct(c.tp + c.tn, n), pre = pct(c.tp, c.tp + c.fp), rec = pct(c.tp, c.tp + c.fn);
    var f1 = pre === null || rec === null || pre + rec === 0 ? null : 2 * pre * rec / (pre + rec);
    function cell(k, name, hint) {
      return '<td style="padding:.4rem"><div><b>' + name + " = " + c[k] + '</b></div><div class="muted" style="font-size:.75rem">' + hint + "</div>" +
        '<div class="lab-row" style="justify-content:center;gap:.3rem">' +
        ["-10", "-1", "+1", "+10"].map(function (d) { return '<button class="btn small" data-c="' + k + '" data-d="' + d + '" style="min-height:34px;padding:.3em .5em">' + d.replace("-", "−") + "</button>"; }).join("") + "</div></td>";
    }
    var notes = [];
    if (acc !== null && acc >= 90 && (rec === null || rec < 50)) notes.push("⚠️ High accuracy but low recall: on imbalanced data accuracy hides missed positives — check Precision, Recall and F₁.");
    if (pre === null) notes.push("The model never predicts positive (TP + FP = 0), so Precision is undefined — state that explicitly.");
    if (rec === null) notes.push("There are no actual positives (TP + FN = 0), so Recall is undefined.");
    notes.push("Try it: raise FP → only Precision (and F₁, Accuracy) drop. Raise FN → only Recall (and F₁, Accuracy) drop. TN never appears in Precision or Recall.");
    el.innerHTML = '<div class="lab-title">🎛️ Try it: change the confusion-matrix cells and watch the metrics react</div>' +
      '<div class="lab-row">' + presets.map(function (p, k) { return '<button class="btn small' + (k === pi ? " on" : "") + '" data-p="' + k + '" style="min-height:34px;white-space:normal;text-align:left">' + u.esc(p[0]) + "</button>"; }).join("") + "</div>" +
      '<div style="overflow-x:auto"><table class="data"><thead><tr><th></th><th>Predicted +</th><th>Predicted −</th></tr></thead><tbody>' +
      "<tr><th>Actual +</th>" + cell("tp", "TP", "caught positive") + cell("fn", "FN", "missed positive") + "</tr>" +
      "<tr><th>Actual −</th>" + cell("fp", "FP", "false alarm") + cell("tn", "TN", "correct negative") + "</tr></tbody></table></div>" +
      [["Accuracy", acc, "(TP + TN) / all = (" + c.tp + " + " + c.tn + ") / " + n],
       ["Precision", pre, "TP / (TP + FP) = " + c.tp + " / " + (c.tp + c.fp)],
       ["Recall", rec, "TP / (TP + FN) = " + c.tp + " / " + (c.tp + c.fn)],
       ["F₁-score", f1, "2 × P × R / (P + R)"]].map(function (m) {
        return '<div style="margin:.35rem 0"><div class="lab-row" style="margin:0"><b style="min-width:6em">' + m[0] + "</b>" + bar(m[1]) + "<b>" + show(m[1]) + '</b></div><div class="muted" style="font-size:.8rem">' + m[2] + "</div></div>";
      }).join("") +
      '<div class="lab-out">' + notes.map(function (t) { return "<p>" + t + "</p>"; }).join("") + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-p]"), function (b) { b.onclick = function () { load(+b.getAttribute("data-p")); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-c]"), function (b) {
      b.onclick = function () { var k = b.getAttribute("data-c"); c[k] = Math.max(0, Math.min(200, c[k] + (+b.getAttribute("data-d")))); paint(); };
    });
  }
  load(0);
};

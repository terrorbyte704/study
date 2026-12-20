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

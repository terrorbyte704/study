// Chapter 11 labs. Each lab mounts into <div class="lab" data-lab="name">.
labs.iqr = function (el, u) {
  var data, sol;
  function quartiles(a) {
    var n = a.length, half = Math.floor(n / 2);
    var med = function (x) { var m = x.length; return m % 2 ? x[(m - 1) / 2] : (x[m / 2 - 1] + x[m / 2]) / 2; };
    var lower = a.slice(0, half), upper = a.slice(n % 2 ? half + 1 : half);
    return { q1: med(lower), q2: med(a), q3: med(upper) };
  }
  function fresh() {
    var n = [9, 11, 12, 13][Math.floor(Math.random() * 4)];
    var base = u.rand(20, 60, 1), spread = u.rand(3, 8, 1);
    data = [];
    for (var i = 0; i < n; i++) data.push(base + Math.round((Math.random() * 2 - 1) * spread * 2));
    var k = Math.random();
    if (k < 0.45) data[0] = base + spread * u.rand(6, 12, 1);
    else if (k < 0.75) data[0] = Math.max(0, base - spread * u.rand(6, 9, 1));
    data.sort(function (a, b) { return a - b; });
    var q = quartiles(data), iqr = q.q3 - q.q1;
    var lo = q.q1 - 1.5 * iqr, hi = q.q3 + 1.5 * iqr;
    sol = { q: q, iqr: iqr, lo: lo, hi: hi, out: data.filter(function (v) { return v < lo || v > hi; }) };
    paint(false);
  }
  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: find the IQR fences and the outliers</div>' +
      '<div>Sorted data (n = ' + data.length + '): <b>' + data.join(", ") + '</b></div>' +
      '<div class="lab-row">IQR <input type="number" step="any" data-k="iqr"> Lower <input type="number" step="any" data-k="lo"> Upper <input type="number" step="any" data-k="hi"></div>' +
      '<div class="lab-row">Outliers (comma-separated, or "none") <input type="text" data-k="out" style="width:14em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function steps() {
    var q = sol.q;
    return '<ol class="steps">' +
      '<li><b>Median</b> = ' + q.q2 + '; split into lower and upper halves (leave the median out when n is odd)</li>' +
      '<li>$Q_1$ = median of the lower half = <b>' + q.q1 + '</b>, $Q_3$ = median of the upper half = <b>' + q.q3 + '</b></li>' +
      '<li>$IQR = Q_3 - Q_1 = ' + q.q3 + ' - ' + q.q1 + ' = ' + u.round(sol.iqr, 2) + '$</li>' +
      '<li>Lower $= ' + q.q1 + ' - 1.5 \\times ' + u.round(sol.iqr, 2) + ' = ' + u.round(sol.lo, 2) + '$, Upper $= ' + q.q3 + ' + 1.5 \\times ' + u.round(sol.iqr, 2) + ' = ' + u.round(sol.hi, 2) + '$</li>' +
      '<li>Outliers (outside the fences): <b>' + (sol.out.length ? sol.out.join(", ") : "none") + '</b></li></ol>';
  }
  function check() {
    var g = function (k) { return el.querySelector('[data-k="' + k + '"]').value.trim(); };
    var near = function (a, b) { return a !== "" && Math.abs(parseFloat(a) - b) < 0.051; };
    var outs = g("out").toLowerCase();
    var given = outs === "none" || outs === "" ? [] : outs.split(/[\s,]+/).filter(Boolean).map(Number).sort(function (a, b) { return a - b; });
    var okOut = JSON.stringify(given) === JSON.stringify(sol.out.slice().sort(function (a, b) { return a - b; })) && outs !== "";
    var res = [["IQR", near(g("iqr"), sol.iqr)], ["Lower", near(g("lo"), sol.lo)], ["Upper", near(g("hi"), sol.hi)], ["Outliers", okOut]];
    var all = res.every(function (r) { return r[1]; });
    var vals = {}; ["iqr", "lo", "hi", "out"].forEach(function (k) { vals[k] = g(k); });
    paint(false, (all ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>'));
    Object.keys(vals).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = vals[k]; });
  }
  fresh();
};

labs.histscore = function (el, u) {
  var bins, total, pick, prob;
  function fresh() {
    total = [200, 400, 500, 1000, 2000][Math.floor(Math.random() * 5)];
    var shares = [u.rand(40, 65, 1)];
    var left = 100 - shares[0];
    for (var i = 0; i < 3; i++) { var s = Math.max(1, Math.round(left * u.rand(0.35, 0.6, 0.05))); shares.push(s); left -= s; }
    shares.push(left);
    bins = shares.map(function (s, i) { return { label: i + "–" + (i + 1) + "k", count: Math.round((s / 100) * total) }; });
    total = bins.reduce(function (a, b) { return a + b.count; }, 0);
    pick = Math.random() < 0.5 ? bins.length - 1 : Math.floor(Math.random() * bins.length);
    prob = bins[pick].count / total;
    paint(false);
  }
  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: histogram outlier score</div>' +
      '<table class="data"><thead><tr><th>Bin (USD)</th>' + bins.map(function (b) { return '<th>' + b.label + '</th>'; }).join("") + '<th>Total</th></tr></thead><tbody><tr><td>Count</td>' +
      bins.map(function (b) { return '<td>' + b.count + '</td>'; }).join("") + '<td>' + total + '</td></tr></tbody></table>' +
      '<div class="lab-row">A transaction falls in bin <b>' + bins[pick].label + '</b>. Outlier score = <input type="number" step="any" data-k="s"> (2 d.p.)</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = function () {
      var v = el.querySelector('[data-k="s"]').value;
      var ok = v !== "" && Math.abs(parseFloat(v) - 1 / prob) < 0.011 * Math.max(1, 1 / prob / 10);
      paint(false, ok ? '<div class="ok-msg">✅ Correct: ' + u.round(1 / prob, 2) + '</div>' : '<div class="bad-msg">❌ Not quite. Remember: probability = bin count ÷ total, then take 1 ÷ probability.</div>');
      el.querySelector('[data-k="s"]').value = v;
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function steps() {
    return '<ol class="steps"><li>Probability of the bin $= \\dfrac{' + bins[pick].count + '}{' + total + '} = ' + u.round(prob, 4) + '$</li>' +
      '<li>$\\text{Outlier Score} = \\dfrac{1}{' + u.round(prob, 4) + '} = ' + u.round(1 / prob, 2) + '$</li>' +
      '<li>' + (1 / prob > 10 ? 'A large score: this is a <b>rare</b> bin, so the transaction is a likely outlier.' : 'A small score: this is a <b>common</b> bin, so the transaction is normal.') + '</li></ol>';
  }
  fresh();
};

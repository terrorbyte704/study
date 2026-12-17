// Chapter 2 labs. Each lab mounts into <div class="lab" data-lab="name">.
// All helpers live inside this IIFE; only labs.<name> are exported.
(function () {
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function sortN(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function med(x) { var m = x.length; return m % 2 ? x[(m - 1) / 2] : (x[m / 2 - 1] + x[m / 2]) / 2; }
  function quart(a) { // "median of each half"; leave the median out when n is odd
    var n = a.length, h = Math.floor(n / 2);
    return { q1: med(a.slice(0, h)), q2: med(a), q3: med(a.slice(n % 2 ? h + 1 : h)) };
  }
  function parseList(s) {
    s = String(s).trim().toLowerCase();
    if (s === "" || s === "none" || s === "-") return [];
    return s.split(/[\s,;]+/).filter(Boolean).map(Number);
  }
  function close(g, a) { return isFinite(g) && Math.abs(g - a) <= Math.max(0.011, 0.002 * Math.abs(a)); }

  // Generic lab: gen() -> {q: html, fields: [{k, label, ans, type: "num"|"set"|"seq", w}], steps: html}
  function mk(el, u, title, gen) {
    var P, show = false;
    function vals() {
      var o = {};
      P.fields.forEach(function (f) { var i = el.querySelector('[data-k="' + f.k + '"]'); o[f.k] = i ? i.value : ""; });
      return o;
    }
    function draw(v, msg) {
      var inputs = P.fields.map(function (f) {
        var num = !f.type || f.type === "num";
        return '<label>' + f.label + ' <input type="' + (num ? 'number' : 'text') + '" step="any" data-k="' + f.k + '"' +
          (num ? '' : ' style="width:' + (f.w || 10) + 'em"') + '></label>';
      }).join(" ");
      el.innerHTML = '<div class="lab-title">🧮 Practice: ' + title + '</div><div>' + P.q + '</div>' +
        '<div class="lab-row">' + inputs + '</div>' +
        '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">' +
        (show ? 'Hide steps' : 'Show steps') + '</button><button class="btn small" data-a="new">New numbers</button></div>' +
        '<div class="lab-out">' + (msg || "") + (show ? P.steps : "") + '</div>';
      Object.keys(v || {}).forEach(function (k) { var i = el.querySelector('[data-k="' + k + '"]'); if (i) i.value = v[k]; });
      el.querySelector('[data-a="check"]').onclick = check;
      el.querySelector('[data-a="steps"]').onclick = function () { show = !show; draw(vals(), ""); };
      el.querySelector('[data-a="new"]').onclick = fresh;
      u.tex(el);
    }
    function check() {
      var v = vals();
      var res = P.fields.map(function (f) {
        var g = v[f.k], ok;
        if (!f.type || f.type === "num") ok = g !== "" && close(parseFloat(g), f.ans);
        else {
          var a = parseList(g), b = f.ans.slice();
          if (f.type === "set") { a = sortN(a); b = sortN(b); }
          ok = String(g).trim() !== "" && a.length === b.length && a.every(function (x, i) { return close(x, b[i]); });
        }
        return [f.label, ok];
      });
      var all = res.every(function (r) { return r[1]; });
      draw(v, all ? '<div class="ok-msg">✅ All correct!</div>' :
        '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>');
    }
    function fresh() { P = gen(); show = false; draw({}, ""); }
    fresh();
  }
  function R(x, d) { var f = Math.pow(10, d === undefined ? 2 : d); return Math.round((x + Number.EPSILON) * f) / f; }
  function ol(items) { return '<ol class="steps">' + items.map(function (s) { return '<li>' + s + '</li>'; }).join("") + '</ol>'; }

  // ---------- 2.2 mean / median / mode / trimmed mean ----------
  labs.central = function (el, u) {
    mk(el, u, "mean, median, mode and trimmed mean", function () {
      var n = ri(7, 11), d = [];
      for (var i = 0; i < n - 1; i++) d.push(ri(1, 30));
      d.push(pick(d));
      if (Math.random() < 0.4) d[0] = ri(55, 90);
      var s = sortN(d), tot = sum(s), mean = tot / n, m = med(s);
      var cnt = {}; s.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; });
      var mx = Math.max.apply(null, Object.keys(cnt).map(function (k) { return cnt[k]; }));
      var modes = mx > 1 ? Object.keys(cnt).filter(function (k) { return cnt[k] === mx; }).map(Number) : [];
      var trim = (tot - s[0] - s[n - 1]) / (n - 2);
      return {
        q: 'Data (unsorted, n = ' + n + '): <b>' + d.join(", ") + '</b>. Give answers to 2 d.p. Trimmed mean: drop the single lowest and single highest value. Mode: list all modes (comma-separated).',
        fields: [{ k: "mean", label: "Mean", ans: mean }, { k: "med", label: "Median", ans: m },
          { k: "mode", label: "Mode(s)", ans: modes, type: "set", w: 7 }, { k: "trim", label: "Trimmed mean", ans: trim }],
        steps: ol(['<b>Sort:</b> ' + s.join(", "),
          '<b>Mean</b> $= ' + tot + ' / ' + n + ' = ' + R(mean) + '$',
          '<b>Median:</b> n = ' + n + ' is ' + (n % 2 ? 'odd → the middle (' + ((n + 1) / 2) + 'th) value = ' + m : 'even → average of the ' + (n / 2) + 'th and ' + (n / 2 + 1) + 'th values $= (' + s[n / 2 - 1] + ' + ' + s[n / 2] + ')/2 = ' + m + '$'),
          '<b>Mode:</b> highest count is ' + mx + ' → ' + (modes.length ? modes.join(", ") + (modes.length > 1 ? ' (multimodal)' : '') : 'none'),
          '<b>Trimmed mean:</b> drop ' + s[0] + ' and ' + s[n - 1] + ' → $(' + tot + ' - ' + s[0] + ' - ' + s[n - 1] + ')/' + (n - 2) + ' = ' + R(trim) + '$',
          (mean > m ? 'Mean &gt; median → the data leans to a <b>right (positive)</b> tail.' : mean < m ? 'Mean &lt; median → the data leans to a <b>left (negative)</b> tail.' : 'Mean = median → roughly symmetric.')])
      };
    });
  };

  // ---------- 2.2 weighted mean ----------
  labs.wmean = function (el, u) {
    mk(el, u, "weighted arithmetic mean", function () {
      var k = ri(3, 5), x = [], w = [];
      for (var i = 0; i < k; i++) { x.push(ri(50, 100)); w.push(ri(1, 5)); }
      var sw = sum(w), swx = sum(x.map(function (v, i) { return v * w[i]; })), ans = swx / sw;
      return {
        q: '<table class="data"><thead><tr><th>Value $x_i$</th>' + x.map(function (v) { return '<td>' + v + '</td>'; }).join("") + '</tr></thead><tbody><tr><td>Weight $w_i$</td>' +
          w.map(function (v) { return '<td>' + v + '</td>'; }).join("") + '</tr></tbody></table>',
        fields: [{ k: "wm", label: "Weighted mean (2 d.p.)", ans: ans }],
        steps: ol(['$\\sum w_i x_i = ' + x.map(function (v, i) { return w[i] + '(' + v + ')'; }).join(" + ") + ' = ' + swx + '$',
          '$\\sum w_i = ' + w.join(" + ") + ' = ' + sw + '$',
          '$\\bar{x} = ' + swx + ' / ' + sw + ' = ' + R(ans) + '$ (the plain mean would be ' + R(sum(x) / k) + ')'])
      };
    });
  };

  // ---------- 2.3 variance & standard deviation ----------
  labs.variance = function (el, u) {
    mk(el, u, "population variance and standard deviation", function () {
      var n = ri(5, 7), d = [];
      for (var i = 0; i < n; i++) d.push(ri(1, 20));
      var mu = sum(d) / n, dev = d.map(function (x) { return x - mu; }), sq = dev.map(function (x) { return x * x; });
      var ss = sum(sq), v = ss / n, sd = Math.sqrt(v);
      return {
        q: 'Values (N = ' + n + '): <b>' + d.join(", ") + '</b>. Use the population formula $\\sigma^2 = \\frac{1}{N}\\sum (x_i - \\mu)^2$. Answers to 2 d.p.',
        fields: [{ k: "mu", label: "μ", ans: mu }, { k: "v", label: "σ²", ans: v }, { k: "sd", label: "σ", ans: sd }],
        steps: '<table class="data"><thead><tr><th>$x_i$</th>' + d.map(function (x) { return '<td>' + x + '</td>'; }).join("") + '</tr></thead><tbody>' +
          '<tr><td>$x_i - \\mu$</td>' + dev.map(function (x) { return '<td>' + R(x) + '</td>'; }).join("") + '</tr>' +
          '<tr><td>$(x_i - \\mu)^2$</td>' + sq.map(function (x) { return '<td>' + R(x, 4) + '</td>'; }).join("") + '</tr></tbody></table>' +
          ol(['$\\mu = ' + sum(d) + ' / ' + n + ' = ' + R(mu, 4) + '$',
            'Sum of squared deviations $= ' + R(ss, 4) + '$',
            '$\\sigma^2 = ' + R(ss, 4) + ' / ' + n + ' = ' + R(v, 4) + '$',
            '$\\sigma = \\sqrt{' + R(v, 4) + '} = ' + R(sd, 4) + '$',
            'Sample version (if asked): $s^2 = ' + R(ss, 4) + ' / ' + (n - 1) + ' = ' + R(ss / (n - 1), 4) + '$, $s = ' + R(Math.sqrt(ss / (n - 1)), 4) + '$'])
      };
    });
  };

  // ---------- 2.4 correlation ----------
  labs.correlation = function (el, u) {
    mk(el, u, "correlation coefficient", function () {
      var x, y, s1, s2;
      do {
        x = []; y = [];
        var a = pick([-3, -2, -1, 1, 2, 3]), b = ri(10, 40);
        for (var i = 0; i < 5; i++) { var xi = ri(1, 10); x.push(xi); y.push(Math.max(0, b + a * xi + ri(-6, 6))); }
        var m1 = sum(x) / 5, m2 = sum(y) / 5;
        var d1 = x.map(function (v) { return v - m1; }), d2 = y.map(function (v) { return v - m2; });
        s1 = Math.sqrt(sum(d1.map(function (v) { return v * v; })) / 5); s2 = Math.sqrt(sum(d2.map(function (v) { return v * v; })) / 5);
      } while (s1 === 0 || s2 === 0);
      var pr = d1.map(function (v, i) { return v * d2[i]; }), cov = sum(pr) / 5, rho = cov / (s1 * s2);
      return {
        q: '<table class="data"><thead><tr><th>$x_1$</th>' + x.map(function (v) { return '<td>' + v + '</td>'; }).join("") + '</tr></thead><tbody><tr><td>$x_2$</td>' +
          y.map(function (v) { return '<td>' + v + '</td>'; }).join("") + '</tr></tbody></table>Use $\\frac{1}{n}$ for the covariance and both standard deviations. Answers to 2 d.p. (ρ to 2 d.p.)',
        fields: [{ k: "cov", label: "σ₁₂", ans: cov }, { k: "s1", label: "σ₁", ans: s1 }, { k: "s2", label: "σ₂", ans: s2 }, { k: "rho", label: "ρ₁₂", ans: rho }],
        steps: '<table class="data"><thead><tr><th></th>' + x.map(function (v, i) { return '<th>' + (i + 1) + '</th>'; }).join("") + '</tr></thead><tbody>' +
          '<tr><td>$x_1-\\mu_1$</td>' + d1.map(function (v) { return '<td>' + R(v) + '</td>'; }).join("") + '</tr>' +
          '<tr><td>$x_2-\\mu_2$</td>' + d2.map(function (v) { return '<td>' + R(v) + '</td>'; }).join("") + '</tr>' +
          '<tr><td>product</td>' + pr.map(function (v) { return '<td>' + R(v) + '</td>'; }).join("") + '</tr></tbody></table>' +
          ol(['$\\mu_1 = ' + R(m1) + '$, $\\mu_2 = ' + R(m2) + '$',
            '$\\sigma_{12} = ' + R(sum(pr), 4) + ' / 5 = ' + R(cov, 4) + '$',
            '$\\sigma_1 = \\sqrt{' + R(s1 * s1, 4) + '} = ' + R(s1, 4) + '$, $\\sigma_2 = \\sqrt{' + R(s2 * s2, 4) + '} = ' + R(s2, 4) + '$',
            '$\\rho_{12} = \\dfrac{' + R(cov, 4) + '}{' + R(s1, 4) + ' \\times ' + R(s2, 4) + '} = ' + R(rho, 4) + '$',
            (rho > 0.7 ? 'Strong positive' : rho > 0.3 ? 'Moderate positive' : rho > -0.3 ? 'Weak / near-zero' : rho > -0.7 ? 'Moderate negative' : 'Strong negative') + ' correlation.'])
      };
    });
  };

  // ---------- 2.5 five-number summary ----------
  labs.fivenum = function (el, u) {
    mk(el, u, "five-number summary, IQR and outliers", function () {
      var n = ri(9, 13), base = ri(20, 60), sp = ri(3, 8), d = [];
      for (var i = 0; i < n; i++) d.push(base + Math.round((Math.random() * 2 - 1) * sp * 2));
      var k = Math.random();
      if (k < 0.45) d[0] = base + sp * ri(6, 12); else if (k < 0.7) d[0] = Math.max(0, base - sp * ri(6, 9));
      var s = sortN(d), q = quart(s), iqr = q.q3 - q.q1, lo = q.q1 - 1.5 * iqr, hi = q.q3 + 1.5 * iqr;
      var out = s.filter(function (v) { return v < lo || v > hi; });
      var h = Math.floor(n / 2);
      return {
        q: 'Sorted data (n = ' + n + '): <b>' + s.join(", ") + '</b>. Use the median-of-each-half method. Outliers: comma-separated, or "none".',
        fields: [{ k: "mn", label: "Min", ans: s[0] }, { k: "q1", label: "Q1", ans: q.q1 }, { k: "md", label: "Median", ans: q.q2 },
          { k: "q3", label: "Q3", ans: q.q3 }, { k: "mx", label: "Max", ans: s[n - 1] }, { k: "iqr", label: "IQR", ans: iqr },
          { k: "out", label: "Outliers", ans: out, type: "set", w: 8 }],
        steps: ol(['<b>Median</b> = ' + q.q2 + (n % 2 ? ' (the middle value; left out of both halves)' : ' (average of the two middle values)'),
          'Lower half: ' + s.slice(0, h).join(", ") + ' → $Q_1 = ' + q.q1 + '$',
          'Upper half: ' + s.slice(n % 2 ? h + 1 : h).join(", ") + ' → $Q_3 = ' + q.q3 + '$',
          '<b>Five-number summary:</b> (' + [s[0], q.q1, q.q2, q.q3, s[n - 1]].join(", ") + ')',
          '$IQR = ' + q.q3 + ' - ' + q.q1 + ' = ' + R(iqr) + '$; fences $' + q.q1 + ' - 1.5(' + R(iqr) + ') = ' + R(lo) + '$ and $' + q.q3 + ' + 1.5(' + R(iqr) + ') = ' + R(hi) + '$',
          'Outliers: <b>' + (out.length ? out.join(", ") : 'none') + '</b>' + (out.length ? ' (whiskers stop at the last non-outlier values)' : '')])
      };
    });
  };

  // ---------- 2.7 Minkowski ----------
  labs.minkowski = function (el, u) {
    mk(el, u, "Manhattan, Euclidean and supremum distance", function () {
      var l = ri(2, 4), a = [], b = [];
      for (var i = 0; i < l; i++) { a.push(ri(0, 10)); b.push(ri(0, 10)); }
      if (a.join() === b.join()) b[0] = (b[0] + 3) % 11;
      var df = a.map(function (v, i) { return Math.abs(v - b[i]); });
      var L1 = sum(df), sq = sum(df.map(function (v) { return v * v; })), L2 = Math.sqrt(sq), Li = Math.max.apply(null, df);
      return {
        q: '$i = (' + a.join(", ") + ')$ and $j = (' + b.join(", ") + ')$. Answers to 2 d.p.',
        fields: [{ k: "l1", label: "L1 (Manhattan)", ans: L1 }, { k: "l2", label: "L2 (Euclidean)", ans: L2 }, { k: "li", label: "L∞ (supremum)", ans: Li }],
        steps: ol(['Differences $|x_{if} - x_{jf}|$: ' + df.join(", "),
          '$L_1 = ' + df.join(" + ") + ' = ' + L1 + '$',
          '$L_2 = \\sqrt{' + df.map(function (v) { return v + '^2'; }).join(" + ") + '} = \\sqrt{' + sq + '} = ' + R(L2, 4) + '$',
          '$L_\\infty = \\max(' + df.join(", ") + ') = ' + Li + '$',
          'Check: $L_1 \\ge L_2 \\ge L_\\infty$ (' + L1 + ' ≥ ' + R(L2) + ' ≥ ' + Li + ')'])
      };
    });
  };

  // ---------- 2.8 binary ----------
  labs.binary = function (el, u) {
    mk(el, u, "symmetric and asymmetric binary distance", function () {
      var p = ri(6, 8), a, b, q, r, s, t;
      do {
        a = []; b = [];
        for (var i = 0; i < p; i++) { a.push(Math.random() < 0.4 ? 1 : 0); b.push(Math.random() < 0.4 ? 1 : 0); }
        q = 0; r = 0; s = 0; t = 0;
        a.forEach(function (v, i) { if (v && b[i]) q++; else if (v) r++; else if (b[i]) s++; else t++; });
      } while (q + r + s === 0);
      var ds = (r + s) / p, da = (r + s) / (q + r + s);
      var hdr = a.map(function (v, i) { return '<th>A' + (i + 1) + '</th>'; }).join("");
      return {
        q: '<table class="data"><thead><tr><th>Object</th>' + hdr + '</tr></thead><tbody><tr><td>$i$</td>' + a.map(function (v) { return '<td>' + v + '</td>'; }).join("") +
          '</tr><tr><td>$j$</td>' + b.map(function (v) { return '<td>' + v + '</td>'; }).join("") + '</tr></tbody></table>Distances to 2 d.p.',
        fields: [{ k: "q", label: "q", ans: q }, { k: "r", label: "r", ans: r }, { k: "s", label: "s", ans: s }, { k: "t", label: "t", ans: t },
          { k: "ds", label: "d symmetric", ans: ds }, { k: "da", label: "d asymmetric", ans: da }],
        steps: ol(['$q$ (both 1) = ' + q + ', $r$ ($i$=1, $j$=0) = ' + r + ', $s$ ($i$=0, $j$=1) = ' + s + ', $t$ (both 0) = ' + t,
          'Symmetric: $\\dfrac{r+s}{q+r+s+t} = \\dfrac{' + (r + s) + '}{' + p + '} = ' + R(ds, 4) + '$',
          'Asymmetric (ignore $t$): $\\dfrac{r+s}{q+r+s} = \\dfrac{' + (r + s) + '}{' + (q + r + s) + '} = ' + R(da, 4) + '$'])
      };
    });
  };

  // ---------- 2.8 mixed types (nominal + ordinal + numeric) ----------
  labs.mixed = function (el, u) {
    var scales = [["low", "medium", "high"], ["poor", "fair", "good", "excellent"], ["freshman", "sophomore", "junior", "senior"], ["very low", "low", "medium", "high", "very high"]];
    mk(el, u, "mixed-type dissimilarity", function () {
      var cols = ["red", "blue", "green"], sc = pick(scales), M = sc.length;
      var c1 = pick(cols), c2 = pick(cols), r1 = ri(1, M), r2 = ri(1, M);
      var mn = ri(10, 30), mx = mn + pick([20, 40, 50, 80]), v1 = ri(mn, mx), v2 = ri(mn, mx);
      var dn = c1 === c2 ? 0 : 1, z1 = (r1 - 1) / (M - 1), z2 = (r2 - 1) / (M - 1), dO = Math.abs(z1 - z2), dN = Math.abs(v1 - v2) / (mx - mn);
      var d = (dn + dO + dN) / 3;
      return {
        q: 'Object $i$ = (colour <b>' + c1 + '</b>, level <b>' + sc[r1 - 1] + '</b>, value <b>' + v1 + '</b>); object $j$ = (colour <b>' + c2 + '</b>, level <b>' + sc[r2 - 1] + '</b>, value <b>' + v2 + '</b>).<br>' +
          'Colour is nominal; level is ordinal {' + sc.join(" &lt; ") + '}; value is numeric with range ' + mn + ' to ' + mx + ' in the dataset. All weights = 1. Answers to 2 d.p.',
        fields: [{ k: "dn", label: "d(colour)", ans: dn }, { k: "do", label: "d(level)", ans: dO }, { k: "dv", label: "d(value)", ans: dN }, { k: "d", label: "d(i, j)", ans: d }],
        steps: ol(['Nominal: ' + c1 + (dn ? ' ≠ ' : ' = ') + c2 + ' → ' + dn,
          'Ordinal ($M_f = ' + M + '$): $z_i = (' + r1 + '-1)/(' + M + '-1) = ' + R(z1, 4) + '$, $z_j = (' + r2 + '-1)/(' + M + '-1) = ' + R(z2, 4) + '$ → $|z_i - z_j| = ' + R(dO, 4) + '$',
          'Numeric: $|' + v1 + ' - ' + v2 + '| / (' + mx + ' - ' + mn + ') = ' + Math.abs(v1 - v2) + '/' + (mx - mn) + ' = ' + R(dN, 4) + '$',
          '$d(i,j) = (' + dn + ' + ' + R(dO, 4) + ' + ' + R(dN, 4) + ')/3 = ' + R(d, 4) + '$'])
      };
    });
  };

  // ---------- 2.9 cosine ----------
  labs.cosine = function (el, u) {
    mk(el, u, "cosine similarity of two term-frequency vectors", function () {
      var l = ri(6, 8), a, b;
      do {
        a = []; b = [];
        for (var i = 0; i < l; i++) { a.push(Math.random() < 0.4 ? 0 : ri(1, 5)); b.push(Math.random() < 0.4 ? 0 : ri(1, 5)); }
      } while (sum(a) === 0 || sum(b) === 0);
      var dot = sum(a.map(function (v, i) { return v * b[i]; })), sa = sum(a.map(function (v) { return v * v; })), sb = sum(b.map(function (v) { return v * v; }));
      var na = Math.sqrt(sa), nb = Math.sqrt(sb), c = dot / (na * nb);
      return {
        q: '$d_1 = (' + a.join(", ") + ')$<br>$d_2 = (' + b.join(", ") + ')$<br>Lengths and cosine to 2 d.p.',
        fields: [{ k: "dot", label: "d₁•d₂", ans: dot }, { k: "na", label: "‖d₁‖", ans: na }, { k: "nb", label: "‖d₂‖", ans: nb }, { k: "c", label: "cos", ans: c }],
        steps: ol(['Dot product: $' + a.map(function (v, i) { return v + '\\times' + b[i]; }).join(" + ") + ' = ' + dot + '$',
          '$\\|d_1\\| = \\sqrt{' + sa + '} = ' + R(na, 4) + '$, $\\|d_2\\| = \\sqrt{' + sb + '} = ' + R(nb, 4) + '$',
          '$\\cos(d_1, d_2) = \\dfrac{' + dot + '}{' + R(na, 4) + ' \\times ' + R(nb, 4) + '} = ' + R(c, 4) + '$',
          c > 0.8 ? 'Very similar documents.' : c > 0.4 ? 'Moderately similar.' : 'Not very similar.'])
      };
    });
  };

  // ---------- 2.13 normalization ----------
  labs.normalize = function (el, u) {
    mk(el, u, "min-max, z-score and decimal scaling", function () {
      var k = ri(5, 6), d = [], mag = pick([100, 1000, 10000]);
      for (var i = 0; i < k; i++) d.push(ri(Math.round(mag / 20), mag - 1) * (Math.random() < 0.2 ? -1 : 1));
      var v = pick(d), mn = Math.min.apply(null, d), mx = Math.max.apply(null, d);
      var rg = pick([[0, 1], [0, 1], [-1, 1], [0, 10]]);
      var mm = (v - mn) / (mx - mn) * (rg[1] - rg[0]) + rg[0];
      var mu = Math.round(sum(d) / k), sg = Math.max(1, Math.round(mag / pick([4, 5, 8]))), z = (v - mu) / sg;
      var big = Math.max.apply(null, d.map(Math.abs)), j = 0;
      while (big / Math.pow(10, j) >= 1) j++;
      var dec = v / Math.pow(10, j);
      return {
        q: 'Attribute values: <b>' + d.join(", ") + '</b>. Normalize $v = ' + v + '$:<br>(a) min-max onto [' + rg[0] + ', ' + rg[1] + '] using this data\'s min and max; (b) z-score with $\\mu = ' + mu + '$, $\\sigma = ' + sg + '$; (c) decimal scaling (find $j$). Answers to 3 d.p.',
        fields: [{ k: "mm", label: "(a) min-max", ans: mm }, { k: "z", label: "(b) z-score", ans: z }, { k: "j", label: "(c) j", ans: j }, { k: "dec", label: "(c) v′", ans: dec }],
        steps: ol(['(a) $min_A = ' + mn + '$, $max_A = ' + mx + '$: $v\' = \\dfrac{' + v + ' - (' + mn + ')}{' + mx + ' - (' + mn + ')}(' + rg[1] + ' - (' + rg[0] + ')) + (' + rg[0] + ') = ' + R((v - mn) / (mx - mn), 4) + ' \\times ' + (rg[1] - rg[0]) + ' + (' + rg[0] + ') = ' + R(mm, 4) + '$',
          '(b) $v\' = \\dfrac{' + v + ' - ' + mu + '}{' + sg + '} = \\dfrac{' + (v - mu) + '}{' + sg + '} = ' + R(z, 4) + '$',
          '(c) largest $|v|$ = ' + big + '; smallest $j$ with ' + big + '$/10^j &lt; 1$ is $j = ' + j + '$ → $v\' = ' + v + '/10^{' + j + '} = ' + R(dec, 6) + '$'])
      };
    });
  };

  // ---------- 2.14 binning ----------
  labs.binning = function (el, u) {
    mk(el, u, "equal-depth binning and smoothing", function () {
      var n = pick([9, 12]), d = [], per = n / 3;
      for (var i = 0; i < n; i++) d.push(ri(2, 60));
      var s = sortN(d), bins = [0, 1, 2].map(function (b) { return s.slice(b * per, (b + 1) * per); });
      var means = bins.map(function (b) { return sum(b) / b.length; });
      var bnd = bins.map(function (b) { var lo = b[0], hi = b[b.length - 1]; return b.map(function (x) { return (x - lo <= hi - x) ? lo : hi; }); });
      var W = (s[n - 1] - s[0]) / 3;
      return {
        q: 'Sorted data (n = ' + n + '): <b>' + s.join(", ") + '</b>. Make 3 equal-depth bins of ' + per + ' values. Give the three bin means (2 d.p., comma-separated), each bin smoothed by boundaries (ties go to the lower boundary), and the equal-width $W$ for N = 3.',
        fields: [{ k: "m", label: "Bin means", ans: means, type: "seq", w: 12 },
          { k: "b1", label: "Bin 1 by boundaries", ans: bnd[0], type: "seq", w: 10 }, { k: "b2", label: "Bin 2", ans: bnd[1], type: "seq", w: 10 },
          { k: "b3", label: "Bin 3", ans: bnd[2], type: "seq", w: 10 }, { k: "w", label: "W", ans: W }],
        steps: ol(bins.map(function (b, i) {
          return '<b>Bin ' + (i + 1) + ':</b> ' + b.join(", ") + ' → mean $= ' + sum(b) + '/' + b.length + ' = ' + R(means[i]) + '$; boundaries ' + b[0] + ' | ' + b[b.length - 1] + ' → ' + bnd[i].join(", ");
        }).concat(['Equal-width: $W = (' + s[n - 1] + ' - ' + s[0] + ')/3 = ' + R(W, 4) + '$, intervals start at ' + s[0] + ', ' + R(s[0] + W) + ', ' + R(s[0] + 2 * W)]))
      };
    });
  };
})();

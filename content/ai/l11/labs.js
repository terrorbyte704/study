// Lecture 11 (Fuzzy Logic) interactive practice labs.
// Mounts into <div class="lab" data-lab="fuzzyMfLab"> and <div class="lab" data-lab="fuzzyDefuzz">.

labs.fuzzyMfLab = function (el, u) {
  var st;
  function fresh() {
    var a = u.rand(10, 22, 2);
    var w1 = [4, 5, 8, 10][Math.floor(Math.random() * 4)];
    var w2 = [4, 5, 8, 10][Math.floor(Math.random() * 4)];
    var b = a + w1;
    var c = b + w2;
    // Pick two inputs: x1 guaranteed on rising or falling slope, x2 outside or opposite slope
    var x1 = Math.random() < 0.5 ? a + u.rand(1, w1 - 1, 1) : b + u.rand(1, w2 - 1, 1);
    var x2;
    if (Math.random() < 0.45) {
      x2 = Math.random() < 0.5 ? a - u.rand(2, 8, 1) : c + u.rand(2, 8, 1);
    } else {
      x2 = x1 < b ? b + u.rand(1, w2 - 1, 1) : a + u.rand(1, w1 - 1, 1);
    }
    var tri = function (x) {
      if (x <= a || x >= c) return 0;
      if (x <= b) return (x - a) / (b - a);
      return (c - x) / (c - b);
    };
    var muA = u.round(u.rand(0.1, 0.9, 0.05), 2);
    var muB = u.round(u.rand(0.1, 0.9, 0.05), 2);
    if (muA === muB) muB = u.round(Math.min(0.95, muA + 0.15), 2);
    st = {
      a: a, b: b, c: c, x1: x1, x2: x2,
      m1: tri(x1), m2: tri(x2),
      muA: muA, muB: muB,
      uni: Math.max(muA, muB),
      inter: Math.min(muA, muB),
      comp: u.round(1 - muA, 2)
    };
    paint(false, "");
  }
  function triStep(x, val) {
    if (x <= st.a) return "$x = " + x + " \\le a = " + st.a + " \\implies \\mu(" + x + ") = \\mathbf{0}$ (left of start)";
    if (x >= st.c) return "$x = " + x + " \\ge c = " + st.c + " \\implies \\mu(" + x + ") = \\mathbf{0}$ (right of end)";
    if (x <= st.b) {
      return "$a \\le " + x + " \\le b$ (rising): $\\mu(" + x + ") = \\dfrac{" + x + " - " + st.a + "}{" + st.b + " - " + st.a + "} = \\dfrac{" + (x - st.a) + "}{" + (st.b - st.a) + "} = \\mathbf{" + u.round(val, 4) + "}$";
    }
    return "$b \\le " + x + " \\le c$ (falling): $\\mu(" + x + ") = \\dfrac{" + st.c + " - " + x + "}{" + st.c + " - " + st.b + "} = \\dfrac{" + (st.c - x) + "}{" + (st.c - st.b) + "} = \\mathbf{" + u.round(val, 4) + "}$";
  }
  function steps() {
    return '<ol class="steps">' +
      '<li><b>Triangular MF for $x_1 = ' + st.x1 + '$:</b> ' + triStep(st.x1, st.m1) + '</li>' +
      '<li><b>Triangular MF for $x_2 = ' + st.x2 + '$:</b> ' + triStep(st.x2, st.m2) + '</li>' +
      '<li><b>Union (OR):</b> $\\mu_{A \\cup B} = \\max(' + st.muA + ', ' + st.muB + ') = \\mathbf{' + st.uni + '}$</li>' +
      '<li><b>Intersection (AND):</b> $\\mu_{A \\cap B} = \\min(' + st.muA + ', ' + st.muB + ') = \\mathbf{' + st.inter + '}$</li>' +
      '<li><b>Complement (NOT $A$):</b> $\\mu_{\\bar{A}} = 1 - ' + st.muA + ' = \\mathbf{' + st.comp + '}$</li></ol>';
  }
  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Triangular MF &amp; Fuzzy Set Operations</div>' +
      '<div><b>Part A — Triangular MF:</b> parameters $a = ' + st.a + ',\\; b = ' + st.b + ',\\; c = ' + st.c + '$. Compute $\\mu(' + st.x1 + ')$ and $\\mu(' + st.x2 + ')$:</div>' +
      '<div class="lab-row">$\\mu(' + st.x1 + ')$ <input type="number" step="any" data-k="m1"> $\\mu(' + st.x2 + ')$ <input type="number" step="any" data-k="m2"></div>' +
      '<div><b>Part B — Fuzzy Operations:</b> given $\\mu_A(x) = ' + st.muA + '$ and $\\mu_B(x) = ' + st.muB + '$:</div>' +
      '<div class="lab-row">$\\mu_{A \\cup B}$ (OR) <input type="number" step="any" data-k="uni"> $\\mu_{A \\cap B}$ (AND) <input type="number" step="any" data-k="inter"> $\\mu_{\\bar{A}}$ (NOT $A$) <input type="number" step="any" data-k="comp"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    u.tex(el);
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function check() {
    var keys = ["m1", "m2", "uni", "inter", "comp"];
    var vals = {};
    keys.forEach(function (k) { vals[k] = el.querySelector('[data-k="' + k + '"]').value.trim(); });
    var near = function (s, target) { return s !== "" && Math.abs(parseFloat(s) - target) <= 0.011; };
    var res = [
      ["μ(" + st.x1 + ")", near(vals.m1, st.m1)],
      ["μ(" + st.x2 + ")", near(vals.m2, st.m2)],
      ["Union", near(vals.uni, st.uni)],
      ["Intersection", near(vals.inter, st.inter)],
      ["Complement", near(vals.comp, st.comp)]
    ];
    var all = res.every(function (r) { return r[1]; });
    var msg = all
      ? '<div class="ok-msg">✅ All 5 answers correct!</div>'
      : '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>';
    paint(false, msg);
    keys.forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = vals[k]; });
  }
  fresh();
};

labs.fuzzyDefuzz = function (el, u) {
  var st;
  function fresh() {
    var w1 = u.round(u.rand(0, 0.5, 0.1), 1);
    var w2 = u.round(u.rand(0.2, 0.8, 0.1), 1);
    var w3 = u.round(u.rand(0.1, 0.7, 0.1), 1);
    var v1 = [10, 20, 25][Math.floor(Math.random() * 3)];
    var v2 = [45, 50, 55, 60][Math.floor(Math.random() * 4)];
    var v3 = [80, 85, 90, 95][Math.floor(Math.random() * 4)];
    var num = u.round(w1 * v1 + w2 * v2 + w3 * v3, 2);
    var den = u.round(w1 + w2 + w3, 2);
    st = { w1: w1, w2: w2, w3: w3, v1: v1, v2: v2, v3: v3, num: num, den: den, p: num / den };
    paint(false, "");
  }
  function steps() {
    return '<ol class="steps">' +
      '<li><b>Numerator:</b> $(' + st.w1 + ' \\times ' + st.v1 + ') + (' + st.w2 + ' \\times ' + st.v2 + ') + (' + st.w3 + ' \\times ' + st.v3 + ') = ' + st.num + '$</li>' +
      '<li><b>Denominator (sum of weights):</b> $' + st.w1 + ' + ' + st.w2 + ' + ' + st.w3 + ' = ' + st.den + '$</li>' +
      '<li><b>Defuzzified Output:</b> $P = \\dfrac{' + st.num + '}{' + st.den + '} = \\mathbf{' + u.round(st.p, 1) + '\\%}$</li></ol>';
  }
  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Weighted-Average Defuzzification</div>' +
      '<table class="data"><thead><tr><th>Output Set</th><th>Low</th><th>Medium</th><th>High</th></tr></thead><tbody>' +
      '<tr><td><b>Activation Strength ($w_i$)</b></td><td>' + st.w1 + '</td><td>' + st.w2 + '</td><td>' + st.w3 + '</td></tr>' +
      '<tr><td><b>Representative Power ($v_i$)</b></td><td>' + st.v1 + '%</td><td>' + st.v2 + '%</td><td>' + st.v3 + '%</td></tr></tbody></table>' +
      '<div class="lab-row">Crisp AC Power $P$ (%) <input type="number" step="any" data-k="p"> (1 d.p.)</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? steps() : "") + '</div>';
    u.tex(el);
    el.querySelector('[data-a="check"]').onclick = function () {
      var val = el.querySelector('[data-k="p"]').value.trim();
      var ok = val !== "" && Math.abs(parseFloat(val) - st.p) <= 0.15;
      var m = ok
        ? '<div class="ok-msg">✅ Correct! $P = ' + u.round(st.p, 1) + '\\%$</div>'
        : '<div class="bad-msg">❌ Not quite. Multiply each $w_i \\times v_i$, sum them, and divide by $w_1 + w_2 + w_3$ (not by 3!).</div>';
      paint(false, m);
      el.querySelector('[data-k="p"]').value = val;
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  fresh();
};

// ---- 11.2: move the input x and watch the membership value (and the branch used) change ----
labs.mfExplorer = function (el, u) {
  var presets = [
    { name: "Tall men ramp (slide p. 16)", lo: 145, hi: 215, x: 175, unit: " cm", crisp: 180,
      mu: function (x) { return x <= 155 ? 0 : x >= 205 ? 1 : (x - 155) / 50; },
      br: function (x) { return x <= 155 ? "x ≤ 155 → μ = 0 (left foot)" : x >= 205 ? "x ≥ 205 → μ = 1 (fully tall)" : "rising ramp: μ = (x − 155) / (205 − 155) = (" + x + " − 155) / 50 = " + (x - 155) + " / 50"; },
      pts: [[145, 0], [155, 0], [205, 1], [215, 1]] },
    { name: "Warm triangle a=18, b=25, c=30 (Past 223 Q31)", lo: 10, hi: 35, x: 28, unit: " °C",
      mu: function (x) { return x <= 18 || x >= 30 ? 0 : x <= 25 ? (x - 18) / 7 : (30 - x) / 5; },
      br: function (x) { return x <= 18 ? "x ≤ a = 18 → μ = 0 (outside: never plug into a slope!)" : x >= 30 ? "x ≥ c = 30 → μ = 0 (outside)" : x <= 25 ? "a ≤ x ≤ b (rising): μ = (x − a) / (b − a) = (" + x + " − 18) / (25 − 18) = " + (x - 18) + " / 7" : "b ≤ x ≤ c (falling): μ = (c − x) / (c − b) = (30 − " + x + ") / (30 − 25) = " + (30 - x) + " / 5"; },
      pts: [[10, 0], [18, 0], [25, 1], [30, 0], [35, 0]] },
    { name: "Trapezoid a=16, b=20, c=26, d=30", lo: 10, hi: 35, x: 18, unit: "",
      mu: function (x) { return x <= 16 || x >= 30 ? 0 : x < 20 ? (x - 16) / 4 : x <= 26 ? 1 : (30 - x) / 4; },
      br: function (x) { return x <= 16 ? "x ≤ a = 16 → μ = 0" : x >= 30 ? "x ≥ d = 30 → μ = 0" : x < 20 ? "a ≤ x ≤ b (rising): μ = (x − 16) / (20 − 16) = " + (x - 16) + " / 4" : x <= 26 ? "b ≤ x ≤ c (plateau) → μ = 1" : "c ≤ x ≤ d (falling): μ = (30 − x) / (30 − 26) = " + (30 - x) + " / 4"; },
      pts: [[10, 0], [16, 0], [20, 1], [26, 1], [30, 0], [35, 0]] },
    { name: "Young people (slide p. 11)", lo: 0, hi: 40, x: 25, unit: " yrs",
      mu: function (x) { return x <= 20 ? 1 : x >= 30 ? 0 : (30 - x) / 10; },
      br: function (x) { return x <= 20 ? "x ≤ 20 → μ = 1 (fully young)" : x >= 30 ? "x ≥ 30 → μ = 0 (not young)" : "falling ramp: μ = (30 − x) / (30 − 20) = (30 − " + x + ") / 10 = " + (30 - x) + " / 10"; },
      pts: [[0, 1], [20, 1], [30, 0], [40, 0]] }
  ];
  var pi = 0, P, x;
  function load(k) { pi = k; P = presets[pi]; x = P.x; paint(); }
  function plot() {
    var W = 320, H = 150, L = 30, R = 10, T = 12, B = 28;
    var sx = function (v) { return L + (v - P.lo) / (P.hi - P.lo) * (W - L - R); };
    var sy = function (m) { return T + (1 - m) * (H - T - B); };
    var line = P.pts.map(function (p) { return sx(p[0]).toFixed(1) + "," + sy(p[1]).toFixed(1); }).join(" ");
    var m = P.mu(x), g = [];
    g.push('<line x1="' + L + '" y1="' + sy(0) + '" x2="' + (W - R) + '" y2="' + sy(0) + '" class="s-line"/>');
    g.push('<line x1="' + L + '" y1="' + sy(0) + '" x2="' + L + '" y2="' + sy(1) + '" class="s-line"/>');
    g.push('<text x="' + (L - 4) + '" y="' + (sy(1) + 4) + '" text-anchor="end" font-size="10" class="t-muted">1</text>');
    g.push('<text x="' + (L - 4) + '" y="' + (sy(0) + 4) + '" text-anchor="end" font-size="10" class="t-muted">0</text>');
    g.push('<text x="' + L + '" y="' + (H - 6) + '" font-size="10" class="t-muted">' + P.lo + "</text>");
    g.push('<text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end" font-size="10" class="t-muted">' + P.hi + "</text>");
    if (P.crisp) {
      g.push('<polyline points="' + sx(P.lo) + "," + sy(0) + " " + sx(P.crisp) + "," + sy(0) + " " + sx(P.crisp) + "," + sy(1) + " " + sx(P.hi) + "," + sy(1) + '" class="s-warn" stroke-width="1.6" stroke-dasharray="4 3"/>');
      g.push('<text x="' + (sx(P.crisp) + 4) + '" y="' + (sy(1) + 12) + '" font-size="10" class="f-warn">crisp (≥ ' + P.crisp + ")</text>");
    }
    g.push('<polyline points="' + line + '" class="s-accent" stroke-width="2.4"/>');
    g.push('<line x1="' + sx(x) + '" y1="' + sy(0) + '" x2="' + sx(x) + '" y2="' + sy(m) + '" class="s-hot" stroke-dasharray="3 2"/>');
    g.push('<line x1="' + L + '" y1="' + sy(m) + '" x2="' + sx(x) + '" y2="' + sy(m) + '" class="s-hot" stroke-dasharray="3 2"/>');
    g.push('<circle cx="' + sx(x) + '" cy="' + sy(m) + '" r="5" class="f-hot"/>');
    g.push('<text x="' + sx(x) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11" font-weight="700" class="f-hot">' + x + "</text>");
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" style="max-width:100%;height:auto" role="img" aria-label="membership function plot">' + g.join("") + "</svg>";
  }
  function paint() {
    el.innerHTML = '<div class="lab-title">🎚️ Try it: slide the input and watch μ(x) — and the formula branch — change</div>' +
      '<div class="lab-row">' + presets.map(function (p, k) { return '<button class="btn small' + (k === pi ? " on" : "") + '" data-p="' + k + '" style="min-height:34px;white-space:normal;text-align:left">' + u.esc(p.name) + "</button>"; }).join("") + "</div>" +
      '<div data-k="plot"></div>' +
      '<div class="lab-row"><input type="range" min="' + P.lo + '" max="' + P.hi + '" step="1" value="' + x + '" data-k="x" style="flex:1;min-width:160px" aria-label="input x"></div>' +
      '<div class="lab-row"><button class="btn small" data-d="-5" style="min-height:36px">−5</button><button class="btn small" data-d="-1" style="min-height:36px">−1</button>' +
      '<b data-k="xl"></b>' +
      '<button class="btn small" data-d="1" style="min-height:36px">+1</button><button class="btn small" data-d="5" style="min-height:36px">+5</button>' +
      '<button class="btn small" data-a="reset" style="min-height:36px">Reset</button></div>' +
      '<div class="lab-out" data-k="out"></div>';
    Array.prototype.forEach.call(el.querySelectorAll("[data-p]"), function (b) { b.onclick = function () { load(+b.getAttribute("data-p")); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-d]"), function (b) {
      b.onclick = function () { x = Math.max(P.lo, Math.min(P.hi, x + (+b.getAttribute("data-d")))); update(); };
    });
    el.querySelector('[data-k="x"]').oninput = function (ev) { x = +ev.target.value; update(); };
    el.querySelector('[data-a="reset"]').onclick = function () { load(pi); };
    update();
  }
  function update() {
    var m = P.mu(x), mr = u.round(m, 3);
    el.querySelector('[data-k="plot"]').innerHTML = plot();
    el.querySelector('[data-k="x"]').value = x;
    el.querySelector('[data-k="xl"]').textContent = "x = " + x + P.unit;
    el.querySelector('[data-k="out"]').innerHTML = "<div><b>Branch:</b> " + u.esc(P.br(x)) + "</div>" +
      '<div class="ok-msg">μ(' + x + ") = " + mr + "</div>" +
      (P.crisp ? "<div>Crisp set (Tall ⇔ x ≥ " + P.crisp + "): " + (x >= P.crisp ? 1 : 0) + " — notice the sudden jump at " + P.crisp + " while the fuzzy curve changes gradually.</div>" : "") +
      "<div>Complement (NOT): 1 − μ = " + u.round(1 - m, 3) + "</div>" +
      '<div class="muted" style="font-size:.85rem">Check: μ always stays inside [0, 1]. A negative value or a value above 1 means the wrong branch was used.</div>';
  }
  load(0);
};

// ---- 11.3: change rule firing strengths and watch the weighted-average output move ----
labs.defuzzExplorer = function (el, u) {
  var names = ["Low", "Medium", "High"], v = [20, 50, 90], w;
  function reset() { w = [0, 0.7, 0.2]; paint(); }
  function paint() {
    var num = w[0] * v[0] + w[1] * v[1] + w[2] * v[2], den = u.round(w[0] + w[1] + w[2], 2);
    var P = den > 0 ? num / den : null;
    var W = 320, H = 80, L = 14, R = 14, sx = function (p) { return L + p / 100 * (W - L - R); }, g = [];
    g.push('<line x1="' + L + '" y1="50" x2="' + (W - R) + '" y2="50" class="s-line" stroke-width="2"/>');
    [0, 50, 100].forEach(function (t) { g.push('<text x="' + sx(t) + '" y="74" text-anchor="middle" font-size="10" class="t-muted">' + t + "%</text>"); });
    v.forEach(function (val, k) {
      var r = 3 + w[k] * 12;
      g.push('<circle cx="' + sx(val) + '" cy="50" r="' + r.toFixed(1) + '" class="f-accent2" opacity="' + (w[k] > 0 ? 0.85 : 0.25) + '"/>');
      g.push('<text x="' + sx(val) + '" y="26" text-anchor="middle" font-size="10">' + names[k] + " " + w[k] + "</text>");
    });
    if (P !== null) {
      g.push('<line x1="' + sx(P) + '" y1="34" x2="' + sx(P) + '" y2="62" class="s-hot" stroke-width="3"/>');
      g.push('<text x="' + sx(P) + '" y="12" text-anchor="middle" font-size="11" font-weight="700" class="f-hot">P = ' + u.round(P, 1) + "%</text>");
    }
    var active = w.filter(function (x) { return x > 0; });
    var note = "";
    if (P === null) note = "All weights are 0 → denominator 0 → P is undefined: the rule base does not cover this input.";
    else if (active.length === 1) note = "Only one rule is active, so its weight cancels out: P equals that rule's representative value.";
    else if (active.length > 1 && active.every(function (x) { return x === active[0]; })) note = "Equal non-zero weights → P is just the simple average of the active values.";
    else note = "P is pulled toward the value with the larger weight — it always lies between the smallest and largest active value.";
    var rows = names.map(function (n, k) {
      return '<div class="lab-row" style="gap:.4rem"><b style="min-width:4.6em">' + n + " " + v[k] + "%</b>" +
        '<button class="btn small" data-k="' + k + '" data-d="-0.1" style="min-height:36px">−0.1</button>' +
        '<span style="min-width:4.2em;text-align:center">w' + ["₁", "₂", "₃"][k] + " = " + w[k] + "</span>" +
        '<button class="btn small" data-k="' + k + '" data-d="0.1" style="min-height:36px">+0.1</button></div>';
    }).join("");
    el.innerHTML = '<div class="lab-title">🎚️ Try it: change the rule firing strengths and watch the crisp output move</div>' +
      "<div>Representative cooling powers are fixed (Low 20%, Medium 50%, High 90%, slide p. 37). Start: the 28 °C case.</div>" +
      '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" style="max-width:100%;height:auto" role="img" aria-label="weighted average balance">' + g.join("") + "</svg>" +
      rows +
      '<div class="lab-row"><button class="btn small" data-a="reset" style="min-height:34px">Reset to slide values</button></div>' +
      '<div class="lab-out">' +
      (P === null ? '<div class="bad-msg">P = 0 / 0 → undefined</div>'
        : '<div class="math-line">$$P = \\frac{' + w[0] + " \\times 20 + " + w[1] + " \\times 50 + " + w[2] + " \\times 90}{" + w[0] + " + " + w[1] + " + " + w[2] + "} = \\frac{" + u.round(num, 2) + "}{" + den + "} = " + u.round(P, 1) + "\\%$$</div>" +
          '<div class="bad-msg" style="font-weight:500">Trap: dividing by the number of rules (3) would give ' + u.round(num / 3, 1) + "% — wrong unless the weights sum to 3.</div>") +
      "<p>" + note + "</p></div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-d]"), function (b) {
      b.onclick = function () { var k = +b.getAttribute("data-k"); w[k] = u.round(Math.max(0, Math.min(1, w[k] + (+b.getAttribute("data-d")))), 1); paint(); };
    });
    el.querySelector('[data-a="reset"]').onclick = reset;
    u.tex(el);
  }
  reset();
};

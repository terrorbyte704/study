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

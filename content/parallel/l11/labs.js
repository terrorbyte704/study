// Lecture 11 labs: Amdahl's law (speedup / efficiency / limit / required fraction) and work-span bounds
labs.amdahl = function (el, u) {
  var mode = "speedup";
  var P = {};
  var MODES = { speedup: "Speedup & efficiency", limit: "Infinite processors", fraction: "Required parallel fraction" };

  function f2(x) { return u.round(x, 4); }

  function build() {
    var cs = [0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 0.98, 0.99];
    var ps = [2, 3, 4, 5, 6, 8, 10, 12, 16, 32, 64, 100, 1000];
    if (mode === "speedup") {
      P.c = cs[u.rand(0, cs.length - 1, 1)]; P.p = ps[u.rand(0, ps.length - 1, 1)];
      P.den = (1 - P.c) + P.c / P.p; P.S = 1 / P.den; P.E = P.S / P.p;
      P.ans = [{ k: "S", label: "Speedup $S_p$", v: P.S, tol: 0.02 }, { k: "E", label: "Efficiency $E$ (0–1)", v: P.E, tol: 0.01 }];
    } else if (mode === "limit") {
      P.c = cs[u.rand(0, cs.length - 1, 1)]; P.T1 = u.rand(10, 100, 10);
      P.S = 1 / (1 - P.c); P.Tmin = (1 - P.c) * P.T1;
      P.ans = [{ k: "S", label: "Max speedup", v: P.S, tol: 0.02 }, { k: "T", label: "Minimum time (hours)", v: P.Tmin, tol: 0.01 }];
    } else {
      P.p = [8, 10, 16, 20, 32, 50, 64, 100][u.rand(0, 7, 1)];
      P.S = u.rand(2, Math.min(P.p - 1, 80), 1);
      P.c = (1 - 1 / P.S) / (1 - 1 / P.p);
      P.ans = [{ k: "c", label: "Parallel fraction $c$ (%)", v: P.c * 100, tol: 0.05 }, { k: "s", label: "Sequential part (%)", v: (1 - P.c) * 100, tol: 0.05 }];
    }
  }

  function stem() {
    if (mode === "speedup") return "<b>" + Math.round(P.c * 100) + "%</b> of a program's execution can run in parallel; the rest is serial. Find the speedup on <b>" + P.p + "</b> cores and the efficiency (2 decimals).";
    if (mode === "limit") return "A program takes <b>" + P.T1 + " hours</b> on one thread and <b>" + Math.round(P.c * 100) + "%</b> of it can be parallelised. With unlimited processors, what is the maximum speedup and the minimum execution time?";
    return "You want a <b>" + P.S + "×</b> speedup with <b>" + P.p + "</b> processors. What fraction must be parallel, and what fraction can stay sequential (in %)?";
  }

  function steps() {
    if (mode === "speedup") return '<ol class="steps"><li><b>Given:</b> $c = ' + P.c + '$, $1-c = ' + f2(1 - P.c) + '$, $p = ' + P.p + '$.</li>' +
      '<li><b>Formula:</b> $S_p = \\dfrac{1}{(1-c) + c/p}$, $E = S_p / p$.</li>' +
      '<li><b>Substitute:</b> $c/p = ' + P.c + '/' + P.p + ' = ' + f2(P.c / P.p) + '$; denominator $= ' + f2(1 - P.c) + ' + ' + f2(P.c / P.p) + ' = ' + f2(P.den) + '$.</li>' +
      '<li><b>Compute:</b> $S_p = 1/' + f2(P.den) + ' = ' + u.round(P.S, 2) + '$; $E = ' + u.round(P.S, 2) + '/' + P.p + ' = ' + u.round(P.E, 3) + '$.</li></ol>' +
      '<div class="verdict">Speedup ≈ ' + u.round(P.S, 2) + '×, efficiency ≈ ' + u.round(P.E * 100, 1) + '% (limit for p → ∞: ' + u.round(1 / (1 - P.c), 2) + '×)</div>';
    if (mode === "limit") return '<ol class="steps"><li><b>Given:</b> $c = ' + P.c + '$, serial $1-c = ' + f2(1 - P.c) + '$, $T_1 = ' + P.T1 + '$ h.</li>' +
      '<li><b>Formula:</b> $p \\to \\infty$: $S = \\dfrac{1}{1-c}$; the serial part never shrinks, so $T_{min} = (1-c)\\,T_1$.</li>' +
      '<li><b>Compute:</b> $S = 1/' + f2(1 - P.c) + ' = ' + u.round(P.S, 2) + '$; $T_{min} = ' + f2(1 - P.c) + ' \\times ' + P.T1 + ' = ' + u.round(P.Tmin, 2) + '$ h.</li></ol>' +
      '<div class="verdict">Max speedup ' + u.round(P.S, 2) + '×, minimum time ' + u.round(P.Tmin, 2) + ' h (check: ' + P.T1 + ' / ' + u.round(P.Tmin, 2) + ' = ' + u.round(P.S, 2) + ')</div>';
    return '<ol class="steps"><li><b>Given:</b> $S = ' + P.S + '$, $p = ' + P.p + '$.</li>' +
      '<li><b>Set up:</b> $\\dfrac{1}{S} = (1-c) + \\dfrac{c}{p}$ ⇒ $c = \\dfrac{1 - 1/S}{1 - 1/p}$.</li>' +
      '<li><b>Substitute:</b> $1 - 1/' + P.S + ' = ' + f2(1 - 1 / P.S) + '$; $1 - 1/' + P.p + ' = ' + f2(1 - 1 / P.p) + '$.</li>' +
      '<li><b>Compute:</b> $c = ' + f2(1 - 1 / P.S) + '/' + f2(1 - 1 / P.p) + ' = ' + f2(P.c) + '$.</li></ol>' +
      '<div class="verdict">Parallel ≈ ' + u.round(P.c * 100, 2) + '%, sequential ≈ ' + u.round((1 - P.c) * 100, 2) + '%</div>';
  }

  function paint(msg, show) {
    var saved = {};
    el.querySelectorAll("input[data-k]").forEach(function (i) { saved[i.getAttribute("data-k")] = i.value; });
    var mb = Object.keys(MODES).map(function (m) { return '<button class="btn small' + (m === mode ? " primary" : "") + '" data-m="' + m + '">' + MODES[m] + '</button>'; }).join(" ");
    el.innerHTML = '<div class="lab-title">🧮 Practice: Amdahl\'s law</div><div class="lab-row">' + mb + '</div><p>' + stem() + '</p>' +
      P.ans.map(function (a) { return '<div class="lab-row">' + a.label + ': <input type="number" step="any" data-k="' + a.k + '" style="width:8em"></div>'; }).join("") +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button> <button class="btn small" data-a="steps">Show steps</button> <button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    el.querySelectorAll("input[data-k]").forEach(function (i) { var k = i.getAttribute("data-k"); if (saved[k] !== undefined) i.value = saved[k]; });
    el.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { mode = b.getAttribute("data-m"); build(); clear(); paint("", false); }; });
    el.querySelector('[data-a="new"]').onclick = function () { build(); clear(); paint("", false); };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="check"]').onclick = check;
    u.tex(el);
  }

  function clear() { el.querySelectorAll("input[data-k]").forEach(function (i) { i.value = ""; }); }

  function check() {
    var res = P.ans.map(function (a) {
      var v = el.querySelector('[data-k="' + a.k + '"]').value.trim();
      var ok = v !== "" && Math.abs(parseFloat(v) - a.v) <= a.tol + 1e-9;
      return (ok ? "✅ " : "❌ ") + a.label.replace(/\$[^$]*\$/g, "").replace(/\s+/g, " ").trim();
    });
    var all = res.every(function (r) { return r.indexOf("✅") === 0; });
    paint('<div class="' + (all ? "ok-msg" : "bad-msg") + '">' + res.join(" · ") + (all ? "" : " — round to 2 decimals or press Show steps.") + '</div>', false);
  }

  build();
  paint("", false);
};

labs.workSpan = function (el, u) {
  var P = {};
  function build() {
    P.span = u.rand(20, 150, 10);
    P.work = P.span * u.rand(2, 10, 1) + u.rand(0, 3, 1) * 10;
    P.p = u.rand(2, 16, 1);
    P.wl = P.work / P.p; P.T = Math.max(P.wl, P.span); P.par = P.work / P.span; P.S = P.work / P.T;
  }
  function steps() {
    return '<ol class="steps"><li><b>Given:</b> work $T(n,1) = ' + P.work + '$ ms, span $T(n,\\infty) = ' + P.span + '$ ms, $p = ' + P.p + '$.</li>' +
      '<li><b>Work law:</b> $T(n,p) \\ge ' + P.work + '/' + P.p + ' = ' + u.round(P.wl, 2) + '$ ms.</li>' +
      '<li><b>Span law:</b> $T(n,p) \\ge ' + P.span + '$ ms.</li>' +
      '<li><b>Combined:</b> $T(n,' + P.p + ') = \\max(' + u.round(P.wl, 2) + ',\\ ' + P.span + ') = ' + u.round(P.T, 2) + '$ ms (' + (P.wl >= P.span ? "work law dominates" : "span law dominates") + ').</li>' +
      '<li><b>Parallelism:</b> $' + P.work + '/' + P.span + ' = ' + u.round(P.par, 2) + '$ (upper-bound speedup).</li>' +
      '<li><b>Best speedup on ' + P.p + ' processors:</b> $' + P.work + '/' + u.round(P.T, 2) + ' = ' + u.round(P.S, 2) + '$.</li></ol>' +
      '<div class="verdict">' + (P.p >= P.par ? "p ≥ parallelism: extra processors no longer help (diminishing returns)." : "p &lt; parallelism: more processors can still reduce the time.") + '</div>';
  }
  var K = [["T", "Minimum runtime $T(n,p)$ (ms)", function () { return P.T; }, 0.05], ["par", "Parallelism (work/span)", function () { return P.par; }, 0.02], ["S", "Best speedup on p processors", function () { return P.S; }, 0.02]];
  function paint(msg, show) {
    var saved = {};
    el.querySelectorAll("input[data-k]").forEach(function (i) { saved[i.getAttribute("data-k")] = i.value; });
    el.innerHTML = '<div class="lab-title">🧮 Practice: work law, span law &amp; parallelism</div>' +
      '<p>A parallel program has a work of <b>' + P.work + ' ms</b> and a span of <b>' + P.span + ' ms</b> and runs on <b>' + P.p + '</b> processors.</p>' +
      K.map(function (k) { return '<div class="lab-row">' + k[1] + ': <input type="number" step="any" data-k="' + k[0] + '" style="width:8em"></div>'; }).join("") +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button> <button class="btn small" data-a="steps">Show steps</button> <button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    el.querySelectorAll("input[data-k]").forEach(function (i) { var k = i.getAttribute("data-k"); if (saved[k] !== undefined) i.value = saved[k]; });
    el.querySelector('[data-a="new"]').onclick = function () { build(); el.querySelectorAll("input[data-k]").forEach(function (i) { i.value = ""; }); paint("", false); };
    el.querySelector('[data-a="steps"]').onclick = function () { paint("", true); };
    el.querySelector('[data-a="check"]').onclick = function () {
      var res = K.map(function (k) {
        var v = el.querySelector('[data-k="' + k[0] + '"]').value.trim();
        var ok = v !== "" && Math.abs(parseFloat(v) - k[2]()) <= k[3] + 1e-9;
        return (ok ? "✅ " : "❌ ") + k[1].replace(/\$[^$]*\$/g, "").replace(/\s+/g, " ").trim();
      });
      var all = res.every(function (r) { return r.indexOf("✅") === 0; });
      paint('<div class="' + (all ? "ok-msg" : "bad-msg") + '">' + res.join(" · ") + '</div>', false);
    };
    u.tex(el);
  }
  build();
  paint("", false);
};

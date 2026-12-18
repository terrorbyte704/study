// Chapter 6 labs. Each mounts into <div class="lab" data-lab="name">.
// Shared helpers (local to this file's wrapper function).
function c6H(counts) { // entropy (base 2) of a list of class counts
  var n = counts.reduce(function (a, b) { return a + b; }, 0), h = 0;
  counts.forEach(function (c) { if (c > 0) h -= (c / n) * Math.log2(c / n); });
  return n ? h : 0;
}
function c6Hterm(counts, u) { // "-a/n log2(a/n) - ..." as TeX
  var n = counts.reduce(function (a, b) { return a + b; }, 0);
  var parts = counts.filter(function (c) { return c > 0; }).map(function (c) { return "\\tfrac{" + c + "}{" + n + "}\\log_2\\tfrac{" + c + "}{" + n + "}"; });
  if (parts.length === 1) return "0 \\text{ (pure)}";
  return "-" + parts.join(" - ") + " = " + u.round(c6H(counts), 4);
}
// Generic lab shell: cfg = {title, gen(), given(p), fields:[{k,label,tol,type}], ans(p), steps(p), hint}
function c6Lab(el, u, cfg) {
  var p;
  function fresh() { p = cfg.gen(); paint(false, ""); }
  function vals() { var o = {}; cfg.fields.forEach(function (f) { var i = el.querySelector('[data-k="' + f.k + '"]'); o[f.k] = i ? i.value : ""; }); return o; }
  function paint(showSteps, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: ' + cfg.title + '</div>' + cfg.given(p) +
      '<div class="lab-row">' + cfg.fields.map(function (f) {
        return '<label>' + f.label + ' <input type="' + (f.type || "number") + '" step="any" data-k="' + f.k + '"' + (f.type === "text" ? ' style="width:7em"' : '') + '></label>';
      }).join(" ") + '</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (showSteps ? cfg.steps(p) : "") + '</div>';
    if (keep) Object.keys(keep).forEach(function (k) { var i = el.querySelector('[data-k="' + k + '"]'); if (i) i.value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = function () { fresh(); u.tex(el); };
  }
  function check() {
    var v = vals(), a = cfg.ans(p);
    var res = cfg.fields.map(function (f) {
      var g = (v[f.k] || "").trim(), ok;
      if (f.type === "text") ok = g.toLowerCase() === String(a[f.k]).toLowerCase();
      else ok = g !== "" && Math.abs(parseFloat(g) - a[f.k]) <= (f.tol || 0.006);
      return [f.label.replace(/<[^>]+>/g, "").replace(/\$[^$]*\$/g, "").trim() || f.k, ok];
    });
    var all = res.every(function (r) { return r[1]; });
    paint(false, all ? '<div class="ok-msg">✅ All correct!</div>' :
      '<div class="bad-msg">' + res.map(function (r) { return (r[1] ? "✅ " : "❌ ") + r[0]; }).join(" · ") + '</div>' + (cfg.hint ? '<div class="muted">' + cfg.hint + '</div>' : ''), v);
    u.tex(el);
  }
  fresh();
}

labs.infogain = function (el, u) {
  c6Lab(el, u, {
    title: "entropy, conditional entropy and information gain",
    hint: "Use log base 2: log₂x = ln x ÷ ln 2. Weights are branch size ÷ parent size. Answers to 3 decimals.",
    gen: function () {
      var v = Math.random() < 0.5 ? 2 : 3, br = [], i;
      for (i = 0; i < v; i++) br.push({ name: ["A", "B", "C"][i], y: u.rand(0, 5), n: u.rand(0, 5) });
      br.forEach(function (b) { if (b.y + b.n === 0) b.y = 2; });
      var Y = br.reduce(function (s, b) { return s + b.y; }, 0), N = br.reduce(function (s, b) { return s + b.n; }, 0);
      if (Y === 0) br[0].y += 2; if (N === 0) br[v - 1].n += 2;
      Y = br.reduce(function (s, b) { return s + b.y; }, 0); N = br.reduce(function (s, b) { return s + b.n; }, 0);
      var tot = Y + N, hd = c6H([Y, N]), cond = 0;
      br.forEach(function (b) { b.h = c6H([b.y, b.n]); cond += (b.y + b.n) / tot * b.h; });
      return { br: br, Y: Y, N: N, tot: tot, hd: hd, cond: cond, gain: hd - cond };
    },
    given: function (p) {
      return '<p>An attribute splits a node into ' + p.br.length + ' branches:</p><table class="data"><thead><tr><th>Branch</th><th>Yes</th><th>No</th></tr></thead><tbody>' +
        p.br.map(function (b) { return '<tr><td>' + b.name + '</td><td>' + b.y + '</td><td>' + b.n + '</td></tr>'; }).join("") +
        '<tr><td><b>Parent</b></td><td>' + p.Y + '</td><td>' + p.N + '</td></tr></tbody></table>';
    },
    fields: [{ k: "hd", label: "$H(D)$", tol: 0.006 }, { k: "cond", label: "$H(D|A)$", tol: 0.006 }, { k: "gain", label: "Gain(A)", tol: 0.006 }],
    ans: function (p) { return { hd: p.hd, cond: p.cond, gain: p.gain }; },
    steps: function (p) {
      return '<ol class="steps"><li><b>Before:</b> $H(D) = ' + c6Hterm([p.Y, p.N], u) + '$</li>' +
        p.br.map(function (b) { return '<li>Branch ' + b.name + ' (' + b.y + ' Yes, ' + b.n + ' No): $H = ' + c6Hterm([b.y, b.n], u) + '$</li>'; }).join("") +
        '<li><b>Weighted:</b> $H(D|A) = ' + p.br.map(function (b) { return '\\tfrac{' + (b.y + b.n) + '}{' + p.tot + '}(' + u.round(b.h, 4) + ')'; }).join(" + ") + ' = ' + u.round(p.cond, 4) + '$</li>' +
        '<li><b>Gain:</b> $' + u.round(p.hd, 4) + ' - ' + u.round(p.cond, 4) + ' = ' + u.round(p.gain, 4) + '$</li></ol>';
    }
  });
};

labs.gainratio = function (el, u) {
  c6Lab(el, u, {
    title: "SplitInfo and gain ratio",
    hint: "SplitInfo uses only the branch sizes |Dⱼ|/|D|, not the class counts. Answers to 3 decimals.",
    gen: function () {
      var v = u.rand(2, 4), sizes = [], i;
      for (i = 0; i < v; i++) sizes.push(u.rand(1, 8));
      var tot = sizes.reduce(function (a, b) { return a + b; }, 0);
      var gain = u.rand(0.05, 0.6, 0.01), si = c6H(sizes);
      return { sizes: sizes, tot: tot, gain: gain, si: si, gr: gain / si };
    },
    given: function (p) {
      return '<p>An attribute splits ' + p.tot + ' tuples into branches of sizes <b>' + p.sizes.join(", ") + '</b>. Its information gain is <b>' + p.gain + '</b>.</p>';
    },
    fields: [{ k: "si", label: "SplitInfo", tol: 0.006 }, { k: "gr", label: "GainRatio", tol: 0.006 }],
    ans: function (p) { return { si: p.si, gr: p.gr }; },
    steps: function (p) {
      return '<ol class="steps"><li><b>Formula:</b> $\\text{SplitInfo} = -\\sum_j \\tfrac{|D_j|}{|D|}\\log_2\\tfrac{|D_j|}{|D|}$</li>' +
        '<li><b>Substitute:</b> $' + c6Hterm(p.sizes, u) + '$</li>' +
        '<li><b>Gain ratio:</b> $\\dfrac{' + p.gain + '}{' + u.round(p.si, 4) + '} = ' + u.round(p.gr, 4) + '$</li></ol>';
    }
  });
};

labs.bayesrule = function (el, u) {
  c6Lab(el, u, {
    title: "Bayes' theorem (picnic style)",
    hint: "P(Rain|Cloud) = P(Cloud|Rain)·P(Rain) ÷ P(Cloud). Give decimals (e.g. 0.125), 3 d.p.",
    gen: function () {
      var days = [100, 200, 400, 500][u.rand(0, 3)];
      var rain = Math.round(days * u.rand(0.05, 0.3, 0.05));
      var rc = Math.max(1, Math.round(rain * u.rand(0.3, 0.9, 0.1)));
      var cloud = Math.min(days, rc + Math.round((days - rain) * u.rand(0.1, 0.5, 0.05)));
      return { days: days, rain: rain, rc: rc, cloud: cloud, prior: rain / days, lik: rc / rain, ev: cloud / days, post: rc / cloud };
    },
    given: function (p) {
      return '<p>Of <b>' + p.days + '</b> past days, <b>' + p.rain + '</b> were rainy and <b>' + p.cloud + '</b> started cloudy. <b>' + p.rc + '</b> of the rainy days started cloudy. This morning is cloudy.</p>';
    },
    fields: [{ k: "prior", label: "P(Rain)", tol: 0.0051 }, { k: "lik", label: "P(Cloud|Rain)", tol: 0.0051 }, { k: "ev", label: "P(Cloud)", tol: 0.0051 }, { k: "post", label: "P(Rain|Cloud)", tol: 0.0051 }],
    ans: function (p) { return { prior: p.prior, lik: p.lik, ev: p.ev, post: p.post }; },
    steps: function (p) {
      return '<ol class="steps"><li><b>Prior:</b> $P(Rain) = ' + p.rain + '/' + p.days + ' = ' + u.round(p.prior, 4) + '$</li>' +
        '<li><b>Likelihood:</b> $P(Cloud|Rain) = ' + p.rc + '/' + p.rain + ' = ' + u.round(p.lik, 4) + '$</li>' +
        '<li><b>Evidence:</b> $P(Cloud) = ' + p.cloud + '/' + p.days + ' = ' + u.round(p.ev, 4) + '$</li>' +
        '<li><b>Bayes:</b> $P(Rain|Cloud) = \\dfrac{' + u.round(p.lik, 4) + ' \\times ' + u.round(p.prior, 4) + '}{' + u.round(p.ev, 4) + '} = ' + u.round(p.post, 4) + '$</li>' +
        '<li><b>Check by counting:</b> cloudy mornings that became rainy ÷ all cloudy mornings $= ' + p.rc + '/' + p.cloud + ' = ' + u.round(p.post, 4) + '$</li></ol>';
    }
  });
};

labs.naivebayes = function (el, u) {
  c6Lab(el, u, {
    title: "naive Bayes scores for a new record",
    hint: "Score(C) = P(C) × P(x₁|C) × P(x₂|C). Likelihoods divide by the class count. Scores to 4 d.p.; class Yes or No.",
    gen: function () {
      var nY = u.rand(4, 9), nN = u.rand(3, 7);
      var o1Y = u.rand(1, nY - 1), o1N = u.rand(1, nN - 1), o2Y = u.rand(1, nY - 1), o2N = u.rand(1, nN - 1);
      var vals1 = Math.random() < 0.5 ? ["Sunny", "Rainy"] : ["Hot", "Cool"], vals2 = ["High", "Normal"];
      var t = nY + nN;
      var sY = (nY / t) * (o1Y / nY) * (o2Y / nY), sN = (nN / t) * (o1N / nN) * (o2N / nN);
      if (Math.abs(sY - sN) < 1e-9) o2N = Math.max(1, o2N - 1), sN = (nN / t) * (o1N / nN) * (o2N / nN);
      return { nY: nY, nN: nN, t: t, o1Y: o1Y, o1N: o1N, o2Y: o2Y, o2N: o2N, v1: vals1, v2: vals2, sY: sY, sN: sN, cls: sY > sN ? "Yes" : "No" };
    },
    given: function (p) {
      return '<p>Training set: <b>' + p.t + '</b> records, ' + p.nY + ' Yes and ' + p.nN + ' No. Frequency table for the new record\'s values:</p>' +
        '<table class="data"><thead><tr><th>Feature value</th><th>count with Yes</th><th>count with No</th></tr></thead><tbody>' +
        '<tr><td>' + p.v1[0] + '</td><td>' + p.o1Y + '</td><td>' + p.o1N + '</td></tr>' +
        '<tr><td>' + p.v2[0] + '</td><td>' + p.o2Y + '</td><td>' + p.o2N + '</td></tr></tbody></table>' +
        '<p>New record: <b>' + p.v1[0] + ', ' + p.v2[0] + '</b>. Compute both scores and the predicted class.</p>';
    },
    fields: [{ k: "sY", label: "Score(Yes)", tol: 0.00051 }, { k: "sN", label: "Score(No)", tol: 0.00051 }, { k: "cls", label: "Class", type: "text" }],
    ans: function (p) { return { sY: p.sY, sN: p.sN, cls: p.cls }; },
    steps: function (p) {
      var tot = p.sY + p.sN;
      return '<ol class="steps"><li><b>Priors:</b> $P(Yes) = ' + p.nY + '/' + p.t + '$, $P(No) = ' + p.nN + '/' + p.t + '$</li>' +
        '<li><b>Score(Yes)</b> $= \\tfrac{' + p.nY + '}{' + p.t + '} \\times \\tfrac{' + p.o1Y + '}{' + p.nY + '} \\times \\tfrac{' + p.o2Y + '}{' + p.nY + '} = ' + u.round(p.sY, 5) + '$</li>' +
        '<li><b>Score(No)</b> $= \\tfrac{' + p.nN + '}{' + p.t + '} \\times \\tfrac{' + p.o1N + '}{' + p.nN + '} \\times \\tfrac{' + p.o2N + '}{' + p.nN + '} = ' + u.round(p.sN, 5) + '$</li>' +
        '<li><b>Predict</b> the larger score: <b>' + p.cls + '</b></li>' +
        '<li><b>Optional normalising:</b> $P(Yes|X) = ' + u.round(p.sY, 5) + '/' + u.round(tot, 5) + ' = ' + u.round(p.sY / tot, 3) + '$, $P(No|X) = ' + u.round(p.sN / tot, 3) + '$</li></ol>';
    }
  });
};

labs.knn = function (el, u) {
  c6Lab(el, u, {
    title: "k-NN with Euclidean distance (k = 3)",
    hint: "d = √((x₁−q₁)² + (x₂−q₂)²). Distances to 2 d.p.; class = majority of the 3 nearest.",
    gen: function () {
      var q = [u.rand(2, 8), u.rand(2, 8)], pts = [], i, tries = 0;
      do {
        pts = [];
        for (i = 0; i < 6; i++) pts.push({ x: u.rand(0, 10), y: u.rand(0, 10), c: i % 2 ? "B" : "A" });
        pts.forEach(function (o) { o.d = Math.sqrt(Math.pow(o.x - q[0], 2) + Math.pow(o.y - q[1], 2)); });
        var s = pts.map(function (o) { return o.d; }).sort(function (a, b) { return a - b; });
        tries++;
        var ok = s[0] > 0 && s[2] + 0.05 < s[3] && s[0] !== s[1] && s[1] !== s[2];
      } while (!ok && tries < 200);
      var near = pts.slice().sort(function (a, b) { return a.d - b.d; }).slice(0, 3);
      var a = near.filter(function (o) { return o.c === "A"; }).length;
      return { q: q, pts: pts, near: near, cls: a >= 2 ? "A" : "B" };
    },
    given: function (p) {
      return '<p>New record $q = (' + p.q[0] + ', ' + p.q[1] + ')$. Training records:</p><table class="data"><thead><tr><th>#</th><th>$x_1$</th><th>$x_2$</th><th>Class</th></tr></thead><tbody>' +
        p.pts.map(function (o, i) { return '<tr><td>' + (i + 1) + '</td><td>' + o.x + '</td><td>' + o.y + '</td><td>' + o.c + '</td></tr>'; }).join("") + '</tbody></table>' +
        '<p>Give the distances of the <b>3 nearest</b> records (smallest first) and the predicted class.</p>';
    },
    fields: [{ k: "d1", label: "1st d", tol: 0.011 }, { k: "d2", label: "2nd d", tol: 0.011 }, { k: "d3", label: "3rd d", tol: 0.011 }, { k: "cls", label: "Class (A/B)", type: "text" }],
    ans: function (p) { return { d1: p.near[0].d, d2: p.near[1].d, d3: p.near[2].d, cls: p.cls }; },
    steps: function (p) {
      return '<ol class="steps">' + p.pts.map(function (o, i) {
        return '<li>#' + (i + 1) + ' (' + o.c + '): $\\sqrt{(' + o.x + '-' + p.q[0] + ')^2 + (' + o.y + '-' + p.q[1] + ')^2} = \\sqrt{' + (Math.pow(o.x - p.q[0], 2) + Math.pow(o.y - p.q[1], 2)) + '} = ' + u.round(o.d, 2) + '$</li>';
      }).join("") + '<li><b>3 nearest:</b> ' + p.near.map(function (o) { return o.c + ' (' + u.round(o.d, 2) + ')'; }).join(", ") + ' → majority = <b>' + p.cls + '</b></li></ol>';
    }
  });
};

labs.lsqloss = function (el, u) {
  c6Lab(el, u, {
    title: "least-squares loss of a line",
    hint: "Prediction ŷᵢ = b + w·xᵢ; residual = yᵢ − ŷᵢ; L = sum of squared residuals.",
    gen: function () {
      var b = u.rand(10, 50, 5), w = u.rand(2, 8), xs = [1, 2, 3, 4, 5, 6, 7, 8], pts = [];
      xs = u.shuffle(xs).slice(0, 4).sort(function (a, c) { return a - c; });
      xs.forEach(function (x) { pts.push({ x: x, y: b + w * x + u.rand(-4, 4) }); });
      var L = pts.reduce(function (s, o) { return s + Math.pow(o.y - (b + w * o.x), 2); }, 0);
      return { b: b, w: w, pts: pts, L: L, x0: u.rand(2, 10) };
    },
    given: function (p) {
      return '<p>Line: $\\hat{y} = ' + p.b + ' + ' + p.w + 'x$. Data (x, y): <b>' + p.pts.map(function (o) { return '(' + o.x + ', ' + o.y + ')'; }).join(", ") + '</b></p>' +
        '<p>Find the loss $L(w,b)$ and the prediction for $x = ' + p.x0 + '$.</p>';
    },
    fields: [{ k: "L", label: "$L(w,b)$", tol: 0.01 }, { k: "yhat", label: "$\\hat{y}$ at new x", tol: 0.01 }],
    ans: function (p) { return { L: p.L, yhat: p.b + p.w * p.x0 }; },
    steps: function (p) {
      return '<ol class="steps">' + p.pts.map(function (o) {
        var yh = p.b + p.w * o.x, r = o.y - yh;
        return '<li>$x = ' + o.x + '$: $\\hat{y} = ' + p.b + ' + ' + p.w + '(' + o.x + ') = ' + yh + '$, residual $= ' + o.y + ' - ' + yh + ' = ' + r + '$, squared $= ' + r * r + '$</li>';
      }).join("") + '<li><b>Sum:</b> $L = ' + p.L + '$</li><li><b>Prediction:</b> $\\hat{y} = ' + p.b + ' + ' + p.w + ' \\times ' + p.x0 + ' = ' + (p.b + p.w * p.x0) + '$</li></ol>';
    }
  });
};

labs.logistic = function (el, u) {
  c6Lab(el, u, {
    title: "logistic regression: linear score & threshold check",
    hint: "Stage 1: z = b + w·x. Stage 2: apply threshold 0.5 to the given sigmoid probability (≥ 0.5 → Pass, < 0.5 → Fail).",
    gen: function () {
      var b = u.rand(-6, -1), w = u.rand(0.5, 1.5, 0.25), x = u.rand(0, 10);
      var z = b + w * x, pr = u.round(1 / (1 + Math.exp(-z)), 3);
      return { b: b, w: w, x: x, z: z, pr: pr, cls: pr >= 0.5 ? "Pass" : "Fail" };
    },
    given: function (p) {
      return '<p>Trained model: $b = ' + p.b + '$, $w = ' + p.w + '$ (study hours). A student studies <b>' + p.x + ' hours</b>. The S-shaped sigmoid maps this linear score to probability <b>$P = ' + p.pr + '$</b> (decision threshold $= 0.5$).</p>';
    },
    fields: [{ k: "z", label: "linear score $z$", tol: 0.006 }, { k: "cls", label: "Pass/Fail", type: "text" }],
    ans: function (p) { return { z: p.z, cls: p.cls }; },
    steps: function (p) {
      return '<ol class="steps"><li><b>Stage 1 (linear score):</b> $z = ' + p.b + ' + ' + p.w + ' \\times ' + p.x + ' = ' + u.round(p.z, 3) + '$</li>' +
        '<li><b>Stage 2 (sigmoid curve):</b> Maps $z = ' + u.round(p.z, 3) + '$ into probability $P = ' + p.pr + ' \\in [0, 1]$ (note: $z \\ge 0 \\iff P \\ge 0.5$).</li>' +
        '<li><b>Threshold (0.5):</b> ' + p.pr + (p.pr >= 0.5 ? ' ≥ 0.5 → <b>Pass</b>' : ' &lt; 0.5 → <b>Fail</b>') + '</li></ol>';
    }
  });
};

labs.metrics = function (el, u) {
  c6Lab(el, u, {
    title: "confusion-matrix metrics",
    hint: "Rows = actual, columns = predicted. Sensitivity = recall = TP/P, specificity = TN/N, precision = TP/(TP+FP). Give decimals (0.3913), 3 d.p.",
    gen: function () {
      var P = u.rand(50, 400, 10), N = u.rand(300, 2000, 50);
      var TP = u.rand(Math.round(P * 0.3), P - 5), FP = u.rand(5, Math.round(N * 0.25));
      var FN = P - TP, TN = N - FP, All = P + N, prec = TP / (TP + FP), rec = TP / P;
      return { TP: TP, FN: FN, FP: FP, TN: TN, P: P, N: N, All: All, acc: (TP + TN) / All, err: (FP + FN) / All, sens: rec, spec: TN / N, prec: prec, rec: rec, f1: 2 * prec * rec / (prec + rec) };
    },
    given: function (p) {
      return '<table class="data"><thead><tr><th>Actual \\ Predicted</th><th>yes</th><th>no</th><th>Total</th></tr></thead><tbody>' +
        '<tr><td>yes</td><td>' + p.TP + '</td><td>' + p.FN + '</td><td>' + p.P + '</td></tr>' +
        '<tr><td>no</td><td>' + p.FP + '</td><td>' + p.TN + '</td><td>' + p.N + '</td></tr>' +
        '<tr><td>Total</td><td>' + (p.TP + p.FP) + '</td><td>' + (p.FN + p.TN) + '</td><td>' + p.All + '</td></tr></tbody></table>';
    },
    fields: [{ k: "acc", label: "Accuracy" }, { k: "err", label: "Error rate" }, { k: "sens", label: "Sensitivity" }, { k: "spec", label: "Specificity" }, { k: "prec", label: "Precision" }, { k: "f1", label: "F1" }],
    ans: function (p) { return p; },
    steps: function (p) {
      var r = function (x) { return u.round(x, 4); };
      return '<ol class="steps"><li>TP = ' + p.TP + ', FN = ' + p.FN + ', FP = ' + p.FP + ', TN = ' + p.TN + ', P = ' + p.P + ', N = ' + p.N + ', All = ' + p.All + '</li>' +
        '<li><b>Accuracy</b> $= (' + p.TP + ' + ' + p.TN + ')/' + p.All + ' = ' + r(p.acc) + '$</li>' +
        '<li><b>Error rate</b> $= (' + p.FP + ' + ' + p.FN + ')/' + p.All + ' = ' + r(p.err) + '$</li>' +
        '<li><b>Sensitivity (recall)</b> $= ' + p.TP + '/' + p.P + ' = ' + r(p.sens) + '$</li>' +
        '<li><b>Specificity</b> $= ' + p.TN + '/' + p.N + ' = ' + r(p.spec) + '$</li>' +
        '<li><b>Precision</b> $= ' + p.TP + '/(' + p.TP + ' + ' + p.FP + ') = ' + r(p.prec) + '$</li>' +
        '<li><b>F1</b> $= \\dfrac{2 \\times ' + r(p.prec) + ' \\times ' + r(p.rec) + '}{' + r(p.prec) + ' + ' + r(p.rec) + '} = ' + r(p.f1) + '$</li></ol>';
    }
  });
};

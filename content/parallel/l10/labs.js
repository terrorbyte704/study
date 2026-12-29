// Lecture 10 lab: assign loop iterations to threads for schedule(static|dynamic, chunk)
labs.loopSched = function (el, u) {
  var mode = "static";
  var P = null;

  function build() {
    var N = u.rand(8, 18, 1), T = u.rand(2, 4, 1);
    var chunk = u.rand(0, 5, 1); // 0 = no chunk given (use the default)
    var cost = [];
    for (var i = 0; i < N; i++) cost.push(u.rand(1, 6, 1));
    var k = u.rand(0, N - 1, 1);
    P = { N: N, T: T, chunk: chunk, cost: cost, k: k };
  }

  function effChunk() {
    if (P.chunk > 0) return P.chunk;
    return mode === "static" ? Math.ceil(P.N / P.T) : 1;
  }

  function solve() {
    var c = effChunk(), chunks = [];
    for (var s = 0; s < P.N; s += c) {
      var e = Math.min(P.N - 1, s + c - 1), w = 0;
      for (var i = s; i <= e; i++) w += P.cost[i];
      chunks.push({ s: s, e: e, w: w });
    }
    var free = [], load = [];
    for (var t = 0; t < P.T; t++) { free.push(0); load.push(0); }
    chunks.forEach(function (ch, idx) {
      var th;
      if (mode === "static") th = idx % P.T;
      else { // dynamic: the thread that becomes free first (ties: lowest id) takes the next chunk
        th = 0;
        for (var t2 = 1; t2 < P.T; t2++) if (free[t2] < free[th]) th = t2;
      }
      ch.t = th; ch.start = free[th]; ch.end = free[th] + ch.w;
      free[th] = ch.end; load[th] += ch.w;
    });
    var owner = -1;
    chunks.forEach(function (ch) { if (P.k >= ch.s && P.k <= ch.e) owner = ch.t; });
    return { c: c, chunks: chunks, finish: Math.max.apply(null, free), owner: owner, load: load };
  }

  function stepsHtml(S) {
    var total = P.cost.reduce(function (a, b) { return a + b; }, 0);
    var h = '<ol class="steps"><li><b>Chunk size:</b> ' + (P.chunk > 0 ? "given = " + P.chunk :
      (mode === "static" ? "none given → default ⌈N/T⌉ = ⌈" + P.N + "/" + P.T + "⌉ = " + S.c : "none given → dynamic default = 1")) + '</li>';
    h += '<li><b>Rule:</b> ' + (mode === "static" ? "chunk number k goes to thread k mod " + P.T + " (round-robin, fixed before the loop)." :
      "each chunk goes to the thread that becomes free first (all start at time 0; ties → lowest thread id).") + '</li></ol>';
    h += '<table class="data"><thead><tr><th>Chunk</th><th>Iterations</th><th>Cost</th><th>Thread</th><th>Start → end</th></tr></thead><tbody>';
    S.chunks.forEach(function (ch, i) {
      h += '<tr><td>' + i + '</td><td>' + ch.s + (ch.e > ch.s ? "–" + ch.e : "") + '</td><td>' + ch.w + '</td><td>T' + ch.t + '</td><td>' + ch.start + ' → ' + ch.end + '</td></tr>';
    });
    h += '</tbody></table><p>Per-thread busy time: ' + S.load.map(function (l, t) { return "T" + t + " = " + l; }).join(", ") +
      '. Ideal (perfect balance) = ' + total + ' / ' + P.T + ' = ' + u.round(total / P.T, 2) + '.</p>';
    h += '<div class="verdict">Iteration ' + P.k + ' → thread ' + S.owner + ' · loop finishes at time ' + S.finish + '</div>';
    if (mode === "dynamic") h += '<p>Real dynamic scheduling depends on runtime timing, so the thread ids can differ between runs; this lab uses the simple "first free thread" model.</p>';
    return h;
  }

  function paint(msg, show) {
    var S = solve();
    var btn = function (m) { return '<button class="btn small' + (m === mode ? " primary" : "") + '" data-m="' + m + '">' + m + '</button>'; };
    var costRow = P.cost.map(function (c, i) { return '<td>' + c + '</td>'; }).join("");
    var idxRow = P.cost.map(function (c, i) { return '<th>' + i + '</th>'; }).join("");
    el.innerHTML = '<div class="lab-title">🧮 Practice: who runs which iteration?</div>' +
      '<p>The table gives the cost (time) of every iteration. Work out the chunks, give them to the threads, and add up the costs. For dynamic, both a tie and the start go to the lowest thread number first. The loop finishes when the last thread finishes.</p>' +
      '<div class="lab-row">Schedule: ' + btn("static") + ' ' + btn("dynamic") + '</div>' +
      '<p><code>omp_set_num_threads(' + P.T + ');</code><br><code>#pragma omp parallel for schedule(' + mode + (P.chunk > 0 ? ", " + P.chunk : "") + ')</code><br><code>for (int i = 0; i &lt; ' + P.N + '; i++) work(i);</code></p>' +
      '<div style="overflow-x:auto"><table class="data"><thead><tr><th>i</th>' + idxRow + '</tr></thead><tbody><tr><td>cost</td>' + costRow + '</tr></tbody></table></div>' +
      '<div class="lab-row">Which thread executes iteration <b>' + P.k + '</b>? T<input type="number" data-k="own" style="width:4em"></div>' +
      '<div class="lab-row">At what time does the whole loop finish? <input type="number" data-k="fin" style="width:6em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button> <button class="btn small" data-a="steps">Show steps</button> <button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? stepsHtml(S) : "") + '</div>';
    el.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { mode = b.getAttribute("data-m"); paint("", false); }; });
    el.querySelector('[data-a="new"]').onclick = function () { build(); paint("", false); };
    el.querySelector('[data-a="steps"]').onclick = function () { keep(function () { paint("", true); }); };
    el.querySelector('[data-a="check"]').onclick = function () {
      var o = el.querySelector('[data-k="own"]').value.trim(), f = el.querySelector('[data-k="fin"]').value.trim();
      var okO = o !== "" && parseInt(o, 10) === S.owner, okF = f !== "" && Math.abs(parseFloat(f) - S.finish) < 0.01;
      var m = (okO && okF) ? '<div class="ok-msg">✅ Both correct!</div>' :
        '<div class="bad-msg">' + (okO ? "✅" : "❌") + ' thread number · ' + (okF ? "✅" : "❌") + ' finish time. Try again, or press Show steps.</div>';
      keep(function () { paint(m, false); });
    };
  }

  function keep(fn) {
    var o = el.querySelector('[data-k="own"]').value, f = el.querySelector('[data-k="fin"]').value;
    fn();
    el.querySelector('[data-k="own"]').value = o; el.querySelector('[data-k="fin"]').value = f;
  }

  build();
  paint("", false);
};

// Lecture 10 interactive: visualise static / dynamic / guided on a timeline (chunk, threads, workload shape)
labs.schedViz = function (el, u) {
  var B = ' style="min-height:34px"';
  var cfg = { kind: 'static', N: 8, T: 2, chunk: 0, load: 'grow' };
  var LOADS = { flat: 'uniform (every iteration costs 2)', grow: 'growing (iteration i costs i + 1)' };
  function costs() {
    var c = [];
    for (var i = 0; i < cfg.N; i++) c.push(cfg.load === 'flat' ? 2 : i + 1);
    return c;
  }
  function plan(kind) {
    var N = cfg.N, T = cfg.T, cost = costs(), sizes = [], rule;
    if (kind === 'static') {
      var c = cfg.chunk > 0 ? cfg.chunk : Math.ceil(N / T);
      for (var s = 0; s < N; s += c) sizes.push(Math.min(c, N - s));
      rule = 'chunk ' + c + (cfg.chunk > 0 ? '' : ' = ⌈N/T⌉ (default)') + ', dealt round-robin before the loop starts';
    } else if (kind === 'dynamic') {
      var d = cfg.chunk > 0 ? cfg.chunk : 1;
      for (var s2 = 0; s2 < N; s2 += d) sizes.push(Math.min(d, N - s2));
      rule = 'chunk ' + d + (cfg.chunk > 0 ? '' : ' (default 1)') + ', next chunk to whichever thread is free first';
    } else {
      var mn = cfg.chunk > 0 ? cfg.chunk : Math.max(1, Math.floor(N / (2 * T))), rem = N;
      while (rem > 0) { var g = Math.min(rem, Math.max(mn, Math.ceil(rem / T))); sizes.push(g); rem -= g; }
      rule = 'next chunk = remaining ÷ T (rounded up), never below the minimum ' + mn + (cfg.chunk > 0 ? '' : ' ≈ N/(2T) (slide default)');
    }
    var free = [], busy = [], bars = [], start = 0;
    for (var t = 0; t < T; t++) { free.push(0); busy.push(0); }
    sizes.forEach(function (sz, k) {
      var w = 0; for (var i = start; i < start + sz; i++) w += cost[i];
      var th = 0;
      if (kind === 'static') th = k % T;
      else for (var t2 = 1; t2 < T; t2++) if (free[t2] < free[th]) th = t2;
      bars.push({ k: k, t: th, s: start, e: start + sz - 1, t0: free[th], t1: free[th] + w });
      free[th] += w; busy[th] += w; start += sz;
    });
    var fin = Math.max.apply(null, free), total = cost.reduce(function (a, b) { return a + b; }, 0);
    return { bars: bars, fin: fin, total: total, ideal: total / T, busy: busy, sizes: sizes, rule: rule, req: kind === 'static' ? 0 : sizes.length };
  }
  function gantt(P, scale) {
    var W = 340, L = 30, row = 28, H = cfg.T * row + 34, px = (W - L - 10) / scale;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="Timeline of loop chunks per thread">';
    for (var t = 0; t < cfg.T; t++) {
      var y = 6 + t * row;
      s += '<text x="4" y="' + (y + 17) + '" font-size="12">T' + t + '</text>';
      s += '<rect x="' + L + '" y="' + y + '" width="' + (P.fin * px) + '" height="' + (row - 6) + '" rx="3" class="s-muted" stroke-dasharray="3 3"/>';
    }
    P.bars.forEach(function (b) {
      var y = 6 + b.t * row, x = L + b.t0 * px, w = (b.t1 - b.t0) * px;
      s += '<rect x="' + x + '" y="' + y + '" width="' + Math.max(w - 2, 1) + '" height="' + (row - 6) + '" rx="3" class="' + (b.k % 2 ? 'f-accent2' : 'f-accent') + '" opacity=".55"/>';
      var lab = b.s + (b.e > b.s ? '–' + b.e : '');
      if (w > lab.length * 6.5 + 4) s += '<text x="' + (x + w / 2) + '" y="' + (y + 15) + '" font-size="11" text-anchor="middle">' + lab + '</text>';
    });
    var yb = 6 + cfg.T * row, xi = L + P.ideal * px, xf = L + P.fin * px;
    s += '<line x1="' + xi + '" y1="2" x2="' + xi + '" y2="' + yb + '" class="s-warn" stroke-dasharray="4 3" stroke-width="1.5"/>';
    s += '<line x1="' + xf + '" y1="2" x2="' + xf + '" y2="' + yb + '" class="s-hot" stroke-width="2"/>';
    s += '<text x="' + Math.min(xi, W - 60) + '" y="' + (yb + 13) + '" font-size="10" class="t-muted">ideal ' + u.round(P.ideal, 1) + '</text>';
    s += '<text x="' + Math.min(Math.max(xf - 30, L), W - 60) + '" y="' + (yb + 25) + '" font-size="10">finish ' + P.fin + '</text>';
    return s + '</svg>';
  }
  function btns(key, vals, labels) {
    return vals.map(function (v, i) { return '<button class="btn small' + (cfg[key] === v ? ' primary' : '') + '"' + B + ' data-k="' + key + '" data-v="' + v + '">' + (labels ? labels[i] : v) + '</button>'; }).join('');
  }
  function paint() {
    var all = { static: plan('static'), dynamic: plan('dynamic'), guided: plan('guided') };
    var P = all[cfg.kind], scale = Math.max(all.static.fin, all.dynamic.fin, all.guided.fin);
    var last = 0; P.busy.forEach(function (b, t) { if (P.bars.filter(function (x) { return x.t === t; }).length && Math.max.apply(null, P.bars.filter(function (x) { return x.t === t; }).map(function (x) { return x.t1; })) === P.fin) last = t; });
    var idle = cfg.T * P.fin - P.total;
    var best = Object.keys(all).sort(function (a, b) { return all[a].fin - all[b].fin; })[0];
    el.innerHTML = '<div class="lab-title">🧪 Simulate: static vs dynamic vs guided on a timeline</div>' +
      '<div>It starts with the example above: 8 iterations, 2 threads, work that grows. Press <b>dynamic</b> and watch the finish time drop from 26 to 20. <b>How to read it:</b> T0, T1, … are the threads and time runs from left to right. Each coloured bar is one chunk, and the numbers on it are its iterations. An empty dashed part means the thread is idle. The red line is when the loop finishes. The dashed orange line is the perfect result (all work shared equally).</div>' +
      '<div class="lab-row">Schedule: ' + btns('kind', ['static', 'dynamic', 'guided']) + '</div>' +
      '<div class="lab-row">Chunk: <button class="btn small"' + B + ' data-a="cm">−</button><b>' + (cfg.chunk > 0 ? cfg.chunk : 'default') + '</b><button class="btn small"' + B + ' data-a="cp">+</button>' +
      '</div><div class="lab-row">Threads: ' + btns('T', [2, 3, 4]) + ' Iterations: ' + btns('N', [8, 12, 16]) + '</div>' +
      '<div class="lab-row">Work: ' + btns('load', ['flat', 'grow'], [LOADS.flat, LOADS.grow]) + '</div>' +
      '<p><code>#pragma omp parallel for schedule(' + cfg.kind + (cfg.chunk > 0 ? ', ' + cfg.chunk : '') + ')</code> · ' + P.rule + '. Chunk sizes: ' + P.sizes.join(', ') + '.</p>' +
      '<figure class="fig">' + gantt(P, scale) + '</figure>' +
      '<div class="lab-out"><div style="overflow-x:auto"><table class="data"><thead><tr><th></th><th>static</th><th>dynamic</th><th>guided</th></tr></thead><tbody>' +
      '<tr><td>finishes at</td><td>' + all.static.fin + '</td><td>' + all.dynamic.fin + '</td><td>' + all.guided.fin + '</td></tr>' +
      '<tr><td>queue visits</td><td>0</td><td>' + all.dynamic.req + '</td><td>' + all.guided.req + '</td></tr></tbody></table></div>' +
      '<p><b>' + cfg.kind + ':</b> T' + last + ' finishes last at ' + P.fin + '; ideal = ' + P.total + ' ÷ ' + cfg.T + ' = ' + u.round(P.ideal, 2) + '. Total waiting time of all threads = ' + cfg.T + ' × ' + P.fin + ' − ' + P.total + ' = <b>' + idle + '</b>. ' +
      (idle === 0 ? 'Perfect balance.' : cfg.kind === 'static' ? 'Static fixed the split before the loop, so it cannot react to uneven work.' : 'Free threads take more work while the loop runs, at the cost of ' + P.req + ' requests to the work queue.') +
      ' Fastest here: <b>' + best + '</b>' + (all.static.fin === all[best].fin && best !== 'static' ? ' (tied with static, which has no runtime overhead)' : '') + '.</p>' +
      '<p class="t-muted">Static never visits the work queue, because its plan is fixed before the loop. The time for a visit is not drawn here. In a real run of dynamic or guided, the thread numbers can change from run to run.</p></div>';
    el.querySelectorAll('[data-k]').forEach(function (b) {
      b.onclick = function () { var k = b.getAttribute('data-k'), v = b.getAttribute('data-v'); cfg[k] = k === 'kind' || k === 'load' ? v : +v; paint(); };
    });
    el.querySelector('[data-a="cm"]').onclick = function () { cfg.chunk = Math.max(0, cfg.chunk - 1); paint(); };
    el.querySelector('[data-a="cp"]').onclick = function () { cfg.chunk = Math.min(cfg.N, cfg.chunk + 1); paint(); };
  }
  paint();
};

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
    el.innerHTML = '<div class="lab-title">🧮 Practice: who runs which iteration? (schedule clause tracer)</div>' +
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
        '<div class="bad-msg">' + (okO ? "✅" : "❌") + ' thread · ' + (okF ? "✅" : "❌") + ' finish time — try again or press Show steps.</div>';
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

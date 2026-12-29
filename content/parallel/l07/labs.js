// Lecture 7 lab: who runs which iteration under schedule(static, chunk)
labs.schedstatic = function (el, u) {
  var st;
  function fresh() {
    var T = u.rand(2, 4, 1), chunk = u.rand(2, 6, 1), N = u.rand(10, 24, 1);
    var owner = [], chunks = [];
    for (var s = 0, p = 0; s < N; s += chunk, p++) {
      var e = Math.min(N - 1, s + chunk - 1);
      chunks.push({ p: p, s: s, e: e, t: p % T });
      for (var k = s; k <= e; k++) owner[k] = p % T;
    }
    var i = u.rand(0, N - 1, 1), t = u.rand(0, T - 1, 1);
    var cnt = owner.filter(function (x) { return x === t; }).length;
    st = { T: T, chunk: chunk, N: N, chunks: chunks, i: i, t: t, ansThread: owner[i], ansCount: cnt };
    paint(false, '');
  }
  function steps() {
    var rows = st.chunks.map(function (c) {
      return '<tr><td>' + c.p + '</td><td>' + c.s + (c.e > c.s ? '–' + c.e : '') + '</td><td>' + (c.e - c.s + 1) + '</td><td>T' + c.t + '</td></tr>';
    }).join('');
    var piece = Math.floor(st.i / st.chunk);
    return '<ol class="steps"><li><b>Given:</b> $N = ' + st.N + '$ iterations (0 to ' + (st.N - 1) + '), $T = ' + st.T + '$ threads, chunk $= ' + st.chunk + '$.</li>' +
      '<li><b>Cut into chunks and deal them in thread order (round-robin):</b><table class="data"><thead><tr><th>chunk</th><th>iterations</th><th>size</th><th>thread</th></tr></thead><tbody>' + rows + '</tbody></table></li>' +
      '<li><b>Iteration ' + st.i + ':</b> chunk $\\lfloor ' + st.i + '/' + st.chunk + ' \\rfloor = ' + piece + '$, thread $' + piece + ' \\bmod ' + st.T + ' = \\mathbf{' + st.ansThread + '}$.</li>' +
      '<li><b>Thread ' + st.t + ':</b> add the sizes of its chunks $= \\mathbf{' + st.ansCount + '}$ iterations.</li></ol>';
  }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: schedule(static, chunk)</div>' +
      '<div><code>omp_set_num_threads(' + st.T + ');</code> then <code>#pragma omp parallel for schedule(static, ' + st.chunk + ')</code> over <code>for (i = 0; i &lt; ' + st.N + '; i++)</code>.</div>' +
      '<div class="t-muted">How to do it: cut iterations 0 to ' + (st.N - 1) + ' into chunks of ' + st.chunk + ', then deal the chunks to T0, T1, … in order, and back to T0 when every thread has one. T0 means thread 0.</div>' +
      '<div class="lab-row">(a) Which thread runs iteration <b>' + st.i + '</b>? T<input type="number" data-k="a" style="width:5em"></div>' +
      '<div class="lab-row">(b) How many iterations does thread <b>T' + st.t + '</b> run? <input type="number" data-k="b" style="width:5em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    if (keep) { el.querySelector('[data-k="a"]').value = keep[0]; el.querySelector('[data-k="b"]').value = keep[1]; }
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, '', vals()); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function vals() { return [el.querySelector('[data-k="a"]').value.trim(), el.querySelector('[data-k="b"]').value.trim()]; }
  function check() {
    var v = vals();
    var okA = v[0] !== '' && parseInt(v[0], 10) === st.ansThread;
    var okB = v[1] !== '' && parseInt(v[1], 10) === st.ansCount;
    var msg = (okA && okB) ? '<div class="ok-msg">✅ Both correct!</div>' :
      '<div class="bad-msg">❌ ' + (okA ? '' : '(a) is wrong. ') + (okB ? '' : '(b) is wrong. ') + 'Hint: chunk number = i ÷ chunk (rounded down); thread = chunk number mod T.</div>';
    paint(false, msg, v);
  }
  fresh();
};

// Lecture 7 interactive: predict how many times each line prints (parallel for vs parallel, braces vs none)
labs.ompOutput = function (el, u) {
  var st;
  var LOOPS = [
    { head: function (N) { return 'for (int i = 1; i &lt; N+1; i++)'; }, cnt: function (N) { return N; }, how: function (N) { return 'i = 1 … N → ' + N + ' iterations'; } },
    { head: function (N) { return 'for (int i = 0; i &lt; N; i++)'; }, cnt: function (N) { return N; }, how: function (N) { return 'i = 0 … N−1 → ' + N + ' iterations'; } },
    { head: function (N) { return 'for (int i = 2; i &lt; N; i++)'; }, cnt: function (N) { return N - 2; }, how: function (N) { return 'i = 2 … N−1 → ' + (N - 2) + ' iterations'; } }
  ];
  function fresh() {
    var N = u.rand(6, 16, 1), T = [2, 3, 4, 6, 8][u.rand(0, 4, 1)], lp = u.rand(0, 2, 1), br = Math.random() < 0.5;
    var it = LOOPS[lp].cnt(N);
    st = { N: N, T: T, lp: lp, br: br, ans: { c: it, d: 1, one: T, two: br ? T : 1, ord: br ? 'yes' : 'no' }, it: it };
    paint('', false, null);
  }
  function code() {
    var L = LOOPS[st.lp];
    var s = 'int N = ' + st.N + ';\n#pragma omp parallel for\n' + L.head(st.N) + '\n    printf("No more Children!\\n");\nprintf("Done \\n");\n#pragma omp parallel\n';
    s += st.br ? '{\n    printf("No more Children....1\\n");\n    printf("No more Children...2 \\n");\n}\n' :
      'printf("No more Children....1\\n");\nprintf("No more Children...2 \\n");\n';
    return s;
  }
  var F = [
    ['c', '<code>No more Children!</code>'], ['d', '<code>Done</code>'], ['one', '<code>....1</code>'], ['two', '<code>...2</code>']
  ];
  function why(k) {
    var L = LOOPS[st.lp];
    if (k === 'c') return 'Inside <code>parallel for</code> the body runs once per <b>iteration</b> (' + L.how(st.N) + '); the iterations are only split among the ' + st.T + ' threads, not repeated.';
    if (k === 'd') return 'Serial code between the regions: the master thread prints it once.';
    if (k === 'one') return '<code>#pragma omp parallel</code> (no <code>for</code>) makes <b>every</b> thread run its structured block: ' + st.T + ' threads → ' + st.T + ' lines.';
    if (k === 'two') return st.br ? 'With braces, this printf is <b>inside</b> the block, so every thread prints it too: ' + st.T + ' lines.' :
      'Without braces the region is only the <b>next statement</b> (the ....1 printf). This line is serial again: once.';
    return st.br ? 'Each thread prints its own ....1 then its own ...2, but threads interleave, so thread A\'s ...2 can come before thread B\'s ....1.' :
      'The single ...2 is printed after the region ends, and the region ends at an implicit barrier, so all ....1 lines come first.';
  }
  function vals() {
    var o = {};
    F.forEach(function (f) { o[f[0]] = el.querySelector('[data-k="' + f[0] + '"]').value.trim(); });
    o.ord = el.querySelector('[data-k="ord"]').value;
    return o;
  }
  function paint(msg, show, keep) {
    el.innerHTML = '<div class="lab-title">🔮 Practice: how many times does each line print?</div>' +
      '<div>The team has <b>' + st.T + ' threads</b>. Read the braces carefully, then type how many times each line appears in the output.</div>' +
      '<pre><code class="language-c">' + code() + '</code></pre>' +
      F.map(function (f) { return '<div class="lab-row">' + f[1] + ' printed <input type="number" data-k="' + f[0] + '" style="width:5em"> times</div>'; }).join('') +
      '<div class="lab-row">Can a <code>...2</code> line appear <b>before</b> the last <code>....1</code> line? <select data-k="ord"><option value="">choose…</option><option value="yes">yes</option><option value="no">no</option></select></div>' +
      '<div class="lab-row"><button class="btn small primary" style="min-height:34px" data-a="c">Check</button><button class="btn small" style="min-height:34px" data-a="s">Show answer</button><button class="btn small" style="min-height:34px" data-a="n">New code</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? answer() : '') + '</div>';
    if (keep) { F.forEach(function (f) { el.querySelector('[data-k="' + f[0] + '"]').value = keep[f[0]]; }); el.querySelector('[data-k="ord"]').value = keep.ord; }
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint('', true, vals()); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function answer() {
    return '<ol class="steps">' + F.map(function (f) { return '<li>' + f[1] + ' → <b>' + st.ans[f[0]] + '</b>. ' + why(f[0]) + '</li>'; }).join('') +
      '<li>Order → <b>' + st.ans.ord + '</b>. ' + why('ord') + '</li></ol>';
  }
  function check() {
    var v = vals(), items = [], all = true;
    F.forEach(function (f) {
      var ok = v[f[0]] !== '' && parseInt(v[f[0]], 10) === st.ans[f[0]];
      if (!ok) { all = false; items.push('<li>❌ ' + f[1] + ': ' + why(f[0]) + '</li>'); }
    });
    var okO = v.ord === st.ans.ord;
    if (!okO) { all = false; items.push('<li>❌ Order: ' + why('ord') + '</li>'); }
    paint(all ? '<div class="ok-msg">✅ All correct! Loop lines = iterations, region lines = threads, serial lines = 1.</div>' :
      '<div class="bad-msg">Not quite. Fix the lines below (the others are right):</div><ul>' + items.join('') + '</ul>', false, v);
  }
  fresh();
};

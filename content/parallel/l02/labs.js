// Lecture 2 labs: multi-core potential speedup, and SIMD lane utilization under divergent branches
labs.cores = function (el, u) {
  var st;
  function fresh() {
    var n = [2, 4, 8, 16][Math.floor(Math.random() * 4)];
    var r = [0.5, 0.6, 0.75, 0.8, 0.9][Math.floor(Math.random() * 5)];
    var par = Math.random() < 0.7;
    st = { n: n, r: r, par: par, ans: u.round(par ? n * r : r, 2) };
    paint(false, '');
  }
  function steps() {
    return '<ol class="steps"><li><b>Given:</b> ' + st.n + ' simple cores, each $' + st.r + '\\times$ as fast as the fancy core; the program ' + (st.par ? 'is parallel (all cores busy)' : 'expresses NO parallelism (one thread)') + '.</li>' +
      '<li><b>Busy cores:</b> ' + (st.par ? st.n : 1) + '</li>' +
      '<li><b>Speedup:</b> $' + (st.par ? st.n : 1) + ' \\times ' + st.r + ' = ' + st.ans + '$</li>' +
      '<li><b>Verdict:</b> ' + (st.ans < 1 ? 'slower than the original core.' : 'faster than the original core.') + '</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: multi-core potential speedup</div>' +
      '<div>A chip replaces one fancy core with <b>' + st.n + '</b> simpler cores, each <b>' + st.r + '×</b> as fast at a single instruction stream. The program ' + (st.par ? '<b>is written in parallel</b> and keeps every core busy' : 'is the original sequential <code>sinx</code> (<b>no parallelism</b>)') + '. What speedup does it get versus the fancy core?</div>' +
      '<div class="lab-row">Speedup <input type="number" step="any" data-k="a"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="a"]').value.trim();
    var ok = v !== '' && Math.abs(parseFloat(v) - st.ans) < 0.011;
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite: speedup = (number of BUSY cores) × (relative core speed).</div>');
    el.querySelector('[data-k="a"]').value = v;
  }
  fresh();
};

labs.simdMask = function (el, u) {
  var st;
  function fresh() {
    var m = [], t = 0;
    for (var i = 0; i < 8; i++) { var b = Math.random() < 0.5; m.push(b); if (b) t++; }
    if (t === 0) { m[0] = true; t = 1; }
    if (t === 8) { m[7] = false; t = 7; }
    var a = u.rand(1, 6, 1), b2 = u.rand(1, 6, 1);
    var useful = a * t + b2 * (8 - t), total = (a + b2) * 8;
    st = { m: m, t: t, a: a, b: b2, useful: useful, total: total, pct: u.round(100 * useful / total, 1) };
    paint(false, '');
  }
  function steps() {
    return '<ol class="steps"><li><b>Given:</b> mask ' + st.m.map(function (x) { return x ? 'T' : 'F'; }).join(' ') + ' → ' + st.t + ' true lanes, ' + (8 - st.t) + ' false lanes; if-branch $= ' + st.a + '$ instructions, else-branch $= ' + st.b + '$ instructions.</li>' +
      '<li><b>Both branches run on all 8 lanes:</b> total lane-slots $= (' + st.a + ' + ' + st.b + ') \\times 8 = ' + st.total + '$</li>' +
      '<li><b>Useful lane-slots:</b> $' + st.a + ' \\times ' + st.t + ' + ' + st.b + ' \\times ' + (8 - st.t) + ' = ' + st.useful + '$</li>' +
      '<li><b>Utilization:</b> $\\dfrac{' + st.useful + '}{' + st.total + '} = ' + st.pct + '\\%$ of peak during the branch.</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: SIMD divergence (masking)</div>' +
      '<div>An 8-wide SIMD core evaluates <code>if (x &gt; 0)</code>. Lane results: <b>' + st.m.map(function (x) { return x ? 'T' : 'F'; }).join(' ') + '</b>. The if-branch has <b>' + st.a + '</b> instructions and the else-branch <b>' + st.b + '</b>. What percentage of ALU lane-slots do useful work during the branch?</div>' +
      '<div class="lab-row">Utilization (%) <input type="number" step="any" data-k="a"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="a"]').value.trim();
    var ok = v !== '' && Math.abs(parseFloat(v) - st.pct) < 0.6;
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite: useful = if-length × true lanes + else-length × false lanes; divide by (if + else) × 8.</div>');
    el.querySelector('[data-k="a"]').value = v;
  }
  fresh();
};

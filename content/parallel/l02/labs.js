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
      '<div>A chip replaces one fancy core with <b>' + st.n + '</b> simpler cores, each <b>' + st.r + '×</b> as fast as the fancy one. The program ' + (st.par ? '<b>is written in parallel</b> and keeps every core busy' : 'is the original sequential <code>sinx</code> (<b>no parallelism</b>)') + '. What is the speedup compared with the fancy core? (Below 1 means slower.)</div>' +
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
      '<li><b>Both branches run on all 8 lanes:</b> all boxes $= (' + st.a + ' + ' + st.b + ') \\times 8 = ' + st.total + '$</li>' +
      '<li><b>Kept boxes:</b> $' + st.a + ' \\times ' + st.t + ' + ' + st.b + ' \\times ' + (8 - st.t) + ' = ' + st.useful + '$</li>' +
      '<li><b>Useful share:</b> $\\dfrac{' + st.useful + '}{' + st.total + '} = ' + st.pct + '\\%$ of peak during the branch.</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: SIMD divergence (masking)</div>' +
      '<div>An 8-wide SIMD core evaluates <code>if (x &gt; 0)</code>. Lane results: <b>' + st.m.map(function (x) { return x ? 'T' : 'F'; }).join(' ') + '</b>. (T = this lane needs the <code>if</code> branch, F = it needs the <code>else</code> branch.) The if-branch has <b>' + st.a + '</b> instruction' + (st.a === 1 ? '' : 's') + ' and the else-branch <b>' + st.b + '</b>. All 8 lanes run both branches, and results of the wrong branch are thrown away. What percentage of the work is useful?</div>' +
      '<div><b>How to count:</b> one lane running one instruction is one box, as in the figure above. Useful % = kept boxes ÷ all boxes × 100.</div>' +
      '<div class="lab-row">Useful work (%) <input type="number" step="any" data-k="a"></div>' +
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
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite: kept boxes = if-instructions × T lanes + else-instructions × F lanes. Divide by all boxes = (if + else instructions) × 8.</div>');
    el.querySelector('[data-k="a"]').value = v;
  }
  fresh();
};

// Interactive: multi-threaded core hides memory stalls by switching threads (toy timeline)
labs.mtHide = function (el, u) {
  var BTN = ' style="min-height:34px"';
  var W = 24, st;
  function sim(T, C, L, cycles) {
    var th = [], grid = [], core = [], cur = 0, busy = 0;
    for (var i = 0; i < T; i++) { th.push({ rem: C, readyAt: 0 }); grid.push([]); }
    for (var t = 0; t < cycles; t++) {
      if (th[cur].readyAt > t) {
        var pickI = -1;
        for (var s = 1; s <= T; s++) { var k = (cur + s) % T; if (th[k].readyAt <= t) { pickI = k; break; } }
        if (pickI >= 0) cur = pickI;
      }
      var run = th[cur].readyAt <= t ? cur : -1;
      for (i = 0; i < T; i++) grid[i].push(i === run ? 'run' : (th[i].readyAt > t ? 'stall' : 'ready'));
      core.push(run >= 0 ? 'busy' : 'idle');
      if (run >= 0) { busy++; th[run].rem--; if (th[run].rem === 0) { th[run].rem = C; th[run].readyAt = t + 1 + L; } }
    }
    return { grid: grid, core: core, busy: busy };
  }
  function need(C, L) { for (var T = 1; T <= 12; T++) if (sim(T, C, L, 80).busy === 80) return T; return 12; }
  function fresh() {
    var C = u.rand(2, 4, 1), L = u.rand(4, 10, 1);
    st = { C: C, L: L, T: 1, need: need(C, L), show: false, msg: '' };
    paint();
  }
  function svg() {
    var r = sim(st.T, st.C, st.L, W), cw = 13, rh = 20, ox = 64, oy = 18, h = oy + (st.T + 1) * rh + 26, out = '';
    out += '<svg viewBox="0 0 ' + (ox + W * cw + 6) + ' ' + h + '" width="' + (ox + W * cw + 6) + '" style="max-width:100%" role="img" aria-label="Timeline of threads running, stalled and ready on one core">';
    for (var t = 0; t < W; t += 4) out += '<text x="' + (ox + t * cw + 1) + '" y="12" font-size="9" class="t-muted">' + t + '</text>';
    for (var i = 0; i <= st.T; i++) {
      var y = oy + i * rh, row = i < st.T ? r.grid[i] : r.core;
      out += '<text x="2" y="' + (y + 14) + '" font-size="10.5"' + (i === st.T ? ' font-weight="700"' : '') + '>' + (i < st.T ? 'thread ' + (i + 1) : 'core') + '</text>';
      for (t = 0; t < W; t++) {
        var v = row[t], x = ox + t * cw;
        if (v === 'run' || v === 'busy') out += '<rect x="' + x + '" y="' + y + '" width="' + (cw - 1) + '" height="' + (rh - 4) + '" class="' + 'f-accent' + '"/>';
        else if (v === 'stall') out += '<rect x="' + x + '" y="' + y + '" width="' + (cw - 1) + '" height="' + (rh - 4) + '" class="f-warn" opacity=".35"/>';
        else if (v === 'idle') out += '<rect x="' + x + '" y="' + y + '" width="' + (cw - 1) + '" height="' + (rh - 4) + '" class="f-hot"/>';
        else out += '<rect x="' + x + '" y="' + y + '" width="' + (cw - 1) + '" height="' + (rh - 4) + '" fill="none" class="s-line"/>';
      }
    }
    var ly = oy + (st.T + 1) * rh + 12;
    out += '<rect x="' + ox + '" y="' + (ly - 8) + '" width="9" height="9" class="f-accent"/><text x="' + (ox + 12) + '" y="' + ly + '" font-size="9.5">running</text>';
    out += '<rect x="' + (ox + 62) + '" y="' + (ly - 8) + '" width="9" height="9" class="f-warn" opacity=".35"/><text x="' + (ox + 74) + '" y="' + ly + '" font-size="9.5">waiting for memory</text>';
    out += '<rect x="' + (ox + 168) + '" y="' + (ly - 8) + '" width="9" height="9" fill="none" class="s-line"/><text x="' + (ox + 180) + '" y="' + ly + '" font-size="9.5">ready</text>';
    out += '<rect x="' + (ox + 216) + '" y="' + (ly - 8) + '" width="9" height="9" class="f-hot"/><text x="' + (ox + 228) + '" y="' + ly + '" font-size="9.5">core idle</text>';
    return { svg: out + '</svg>', pct: u.round(100 * r.busy / W, 1), idle: W - r.busy };
  }
  function steps() {
    return '<ol class="steps"><li><b>Given:</b> each thread works for ' + st.C + ' clocks, then waits ' + st.L + ' clocks for memory.</li>' +
      '<li><b>Idea:</b> while one thread waits ' + st.L + ' clocks, the <b>other</b> threads must keep the core busy. Each of them gives ' + st.C + ' clocks of work.</li>' +
      '<li><b>Condition</b> (T = number of threads): $(T - 1) \\times ' + st.C + ' \\ge ' + st.L + '$, so $T \\ge 1 + \\dfrac{' + st.L + '}{' + st.C + '} = ' + u.round(1 + st.L / st.C, 2) + '$</li>' +
      '<li><b>Round up:</b> $T = ' + st.need + '$ threads on this one core. Set the thread count to ' + st.need + ' and check that the red squares disappear.</li></ol>';
  }
  function paint() {
    var keep = el.querySelector('[data-k="p"]') ? el.querySelector('[data-k="p"]').value : '';
    var g = svg();
    el.innerHTML = '<div class="lab-title">🧵 Simulate: hide memory stalls with more threads on one core</div>' +
      '<div>Every thread works for <b>' + st.C + '</b> clocks, then waits <b>' + st.L + '</b> clocks for memory, again and again. When one thread waits, the core switches to another thread that is ready.</div>' +
      '<div><b>How to read the picture:</b> one square is one clock. There is one row per thread. The last row, "core", shows if the core is working (green) or idle (red). Your goal: press + until the core row has no red.</div>' +
      '<div class="lab-row">Threads on this core: <button class="btn small" data-a="minus"' + BTN + '>−</button><b>' + st.T + '</b><button class="btn small" data-a="plus"' + BTN + '>+</button>' +
      '<span>Core busy <b>' + g.pct + '%</b> of the first ' + W + ' clocks (' + g.idle + ' idle)</span></div>' +
      '<div style="overflow-x:auto">' + g.svg + '</div>' +
      '<div class="lab-row">Your answer: the smallest number of threads with no red <input type="number" step="1" min="1" data-k="p"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c"' + BTN + '>Check</button><button class="btn small" data-a="s"' + BTN + '>Show steps</button><button class="btn small" data-a="n"' + BTN + '>New numbers</button></div>' +
      '<div class="lab-out">' + st.msg + (st.show ? steps() : '') + '</div>';
    el.querySelector('[data-k="p"]').value = keep;
    u.tex(el);
    el.querySelector('[data-a="minus"]').onclick = function () { if (st.T > 1) st.T--; st.msg = ''; paint(); };
    el.querySelector('[data-a="plus"]').onclick = function () { if (st.T < 6) st.T++; st.msg = ''; paint(); };
    el.querySelector('[data-a="s"]').onclick = function () { st.show = true; paint(); };
    el.querySelector('[data-a="n"]').onclick = fresh;
    el.querySelector('[data-a="c"]').onclick = function () {
      var v = parseInt(el.querySelector('[data-k="p"]').value, 10);
      st.msg = v === st.need ? '<div class="ok-msg">✅ Correct: ' + st.need + ' threads keep the core busy. With only 1 thread (one thread per core) it sits idle during every wait. That is why multi-threading needs <b>more threads than cores</b>.</div>'
        : '<div class="bad-msg">❌ Not quite. While one thread waits ' + st.L + ' cycles, how many OTHER threads, each with ' + st.C + ' clocks of work, are needed to fill that time? Try it with the − / + buttons.</div>';
      paint();
    };
  }
  fresh();
};

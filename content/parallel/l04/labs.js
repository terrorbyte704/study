// Lecture 4 labs: granularity G = Tcomp/Tcomm, and merge-sort DAG timing.
labs.granularity = function (el, u) {
  var p;
  function fresh() {
    var coarse = Math.random() < 0.5;
    var comm = u.rand(2, 12, 1);
    var comp = coarse ? comm * u.rand(2, 10, 0.5) : u.rand(1, comm - 1, 1);
    p = { comp: u.round(comp, 1), comm: comm };
    p.g = p.comp / p.comm;
    paint(false, "");
  }
  function kind() { return p.g > 1 ? "coarse" : "fine"; }
  function steps() {
    return '<ol class="steps">' +
      '<li><b>Given:</b> $T_{comp} = ' + p.comp + '$ ms, $T_{comm} = ' + p.comm + '$ ms.</li>' +
      '<li><b>Formula:</b> $G = T_{comp} / T_{comm}$</li>' +
      '<li><b>Substitute:</b> $G = ' + p.comp + ' / ' + p.comm + ' = ' + u.round(p.g, 3) + '$</li>' +
      '<li><b>Classify:</b> ' + (p.g > 1 ? 'computation dominates → <b>coarse-grained</b> (low overhead, watch for load imbalance).' : 'communication is as large as or larger than computation → <b>fine-grained</b> (high overhead).') + '</li></ol>';
  }
  function vals() { return { g: el.querySelector('[data-k="g"]').value, k: el.querySelector('[data-k="k"]').value }; }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: granularity of a task</div>' +
      '<div>Profiling shows each task computes for <b>' + p.comp + ' ms</b> and communicates/synchronizes for <b>' + p.comm + ' ms</b>.</div>' +
      '<div class="lab-row">G (2 decimals) <input type="number" step="any" data-k="g"> Type <select data-k="k"><option value="">choose…</option><option value="coarse">coarse-grained</option><option value="fine">fine-grained</option></select></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    if (keep) { el.querySelector('[data-k="g"]').value = keep.g; el.querySelector('[data-k="k"]').value = keep.k; }
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function check() {
    var v = vals();
    var okG = v.g.trim() !== "" && Math.abs(parseFloat(v.g) - p.g) <= 0.011;
    var okK = v.k === kind();
    paint(false, okG && okK ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">' + (okG ? "✅ " : "❌ ") + 'G · ' + (okK ? "✅ " : "❌ ") + 'type</div>', v);
  }
  fresh();
};

labs.dagMerge = function (el, u) {
  var p;
  function fresh() {
    var four = Math.random() < 0.5;
    p = { four: four, split: u.rand(1, 3, 1), split2: u.rand(1, 2, 1), merge: u.rand(2, 5, 1), merge2: u.rand(1, 4, 1) };
    var n = four ? 4 : 2;
    p.sorts = [];
    for (var i = 0; i < n; i++) p.sorts.push(u.rand(four ? 3 : 6, four ? 9 : 14, 1));
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var max = function (a) { return Math.max.apply(null, a); };
    if (!four) {
      p.seq = p.split + sum(p.sorts) + p.merge;
      p.par = p.split + max(p.sorts) + p.merge;
      p.seqTex = p.split + ' + ' + p.sorts.join(' + ') + ' + ' + p.merge;
      p.parTex = p.split + ' + \\max(' + p.sorts.join(', ') + ') + ' + p.merge;
    } else {
      var leftBranch = Math.max(p.sorts[0], p.sorts[1]), rightBranch = Math.max(p.sorts[2], p.sorts[3]);
      p.seq = p.split + 2 * p.split2 + sum(p.sorts) + 2 * p.merge2 + p.merge;
      p.par = p.split + p.split2 + Math.max(leftBranch, rightBranch) + p.merge2 + p.merge;
      p.seqTex = p.split + ' + 2\\times' + p.split2 + ' + (' + p.sorts.join(' + ') + ') + 2\\times' + p.merge2 + ' + ' + p.merge;
      p.parTex = p.split + ' + ' + p.split2 + ' + \\max(' + p.sorts.join(', ') + ') + ' + p.merge2 + ' + ' + p.merge;
    }
    p.s = p.seq / p.par;
    paint(false, "");
  }
  function desc() {
    if (!p.four) return '<b>2-core DAG:</b> Split = ' + p.split + ' → two Sequential sorts = ' + p.sorts.join(' and ') + ' (same level) → Merge = ' + p.merge + '.';
    return '<b>4-core DAG:</b> Split = ' + p.split + ' → two Splits = ' + p.split2 + ' each → four Sorts = ' + p.sorts.join(', ') + ' (same level) → two Merges = ' + p.merge2 + ' each → final Merge = ' + p.merge + '.';
  }
  function steps() {
    return '<ol class="steps">' +
      '<li><b>Sequential (one core does every task):</b> $' + p.seqTex + ' = ' + p.seq + '$</li>' +
      '<li><b>Parallel (enough cores):</b> same-level tasks overlap, so each level costs its slowest task: $' + p.parTex + ' = ' + p.par + '$</li>' +
      '<li><b>Speedup:</b> $' + p.seq + ' / ' + p.par + ' = ' + u.round(p.s, 3) + '$</li></ol>';
  }
  function vals() { var o = {}; ["seq", "par", "s"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: time a merge-sort DAG</div>' +
      '<div>' + desc() + '</div>' +
      '<div style="margin:.45rem 0;font-size:.92rem"><b>How to read it:</b> each arrow leads to the next level. The numbers are how long each task takes, in time units. Sequential time: add every task. Parallel time: take the slowest task of each level and add those. Speedup: sequential ÷ parallel (2 decimals).</div>' +
      '<div class="lab-row">Sequential time <input type="number" step="any" data-k="seq"> Parallel time <input type="number" step="any" data-k="par"> Speedup <input type="number" step="any" data-k="s"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    if (keep) Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function check() {
    var v = vals();
    var near = function (a, b) { return a.trim() !== "" && Math.abs(parseFloat(a) - b) <= 0.011; };
    var r = [["Sequential", near(v.seq, p.seq)], ["Parallel", near(v.par, p.par)], ["Speedup", near(v.s, p.s)]];
    var all = r.every(function (x) { return x[1]; });
    paint(false, all ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>', v);
  }
  fresh();
};

// Interactive: step through a 4x4 matrix row-first vs column-first and watch cache hits / misses (toy cache)
labs.cacheWalk = function (el, u) {
  var BTN = ' style="min-height:34px"';
  var N = 4, CAP = 2, rowFirst = false, st;
  function seq() { var a = []; for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) a.push(rowFirst ? [i, j] : [j, i]); return a; }
  function reset() { st = { k: 0, cache: [], marks: {}, hits: 0, miss: 0, last: '', pred: null }; paint(); }
  function step() {
    var s = seq(); if (st.k >= s.length) return;
    var r = s[st.k][0], c = s[st.k][1], pos = st.cache.indexOf(r), msg = 'Visit <code>matrix[' + r + '][' + c + ']</code> → ';
    if (pos >= 0) {
      st.hits++; st.marks[r + ',' + c] = 'H'; st.cache.splice(pos, 1); st.cache.push(r);
      msg += 'row ' + r + ' is already in the cache: <b>hit</b> (fast).';
    } else {
      st.miss++; st.marks[r + ',' + c] = 'M';
      var ev = st.cache.length >= CAP ? st.cache.shift() : null; st.cache.push(r);
      msg += 'row ' + r + ' is not in the cache: <b>miss</b>. Copy the whole row ' + r + ' from main memory' + (ev !== null ? ', and throw out row ' + ev + ' to make room' : '') + '.';
    }
    st.k++; st.last = msg;
  }
  function svg() {
    var s = seq(), cur = st.k > 0 ? s[st.k - 1] : null, cs = 46, ox = 40, oy = 22, out = '';
    out += '<svg viewBox="0 0 236 220" width="236" style="max-width:100%" role="img" aria-label="4 by 4 matrix showing cached rows, hits and misses">';
    for (var j = 0; j < N; j++) out += '<text x="' + (ox + j * cs + cs / 2) + '" y="15" text-anchor="middle" font-size="11" class="t-muted">col ' + j + '</text>';
    for (var i = 0; i < N; i++) {
      out += '<text x="4" y="' + (oy + i * cs + cs / 2 + 4) + '" font-size="11" class="t-muted">row ' + i + '</text>';
      for (j = 0; j < N; j++) {
        var x = ox + j * cs, y = oy + i * cs, inC = st.cache.indexOf(i) >= 0, isCur = cur && cur[0] === i && cur[1] === j;
        out += '<rect x="' + x + '" y="' + y + '" width="' + (cs - 4) + '" height="' + (cs - 4) + '" rx="5" class="' + (isCur ? 'f-warn' : (inC ? 'f-accent2' : 'f-card')) + '"' + (inC && !isCur ? ' opacity=".35"' : '') + '/>';
        out += '<rect x="' + x + '" y="' + y + '" width="' + (cs - 4) + '" height="' + (cs - 4) + '" rx="5" fill="none" class="s-line"/>';
        var m = st.marks[i + ',' + j];
        if (m) out += '<text x="' + (x + (cs - 4) / 2) + '" y="' + (y + (cs - 4) / 2 + 5) + '" text-anchor="middle" font-size="14" font-weight="700"' + (isCur ? ' style="fill:#111"' : ' class="' + (m === 'H' ? 'f-accent' : 'f-hot') + '"') + '>' + m + '</text>';
      }
    }
    return out + '</svg>';
  }
  function summary() {
    var total = N * N;
    if (st.k < total) return '';
    var good = rowFirst;
    var s = '<div class="' + (good ? 'ok-msg' : 'bad-msg') + '">' + (good ? '✅ Rows first: ' : '❌ Columns first: ') + st.miss + ' misses, ' + st.hits + ' hits out of ' + total + '.</div><p>' +
      (good ? 'Each miss copies one row, and the next 3 visits use that same row. Every row is fully used before it is thrown out. This is the cache-friendly <code>matrix[i][j]</code> loop.'
            : 'Each visit jumps to another row. A row is thrown out before its other cells are used, and must be copied again later. This constant copying in and throwing out is <b>cache thrashing</b>. On the slide\'s real 1024 × 1024 matrix this cost 0.123456 s vs 0.012345 s (about 10× slower).') + '</p>';
    if (st.pred !== null) s += '<p>Your prediction: <b>' + st.pred + '</b> misses → ' + (st.pred === st.miss ? '✅ correct.' : '❌ actual ' + st.miss + '.') + '</p>';
    return s;
  }
  function paint() {
    var s = seq(), keep = el.querySelector('[data-k="p"]') ? el.querySelector('[data-k="p"]').value : '';
    el.innerHTML = '<div class="lab-title">🧪 Simulate: how often does each loop find its data in the cache?</div>' +
      '<div>A loop visits all 16 cells of a 4 × 4 matrix, one after another. Each time, the CPU first looks for the cell in the <b>cache</b> (small and fast). Here the cache has room for only <b>' + CAP + ' rows</b>. Choose a loop, guess how many of the 16 visits miss, then step through it.</div>' +
      '<div style="margin:.45rem 0;padding:.5rem .7rem;border-left:3px solid var(--accent);background:var(--bg2);border-radius:6px;font-size:.92rem">' +
      '<b>How to read it:</b> <b>H = hit</b>: the cell was found in the cache (fast). <b>M = miss</b>: it was <b>not</b> in the cache, so its <b>whole row</b> had to be copied from slow main memory. If the cache was full, the row that was not used for the longest time is thrown out. ' +
      'The tinted rows are the ones in the cache right now. The fewer M, the faster the loop.</div>' +
      '<div class="lab-row">Loop body: <button class="btn small' + (!rowFirst ? ' primary' : '') + '" data-o="c"' + BTN + '>matrix[j][i] (columns first)</button><button class="btn small' + (rowFirst ? ' primary' : '') + '" data-o="r"' + BTN + '>matrix[i][j] (rows first)</button></div>' +
      '<pre><code class="language-cpp">for (int i = 0; i &lt; 4; i++)\n    for (int j = 0; j &lt; 4; j++)\n        ' + (rowFirst ? 'matrix[i][j]' : 'matrix[j][i]') + ' = i + j;</code></pre>' +
      '<div class="lab-row">Predicted misses <input type="number" step="1" min="0" max="16" data-k="p"><button class="btn small" data-a="chk"' + BTN + '>Check prediction</button></div>' +
      '<div class="lab-row" style="align-items:flex-start">' + svg() + '<div style="flex:1 1 200px;min-width:0">' +
      '<div>Visit <b>' + st.k + '</b> / 16 · hits <b>' + st.hits + '</b> · misses <b>' + st.miss + '</b></div>' +
      '<div>Cache holds: <b>' + (st.cache.length ? st.cache.map(function (r) { return 'row ' + r; }).join(', ') : 'nothing yet') + '</b></div>' +
      '<div style="margin-top:.4rem">' + (st.last || 'Tap <b>Next visit</b> to start.') + '</div>' +
      '<div style="margin-top:.4rem;font-size:.85rem;opacity:.8">Tinted = rows in the cache · solid = the cell just visited</div></div></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="s"' + BTN + (st.k >= s.length ? ' disabled' : '') + '>Next visit ▶</button><button class="btn small" data-a="all"' + BTN + '>Run to the end</button><button class="btn small" data-a="r"' + BTN + '>Reset</button></div>' +
      '<div class="lab-out">' + summary() + '</div>';
    el.querySelector('[data-k="p"]').value = keep;
    el.querySelectorAll('[data-o]').forEach(function (b) { b.onclick = function () { rowFirst = b.getAttribute('data-o') === 'r'; reset(); }; });
    el.querySelector('[data-a="s"]').onclick = function () { step(); paint(); };
    el.querySelector('[data-a="all"]').onclick = function () { while (st.k < s.length) step(); paint(); };
    el.querySelector('[data-a="r"]').onclick = reset;
    el.querySelector('[data-a="chk"]').onclick = function () {
      var v = el.querySelector('[data-k="p"]').value.trim();
      if (v === '') { st.last = 'Type a prediction first (0–16).'; paint(); return; }
      st.pred = parseInt(v, 10); while (st.k < s.length) step(); paint();
    };
  }
  reset();
};

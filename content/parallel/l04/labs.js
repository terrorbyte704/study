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
      '<div>' + desc() + ' (time units)</div>' +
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

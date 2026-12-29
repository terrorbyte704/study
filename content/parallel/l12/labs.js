// Lecture 12 labs: FLOPS efficiency, peak FLOPS, MFLOPS from a timing run, loop-order speedups.
(function () {
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function close(g, a) { return isFinite(g) && Math.abs(g - a) <= Math.max(0.011, 0.01 * Math.abs(a)); }
  function r2(x) { return Math.round(x * 100) / 100; }

  // gen() -> {q, fields:[{k,label,ans}], steps}
  function mk(el, u, title, gen) {
    var P, show = false;
    function vals() {
      var o = {};
      P.fields.forEach(function (f) { var i = el.querySelector('[data-k="' + f.k + '"]'); o[f.k] = i ? i.value : ""; });
      return o;
    }
    function draw(v, msg) {
      var inputs = P.fields.map(function (f) {
        return '<label>' + f.label + ' <input type="number" step="any" data-k="' + f.k + '"></label>';
      }).join(" ");
      el.innerHTML = '<div class="lab-title">🧮 Practice: ' + title + '</div><div>' + P.q + '</div>' +
        '<div class="lab-row">' + inputs + '</div>' +
        '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">' +
        (show ? 'Hide steps' : 'Show steps') + '</button><button class="btn small" data-a="new">New numbers</button></div>' +
        '<div class="lab-out">' + (msg || "") + (show ? P.steps : "") + '</div>';
      Object.keys(v || {}).forEach(function (k) { var i = el.querySelector('[data-k="' + k + '"]'); if (i) i.value = v[k]; });
      el.querySelector('[data-a="check"]').onclick = check;
      el.querySelector('[data-a="steps"]').onclick = function () { show = !show; draw(vals(), ""); };
      el.querySelector('[data-a="new"]').onclick = fresh;
      u.tex(el);
    }
    function check() {
      var v = vals(), all = true;
      var lines = P.fields.map(function (f) {
        var ok = v[f.k] !== "" && close(parseFloat(v[f.k]), f.ans);
        if (!ok) all = false;
        return '<div class="' + (ok ? 'ok-msg' : 'bad-msg') + '">' + f.label + ' ' + (ok ? '✔ correct' : '✘ not yet') + '</div>';
      }).join("");
      draw(v, lines + (all ? '<div class="ok-msg">All correct!</div>' : ''));
    }
    function fresh() { P = gen(); show = false; draw({}, ""); }
    fresh();
  }

  labs.fcEff = function (el, u) {
    mk(el, u, "computational efficiency $F_c = F_e / F_h$", function () {
      var peak = pick([1, 2, 4, 5, 10]);            // PFLOPS
      var meas = ri(1, peak * 10 - 1) * 100;        // TFLOPS, below peak
      var fc = meas / (peak * 1000);
      return {
        q: '<p>A supercomputer has peak performance $F_h = ' + peak + '$ PFLOPS. An algorithm is measured at $F_e = ' + meas +
          '$ TFLOPS. Compute $F_c$ (as a decimal) and the efficiency in %.</p>',
        fields: [{ k: "fc", label: "$F_c$ =", ans: fc }, { k: "pc", label: "Efficiency (%) =", ans: fc * 100 }],
        steps: '<ol class="steps"><li><b>Given:</b> $F_h = ' + peak + '\\times 10^{15}$, $F_e = ' + meas + '\\times 10^{12}$ FLOPS.</li>' +
          '<li><b>Formula:</b> $F_c = F_e / F_h$.</li>' +
          '<li><b>Substitute:</b> $F_c = ' + meas + ' / ' + (peak * 1000) + '$ (both in TFLOPS).</li>' +
          '<li><b>Answer:</b> $F_c = ' + r2(fc * 1000) / 1000 + '$ → ' + r2(fc * 100) + '% of peak.</li></ol>'
      };
    });
  };

  labs.peakFlops = function (el, u) {
    mk(el, u, "peak FLOPS = sockets × cores × clock × FLOPs/cycle", function () {
      var s = pick([1, 2, 4]), c = pick([4, 6, 8, 12, 16]), g = pick([2, 2.5, 3, 3.2, 3.5]), f = pick([4, 8, 16, 32]);
      var peak = s * c * g * f;  // GFLOPS
      return {
        q: '<p>A system has ' + s + ' socket(s), ' + c + ' cores per socket, a clock of ' + g + ' GHz and ' + f +
          ' FLOPs per cycle. Compute the theoretical peak in GFLOPS.</p>',
        fields: [{ k: "p", label: "Peak (GFLOPS) =", ans: peak }],
        steps: '<ol class="steps"><li><b>Formula:</b> Peak = sockets × cores × clock × FLOPs/cycle.</li>' +
          '<li><b>Substitute:</b> $' + s + '\\times ' + c + '\\times (' + g + '\\times 10^{9})\\times ' + f + '$.</li>' +
          '<li><b>Compute:</b> $' + s + '\\times ' + c + '\\times ' + f + ' = ' + (s * c * f) + '$; $' + (s * c * f) + '\\times ' + g + ' = ' + r2(peak) + '$.</li>' +
          '<li><b>Answer:</b> ' + r2(peak) + ' GFLOPS.</li></ol>'
      };
    });
  };

  labs.mflops = function (el, u) {
    mk(el, u, "operations $2n^3$ and rate in MFLOPS", function () {
      var n = pick([200, 250, 300, 400, 500, 600, 800, 1000]);
      var t = ri(20, 900) / 10;
      var ops = 2 * n * n * n;
      var mf = ops / t / 1e6;
      return {
        q: '<p>A triple-loop matrix multiplication with $n = ' + n + '$ takes $' + t + '$ s. How many floating-point operations (in millions) does it do, and what rate (MFLOPS) does it reach?</p>',
        fields: [{ k: "ops", label: "Operations (millions) =", ans: ops / 1e6 }, { k: "mf", label: "Rate (MFLOPS) =", ans: mf }],
        steps: '<ol class="steps"><li><b>Formula:</b> FLOPs $= 2n^3$ (n multiplies + n adds for each of the $n^2$ entries).</li>' +
          '<li><b>Substitute:</b> $2\\times ' + n + '^3 = ' + ops.toLocaleString("en-US") + '$ = ' + r2(ops / 1e6) + ' million.</li>' +
          '<li><b>Rate:</b> $' + r2(ops / 1e6) + ' / ' + t + ' \\approx ' + r2(mf) + '$ MFLOPS.</li></ol>'
      };
    });
  };

  labs.loopOrder = function (el, u) {
    mk(el, u, "speedup between two loop orders", function () {
      var fast = ri(100, 400), mid = Math.round(fast * (4 + Math.random() * 4)), slow = Math.round(fast * (12 + Math.random() * 8));
      return {
        q: '<p>On one machine, order i,j,k takes ' + mid + ' s, order i,k,j takes ' + fast + ' s and order j,k,i takes ' + slow +
          ' s. Compute the speedup of i,k,j over i,j,k and over j,k,i.</p>',
        fields: [{ k: "s1", label: "over i,j,k (×) =", ans: mid / fast }, { k: "s2", label: "over j,k,i (×) =", ans: slow / fast }],
        steps: '<ol class="steps"><li><b>Formula:</b> speedup = slower time / faster time.</li>' +
          '<li>$' + mid + ' / ' + fast + ' \\approx ' + r2(mid / fast) + '$</li>' +
          '<li>$' + slow + ' / ' + fast + ' \\approx ' + r2(slow / fast) + '$</li>' +
          '<li><b>Why:</b> i,k,j walks C and B along rows (stride 1); j,k,i walks C and A down columns.</li></ol>'
      };
    });
  };
})();

// Lecture 12 interactive (1): step through C[i][j] += A[i][k]*B[k][j] in any loop order with a tiny 4-line cache
labs.cacheWalk = function (el, u) {
  var B = ' style="min-height:34px"';
  var n = 4, CAP = 4, ORDERS = ['ijk', 'ikj', 'jik', 'jki', 'kij', 'kji'];
  var order = 'ijk', t, cache, miss, acc, last, results = {};
  function reset() { t = 0; cache = []; miss = { C: 0, A: 0, B: 0 }; acc = 0; last = null; }
  function vars(step) {
    var v = {}, a = Math.floor(step / 16), b = Math.floor(step / 4) % 4, c = step % 4;
    v[order[0]] = a; v[order[1]] = b; v[order[2]] = c; return v;
  }
  function touch(m, r, col) {
    var id = m + r, k = cache.indexOf(id), hit = k >= 0;
    acc++;
    if (hit) cache.splice(k, 1); else { miss[m]++; if (cache.length >= CAP) cache.shift(); }
    cache.push(id);
    return { m: m, r: r, c: col, hit: hit };
  }
  function step() {
    if (t >= 64) return;
    var v = vars(t);
    last = { v: v, list: [touch('C', v.i, v.j), touch('A', v.i, v.k), touch('B', v.k, v.j)] };
    t++;
    if (t === 64) results[order] = miss.C + miss.A + miss.B;
  }
  function grid(m, x0) {
    var cs = 17, s = '<text x="' + (x0 + 2 * cs) + '" y="12" font-size="12" font-weight="700" text-anchor="middle">' + m + '</text>';
    for (var r = 0; r < n; r++) {
      var cached = cache.indexOf(m + r) >= 0;
      for (var c = 0; c < n; c++) {
        var cur = last && last.list.filter(function (a) { return a.m === m && a.r === r && a.c === c; })[0];
        var cls = cur ? (cur.hit ? 'f-accent' : 'f-hot') : cached ? 'f-accent2' : 'f-card';
        var op = cur ? '.9' : cached ? '.3' : '1';
        s += '<rect x="' + (x0 + c * cs) + '" y="' + (18 + r * cs) + '" width="' + (cs - 2) + '" height="' + (cs - 2) + '" rx="2" class="' + cls + '" opacity="' + op + '"/>';
        s += '<rect x="' + (x0 + c * cs) + '" y="' + (18 + r * cs) + '" width="' + (cs - 2) + '" height="' + (cs - 2) + '" rx="2" class="s-line"/>';
      }
    }
    return s;
  }
  function access(a) {
    var name = a.m === 'C' ? 'C[i][j]' : a.m === 'A' ? 'A[i][k]' : 'B[k][j]';
    return name + ' = ' + a.m + '[' + a.r + '][' + a.c + '] ' + (a.hit ? '✅ hit' : '❌ miss, so load "' + a.m + ' row ' + a.r + '"');
  }
  function walk(m) {
    var inner = order[2], first = m === 'C' ? 'i' : m === 'A' ? 'i' : 'k', second = m === 'C' ? 'j' : m === 'A' ? 'k' : 'j';
    if (inner === second) return m + ': walks along a row (good)';
    if (inner === first) return m + ': walks down a column (poor)';
    return m + ': same element again and again (excellent)';
  }
  function paint() {
    var ob = ORDERS.map(function (o) { return '<button class="btn small' + (o === order ? ' primary' : '') + '"' + B + ' data-o="' + o + '">' + o.split('').join(', ') + '</button>'; }).join('');
    var svg = '<svg viewBox="0 0 220 90" width="300" role="img" aria-label="Matrices C, A and B; current accesses highlighted">' + grid('C', 0) + grid('A', 76) + grid('B', 152) + '</svg>';
    var total = miss.C + miss.A + miss.B, v = last && last.v;
    var res = ORDERS.filter(function (o) { return results[o] !== undefined; }).sort(function (a, b) { return results[a] - results[b]; });
    el.innerHTML = '<div class="lab-title">🧪 Simulate: loop order vs cache misses (n = 4)</div>' +
      '<div>Pick a loop order, press <b>Run to end</b>, and look at the number of misses. Then try another order and compare. <b>How to read it:</b> a <b>hit</b> means the value was already in the cache (fast), a <b>miss</b> means it had to be fetched from main memory (slow). One cache line holds one row of a matrix, and this small cache has room for only <b>' + CAP + ' rows</b> in total. When it is full, the row that was not used for the longest time is thrown out. Press <b>Step</b> to follow one round at a time.</div>' +
      '<div class="lab-row">Loop order (outer → inner): ' + ob + '</div>' +
      '<pre><code class="language-c">for (' + order[0] + ' …)\n  for (' + order[1] + ' …)\n    for (' + order[2] + ' …)\n      C[i][j] += A[i][k] * B[k][j];</code></pre>' +
      '<div class="lab-row"><button class="btn small primary"' + B + ' data-a="s">Step</button><button class="btn small"' + B + ' data-a="i">Finish inner loop</button><button class="btn small"' + B + ' data-a="e">Run to end</button><button class="btn small"' + B + ' data-a="r">Reset</button></div>' +
      '<figure class="fig">' + svg + '<figcaption>The boxes in strong colour are being used now: red = miss, green = hit. Light blue rows are in the cache at the moment.</figcaption></figure>' +
      '<div class="lab-out"><p><b>Innermost variable ' + order[2] + ':</b> ' + ['C', 'A', 'B'].map(walk).join(' · ') + '.</p>' +
      (v ? '<p>Iteration ' + t + '/64 (i = ' + v.i + ', j = ' + v.j + ', k = ' + v.k + '):</p><ul>' + last.list.map(function (a) { return '<li>' + access(a) + '</li>'; }).join('') + '</ul>' : '<p>Press Step to run the first iteration.</p>') +
      '<p>Rows now in the cache (oldest first): ' + (cache.length ? cache.map(function (id) { return id[0] + ' row ' + id[1]; }).join(' · ') : 'empty') + '</p>' +
      '<p>Misses so far: <b>' + total + '</b> of ' + acc + ' accesses (C ' + miss.C + ', A ' + miss.A + ', B ' + miss.B + '). Writing C[i][j] back is not counted, because its row was just read.</p>' +
      (res.length ? '<table class="data"><thead><tr><th>order</th><th>misses (of 192 reads)</th></tr></thead><tbody>' + res.map(function (o) { return '<tr><td>' + o.split('').join(', ') + '</td><td>' + results[o] + '</td></tr>'; }).join('') + '</tbody></table>' +
        (res.length >= 3 ? '<p>Innermost j has the fewest misses, innermost i the most. The measured times for n = 4096 have the same ranking.</p>' : '') : '') + '</div>';
    el.querySelectorAll('[data-o]').forEach(function (b) { b.onclick = function () { order = b.getAttribute('data-o'); reset(); paint(); }; });
    el.querySelector('[data-a="s"]').onclick = function () { step(); paint(); };
    el.querySelector('[data-a="i"]').onclick = function () { do { step(); } while (t % 4 !== 0 && t < 64); paint(); };
    el.querySelector('[data-a="e"]').onclick = function () { while (t < 64) step(); paint(); };
    el.querySelector('[data-a="r"]').onclick = function () { reset(); paint(); };
  }
  reset(); paint();
};

// Lecture 12 interactive (2): build interleavings of the p. 66 two-processor program; optional reordering
labs.interleave = function (el, u) {
  var B = ' style="min-height:34px"';
  var INS = { 1: { p: 0, txt: 'a = 1;   (store)' }, 2: { p: 0, txt: '%ebx = b; (load)' }, 3: { p: 1, txt: 'b = 1;   (store)' }, 4: { p: 1, txt: '%eax = a; (load)' } };
  var reo = [false, false], seq, found = {};
  function prog(p) { var a = p === 0 ? [1, 2] : [3, 4]; return reo[p] ? [a[1], a[0]] : a; }
  function reset() { seq = []; }
  function next(p) { var pr = prog(p); for (var k = 0; k < 2; k++) if (seq.indexOf(pr[k]) < 0) return pr[k]; return null; }
  function run(order) {
    var m = { a: 0, b: 0, ebx: null, eax: null };
    order.forEach(function (i) { if (i === 1) m.a = 1; else if (i === 2) m.ebx = m.b; else if (i === 3) m.b = 1; else m.eax = m.a; });
    return m;
  }
  function allOrders() {
    var out = [], p0 = prog(0), p1 = prog(1);
    [[0, 0, 1, 1], [0, 1, 0, 1], [0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 1, 0], [1, 1, 0, 0]].forEach(function (pat) {
      var a = 0, b = 0; out.push(pat.map(function (x) { return x === 0 ? p0[a++] : p1[b++]; }));
    });
    return out;
  }
  function key(m) { return '(' + m.ebx + ', ' + m.eax + ')'; }
  function paint(extra) {
    var m = run(seq), doneAll = seq.length === 4;
    if (doneAll) found[key(m)] = seq.join(',');
    var col = function (p) {
      var nx = next(p);
      return '<div class="tile"><h4>Processor ' + p + (reo[p] ? ' (reordered!)' : '') + '</h4><ol>' + prog(p).map(function (i) {
        return '<li>' + (seq.indexOf(i) >= 0 ? '✓ ' : i === nx ? '▶ ' : '') + '(' + i + ') <code>' + INS[i].txt + '</code></li>';
      }).join('') + '</ol><button class="btn small primary"' + B + ' data-p="' + p + '"' + (nx === null ? ' disabled' : '') + '>Run next on P' + p + '</button></div>';
    };
    var cands = ['(0, 0)', '(1, 0)', '(0, 1)', '(1, 1)'];
    el.innerHTML = '<div class="lab-title">🔮 Predict: which (%ebx, %eax) results can happen?</div>' +
      '<div>At the start a = 0 and b = 0. Press the two "Run next" buttons in any order until all 4 lines have run. <b>How to read it:</b> %ebx is c in the lesson, and %eax is d. Each result you reach gets a ✅ in the list at the bottom. Try to reach <b>(0, 0)</b>. Then switch on reordering and try again.</div>' +
      '<div class="lab-row">Reordering: <button class="btn small' + (reo[0] ? ' primary' : '') + '"' + B + ' data-r="0">P0 may run its load first</button><button class="btn small' + (reo[1] ? ' primary' : '') + '"' + B + ' data-r="1">P1 may run its load first</button></div>' +
      '<div class="grid">' + col(0) + col(1) + '</div>' +
      '<div class="lab-row"><b>a = ' + m.a + ', b = ' + m.b + ', %ebx = ' + (m.ebx === null ? '–' : m.ebx) + ', %eax = ' + (m.eax === null ? '–' : m.eax) + '</b> · order so far: ' + (seq.length ? seq.join(', ') : '–') + '</div>' +
      '<div class="lab-row"><button class="btn small"' + B + ' data-a="r">New run</button><button class="btn small"' + B + ' data-a="all">Show all 6 interleavings</button><button class="btn small"' + B + ' data-a="clr">Clear results</button></div>' +
      '<div class="lab-out">' + (doneAll ? '<div class="' + (key(m) === '(0, 0)' ? 'bad-msg' : 'ok-msg') + '">Run ' + seq.join(',') + ' → (%ebx, %eax) = ' + key(m) + '</div>' +
        (key(m) === '(0, 0)' ? '<p>Each load ran before the other processor\'s store. In program order (store first) that is impossible; it needs a processor to <b>reorder</b> its independent store and load. One thread alone cannot tell the difference, but the other thread can.</p>' :
          '<p>' + (seq.indexOf(1) < seq.indexOf(4) && seq.indexOf(3) < seq.indexOf(2) ? 'Each store happened before the other processor\'s load, so both loads see 1.' : 'One store happened before the other processor\'s load, so at least one register is 1.') + '</p>') : '') +
      '<p>Results found: ' + cands.map(function (c) { return (found[c] ? '✅ ' : '⚪ ') + c; }).join(' &nbsp; ') + '</p>' + (extra || '') + '</div>';
    el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { var nx = next(+b.getAttribute('data-p')); if (nx !== null) seq.push(nx); paint(); }; });
    el.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { var p = +b.getAttribute('data-r'); reo[p] = !reo[p]; reset(); paint(); }; });
    el.querySelector('[data-a="r"]').onclick = function () { reset(); paint(); };
    el.querySelector('[data-a="clr"]').onclick = function () { found = {}; reset(); paint(); };
    el.querySelector('[data-a="all"]').onclick = function () {
      var rows = allOrders().map(function (o) { var r = run(o); return '<tr><td>' + o.join(',') + '</td><td>' + r.ebx + '</td><td>' + r.eax + '</td></tr>'; }).join('');
      paint('<table class="data"><thead><tr><th>order</th><th>%ebx</th><th>%eax</th></tr></thead><tbody>' + rows + '</tbody></table><p>' +
        (reo[0] || reo[1] ? 'With reordering, an order with both loads first exists, so (0, 0) appears.' : 'Without reordering, every order has some store before the other processor\'s load: (0, 0) never appears.') + '</p>');
    };
  }
  reset(); paint();
};

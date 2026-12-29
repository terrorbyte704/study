// Lecture 6 labs: OpenMP output values and line counting
labs.ompvals = function (el, u) {
  var st;
  function fresh() {
    var kind = u.rand(0, 2, 1);   // kinds 0-2 only: the atomic variant (else-branch) needs 6.4, this lab sits in 6.3
    var T = u.rand(2, 8, 1), N = u.rand(4, 20, 1), x0 = u.rand(1, 9, 1);
    var code, ans, steps;
    if (kind === 0) {
      code = 'int sum = 0;\n#pragma omp parallel for reduction(+:sum)\nfor (int i = 0; i &lt; ' + N + '; i++) {\n    sum += i;\n}\nprintf("%d", sum);';
      ans = N * (N - 1) / 2;
      steps = '<li><b>Rule:</b> reduction adds every i exactly once, whatever the thread count.</li><li><b>Formula:</b> $\\dfrac{N(N-1)}{2}$ with $N = ' + N + '$</li><li><b>Compute:</b> $\\dfrac{' + N + ' \\times ' + (N - 1) + '}{2} = ' + ans + '$</li>';
    } else if (kind === 1) {
      code = 'int shared_var = 0, private_var = 0;\nomp_set_num_threads(' + T + ');\n#pragma omp parallel shared(shared_var) private(private_var)\n{\n    private_var = omp_get_thread_num();\n    #pragma omp critical\n    shared_var += private_var;\n}\nprintf("%d", shared_var);';
      ans = T * (T - 1) / 2;
      steps = '<li><b>Rule:</b> each of the ' + T + ' threads adds its ID (0 … ' + (T - 1) + ') once, safely (critical).</li><li><b>Formula:</b> $\\dfrac{T(T-1)}{2}$ with $T = ' + T + '$</li><li><b>Compute:</b> $\\dfrac{' + T + ' \\times ' + (T - 1) + '}{2} = ' + ans + '$</li>';
    } else if (kind === 2) {
      code = 'int x = 0;\n#pragma omp parallel for lastprivate(x)\nfor (int i = 0; i &lt; ' + N + '; i++) {\n    x = i * 2;\n}\nprintf("%d", x);';
      ans = (N - 1) * 2;
      steps = '<li><b>Rule:</b> lastprivate copies out the value from the <b>last iteration</b>, i = ' + (N - 1) + '.</li><li><b>Compute:</b> $x = ' + (N - 1) + ' \\times 2 = ' + ans + '$</li>';
    } else {
      code = 'int sum = ' + x0 + ';\nomp_set_num_threads(' + T + ');\n#pragma omp parallel\n{\n    #pragma omp atomic\n    sum += 1;\n}\nprintf("%d", sum);';
      ans = x0 + T;
      steps = '<li><b>Rule:</b> every one of the ' + T + ' threads adds 1 atomically (no lost update).</li><li><b>Compute:</b> $' + x0 + ' + ' + T + ' \\times 1 = ' + ans + '$</li>';
    }
    st = { code: code, ans: ans, steps: steps };
    paint(false, '');
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: what value is printed?</div><div>Look at the clause on the <code>#pragma</code> line first (<code>reduction</code>, <code>lastprivate</code>, or IDs added under <code>critical</code>). Then work out the one number that <code>printf</code> shows at the end.</div><pre><code class="language-c">' + st.code + '</code></pre>' +
      '<div class="lab-row">Printed value <input type="number" step="1" data-k="v"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? '<ol class="steps">' + st.steps + '</ol><div class="ok-msg">Answer: <b>' + st.ans + '</b></div>' : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="v"]').value.trim();
    var ok = v !== '' && parseInt(v, 10) === st.ans;
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Which clause is it: reduction, critical sum of IDs, or lastprivate?</div>');
    el.querySelector('[data-k="v"]').value = v;
  }
  fresh();
};

labs.omplines = function (el, u) {
  var st;
  function fresh() {
    var nested = Math.random() < 0.5;
    if (nested) {
      var a = u.rand(2, 4, 1), b = u.rand(2, 4, 1);
      st = { nested: true, a: a, b: b, ans: 1 + a + a * b };
    } else {
      var r = [u.rand(2, 5, 1), u.rand(2, 5, 1)];
      st = { nested: false, r: r, ans: 3 + r[0] + r[1] };
    }
    paint(false, '');
  }
  function code() {
    if (st.nested) return 'omp_set_nested(1);\nprintf("Start\\n");\n#pragma omp parallel num_threads(' + st.a + ')\n{\n    printf("Outer\\n");\n    #pragma omp parallel num_threads(' + st.b + ')\n    {\n        printf("Inner\\n");\n    }\n}';
    return 'printf("Start\\n");\n#pragma omp parallel num_threads(' + st.r[0] + ')\n{\n    printf("Region 1\\n");\n}\nprintf("Back to serial\\n");\n#pragma omp parallel num_threads(' + st.r[1] + ')\n{\n    printf("Region 2\\n");\n}\nprintf("End\\n");';
  }
  function steps() {
    if (st.nested) return '<ol class="steps"><li><b>Serial:</b> "Start" once → $1$</li><li><b>Outer region:</b> ' + st.a + ' threads → "Outer" $' + st.a + '$ times</li><li><b>Inner region:</b> each of the ' + st.a + ' outer threads forks ' + st.b + ' → "Inner" $' + st.a + ' \\times ' + st.b + ' = ' + (st.a * st.b) + '$ times</li><li><b>Total:</b> $1 + ' + st.a + ' + ' + (st.a * st.b) + ' = ' + st.ans + '$</li></ol>';
    return '<ol class="steps"><li><b>Serial lines:</b> Start, Back to serial, End → $3$</li><li><b>Region 1:</b> $' + st.r[0] + '$ threads → $' + st.r[0] + '$ lines</li><li><b>Region 2:</b> $' + st.r[1] + '$ lines</li><li><b>Total:</b> $3 + ' + st.r[0] + ' + ' + st.r[1] + ' = ' + st.ans + '$</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: how many lines are printed?</div><div>For each <code>printf</code>, write how many threads run it. A line outside every region counts once. Then add the numbers up.</div><pre><code class="language-c">' + code() + '</code></pre>' +
      '<div class="lab-row">Total lines <input type="number" step="1" data-k="v"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() + '<div class="ok-msg">Answer: <b>' + st.ans + '</b> lines</div>' : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="v"]').value.trim();
    var ok = v !== '' && parseInt(v, 10) === st.ans;
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Serial lines print once; lines in a region print once per thread; nested regions multiply.</div>');
    el.querySelector('[data-k="v"]').value = v;
  }
  fresh();
};

// Interactive: is this printed output possible? (num_threads + single, and single vs master)
labs.ompPossible = function (el, u) {
  var BTN = ' style="min-height:34px"';
  var prog = 'camel', cur, score = { ok: 0, n: 0 }, answered = null;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function interleave(seqs) {           // random merge that keeps each sequence's own order
    var q = seqs.map(function (s) { return s.slice(); }), out = [];
    while (q.some(function (s) { return s.length; })) { var c = q.filter(function (s) { return s.length; }); out.push(pick(c).shift()); }
    return out;
  }
  // ---- program 1: the past-final camel question with num_threads(k)
  function camelCode(k) { return 'printf("This ");\n#pragma omp parallel num_threads(' + k + ')\n{\n    printf("has ");\n    printf("camel ");\n}\n#pragma omp single\nprintf("a hump");'; }
  function camelCheck(t, k) {
    var c = function (w) { return t.filter(function (x) { return x === w; }).length; };
    if (t[0] !== 'This' || c('This') !== 1) return '“This ” is in the serial part before the region: only the master runs it, so it is printed exactly once, first.';
    if (c('a hump') !== 1) return '<code>single</code> runs its block on one thread only, so “a hump” appears exactly once.';
    if (c('has') !== k || c('camel') !== k) return '<code>num_threads(' + k + ')</code> → ' + k + ' threads, each printing “has ” and “camel ” once: exactly ' + k + ' of each.';
    if (t[t.length - 1] !== 'a hump') return '“a hump” comes after the parallel region, and the implicit barrier (join) at the end of the region means every “has”/“camel” is printed before it.';
    var h = 0, m = 0;
    for (var i = 0; i < t.length; i++) { if (t[i] === 'has') h++; if (t[i] === 'camel') m++; if (m > h) return 'Here more “camel” than “has” have been printed, but each thread prints “has ” before its own “camel ”.'; }
    return null;
  }
  function camelNew() {
    var k = pick([2, 2, 3]), seqs = [];
    for (var i = 0; i < k; i++) seqs.push(['has', 'camel']);
    var t = ['This'].concat(interleave(seqs)).concat(['a hump']);
    if (Math.random() < 0.55) {
      var m = pick([0, 1, 2, 3, 4]), mid = 1 + Math.floor(Math.random() * (2 * k - 1));
      if (m === 0) { t.pop(); t.splice(mid, 0, 'a hump'); }                         // hump inside the region
      else if (m === 1) { t.splice(t.indexOf('camel'), 1); t.splice(1, 0, 'camel'); } // a camel straight after This
      else if (m === 2) { t.pop(); t.push('a hump', 'a hump'); }                    // hump twice
      else if (m === 3) { t.splice(t.indexOf('has'), 1); t.splice(t.indexOf('camel'), 1); } // only k-1 threads
      else { t.shift(); t.splice(1 + Math.floor(Math.random() * 2), 0, 'This'); }   // This not first
    }
    var why = camelCheck(t, k);
    return { code: camelCode(k), out: t.join(' '), possible: !why,
      why: why || 'Serial “This ” first → ' + k + ' threads each print “has ” then “camel ” (threads may interleave) → join → <code>single</code> prints “a hump” once, last.' };
  }
  // ---- program 2: single vs master (slide p. 31) with 3 threads
  var smCode = '// 3 threads (IDs 0, 1, 2)\n#pragma omp parallel\n{\n    int id = omp_get_thread_num();\n    printf("Thread %d is preprocessing\\n", id);\n    #pragma omp single\n    printf("Single thread (Thread %d) is reading input\\n", id);\n    #pragma omp master\n    printf("Master thread (Thread %d) is notifying input consumed\\n", id);\n    printf("Thread %d is processing\\n", id);\n}';
  function smText(e) {
    if (e.t === 'pre') return 'Thread ' + e.id + ' is preprocessing';
    if (e.t === 'single') return 'Single thread (Thread ' + e.id + ') is reading input';
    if (e.t === 'master') return 'Master thread (Thread ' + e.id + ') is notifying input consumed';
    return 'Thread ' + e.id + ' is processing';
  }
  function smCheck(ev) {
    var idx = function (f) { for (var i = 0; i < ev.length; i++) if (f(ev[i])) return i; return -1; };
    var singles = ev.filter(function (e) { return e.t === 'single'; });
    if (singles.length !== 1) return '<code>single</code> = exactly <b>one</b> thread runs the block, so the "Single thread" line appears once.';
    var ma = ev.filter(function (e) { return e.t === 'master'; });
    if (ma.length !== 1 || ma[0].id !== 0) return '<code>master</code> is run only by the master thread, ID 0: the line must say "Thread 0".';
    var si = idx(function (e) { return e.t === 'single'; });
    var firstProc = idx(function (e) { return e.t === 'proc'; });
    if (firstProc < si) return 'A "processing" line appears before the single line, but every thread <b>waits</b> at the implicit barrier after <code>single</code> until it is done.';
    if (idx(function (e) { return e.t === 'proc' && e.id === 0; }) < idx(function (e) { return e.t === 'master'; })) return 'Thread 0 runs the master block <b>before</b> its own "processing" line (program order inside one thread).';
    var lastPre = -1; ev.forEach(function (e, i) { if (e.t === 'pre') lastPre = i; });
    if (lastPre > firstProc) return 'A "preprocessing" line appears after a "processing" line, but no thread can pass the barrier after <code>single</code> until all threads have preprocessed.';
    return null;
  }
  function smNew() {
    var s = pick([0, 1, 2]), pre = u.shuffle([0, 1, 2]).map(function (i) { return { t: 'pre', id: i }; });
    var after = interleave([[{ t: 'master', id: 0 }, { t: 'proc', id: 0 }], [{ t: 'proc', id: 1 }], [{ t: 'proc', id: 2 }]]);
    if (Math.random() < 0.5) {              // show the "others don't wait for master" case often
      after = after.filter(function (e) { return !(e.t === 'master' || (e.t === 'proc' && e.id === 0)); });
      after.push({ t: 'master', id: 0 }, { t: 'proc', id: 0 });
    }
    var ev = pre.concat([{ t: 'single', id: s }]).concat(after);
    if (Math.random() < 0.55) {
      var m = pick([0, 1, 2, 3]);
      if (m === 0) { var p = ev.splice(ev.findIndex(function (e) { return e.t === 'proc' && e.id !== 0; }), 1)[0]; ev.splice(3, 0, p); } // processing before single
      else if (m === 1) { ev.forEach(function (e) { if (e.t === 'master') e.id = pick([1, 2]); }); }                                   // master by non-zero thread
      else if (m === 2) { ev.splice(ev.length - 1, 0, { t: 'single', id: (s + 1) % 3 }); }                                            // single twice
      else { var mi = ev.findIndex(function (e) { return e.t === 'master'; }), m0 = ev.splice(mi, 1)[0]; ev.push(m0); }              // master after thread 0 processing
    }
    var why = smCheck(ev);
    return { code: smCode, out: ev.map(smText).join('\n'), possible: !why,
      why: why || 'Preprocessing (any order) → one thread (here Thread ' + s + ') runs <code>single</code> while the others wait → after it, processing lines from threads 1 and 2 may come <b>before</b> the master line, because <code>master</code> has no wait; only Thread 0\'s own processing must follow its master line.' };
  }
  function fresh() { cur = prog === 'camel' ? camelNew() : smNew(); answered = null; paint(); }
  function paint() {
    var fb = '';
    if (answered !== null) {
      var ok = answered === cur.possible;
      fb = '<div class="' + (ok ? 'ok-msg' : 'bad-msg') + '">' + (ok ? '✅ Right: ' : '❌ No: ') + 'this output is <b>' + (cur.possible ? 'POSSIBLE' : 'IMPOSSIBLE') + '</b>.</div><p>' + cur.why + '</p>';
    }
    el.innerHTML = '<div class="lab-title">🔮 Predict: could this program print this?</div>' +
      '<div><b>What to do:</b> read the code, then look at the output under it. If some run of the program could print exactly this, tap <b>Possible</b>. If a rule forbids it, tap <b>Impossible</b>. You then see the reason. Check: how often does each text appear, and is the order allowed? Tap <b>Next output</b> for another one.</div>' +
      '<div class="lab-row">Program: <button class="btn small' + (prog === 'camel' ? ' primary' : '') + '" data-p="camel"' + BTN + '>num_threads + single (past final)</button><button class="btn small' + (prog === 'sm' ? ' primary' : '') + '" data-p="sm"' + BTN + '>single vs master</button></div>' +
      '<pre><code class="language-c">' + cur.code + '</code></pre>' +
      '<div><b>Output:</b></div><pre style="white-space:pre-wrap"><code class="language-text">' + u.esc(cur.out) + '</code></pre>' +
      '<div class="lab-row"><button class="btn small primary" data-a="y"' + BTN + '>Possible</button><button class="btn small primary" data-a="n"' + BTN + '>Impossible</button>' +
      '<button class="btn small" data-a="next"' + BTN + '>Next output</button><button class="btn small" data-a="r"' + BTN + '>Reset score</button>' +
      '<span>Score: ' + score.ok + ' / ' + score.n + '</span></div>' +
      '<div class="lab-out">' + fb + '</div>';
    el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { prog = b.getAttribute('data-p'); fresh(); }; });
    function ans(v) { if (answered === null) { score.n++; if (v === cur.possible) score.ok++; } answered = v; paint(); }
    el.querySelector('[data-a="y"]').onclick = function () { ans(true); };
    el.querySelector('[data-a="n"]').onclick = function () { ans(false); };
    el.querySelector('[data-a="next"]').onclick = fresh;
    el.querySelector('[data-a="r"]').onclick = function () { score = { ok: 0, n: 0 }; fresh(); };
  }
  fresh();
};

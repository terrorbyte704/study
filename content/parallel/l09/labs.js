// Lecture 9 labs: (1) potential final values of a shared variable under schedule(static, chunk)
//                 (2) value of var after the region for private / firstprivate / lastprivate / shared+critical
labs.lastwrite = function (el, u) {
  var st;
  function fresh() {
    var T = u.rand(2, 4, 1), chunk = u.rand(2, 6, 1), N = u.rand(T * chunk - chunk + 1, T * chunk + 2 * chunk, 1);
    var last = {}, chunks = [];
    for (var s = 0, p = 0; s < N; s += chunk, p++) {
      var e = Math.min(N - 1, s + chunk - 1), t = p % T;
      chunks.push({ s: s, e: e, t: t });
      last[t] = e;
    }
    var vals = Object.keys(last).map(function (k) { return last[k]; }).sort(function (a, b) { return a - b; });
    st = { T: T, chunk: chunk, N: N, chunks: chunks, last: last, vals: vals };
    paint(false, '', '');
  }
  function steps() {
    var per = {};
    st.chunks.forEach(function (c) { (per[c.t] = per[c.t] || []).push(c.s + (c.e > c.s ? '–' + c.e : '')); });
    return '<ol class="steps"><li><b>Chunks of ' + st.chunk + ', dealt in thread order:</b> ' +
      Object.keys(per).map(function (t) { return 'T' + t + ' → {' + per[t].join(', ') + '}'; }).join('; ') + '</li>' +
      '<li><b>Each thread runs its iterations in order</b>, so its last write is its last iteration: ' +
      Object.keys(st.last).map(function (t) { return 'T' + t + ' writes ' + st.last[t] + ' last'; }).join(', ') + '.</li>' +
      '<li><b>Any thread may be the last to write</b> the shared v → potential values: <b>' + st.vals.join(', ') + '</b>.</li></ol>';
  }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: potential values of a shared variable</div>' +
      '<div><code>omp_set_num_threads(' + st.T + ');</code> <code>#pragma omp parallel for schedule(static, ' + st.chunk + ')</code> over <code>for (i = 0; i &lt; ' + st.N + '; i++) v = i;</code> with <code>v</code> shared. Which values can <code>v</code> have after the loop?</div>' +
      '<div class="t-muted">How to do it: 1. give the iterations to the threads in groups of ' + st.chunk + ' (T0, T1, … and then T0 again). 2. For each thread write down its last iteration. Type those numbers with commas between them.</div>' +
      '<div class="lab-row"><input type="text" data-k="a" style="width:12em" placeholder="e.g. 5, 11, 15"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    el.querySelector('[data-k="a"]').value = keep || '';
    el.querySelector('[data-a="c"]').onclick = function () {
      var raw = el.querySelector('[data-k="a"]').value;
      var got = raw.split(/[^0-9]+/).filter(function (s) { return s !== ''; }).map(Number)
        .filter(function (x, i, arr) { return arr.indexOf(x) === i; }).sort(function (a, b) { return a - b; });
      var ok = got.join(',') === st.vals.join(',');
      paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. List the LAST iteration of each thread that has work.</div>', raw);
    };
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, '', el.querySelector('[data-k="a"]').value); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  fresh();
};

labs.sharing = function (el, u) {
  var kinds = ['private', 'firstprivate', 'lastprivate', 'shared'];
  var st;
  function fresh() {
    var kind = kinds[u.rand(0, 3, 1)], V = u.rand(2, 20, 1), N = u.rand(3, 8, 1), k = u.rand(2, 9, 1);
    var body, ans, why;
    if (kind === 'shared') {
      body = '    #pragma omp critical\n    var = var + ' + k + ';';
      ans = V + N * k;
      why = 'var is shared and every one of the ' + N + ' iterations adds ' + k + ' safely (critical): ' + V + ' + ' + N + ' × ' + k + ' = ' + ans + '.';
    } else {
      body = '    var = i * ' + k + ';';
      if (kind === 'lastprivate') { ans = (N - 1) * k; why = 'lastprivate copies the value of the sequentially last iteration (i = ' + (N - 1) + ') out: ' + (N - 1) + ' × ' + k + ' = ' + ans + '.'; }
      else { ans = V; why = kind + ' copies are discarded at the end of the region, so the outer var keeps its original value ' + V + '.'; }
    }
    st = { kind: kind, V: V, N: N, k: k, body: body, ans: ans, why: why };
    paint(false, '', '');
  }
  function paint(show, msg, keep) {
    var clause = st.kind === 'shared' ? 'shared(var)' : st.kind + '(var)';
    el.innerHTML = '<div class="lab-title">🧮 Practice: what is var after the region?</div>' +
      '<pre><code class="language-c">int var = ' + st.V + ';\n#pragma omp parallel for ' + clause + '\nfor (int i = 0; i &lt; ' + st.N + '; i++) {\n' + st.body + '\n}\nprintf("%d", var);</code></pre>' +
      '<div class="t-muted">Ask yourself: is the change made to the one original variable, or to a copy? If it is a copy, does its value come back out?</div>' +
      '<div class="lab-row">Printed value: <input type="number" data-k="a" style="width:6em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? '<ol class="steps"><li><b>Clause:</b> ' + clause + '</li><li>' + st.why + '</li></ol>' : '') + '</div>';
    el.querySelector('[data-k="a"]').value = keep || '';
    el.querySelector('[data-a="c"]').onclick = function () {
      var v = el.querySelector('[data-k="a"]').value.trim();
      var ok = v !== '' && parseInt(v, 10) === st.ans;
      paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Ask: does a value flow OUT of the region with this clause?</div>', v);
    };
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, '', el.querySelector('[data-k="a"]').value); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  fresh();
};

// Lecture 9 interactive: complete a default(none) pragma by choosing every variable's data-sharing attribute
labs.defaultNone = function (el, u) {
  var B = ' style="min-height:34px"';
  var OPTS = ['shared', 'private', 'firstprivate', 'lastprivate', 'reduction(+)', 'nothing (automatic)'];
  var LOOPIDX = { why: 'The loop index of the parallel loop is private automatically: nothing to write.', ok: ['nothing (automatic)'], meh: { 'private': 'Allowed, but not needed: the loop index of a parallel loop is private automatically.' },
    bad: 'The loop index of the parallel loop is always private; you do not (and should not) share it.' };
  var SC = [
    { title: 'p. 14: the explicit example', dir: 'parallel for',
      code: 'int n = 10;   // total iterations\nint a = 5;    // constant value\nint b = 0;    // accumulates results\n@@\nfor (int i = 0; i &lt; n; i++) {\n    b += a + i;\n}\nprintf("Final value of b: %d\\n", b);',
      goal: 'b must print the correct total (95) on every run.',
      vars: {
        n: { ok: ['shared'], meh: { firstprivate: 'Works (each copy starts at 10), but copies are pointless for a value that is only read; the slide uses shared.' },
          bad: { 'private': 'A private copy starts uninitialized, so each thread would read a garbage loop bound.', 'nothing (automatic)': 'Under default(none) a non-const variable with no attribute is a compile error.', def: 'n is only read by every thread: one shared copy is the right choice.' } },
        a: { ok: ['shared'], meh: { firstprivate: 'Works, but a read-only value needs no copies; the slide uses shared.' },
          bad: { 'private': 'The private copy would be uninitialized, so a + i adds garbage.', 'nothing (automatic)': 'a is not const here, so default(none) forces you to list it.', def: 'a is only read: shared.' } },
        b: { ok: ['reduction(+)'], meh: {},
          bad: { shared: 'All threads would do read-add-write on one b at once: a race (lost updates).', 'private': 'Each thread sums into its own uninitialized copy and the copies are thrown away: b outside stays 0.',
            firstprivate: 'Copies start at 0 but are discarded at the end: b outside stays 0.', lastprivate: 'Only the last iteration\'s private copy comes out, not the total of all iterations.',
            'nothing (automatic)': 'Under default(none) b must get an explicit attribute.', def: 'b accumulates a sum: reduction(+:b) gives private partial sums combined once at the end.' } },
        i: LOOPIDX } },
    { title: 'p. 15: const variables', dir: 'parallel for',
      code: 'const int n = 10;\nconst int a = 7;\n@@\nfor (int i = 0; i &lt; n; i++) {\n    int b = a + i;    // declared inside the loop\n    ...\n}',
      goal: 'Compile correctly with default(none), as simply as possible.',
      vars: {
        n: { ok: ['nothing (automatic)', 'shared'], meh: {}, bad: { def: 'n is const: it cannot be modified, so it is implicitly shared. Either list it in shared or omit it (the slide\'s simpler form; new compilers such as gcc 13 want it listed).' } },
        a: { ok: ['nothing (automatic)', 'shared'], meh: {}, bad: { def: 'a is const: implicitly shared, no private copies needed. Omit it or list it in shared.' } },
        b: { why: 'b is declared inside the loop body, so every thread already gets its own private b.', ok: ['nothing (automatic)'], meh: { 'private': 'Not needed: b is declared inside the loop body, so it is already private to each thread.' },
          bad: { def: 'b is declared inside the region, so it is private automatically; it cannot appear in a clause of a pragma written before it exists.' } },
        i: LOOPIDX } },
    { title: 'p. 7: shared(x) with private(y)', dir: 'parallel for',
      code: 'int x = 2;\nint y = 10;\n@@\nfor (int i = 0; i &lt; 2; i++) {\n    #pragma omp critical\n    {\n        x = x + 1;\n        printf("Inside: x = %d\\n", x);\n    }\n    y = 0;\n    printf("Inside: y = %d\\n", y);\n}\nprintf("Outside: x = %d\\n", x);\nprintf("Outside: y = %d\\n", y);',
      goal: 'Print Outside: x = 4 and Outside: y = 10.',
      vars: {
        x: { ok: ['shared'], meh: { 'reduction(+)': 'Would also end at 4, but the Inside lines would show private partial values; the slide protects the shared x with critical instead.' },
          bad: { 'private': 'The increments go to private copies that are discarded: Outside x stays 2.', firstprivate: 'Copies start at 2 and are discarded: Outside x stays 2.',
            lastprivate: 'Only the last iteration\'s private copy (uninitialized + 1) comes out: garbage.', 'nothing (automatic)': 'default(none) demands an attribute for x.', def: 'Both increments must land on one x: shared (the critical makes it safe).' } },
        y: { ok: ['private'], meh: { firstprivate: 'Works, but copying 10 in is pointless because y is set to 0 before it is used.' },
          bad: { shared: 'Both threads write 0 into the one y, so Outside y = 0, not 10.', lastprivate: 'The last iteration\'s y (0) is copied out: Outside y = 0.',
            'reduction(+)': 'reduction is for accumulating a result (sum, product, min/max); y is just a per-thread scratch value.', 'nothing (automatic)': 'default(none) demands an attribute for y.', def: 'Each thread needs its own y and the outer 10 must survive: private.' } },
        i: LOOPIDX } },
    { title: 'p. 9: a value must flow IN', dir: 'parallel',
      code: 'int var = 13;\n@@\n{\n    printf("Inside parallel region: var = %d\\n", var);\n    var = var + 5;\n}\nprintf("After exiting parallel region: var = %d\\n", var);',
      goal: 'Every thread prints 13 inside, and 13 is printed after the region.',
      vars: {
        var: { ok: ['firstprivate'], meh: {},
          bad: { 'private': 'A private copy starts uninitialized: the Inside lines would print garbage, not 13.', shared: 'All threads change the one var: later threads print 18, 23, … and the value after the region changes (and it is a race).',
            lastprivate: 'lastprivate copies a value OUT (and only for loops); it does not copy 13 in.', 'reduction(+)': 'Each copy would start at 0 (the identity of +), so the Inside lines print 0.',
            'nothing (automatic)': 'default(none) demands an attribute for var.', def: 'Value IN, nothing OUT: firstprivate.' } } } },
    { title: 'p. 11: a value must flow OUT', dir: 'parallel for',
      code: 'int var = 10;\n@@\nfor (int i = 0; i &lt; 5; i++) {\n    var = i + 1;\n    printf("Inside loop (thread %d): var = %d, iteration = %d\\n",\n           omp_get_thread_num(), var, i);\n}\nprintf("After parallel region: var = %d\\n", var);',
      goal: 'After the loop, print the value from the sequentially last iteration (var = 5).',
      vars: {
        var: { ok: ['lastprivate'], meh: {},
          bad: { shared: 'A shared var is written by every thread: the final value is whichever thread wrote last (a race), not necessarily 5.', 'private': 'Private copies are discarded: 10 is printed.',
            firstprivate: 'firstprivate copies 10 IN but nothing comes OUT: 10 is printed.', 'reduction(+)': 'The copies would be summed into var, not the last value: wrong meaning.',
            'nothing (automatic)': 'default(none) demands an attribute for var.', def: 'Value OUT from the last iteration in loop order: lastprivate.' } },
        i: LOOPIDX } }
  ];
  var cur = 0, pick = {}, shown = '';
  function pragma() {
    var sc = SC[cur], g = { shared: [], 'private': [], firstprivate: [], lastprivate: [], red: [] };
    Object.keys(sc.vars).forEach(function (v) {
      var p = pick[v]; if (!p || p === 'nothing (automatic)') return;
      if (p === 'reduction(+)') g.red.push(v); else g[p].push(v);
    });
    var s = '#pragma omp ' + sc.dir + ' default(none)';
    ['shared', 'private', 'firstprivate', 'lastprivate'].forEach(function (k) { if (g[k].length) s += ' ' + k + '(' + g[k].join(', ') + ')'; });
    if (g.red.length) s += ' reduction(+:' + g.red.join(', ') + ')';
    return s;
  }
  function judge(v) {
    var r = SC[cur].vars[v], p = pick[v];
    if (!p) return { k: 'none', msg: 'not chosen yet.' };
    if (r.ok.indexOf(p) >= 0) return { k: 'ok', msg: r.why || (r.bad && r.bad.def) || '' };
    if (r.meh && r.meh[p]) return { k: 'meh', msg: r.meh[p] };
    var bad = r.bad || {};
    return { k: 'bad', msg: typeof bad === 'string' ? bad : (bad[p] || bad.def) };
  }
  function paint() {
    var sc = SC[cur];
    var rows = Object.keys(sc.vars).map(function (v) {
      return '<div class="lab-row"><b><code>' + v + '</code></b> ' + OPTS.map(function (o) {
        return '<button class="btn small' + (pick[v] === o ? ' primary' : '') + '"' + B + ' data-v="' + v + '" data-o="' + o + '">' + o + '</button>';
      }).join('') + '</div>';
    }).join('');
    el.innerHTML = '<div class="lab-title">🛠️ Practice: complete the <code>default(none)</code> pragma</div>' +
      '<div>Scenario ' + (cur + 1) + '/' + SC.length + ' (' + sc.title + '). <b>Goal:</b> ' + sc.goal + ' Under the code, choose one button for every variable. Your choices are written into the pragma line. Then press Check.</div>' +
      '<div class="t-muted">"nothing (automatic)" means: you do not have to list this variable. ✅ = right, ⚠️ = works but not the best choice, ❌ = wrong.</div>' +
      '<pre><code class="language-c">' + sc.code.replace('@@', '<b>' + pragma() + '</b>') + '</code></pre>' + '<div class="lab-row">Your line: <code>' + pragma() + '</code></div>' + rows +
      '<div class="lab-row"><button class="btn small primary"' + B + ' data-a="c">Check</button><button class="btn small"' + B + ' data-a="s">Show answer</button><button class="btn small"' + B + ' data-a="r">Reset</button><button class="btn small"' + B + ' data-a="n">Next scenario</button></div>' +
      '<div class="lab-out">' + shown + '</div>';
    el.querySelectorAll('[data-v]').forEach(function (b) {
      b.onclick = function () { var v = b.getAttribute('data-v'), o = b.getAttribute('data-o'); pick[v] = pick[v] === o ? undefined : o; shown = ''; paint(); };
    });
    el.querySelector('[data-a="c"]').onclick = function () {
      var vs = Object.keys(sc.vars), res = vs.map(function (v) { return [v, judge(v)]; });
      var good = res.every(function (r) { return r[1].k === 'ok' || r[1].k === 'meh'; });
      shown = (good ? '<div class="ok-msg">✅ This pragma compiles and meets the goal.</div>' : '<div class="bad-msg">❌ Not yet. Look at the variables marked ❌.</div>') +
        '<ul>' + res.map(function (r) {
          var icon = { ok: '✅', meh: '⚠️', bad: '❌', none: '⚪' }[r[1].k];
          return '<li>' + icon + ' <code>' + r[0] + '</code>: ' + r[1].msg + '</li>';
        }).join('') + '</ul>';
      paint();
    };
    el.querySelector('[data-a="s"]').onclick = function () {
      Object.keys(sc.vars).forEach(function (v) { pick[v] = sc.vars[v].ok[0]; });
      shown = '<ul>' + Object.keys(sc.vars).map(function (v) {
        var r = sc.vars[v];
        return '<li><code>' + v + '</code> → <b>' + r.ok.join(' or ') + '</b>. ' + (r.why || r.bad.def || '') + '</li>';
      }).join('') + '</ul>';
      paint();
    };
    el.querySelector('[data-a="r"]').onclick = function () { pick = {}; shown = ''; paint(); };
    el.querySelector('[data-a="n"]').onclick = function () { cur = (cur + 1) % SC.length; pick = {}; shown = ''; paint(); };
  }
  paint();
};

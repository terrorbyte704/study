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
      '<div><code>omp_set_num_threads(' + st.T + ');</code> <code>#pragma omp parallel for schedule(static, ' + st.chunk + ')</code> over <code>for (i = 0; i &lt; ' + st.N + '; i++) v = i;</code> with <code>v</code> shared. Which values can <code>v</code> have after the loop? (comma-separated)</div>' +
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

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

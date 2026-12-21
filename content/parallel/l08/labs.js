// Lecture 8 lab: trace a lost update (race on a shared sum)
labs.lostupdate = function (el, u) {
  var st;
  function fresh() {
    var S = u.rand(5, 40, 1), a = u.rand(1, 9, 1), b = u.rand(1, 9, 1);
    // random interleaving of A.read, A.write, B.read, B.write keeping each thread's own order
    var ops = [], ia = 0, ib = 0;
    while (ia < 2 || ib < 2) {
      var pickA = ib >= 2 || (ia < 2 && Math.random() < 0.5);
      if (pickA) { ops.push(['A', ia === 0 ? 'read' : 'write']); ia++; }
      else { ops.push(['B', ib === 0 ? 'read' : 'write']); ib++; }
    }
    var shared = S, reg = { A: 0, B: 0 }, d = { A: a, B: b }, lines = [];
    ops.forEach(function (o, k) {
      if (o[1] === 'read') { reg[o[0]] = shared; lines.push('Thread ' + o[0] + ' reads sum → its register = ' + shared); }
      else { shared = reg[o[0]] + d[o[0]]; lines.push('Thread ' + o[0] + ' writes ' + reg[o[0]] + ' + ' + d[o[0]] + ' = ' + shared + ' → sum = ' + shared); }
    });
    st = { S: S, a: a, b: b, ops: ops, lines: lines, ans: shared, right: S + a + b };
    paint(false, '', '');
  }
  function order() {
    return st.ops.map(function (o, k) { return (k + 1) + '. ' + o[0] + '.' + o[1]; }).join(' &nbsp; ');
  }
  function steps() {
    return '<ol class="steps">' + st.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') +
      '<li><b>Final sum = ' + st.ans + '</b>; the correct total would be ' + st.S + ' + ' + st.a + ' + ' + st.b + ' = ' + st.right + '. ' +
      (st.ans === st.right ? 'This interleaving happened to be safe (one thread finished before the other read).' : 'An update was <b>lost</b>: both threads read before the other wrote.') + '</li>' +
      '<li>Fix: <code>#pragma omp atomic</code> / <code>critical</code> around the update, or <code>reduction(+:sum)</code>.</li></ol>';
  }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace a race on <code>sum</code></div>' +
      '<div>Shared <code>sum = ' + st.S + '</code>. Thread A runs <code>sum += ' + st.a + '</code> and thread B runs <code>sum += ' + st.b + '</code>, each as <b>read</b> then <b>write</b>. The steps happened in this order:</div>' +
      '<div class="lab-row"><b>' + order() + '</b></div>' +
      '<div class="lab-row">Final value of <code>sum</code>: <input type="number" data-k="a" style="width:6em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    el.querySelector('[data-k="a"]').value = keep || '';
    el.querySelector('[data-a="c"]').onclick = function () {
      var v = el.querySelector('[data-k="a"]').value.trim();
      var ok = v !== '' && parseInt(v, 10) === st.ans;
      paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Each write stores (value read earlier) + its own number, overwriting whatever is there.</div>', v);
    };
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, '', el.querySelector('[data-k="a"]').value); };
    el.querySelector('[data-a="n"]').onclick = fresh;
    u.tex(el);
  }
  fresh();
};

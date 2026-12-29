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
      if (o[1] === 'read') { reg[o[0]] = shared; lines.push('Thread ' + o[0] + ' reads sum and remembers ' + shared); }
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
      (st.ans === st.right ? 'This order happened to be safe (one thread finished before the other read).' : 'An update was <b>lost</b>: both threads read before the other wrote.') + '</li>' +
      '<li>Fix: <code>#pragma omp atomic</code> / <code>critical</code> around the update, or <code>reduction(+:sum)</code>.</li></ol>';
  }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace a race on <code>sum</code></div>' +
      '<div>Shared <code>sum = ' + st.S + '</code>. Thread A runs <code>sum += ' + st.a + '</code> and thread B runs <code>sum += ' + st.b + '</code>, in two steps: <b>read</b> (copy <code>sum</code> into the thread) and <b>write</b> (store that copy + its own number back into <code>sum</code>).</div>' +
      '<div>The steps happened in this order. <b>A.read</b> means "thread A reads sum":</div>' +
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

// Lecture 8 interactive: step two threads through sum += f with no protection / critical / atomic / reduction
labs.raceStepper = function (el, u) {
  var MODES = { none: 'no protection', critical: 'critical', atomic: 'atomic', reduction: 'reduction(+:sum)' };
  var mode = 'none', S0, F, sum, th, lock, waits, ticks, log, combined;
  var B = ' style="min-height:34px"';
  function newNums() { S0 = u.rand(5, 30, 1); F = [u.rand(1, 9, 1), u.rand(1, 9, 1)]; reset(); }
  function reset() {
    sum = S0; lock = null; waits = 0; ticks = 0; log = []; combined = false;
    th = [0, 1].map(function () { return { pc: 0, reg: null, priv: 0, f: null, readVal: null }; });
  }
  function ops() { return mode === 'atomic' ? ['compute', 'atomic'] : ['compute', 'read', 'add', 'write']; }
  function opLabel(op) {
    if (op === 'compute') return 'f = Function(x) <span class="t-muted">(private)</span>';
    if (op === 'atomic') return '⚛ atomic: sum ← sum + f (one indivisible step)';
    if (mode === 'reduction') return { read: 'reg ← my private sum', add: 'reg ← reg + f', write: 'my private sum ← reg' }[op];
    if (mode === 'critical') return { read: '🔒 enter, reg ← sum', add: 'reg ← reg + f', write: 'sum ← reg, 🔓 leave' }[op];
    return { read: 'reg ← sum (read)', add: 'reg ← reg + f (add)', write: 'sum ← reg (write)' }[op];
  }
  function done(t) { return th[t].pc >= ops().length; }
  function finished() { return done(0) && done(1) && (mode !== 'reduction' || combined); }
  function step(t) {
    var T = th[t], name = 'T' + t;
    if (done(t)) { log.push(name + ' has already finished its iteration.'); return; }
    var op = ops()[T.pc];
    ticks++;
    if (mode === 'critical' && op === 'read' && lock !== null && lock !== t) {
      waits++; log.push('⏳ ' + name + ' waits at the door: T' + lock + ' is inside the critical section (a wasted step).'); return;
    }
    if (op === 'compute') { T.f = F[t]; log.push(name + ' computes f = ' + T.f + ' in its private variable (can overlap with the other thread).'); }
    else if (op === 'read') {
      if (mode === 'reduction') { T.reg = T.priv; log.push(name + ' reads its <b>private</b> copy = ' + T.priv + ' (starts at 0 for +).'); }
      else { T.reg = sum; T.readVal = sum; if (mode === 'critical') lock = t; log.push(name + (mode === 'critical' ? ' locks the critical section and' : '') + ' reads shared sum = ' + sum + '.'); }
    } else if (op === 'add') { T.reg = T.reg + T.f; log.push(name + ' adds in its register: ' + (T.reg - T.f) + ' + ' + T.f + ' = ' + T.reg + '.'); }
    else if (op === 'write') {
      if (mode === 'reduction') { T.priv = T.reg; log.push(name + ' writes ' + T.reg + ' into its private copy (nobody else can see it).'); }
      else {
        var old = sum; sum = T.reg; if (mode === 'critical') lock = null;
        log.push(name + ' writes ' + T.reg + ' → shared sum = ' + sum + (old !== T.readVal ? ' <b>(overwrites ' + old + '!)</b>' : '') + (mode === 'critical' ? ' and unlocks.' : '.'));
      }
    } else if (op === 'atomic') { var o = sum; sum = sum + T.f; log.push(name + ' atomic update: sum = ' + o + ' + ' + T.f + ' = ' + sum + ' (hardware instruction; no other thread can slip in).'); }
    T.pc++;
  }
  function combine() {
    if (!(done(0) && done(1)) || combined) return;
    ticks++; var o = sum; sum = o + th[0].priv + th[1].priv; combined = true;
    log.push('End of region: the private copies are combined once: ' + o + ' + ' + th[0].priv + ' + ' + th[1].priv + ' = ' + sum + '.');
  }
  function verdict() {
    if (!finished()) {
      if (mode === 'reduction' && done(0) && done(1)) return '<div class="lab-row"><button class="btn small primary"' + B + ' data-a="comb">Combine at end of region</button></div>';
      return '';
    }
    var right = S0 + F[0] + F[1];
    var cost = ' Steps used: ' + ticks + (waits ? ' (' + waits + ' spent waiting)' : '') + '.';
    if (sum === right) {
      var why = { none: 'This order happened to be safe: one thread wrote before the other read. Try reading with both threads before either writes.',
        critical: 'Correct every time: the lock let only one thread run read-add-write at once. The price is waiting at the door (contention).',
        atomic: 'Correct every time: the update was a single indivisible step, so no thread can read in the middle. No waiting at a door, and f was still computed in parallel.',
        reduction: 'Correct every time: each thread added into its own copy with no locking; only one combine at the end touched the shared sum.' }[mode];
      return '<div class="ok-msg">✅ sum = ' + sum + ' = ' + S0 + ' + ' + F[0] + ' + ' + F[1] + '.</div><p>' + why + cost + '</p>';
    }
    return '<div class="bad-msg">❌ Lost update: sum = ' + sum + ' but should be ' + right + '.</div><p>Both threads read the old value before the other wrote, so the last write erased the other thread\'s +f. Switch to critical, atomic or reduction and try the same order.' + cost + '</p>';
  }
  function code() {
    var pre = mode === 'reduction' ? '#pragma omp parallel for reduction(+:sum)' : '#pragma omp parallel for';
    var guard = mode === 'critical' ? '    #pragma omp critical\n' : mode === 'atomic' ? '    #pragma omp atomic\n' : '';
    return pre + '\nfor (int i = 0; i &lt; n; i++) {\n    double f = Function(x);   // private\n' + guard + '    sum += f;\n}';
  }
  function tile(t) {
    var T = th[t], list = ops().map(function (op, k) {
      return '<li>' + (k < T.pc ? '✓ ' : k === T.pc ? '▶ ' : '') + opLabel(op) + '</li>';
    }).join('');
    var wait = mode === 'critical' && lock !== null && lock !== t && ops()[T.pc] === 'read';
    return '<div class="tile"><h4>Thread T' + t + ' (f = ' + F[t] + ')</h4><ol>' + list + '</ol>' +
      '<p>register = ' + (T.reg === null ? '–' : T.reg) + (mode === 'reduction' ? ' · private sum = ' + T.priv : '') + (wait ? ' · ⏳ lock held by T' + lock : '') + '</p>' +
      '<button class="btn small primary"' + B + ' data-t="' + t + '"' + (done(t) ? ' disabled' : '') + '>▶ Step T' + t + '</button></div>';
  }
  function paint() {
    var mb = Object.keys(MODES).map(function (m) { return '<button class="btn small' + (m === mode ? ' primary' : '') + '"' + B + ' data-m="' + m + '">' + MODES[m] + '</button>'; }).join('');
    el.innerHTML = '<div class="lab-title">🧪 Simulate: two threads run <code>sum += f</code></div>' +
      '<div>Two threads each add their own number f to the shared <code>sum</code>. <b>You decide the order:</b> each click on a <b>Step</b> button lets that thread do its next line (marked ▶).</div>' +
      '<div><b>1.</b> With "no protection", let both threads read before either writes: one addition gets lost. <b>2.</b> Then choose critical, atomic or reduction and try the same order again.</div>' +
      '<div class="t-muted"><b>reg</b> (register) is the place inside the CPU where a thread keeps the value it is working on. Only that thread sees it.</div>' +
      '<div class="lab-row">' + mb + '</div>' +
      '<pre><code class="language-c">' + code() + '</code></pre>' +
      '<div class="lab-row"><b>shared sum = ' + sum + '</b> <span class="t-muted">(started at ' + S0 + ')</span></div>' +
      '<div class="grid">' + tile(0) + tile(1) + '</div>' +
      '<div class="lab-row"><button class="btn small"' + B + ' data-a="bad">Play the "both read first" order</button><button class="btn small"' + B + ' data-a="reset">Reset</button><button class="btn small"' + B + ' data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + verdict() + (log.length ? '<ol class="steps">' + log.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol>' : '') + '</div>';
    el.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { mode = b.getAttribute('data-m'); reset(); paint(); }; });
    el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { step(+b.getAttribute('data-t')); paint(); }; });
    var cb = el.querySelector('[data-a="comb"]'); if (cb) cb.onclick = function () { combine(); paint(); };
    el.querySelector('[data-a="reset"]').onclick = function () { reset(); paint(); };
    el.querySelector('[data-a="new"]').onclick = function () { newNums(); paint(); };
    el.querySelector('[data-a="bad"]').onclick = function () {
      reset();
      for (var k = 0; k < 40 && !(done(0) && done(1)); k++) step(done(k % 2) ? 1 - k % 2 : k % 2);
      if (mode === 'reduction') combine();
      paint();
    };
  }
  newNums(); paint();
};

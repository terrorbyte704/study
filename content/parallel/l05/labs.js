// Lecture 5 labs: Pthreads output tracing
labs.sleeptrace = function (el, u) {
  var st;
  var OPTS = ['Good day The main', 'The main Good day', 'The main', 'Good day'];
  function fresh() {
    var a = u.rand(1, 4, 1), b = u.rand(1, 4, 1);
    while (b === a) b = u.rand(1, 4, 1);
    var join = Math.random() < 0.5;
    var ans;
    if (a < b) ans = 'Good day The main';
    else ans = join ? 'The main Good day' : 'The main';
    st = { a: a, b: b, join: join, ans: ans };
    paint(false, '');
  }
  function code() {
    return '<pre><code class="language-c">void *myfunc1(void *p) {\n    sleep(' + st.a + ');\n    printf("Good day ");\n}\nint main() {\n    pthread_create(&amp;child1, NULL, myfunc1, NULL);\n    sleep(' + st.b + ');\n    printf("The main ");\n' +
      (st.join ? '    pthread_join(child1, NULL);\n    return 0;\n' : '    exit(0);              // no join!\n') + '}</code></pre>';
  }
  function steps() {
    var first = st.a < st.b ? 'the <b>child</b> (wakes at ' + st.a + ' s)' : '<b>main</b> (wakes at ' + st.b + ' s)';
    var s = '<ol class="steps"><li><b>Given:</b> child sleeps ' + st.a + ' s, main sleeps ' + st.b + ' s; main ' + (st.join ? '<b>joins</b> the child' : 'calls <b>exit(0)</b> without joining') + '.</li>' +
      '<li><b>Who wakes first?</b> ' + first + ' prints first.</li>';
    if (st.a < st.b) s += '<li><b>Child</b> prints "Good day " at ' + st.a + ' s; main prints "The main " at ' + st.b + ' s.</li>';
    else if (st.join) s += '<li>Main prints "The main " at ' + st.b + ' s, then <b>waits in pthread_join</b> until the child prints "Good day " at ' + st.a + ' s.</li>';
    else s += '<li>Main prints "The main " at ' + st.b + ' s and then <b>exit(0) ends the whole process</b> before the child wakes at ' + st.a + ' s → the child never prints.</li>';
    return s + '</ol><div class="ok-msg">Probable output: <b>' + st.ans + '</b></div>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: predict the output (sleep + join)</div><div>Write down when each thread prints, sort by time, then check the last lines of main: does it wait (<code>pthread_join</code>) or end everything (<code>exit</code>)? Choose what appears on the screen.</div>' + code() +
      '<div class="lab-row">Probable output: <select data-k="o"><option value="">— choose —</option>' +
      OPTS.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="o"]').value;
    var msg = v === st.ans ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Compare the two sleep times, then ask: does main wait (join) or end the process (exit)?</div>';
    paint(false, msg);
    el.querySelector('[data-k="o"]').value = v;
  }
  fresh();
};

labs.passval = function (el, u) {
  var st;
  function fresh() {
    var v0 = u.rand(2, 9, 1), k = u.rand(1, 4, 1), kind = u.rand(0, 2, 1);
    var g = v0 + k, num;
    if (kind === 0) num = v0 + g;
    else if (kind === 1) num = g + g;
    else num = v0 * g;
    st = { v0: v0, k: k, kind: kind, g: g, num: num };
    paint(false, '');
  }
  function lines() {
    var inc = st.k === 1 ? 'i++;' : 'i += ' + st.k + ';';
    if (st.kind === 0) return ['int num = *pp;', inc, 'num = num + i;'];
    if (st.kind === 1) return [inc, 'int num = *pp;', 'num = num + i;'];
    return ['int num = *pp;', inc, 'num = num * i;'];
  }
  function code() {
    return '<pre><code class="language-c">int i = ' + st.v0 + ';                 // global\nvoid *myfunc1(void *p) {\n    int *pp = (int *)p;\n' +
      lines().map(function (l) { return '    ' + l + '\n'; }).join('') +
      '    printf("%d %d", num, i);\n}\nint main() {\n    pthread_create(&amp;child1, NULL, myfunc1, &amp;i);\n    pthread_join(child1, NULL);\n}</code></pre>';
  }
  function steps() {
    var s = '<ol class="steps"><li><b>Given:</b> global $i = ' + st.v0 + '$; the thread gets $pp = \\&amp;i$.</li>';
    if (st.kind === 0) s += '<li><code>num = *pp</code> → $num = ' + st.v0 + '$ (copy taken now)</li><li>increment → $i = ' + st.v0 + ' + ' + st.k + ' = ' + st.g + '$</li><li>$num = ' + st.v0 + ' + ' + st.g + ' = ' + st.num + '$</li>';
    else if (st.kind === 1) s += '<li>increment first → $i = ' + st.v0 + ' + ' + st.k + ' = ' + st.g + '$</li><li><code>num = *pp</code> reads the <b>new</b> value → $num = ' + st.g + '$</li><li>$num = ' + st.g + ' + ' + st.g + ' = ' + st.num + '$</li>';
    else s += '<li><code>num = *pp</code> → $num = ' + st.v0 + '$</li><li>increment → $i = ' + st.g + '$</li><li>$num = ' + st.v0 + ' \\times ' + st.g + ' = ' + st.num + '$</li>';
    return s + '</ol><div class="ok-msg">Output: <b>' + st.num + ' ' + st.g + '</b></div>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace a value passed by pointer</div><div>Go through the thread function line by line and note <code>num</code> and <code>i</code> after each line. Then type the two numbers that <code>printf</code> shows.</div>' + code() +
      '<div class="lab-row">num printed <input type="number" step="1" data-k="n"> i printed <input type="number" step="1" data-k="i"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var n = el.querySelector('[data-k="n"]').value.trim(), i = el.querySelector('[data-k="i"]').value.trim();
    var ok = n !== '' && i !== '' && parseInt(n, 10) === st.num && parseInt(i, 10) === st.g;
    var msg = ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Write the value of num and i after every line; remember num is a copy taken when *pp is read.</div>';
    paint(false, msg);
    el.querySelector('[data-k="n"]').value = n; el.querySelector('[data-k="i"]').value = i;
  }
  fresh();
};

// Interactive: step two threads through counter += 1 (read → add → write) and watch a race, a mutex, and a deadlock
labs.raceStep = function (el, u) {
  var BTN = ' style="min-height:34px"';
  var R = { k: 'read', t: 'tmp = counter;  // read' }, A = { k: 'add', t: 'tmp = tmp + 1;  // add' }, W = { k: 'write', t: 'counter = tmp;  // write' };
  var L = { k: 'lock', t: 'pthread_mutex_lock(&amp;lock);' };
  var MODES = {
    none: { label: 'No mutex', lines: [R, A, W] },
    mutex: { label: 'With mutex', lines: [L, R, A, W, { k: 'unlock', t: 'pthread_mutex_unlock(&amp;lock);' }] },
    nounlock: { label: 'Unlock forgotten', lines: [L, R, A, W, { k: 'ret', t: 'return NULL; // no unlock!' }] }
  };
  var mode = 'none', st;
  function other(n) { return n === 'A' ? 'B' : 'A'; }
  function reset() {
    st = { counter: 0, holder: null, log: [], th: { A: { pc: 0, tmp: null, blocked: false }, B: { pc: 0, tmp: null, blocked: false } } };
    paint();
  }
  function lines() { return MODES[mode].lines; }
  function done(n) { return st.th[n].pc >= lines().length; }
  function step(n) {
    var t = st.th[n], o = st.th[other(n)], ln = lines();
    if (done(n)) { st.log.push('Thread ' + n + ' has already finished: tap the other thread.'); return; }
    var k = ln[t.pc].k;
    if (k === 'lock') {
      if (st.holder && st.holder !== n) {
        t.blocked = true;
        st.log.push('⏸ ' + n + ' calls pthread_mutex_lock, but ' + st.holder + ' holds the lock → ' + n + ' <b>waits</b> (nothing else happens).');
        return;
      }
      st.holder = n; t.blocked = false;
      st.log.push('🔒 ' + n + ' locks the mutex and enters the critical section.');
    } else if (k === 'read') {
      t.tmp = st.counter;
      st.log.push(n + ' <b>reads</b> counter = ' + st.counter + ' into its own private tmp.');
    } else if (k === 'add') {
      t.tmp += 1;
      st.log.push(n + ' computes tmp = ' + t.tmp + ' — only in ' + n + '\'s copy; the shared counter is still ' + st.counter + '.');
    } else if (k === 'write') {
      var stale = o.tmp !== null && o.pc > 0 && ln[o.pc] && (ln[o.pc].k === 'add' || ln[o.pc].k === 'write');
      st.counter = t.tmp;
      st.log.push(n + ' <b>writes</b> counter = ' + st.counter + '.' + (stale ? ' ⚠️ ' + other(n) + ' already read the OLD value, so its later write will overwrite this update.' : ''));
    } else if (k === 'unlock') {
      st.holder = null;
      st.log.push('🔓 ' + n + ' unlocks: the other thread may now enter.');
      o.blocked = false;
    } else {
      st.log.push(n + ' returns <b>still holding the lock</b> — pthread_mutex_unlock was never called.');
    }
    t.pc++;
  }
  function verdict() {
    var a = done('A'), b = done('B');
    if (a && b) {
      if (st.counter === 2) return '<div class="ok-msg">✅ Both increments counted: counter = 2. ' + (mode === 'none' ? 'This order happened to be safe (one thread finished its write before the other read) — but nothing forces that order. Try to break it.' : 'The mutex made read → add → write of one thread finish before the other thread could read.') + '</div>';
      return '<div class="bad-msg">❌ Lost update: counter = 1, expected 2. Both threads read 0 before either wrote, so the second write overwrote the first. That is a <b>race condition</b>: the result depends on the timing of the threads. Now switch to <b>With mutex</b> and try the same taps.</div>';
    }
    if (mode === 'nounlock') {
      var stuck = st.th.A.blocked ? 'A' : (st.th.B.blocked ? 'B' : null);
      if (stuck && done(other(stuck))) return '<div class="bad-msg">❌ Deadlock: ' + other(stuck) + ' finished but never unlocked, so ' + stuck + ' waits at pthread_mutex_lock <b>forever</b>, and main waits in pthread_join forever → the program freezes (like "Job 1 has started / Job 1 has finished" and then nothing).</div>';
    }
    return '';
  }
  function threadBox(n) {
    var t = st.th[n], ln = lines();
    var status = done(n) ? 'finished' : (t.blocked ? 'waiting for the lock' : 'ready');
    var code = ln.map(function (l, i) { return (i === t.pc ? '▶ ' : '  ') + l.t; }).join('\n') + (done(n) ? '\n▶ (finished)' : '');
    return '<div style="flex:1 1 240px;min-width:0"><b>Thread ' + n + '</b> · ' + status + ' · tmp = ' + (t.tmp === null ? '?' : t.tmp) +
      '<pre style="margin:.3rem 0"><code class="language-c">' + code + '</code></pre></div>';
  }
  function paint() {
    var modeBtns = Object.keys(MODES).map(function (m) { return '<button class="btn small' + (m === mode ? ' primary' : '') + '" data-m="' + m + '"' + BTN + '>' + MODES[m].label + '</button>'; }).join('');
    el.innerHTML = '<div class="lab-title">🧵 Simulate: two threads run <code>counter += 1</code></div>' +
      '<div><b>How to read it:</b> ▶ marks the line the thread runs next. <code>tmp</code> is the private copy inside each thread (? = nothing read yet), and <b>Shared counter</b> is the real variable in memory. Both threads add 1, so the right final value is 2.</div>' +
      '<div><b>What to do:</b> 1) In <b>No mutex</b>, find a tap order that ends with counter = 1 (or tap <b>Show the race order</b>). 2) Try the same order in <b>With mutex</b>. 3) In <b>Unlock forgotten</b>, finish A first and then tap Step B.</div>' +
      '<div class="lab-row">Version: ' + modeBtns + '</div>' +
      '<div class="lab-row" style="align-items:flex-start">' + threadBox('A') + threadBox('B') + '</div>' +
      '<div class="lab-row"><b>Shared counter = ' + st.counter + '</b>' + (mode === 'none' ? '' : ' · lock held by: <b>' + (st.holder || 'nobody') + '</b>') + '</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="A"' + BTN + '>Step A ▶</button><button class="btn small primary" data-a="B"' + BTN + '>Step B ▶</button>' +
      '<button class="btn small" data-a="race"' + BTN + '>Show the race order</button><button class="btn small" data-a="r"' + BTN + '>Reset</button></div>' +
      '<div class="lab-out">' + verdict() + (st.log.length ? '<ol class="steps">' + st.log.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') + '</div>';
    el.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { mode = b.getAttribute('data-m'); reset(); }; });
    el.querySelector('[data-a="A"]').onclick = function () { step('A'); paint(); };
    el.querySelector('[data-a="B"]').onclick = function () { step('B'); paint(); };
    el.querySelector('[data-a="r"]').onclick = reset;
    el.querySelector('[data-a="race"]').onclick = function () {
      reset();
      var order = mode === 'none' ? ['A', 'B', 'A', 'A', 'B', 'B'] : ['A', 'A', 'B', 'A', 'A', 'B'];
      st.log.push('<i>Replaying ' + (mode === 'none' ? 'A read, B read, A add, A write, B add, B write' : 'A lock, A read, then B tries to get in, then A add, A write, then B again') + ':</i>');
      order.forEach(step);
      if (mode === 'mutex') st.log.push('<i>Same kind of overlap, but B could not read until the lock was free. Keep tapping to finish.</i>');
      if (mode === 'nounlock') st.log.push('<i>B cannot get in while A holds the lock. Keep tapping A, then B: does A ever release it?</i>');
      paint();
    };
  }
  reset();
};

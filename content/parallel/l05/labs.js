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
    el.innerHTML = '<div class="lab-title">🧮 Practice: predict the output (sleep + join)</div>' + code() +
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
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace a value passed by pointer</div>' + code() +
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

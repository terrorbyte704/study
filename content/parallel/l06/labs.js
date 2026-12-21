// Lecture 6 labs: OpenMP output values and line counting
labs.ompvals = function (el, u) {
  var st;
  function fresh() {
    var kind = u.rand(0, 3, 1);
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
    el.innerHTML = '<div class="lab-title">🧮 Practice: what value is printed?</div><pre><code class="language-c">' + st.code + '</code></pre>' +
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
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Which clause is it: reduction, critical sum of IDs, lastprivate, or atomic?</div>');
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
    el.innerHTML = '<div class="lab-title">🧮 Practice: how many lines are printed?</div><pre><code class="language-c">' + code() + '</code></pre>' +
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

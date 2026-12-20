// Lecture 14 lab: trace an AsyncTask (how often onProgressUpdate runs and what it receives last)
labs.asynctrace = function (el, u) {
  var st;
  function fresh() {
    var n = u.rand(4, 20, 1), k = u.rand(2, 4, 1);
    var vals = [];
    for (var i = 1; i <= n; i++) { if (i % k === 0) vals.push({ i: i, v: Math.floor(i * 100 / n) }); }
    st = { n: n, k: k, vals: vals, count: vals.length, last: vals.length ? vals[vals.length - 1].v : 0 };
    paint(false, '');
  }
  function code() {
    return '<pre><code class="language-java">new MyTask().execute(' + st.n + ');\n\n' +
      'protected String doInBackground(Integer... p) {   // background thread\n' +
      '    int n = p[0];\n' +
      '    for (int i = 1; i &lt;= n; i++) {\n' +
      '        if (i % ' + st.k + ' == 0) publishProgress(i * 100 / n);   // int division\n' +
      '    }\n' +
      '    return "Done " + n;\n' +
      '}\n' +
      'protected void onProgressUpdate(Integer... v) { bar.setProgress(v[0]); }  // UI thread</code></pre>';
  }
  function steps() {
    var rows = st.vals.map(function (o) { return '<li>$i = ' + o.i + '$ → publishProgress($\\lfloor ' + o.i + ' \\times 100 / ' + st.n + ' \\rfloor = ' + o.v + '$) → onProgressUpdate receives ' + o.v + '</li>'; }).join('');
    return '<ol class="steps"><li><b>Given:</b> <code>execute(' + st.n + ')</code> so <code>p[0] = ' + st.n + '</code>; progress is published when $i$ is a multiple of ' + st.k + '.</li>' + rows +
      '<li><b>Count:</b> multiples of ' + st.k + ' from 1 to ' + st.n + ' $= \\lfloor ' + st.n + ' / ' + st.k + ' \\rfloor = ' + st.count + '$ calls</li>' +
      '<li><b>Last value:</b> ' + st.last + '. Then <code>onPostExecute</code> receives "Done ' + st.n + '" on the UI thread.</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace an AsyncTask</div>' + code() +
      '<div>How many times is <code>onProgressUpdate</code> called, and what is the last value it receives?</div>' +
      '<div class="lab-row">calls <input type="number" step="1" data-k="c"> last value <input type="number" step="1" data-k="l"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var a = el.querySelector('[data-k="c"]').value.trim(), b = el.querySelector('[data-k="l"]').value.trim();
    var ok = a !== '' && b !== '' && parseInt(a, 10) === st.count && parseInt(b, 10) === st.last;
    var msg = ok ? '<div class="ok-msg">✅ Correct!</div>' :
      '<div class="bad-msg">❌ Not quite: each publishProgress() call triggers exactly one onProgressUpdate() on the UI thread; Java int division drops decimals.</div>';
    paint(false, msg);
    el.querySelector('[data-k="c"]').value = a; el.querySelector('[data-k="l"]').value = b;
  }
  fresh();
};

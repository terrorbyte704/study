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

// 14.2 / 14.3 labs: find the threading bug (tap the faulty line, "A line is missing" or "No error")
(function () {
  function make(title, BANK) {
    return function (el, u) {
      var order, pos, ans, msg, score, first;
      function fresh() { order = u.shuffle(BANK.map(function (_, i) { return i; })); pos = 0; score = 0; load(); }
      function load() { ans = null; msg = ''; first = true; paint(); }
      function paint() {
        var it = BANK[order[pos]];
        el.innerHTML = '<div class="lab-title">\ud83d\udc1e ' + title + ' (' + (pos + 1) + '/' + BANK.length + ', first-try correct ' + score + ')</div>' +
          '<div><b>Goal:</b> ' + it.task + ' Tap the line that is wrong, or a button below the code.</div>' +
          '<div class="lab-row" style="flex-direction:column;align-items:stretch;gap:.3rem">' + it.lines.map(function (l, i) {
            return '<button class="btn small' + (ans === i ? ' on' : '') + '" data-l="' + i + '" style="justify-content:flex-start;text-align:left;white-space:pre-wrap;word-break:break-all;font-family:var(--mono)">' + u.esc(l) + '</button>';
          }).join('') + '</div>' +
          '<div class="lab-row"><button class="btn small' + (ans === 'missing' ? ' on' : '') + '" data-l="missing">A line is missing</button><button class="btn small' + (ans === 'none' ? ' on' : '') + '" data-l="none">No error</button></div>' +
          '<div class="lab-row"><button class="btn small" data-a="s">Show answer</button><button class="btn small primary" data-a="n">Next snippet</button><button class="btn small" data-a="r">Reset</button></div>' +
          '<div class="lab-out">' + msg + '</div>';
        Array.prototype.forEach.call(el.querySelectorAll('[data-l]'), function (b) {
          b.onclick = function () { var v = b.getAttribute('data-l'); pick(/^\d+$/.test(v) ? +v : v); };
        });
        el.querySelector('[data-a="s"]').onclick = function () { first = false; ans = it.bad; msg = reveal(it); paint(); };
        el.querySelector('[data-a="n"]').onclick = function () { pos = (pos + 1) % BANK.length; load(); };
        el.querySelector('[data-a="r"]').onclick = fresh;
      }
      function reveal(it) {
        var where = it.bad === 'missing' ? 'A line is missing.' : (it.bad === 'none' ? 'There is no error.' : 'The faulty line is: <code>' + u.esc(it.lines[it.bad].trim()) + '</code>');
        return '<div><b>' + where + '</b></div><div>' + it.why + '</div>' + (it.fix ? '<div><b>Fix:</b></div><pre><code>' + u.esc(it.fix) + '</code></pre>' : '');
      }
      function pick(v) {
        var it = BANK[order[pos]];
        if (ans === v) { ans = null; msg = ''; paint(); return; }
        ans = v;
        if (v === it.bad) { if (first) score++; msg = '<div class="ok-msg">\u2705 Correct!</div>' + reveal(it); }
        else { msg = '<div class="bad-msg">\u274c Not that.</div><div>' + (typeof v === 'number' ? 'That line is fine here. ' : '') + '<b>Hint:</b> ' + it.hint + '</div>'; }
        first = false;
        paint();
      }
      fresh();
    };
  }
  var UI = [
    { task: 'Download data in the background and show it in <code>textView</code>.',
      lines: ['new Thread(new Runnable() {', '    public void run() {', '        String data = downloadData();', '        textView.setText(data);', '    }', '}).start();'],
      bad: 3, hint: 'Which thread is running this code, and which thread may touch views?',
      why: '<code>run()</code> executes on the <b>worker thread</b>; a view may only be touched from the <b>UI thread</b>, so <code>setText</code> here throws an exception. Keep the slow work in the worker, hand only the UI update back.',
      fix: 'final String data = downloadData();\ntextView.post(new Runnable() {\n    public void run() { textView.setText(data); }   // UI thread\n});' },
    { task: 'Download data and show it, without freezing the app.',
      lines: ['protected void onCreate(Bundle savedInstanceState) {', '    super.onCreate(savedInstanceState);', '    setContentView(R.layout.activity_main);', '    String data = downloadData();   // network, takes 6 s', '    textView.setText(data);', '}'],
      bad: 3, hint: 'onCreate() runs on the main thread. What happens while a slow network call runs there?',
      why: 'A network operation on the main thread inside <code>onCreate()</code> blocks the UI; if the app cannot respond to an input event within <b>5 seconds</b>, Android shows the <b>ANR</b> dialog. Network work belongs in a <b>worker thread</b>.',
      fix: 'new Thread(new Runnable() {\n    public void run() {\n        final String data = downloadData();\n        runOnUiThread(new Runnable() { public void run() { textView.setText(data); } });\n    }\n}).start();' },
    { task: 'Download data in the background and show it in <code>textView</code>.',
      lines: ['new Thread(new Runnable() {', '    public void run() {', '        final String data = downloadData();', '        textView.post(new Runnable() {', '            public void run() {', '                textView.setText(data);', '            }', '        });', '    }', '}).start();'],
      bad: 'none', hint: 'Check which thread each line runs on.',
      why: 'Correct (Fix 1): the slow <code>downloadData()</code> runs on the worker thread, and <code>View.post</code> queues the <code>setText</code> so it runs on the UI thread.' },
    { task: 'Download data in the background and show it in <code>textView</code> (inside an Activity).',
      lines: ['new Thread(new Runnable() {', '    public void run() {', '        runOnUiThread(new Runnable() {', '            public void run() {', '                String data = downloadData();', '                textView.setText(data);', '            }', '        });', '    }', '}).start();'],
      bad: 4, hint: 'Everything inside runOnUiThread runs on the UI thread. Is all of it short?',
      why: 'No crash, but the slow download now runs <b>inside the UI-thread Runnable</b>, so the UI freezes again (ANR risk). Only the view update belongs in <code>runOnUiThread</code>.',
      fix: 'final String data = downloadData();          // worker thread\nrunOnUiThread(new Runnable() {\n    public void run() { textView.setText(data); }   // UI thread\n});' },
    { task: 'Update the label when a broadcast arrives.',
      lines: ['public void onReceive(Context context, Intent intent) {', '    String data = downloadData();   // network, takes 15 s', '    label.setText(data);', '}'],
      bad: 1, hint: 'Broadcast receivers also start on the main thread. What is the limit for onReceive()?',
      why: '<code>onReceive()</code> runs on the main thread; a receiver that has not finished within <b>10 seconds</b> triggers an ANR. Long work must not be done in the receiver.' },
    { task: 'Show the result of a background download using a ready-made UI-thread method.',
      lines: ['new Thread(new Runnable() {', '    public void run() {', '        final String data = downloadData();', '        textView.post(new Runnable() {', '            public void run() {', '            }', '        });', '    }', '}).start();'],
      bad: 'missing', hint: 'Does anything ever change on the screen?',
      why: 'The Runnable given to <code>post</code> is empty, so the data is downloaded but never shown. The <code>textView.setText(data);</code> line belongs inside it.',
      fix: '        textView.post(new Runnable() {\n            public void run() {\n                textView.setText(data);   // the missing line\n            }\n        });' }
  ];
  var TASK = [
    { task: 'Show "Loading i" while the task loops.',
      lines: ['protected String doInBackground(String... params) {', '    for (int i = 0; i < 5; i++) {', '        textView.setText("Loading " + i);', '    }', '    return "done";', '}'],
      bad: 2, hint: 'Which thread does doInBackground run on?',
      why: '<code>doInBackground</code> runs on the <b>background thread</b>, so it must not touch views. Call <code>publishProgress(i)</code> and update the TextView in <code>onProgressUpdate</code> (UI thread).',
      fix: 'publishProgress(i);   // in doInBackground\n\nprotected void onProgressUpdate(Integer... values) {\n    textView.setText("Loading " + values[0]);   // UI thread\n}' },
    { task: 'Report progress to the progress bar.',
      lines: ['protected String doInBackground(String... params) {', '    int i = 50;', '    onProgressUpdate(i);', '    return "some string";', '}'],
      bad: 2, hint: 'Which callbacks may you call yourself?',
      why: 'Never call <code>onPreExecute</code>, <code>doInBackground</code>, <code>onProgressUpdate</code> or <code>onPostExecute</code> manually. Call <code>publishProgress(i)</code>; Android then invokes <code>onProgressUpdate</code> on the UI thread.',
      fix: 'publishProgress(i);' },
    { task: 'Run the task twice with two different strings.',
      lines: ['MyTask task = new MyTask();', 'task.execute("first");', 'task.execute("second");'],
      bad: 2, hint: 'How many times can one AsyncTask instance be executed?',
      why: 'A task can be <b>executed only once</b>; a second <code>execute()</code> on the same object throws an exception. Create a new instance.',
      fix: 'new MyTask().execute("second");' },
    { task: 'Declare a task that needs no parameters, progress or result.',
      lines: ['private class MyTask extends AsyncTask<void, void, void> {', '    protected Void doInBackground(Void... params) { return null; }', '}'],
      bad: 0, hint: 'Can a Java generic type parameter be a primitive keyword?',
      why: 'Unused types are marked with the class <b><code>Void</code></b> (capital V); generics cannot take the keyword <code>void</code>.',
      fix: 'private class MyTask extends AsyncTask<Void, Void, Void> {' },
    { task: 'Return the result to onPostExecute.',
      lines: ['protected String doInBackground(String... params) {', '    String myString = params[0];', '    publishProgress(0);', '}'],
      bad: 'missing', hint: 'What does onPostExecute receive, and where does it come from?',
      why: 'The result of the computation <b>must be returned</b> by <code>doInBackground</code>; it becomes the parameter of <code>onPostExecute</code>. Without a <code>return</code> the String method does not compile.',
      fix: '    return "some string";   // Result \u2192 onPostExecute' },
    { task: 'Class <code>MyTask extends AsyncTask&lt;String, Integer, String&gt;</code>: show the result.',
      lines: ['protected String doInBackground(String... params) { return "some string"; }', 'protected void onProgressUpdate(Integer... values) { }', 'protected void onPostExecute(Integer result) {', '    textView.setText(result);', '}'],
      bad: 2, hint: 'Match each method to the generic types &lt;Params, Progress, Result&gt;.',
      why: 'The third generic type (<b>Result</b>) is <code>String</code>, so the parameter must be <code>onPostExecute(String result)</code>; <code>Integer</code> is the Progress type.',
      fix: 'protected void onPostExecute(String result) {' },
    { task: 'Start the task from a worker thread you created.',
      lines: ['new Thread(new Runnable() {', '    public void run() {', '        new MyTask().execute("my string paramater");', '    }', '}).start();'],
      bad: 2, hint: 'Check the threading rules for creating and executing a task.',
      why: 'The task instance must be <b>created on the UI thread</b> and <code>execute()</code> must be <b>invoked on the UI thread</b>. AsyncTask creates its own background thread, so no extra Thread is needed.',
      fix: 'new MyTask().execute("my string paramater");   // e.g. in onCreate(), on the UI thread' },
    { task: 'Show a progress bar, download, then show the result (<code>AsyncTask&lt;String, Integer, String&gt;</code>).',
      lines: ['protected void onPreExecute() { bar.setVisibility(View.VISIBLE); }', 'protected String doInBackground(String... p) { publishProgress(50); return download(p[0]); }', 'protected void onProgressUpdate(Integer... v) { bar.setProgress(v[0]); }', 'protected void onPostExecute(String r) { textView.setText(r); }'],
      bad: 'none', hint: 'Check each method\u2019s thread and types.',
      why: 'Correct: set-up in <code>onPreExecute</code> (UI), heavy work in <code>doInBackground</code> (background), progress in <code>onProgressUpdate</code> (UI), result in <code>onPostExecute</code> (UI).' }
  ];
  labs.uibug = make('Find the bug: UI thread vs worker thread', UI);
  labs.taskbug = make('Find the bug: AsyncTask rules', TASK);
})();

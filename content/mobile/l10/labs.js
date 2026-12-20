// Lecture 10 lab: trace an ordered broadcast (priority order + abortBroadcast)
labs.ordered = function (el, u) {
  var st;
  var NAMES = ["SpamFilter", "Backup", "SmsApp", "Logger", "Notifier"];
  function fresh() {
    var pool = u.shuffle([50, 100, 150, 200, 250, 300, 400, 500]).slice(0, 4);
    var names = u.shuffle(NAMES.slice()).slice(0, 4);
    var recs = names.map(function (n, i) { return { n: n, p: pool[i], ab: false }; });
    var abortIdx = u.rand(0, 4, 1); // 4 = nobody aborts
    if (abortIdx < 4) recs[abortIdx].ab = true;
    var sorted = recs.slice().sort(function (a, b) { return b.p - a.p; });
    var got = [];
    for (var i = 0; i < sorted.length; i++) { got.push(sorted[i].n); if (sorted[i].ab) break; }
    st = { recs: recs, sorted: sorted, got: got };
    paint(false, "");
  }
  function table() {
    return '<table class="data"><thead><tr><th>Receiver</th><th>android:priority</th><th>onReceive() does</th></tr></thead><tbody>' +
      st.recs.map(function (r) {
        return '<tr><td>' + r.n + '</td><td>' + r.p + '</td><td>' + (r.ab ? 'calls <code>abortBroadcast()</code>' : 'shows a Toast') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }
  function steps() {
    var s = '<ol class="steps"><li><b>Rule:</b> ordered broadcast → one receiver at a time, highest priority first; <code>abortBroadcast()</code> stops delivery.</li>';
    s += '<li><b>Sort by priority (high → low):</b> ' + st.sorted.map(function (r) { return r.n + ' (' + r.p + ')'; }).join(' → ') + '</li>';
    var ab = st.sorted.filter(function (r) { return r.ab; })[0];
    s += '<li><b>Deliver:</b> ' + (ab ? ab.n + ' aborts, so every receiver after it gets nothing.' : 'nobody aborts, so all four receive it.') + '</li></ol>';
    return s + '<div class="verdict">Receives, in order: ' + st.got.join(', ') + '</div>';
  }
  function norm(s) { return s.split(/[\s,>→-]+/).filter(Boolean).map(function (x) { return x.toLowerCase(); }).join(','); }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace an ordered broadcast</div>' +
      '<div>An app calls <code>sendOrderedBroadcast(intent, null)</code>. Four receivers are registered for the action:</div>' + table() +
      '<div class="lab-row">Which receivers get it, in order? (names separated by commas) <input type="text" data-k="ans" size="40"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { var v = el.querySelector('[data-k="ans"]').value; paint(true, ''); el.querySelector('[data-k="ans"]').value = v; };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="ans"]').value;
    var ok = norm(v) === norm(st.got.join(','));
    var out = el.querySelector('.lab-out');
    out.innerHTML = ok ? '<div class="ok-msg">✅ Correct: ' + st.got.join(' → ') + '</div>'
      : '<div class="bad-msg">❌ Not quite. Sort by priority (highest first) and stop right after the receiver that aborts. Press "Show steps".</div>';
  }
  fresh();
};

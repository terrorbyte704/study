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

// 10.5 lab: predict whether a broadcast reaches the receiver (action match, registration, exported flag, setPackage, permissions, local, API 26)
labs.delivery = function (el, u) {
  var BANK = [
    { s: 'Your app: <code>Intent intent = new Intent("MY_CUSTOM_BROADCAST"); sendBroadcast(intent);</code>',
      r: 'Same app, activity running: <code>registerReceiver(receiver, new IntentFilter("MY_CUSTOM_BROADCAST"), Context.RECEIVER_EXPORTED)</code> in <code>onCreate()</code>.',
      a: true, why: 'Same action string, receiver registered dynamically and the app is running: <code>onReceive()</code> runs (the p. 44 example).' },
    { s: 'Your app: <code>intent.setAction("com.tutorialspoint.CUSTOM_INTENT"); sendBroadcast(intent);</code>',
      r: 'Manifest: <code>&lt;action android:name="com.tutorialspoint.custom_intent"&gt;</code> inside the receiver\u2019s intent-filter.',
      a: false, why: 'The action in <code>setAction</code> must be <b>exactly</b> the action in the intent-filter; action strings are case-sensitive, so the receiver is never called.' },
    { s: 'Another app sends <code>new Intent("MY_CUSTOM_BROADCAST")</code> with <code>sendBroadcast()</code>.',
      r: 'Your app: <code>registerReceiver(receiver, filter, Context.RECEIVER_NOT_EXPORTED)</code> for "MY_CUSTOM_BROADCAST".',
      a: false, why: '<code>RECEIVER_NOT_EXPORTED</code>: the receiver is <b>not accessible to other apps</b>, only to your own app\u2019s broadcasts.' },
    { s: 'Another app sends <code>new Intent("MY_CUSTOM_BROADCAST")</code> with <code>sendBroadcast()</code>.',
      r: 'Your app: <code>registerReceiver(receiver, filter, Context.RECEIVER_EXPORTED)</code> for "MY_CUSTOM_BROADCAST", app running.',
      a: true, why: '<code>RECEIVER_EXPORTED</code> lets the receiver get broadcasts <b>from other apps as well as from this app</b>.' },
    { s: 'App A: <code>intent.setPackage("com.target.otherapp"); sendBroadcast(intent);</code>',
      r: 'App <code>com.example.spy</code> has an exported receiver for the same action.',
      a: false, why: '<code>setPackage()</code> restricts the broadcast <b>exclusively to that package</b>, so only com.target.otherapp can receive it. This is how restricting protects sensitive data from malware.' },
    { s: 'The system sends a broadcast that is <b>not</b> on the implicit-broadcast exceptions list (e.g. <code>Intent.ACTION_BATTERY_CHANGED</code>).',
      r: 'App targeting API 26+: a <b>static</b> <code>&lt;receiver&gt;</code> for that action in <code>AndroidManifest.xml</code>.',
      a: false, why: 'From Android 8.0 (API 26) static receivers can\u2019t receive most system broadcasts: the system won\u2019t deliver them. Use a dynamic receiver (as the battery example does with <code>registerReceiver</code>).' },
    { s: 'The system sends <code>ACTION_BOOT_COMPLETED</code>.',
      r: 'App targeting API 26+: a <b>static</b> manifest receiver for <code>BOOT_COMPLETED</code>.',
      a: true, why: '<code>ACTION_BOOT_COMPLETED</code> is one of the <b>exempted</b> broadcasts (like <code>ACTION_TIMEZONE_CHANGED</code>), so a manifest receiver still gets it.' },
    { s: 'Your app sends a custom broadcast while your activity is in the background (paused).',
      r: 'The activity calls <code>registerReceiver()</code> in <code>onResume()</code> and <code>unregisterReceiver()</code> in <code>onPause()</code>.',
      a: false, why: 'After <code>onPause()</code> the receiver has been unregistered, so it no longer responds: a dynamic receiver only receives broadcasts while it is registered.' },
    { s: 'App A: <code>sendBroadcast(intent, "com.example.MY_CUSTOM_PERMISSION");</code>',
      r: 'App B has a receiver for the action but <b>no</b> <code>&lt;uses-permission android:name="com.example.MY_CUSTOM_PERMISSION"/&gt;</code>.',
      a: false, why: 'With a permission on the sender side, <b>only apps holding that permission</b> receive the broadcast.' },
    { s: 'App A: <code>sendBroadcast(intent, "com.example.MY_CUSTOM_PERMISSION");</code>',
      r: 'App B declares <code>&lt;uses-permission android:name="com.example.MY_CUSTOM_PERMISSION"/&gt;</code> and has an exported receiver for the action.',
      a: true, why: 'App B holds the required permission and listens for the action, so it receives the broadcast.' },
    { s: 'App A: <code>LocalBroadcastManager.getInstance(this).sendBroadcast(intent);</code>',
      r: 'App B has an exported receiver for the same action.',
      a: false, why: 'A local broadcast goes only to receivers <b>in the same app as the sender</b>: the data won\u2019t leave App A (no inter-process communication).' }
  ];
  var order, pos, msg, score, done;
  function fresh() { order = u.shuffle(BANK.map(function (_, i) { return i; })); pos = 0; score = 0; load(); }
  function load() { msg = ''; done = false; paint(); }
  function paint() {
    var x = BANK[order[pos]];
    el.innerHTML = '<div class="lab-title">\ud83d\udce1 Predict: does the receiver get the broadcast? (' + (pos + 1) + '/' + BANK.length + ', score ' + score + ')</div>' +
      '<table class="compare"><tbody><tr><td><b>Sender</b></td><td>' + x.s + '</td></tr><tr><td><b>Receiver</b></td><td>' + x.r + '</td></tr></tbody></table>' +
      '<div class="lab-row"><button class="btn small" data-o="1">\u2705 onReceive() runs</button><button class="btn small" data-o="0">\ud83d\udeab Not delivered</button></div>' +
      '<div class="lab-row"><button class="btn small" data-a="s">Show answer</button><button class="btn small" data-a="n">Next case</button><button class="btn small" data-a="r">Reset</button></div>' +
      '<div class="lab-out">' + msg + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-o]'), function (b) {
      b.onclick = function () {
        var g = b.getAttribute('data-o') === '1', ok = g === x.a;
        if (ok && !done) score++;
        done = true;
        msg = (ok ? '<div class="ok-msg">\u2705 Correct: ' : '<div class="bad-msg">\u274c No: ') + (x.a ? 'it is delivered.' : 'it is not delivered.') + '</div><div><b>Why:</b> ' + x.why + '</div>';
        paint();
      };
    });
    el.querySelector('[data-a="s"]').onclick = function () { done = true; msg = '<div><b>' + (x.a ? 'Delivered.' : 'Not delivered.') + '</b> ' + x.why + '</div>'; paint(); };
    el.querySelector('[data-a="n"]').onclick = function () { pos = (pos + 1) % BANK.length; load(); };
    el.querySelector('[data-a="r"]').onclick = fresh;
  }
  fresh();
};

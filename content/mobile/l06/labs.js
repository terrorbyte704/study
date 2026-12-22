// Lecture 6 lab: trace which lifecycle callbacks Android calls, in order
labs.lifecycle = function (el, u) {
  var CB = ["onCreate", "onStart", "onRestart", "onResume", "onPause", "onStop", "onDestroy"];
  var SC = [
    { s: "The user taps the app icon and the activity is launched for the first time.", a: ["onCreate", "onStart", "onResume"], w: "Launch: create (static setup) → start (visible) → resume (foreground, interactive)." },
    { s: "The activity is running. A transparent dialog-style activity opens on top, so part of it is still visible.", a: ["onPause"], w: "Still partly visible but lost focus → Paused. It is not hidden, so onStop is NOT called." },
    { s: "The activity is paused behind a dialog. The user closes the dialog and returns to it.", a: ["onResume"], w: "User returns to the activity: Paused → onResume → Running (no onStart, it never stopped)." },
    { s: "The activity is running. The user opens another activity that covers the entire screen.", a: ["onPause", "onStop"], w: "First indication of leaving → onPause; no longer visible → onStop." },
    { s: "The activity is stopped (hidden). The user navigates back to it.", a: ["onRestart", "onStart", "onResume"], w: "onCreate runs only once, so a stopped activity restarts: onRestart → onStart → onResume." },
    { s: "The activity is running. The user presses Back and the activity is finished.", a: ["onPause", "onStop", "onDestroy"], w: "Leaving → onPause; hidden → onStop; finishing → onDestroy." },
    { s: "The activity is stopped. finish() is called on it.", a: ["onDestroy"], w: "Already paused and stopped, so only onDestroy remains (reason 1: the activity is finishing)." },
    { s: "The activity is running. The user rotates the screen (a configuration change destroys and re-creates it).", a: ["onPause", "onStop", "onDestroy", "onCreate", "onStart", "onResume"], w: "Reason 2 for onDestroy: temporary destruction for a configuration change; then a fresh launch." },
    { s: "The activity was stopped, and its process was killed because apps with higher priority needed memory. The user navigates back to it.", a: ["onCreate", "onStart", "onResume"], w: "A killed process lost the object, so it starts again from onCreate (left loop of the diagram)." },
    { s: "The activity is running. A phone call arrives and the call screen covers everything; after the call the user goes back.", a: ["onPause", "onStop", "onRestart", "onStart", "onResume"], w: "Hidden by the call → onPause, onStop; back to it → onRestart, onStart, onResume." }
  ];
  var cur, pick, msg, show;
  function fresh() {
    var n; do { n = u.rand(0, SC.length - 1, 1); } while (cur && SC[n] === cur && SC.length > 1);
    cur = SC[n]; pick = []; msg = ""; show = false; paint();
  }
  function paint() {
    var btns = CB.map(function (c) { return '<button class="btn small" data-c="' + c + '">' + c + '()</button>'; }).join(" ");
    el.innerHTML = '<div class="lab-title">🧮 Practice: trace the lifecycle callbacks</div>' +
      '<div><b>Scenario:</b> ' + u.esc(cur.s) + '</div>' +
      '<div>Click the callbacks Android calls, in order:</div>' +
      '<div class="lab-row">' + btns + '</div>' +
      '<div class="lab-row"><b>Your sequence:</b>&nbsp;' + (pick.length ? pick.map(function (p) { return '<code>' + p + '()</code>'; }).join(' → ') : '<i>(empty)</i>') + '</div>' +
      '<div class="lab-row"><button class="btn small" data-a="u">Undo last</button><button class="btn small primary" data-a="k">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New scenario</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : '') + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-c]'), function (b) {
      b.onclick = function () { pick.push(b.getAttribute('data-c')); msg = ""; paint(); };
    });
    el.querySelector('[data-a="u"]').onclick = function () { pick.pop(); msg = ""; paint(); };
    el.querySelector('[data-a="k"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { show = true; paint(); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function steps() {
    return '<ol class="steps">' + cur.a.map(function (c, i) { return '<li><b>Step ' + (i + 1) + ':</b> <code>' + c + '()</code></li>'; }).join('') +
      '</ol><div class="verdict">Why: ' + u.esc(cur.w) + '</div>';
  }
  function check() {
    var ok = pick.length === cur.a.length && pick.every(function (p, i) { return p === cur.a[i]; });
    msg = ok ? '<div class="ok-msg">✅ Correct order.</div>' :
      '<div class="bad-msg">❌ Not quite. Expected ' + cur.a.length + ' callback(s). Check the diagram or press "Show steps".</div>';
    paint();
  }
  fresh();
};

// Lecture 6 lab (6.1): activity stack sandbox, see every activity's state change as you navigate
labs.actStack = function (el, u) {
  var NAMES = ['E-mail list', 'Read message', 'Phone call', 'Camera', 'Settings'];
  var MAX = 5, st, log, why, nn;
  var CLS = { Running: 'f-accent', Paused: 'f-warn', Stopped: 'f-muted', Killed: 'f-hot' };
  function reset() { st = []; nn = 0; push(false); st[0].s = 'Running'; log = ['<b>' + st[0].n + ':</b> onCreate() → onStart() → onResume()']; why = 'The launcher starts the main activity: it is placed on the stack and becomes <b>Running</b>.'; }
  function push(dialog) { st.push({ n: dialog ? 'Dialog (transparent)' : NAMES[nn++ % NAMES.length], d: dialog, s: 'new' }); }
  function targets() {
    var t = [], visible = true;
    for (var i = st.length - 1; i >= 0; i--) {
      if (i === st.length - 1) t[i] = 'Running';
      else t[i] = visible ? 'Paused' : 'Stopped';
      visible = visible && st[i].d; // only something under a transparent activity stays visible
    }
    return t;
  }
  var PATH = {
    'new>Running': ['onCreate', 'onStart', 'onResume'], 'new>Paused': ['onCreate', 'onStart'],
    'Running>Paused': ['onPause'], 'Running>Stopped': ['onPause', 'onStop'],
    'Paused>Running': ['onResume'], 'Paused>Stopped': ['onStop'],
    'Stopped>Running': ['onRestart', 'onStart', 'onResume'], 'Stopped>Paused': ['onRestart', 'onStart'],
    'Killed>Running': ['onCreate', 'onStart', 'onResume'], 'Killed>Paused': ['onCreate', 'onStart']
  };
  function settle(lines) {
    var t = targets();
    st.forEach(function (a, i) {
      var to = t[i];
      if (a.s === 'Killed' && to === 'Stopped') return;
      if (a.s === to) return;
      var p = PATH[a.s + '>' + to] || [];
      if (p.length) lines.push('<b>' + a.n + ':</b> ' + p.map(function (c) { return c + '()'; }).join(' → ') + '  ⇒ ' + to);
      a.s = to;
    });
  }
  function act(k) {
    var lines = [], top = st[st.length - 1];
    if (k === 'full' || k === 'dlg') {
      if (st.length >= MAX) { log = []; why = 'This demo keeps at most ' + MAX + ' activities; press Back first.'; return paint(); }
      push(k === 'dlg');
      // covered activities change first, then the new one starts
      var t = targets(), nw = st[st.length - 1];
      st.slice(0, -1).forEach(function (a, i) { var p = PATH[a.s + '>' + t[i]]; if (a.s !== t[i] && !(a.s === 'Killed' && t[i] === 'Stopped')) { if (p) lines.push('<b>' + a.n + ':</b> ' + p.map(function (c) { return c + '()'; }).join(' → ') + '  ⇒ ' + t[i]); a.s = t[i]; } });
      lines.push('<b>' + nw.n + ':</b> onCreate() → onStart() → onResume()  ⇒ Running'); nw.s = 'Running';
      why = k === 'full' ? 'The new activity goes on <b>top of the stack</b> and becomes Running. The previous one is <b>completely hidden</b>, so it is <b>Stopped</b> (it keeps all its state).'
        : 'A dialog-style (transparent) activity does not cover the whole screen: the activity below is <b>still visible but has lost focus</b>, so it is only <b>Paused</b> (onPause, no onStop).';
    } else if (k === 'back') {
      if (st.length === 1) {
        var p0 = { Running: ['onPause', 'onStop', 'onDestroy'], Paused: ['onStop', 'onDestroy'], Stopped: ['onDestroy'] }[top.s] || [];
        log = ['<b>' + top.n + ':</b> ' + p0.map(function (c) { return c + '()'; }).join(' → ') + '  ⇒ shut down']; why = 'Back on the last activity finishes it: the stack is empty, the app is closed. Press Reset to launch again.';
        st = []; return paint();
      }
      var pr = { Running: ['onPause', 'onStop', 'onDestroy'] }[top.s] || ['onDestroy'];
      lines.push('<b>' + top.n + ':</b> ' + pr.map(function (c) { return c + '()'; }).join(' → ') + '  ⇒ removed from the stack');
      st.pop();
      var below = st[st.length - 1].s;
      settle(lines);
      why = 'Back <b>finishes</b> the top activity and pops it. The one below returns to the foreground: ' +
        (below === 'Paused' ? 'it was only Paused, so just <b>onResume()</b>.' : below === 'Stopped' ? 'it was Stopped, so <b>onRestart() → onStart() → onResume()</b> (onCreate runs only once).' :
          below === 'Killed' ? 'its process had been <b>killed</b>, so Android must re-create it from <b>onCreate()</b>.' : 'it becomes Running.');
    } else if (k === 'mem') {
      var vic = -1;
      for (var i = 0; i < st.length; i++) if (st[i].s === 'Stopped') { vic = i; break; }
      if (vic < 0) { log = []; why = 'Nothing is Stopped. <b>Paused</b> activities are killed only in <b>extreme</b> low memory, and the Running one is the last thing Android would kill, so nothing happens here.'; return paint(); }
      st[vic].s = 'Killed';
      lines.push('<b>' + st[vic].n + ':</b> (no callback: its process is killed)  ⇒ Killed');
      why = 'Stopped activities are <b>often killed</b> when memory is needed elsewhere, starting with the <b>lowest in the stack</b>. It stays in the back stack, but returning to it will start again at <b>onCreate()</b>.';
    } else if (k === 'rot') {
      if (!st.length) return;
      lines.push('<b>' + top.n + ':</b> onPause() → onStop() → onDestroy() → onCreate() → onStart() → onResume()  ⇒ Running');
      why = 'Rotating the screen is a <b>configuration change</b>: the system temporarily destroys the activity (2nd reason for onDestroy) and creates it again.';
    }
    log = lines; paint();
  }
  function svg() {
    var rowH = 38, H = Math.max(1, st.length) * rowH + 30, s = '<svg viewBox="0 0 300 ' + H + '" width="300" role="img" aria-label="Activity stack">';
    s += '<text x="6" y="15" font-size="13" class="t-muted">▲ top of the stack</text>';
    if (!st.length) s += '<text x="150" y="46" font-size="14" text-anchor="middle" class="t-muted">(empty: app closed)</text>';
    for (var r = 0; r < st.length; r++) {
      var i = st.length - 1 - r, a = st[i], y = 22 + r * rowH;
      s += '<rect x="3" y="' + y + '" width="294" height="' + (rowH - 6) + '" rx="7" class="f-card"/><rect x="3" y="' + y + '" width="294" height="' + (rowH - 6) + '" rx="7" class="s-line" stroke-width="1.2"' + (a.d ? ' stroke-dasharray="4 3"' : '') + '/>' +
        '<text x="12" y="' + (y + 21) + '" font-size="14" font-weight="600">' + u.esc(a.d ? 'Dialog-style' : a.n) + '</text>' +
        '<circle cx="200" cy="' + (y + 16) + '" r="7" class="' + CLS[a.s] + '"/>' +
        '<text x="213" y="' + (y + 21) + '" font-size="14">' + a.s + '</text>';
    }
    return s + '</svg>';
  }
  function paint() {
    var dis = st.length ? '' : ' disabled';
    el.innerHTML = '<div class="lab-title">📚 Simulate: the activity stack and the four states</div>' +
      '<div>Tap an event and watch every activity in the stack change state. Colours: <b>Running</b> (foreground, focus), <b>Paused</b> (visible, no focus), <b>Stopped</b> (hidden, keeps state), <b>Killed</b>.</div>' +
      '<div class="lab-row"><button class="btn primary" data-a="full"' + dis + '>Start full-screen activity</button><button class="btn" data-a="dlg"' + dis + '>Open dialog-style activity</button><button class="btn" data-a="back"' + dis + '>Press Back</button></div>' +
      '<div class="lab-row"><button class="btn" data-a="mem"' + dis + '>System needs memory</button><button class="btn" data-a="rot"' + dis + '>Rotate screen</button><button class="btn" data-a="r">Reset</button></div>' +
      '<figure class="fig">' + svg() + '</figure>' +
      '<div class="lab-out">' + (log.length ? '<ol class="steps">' + log.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol>' : '') +
      (why ? '<div class="verdict">Why: ' + why + '</div>' : '') + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-a]'), function (b) {
      b.onclick = function () { var k = b.getAttribute('data-a'); if (k === 'r') { reset(); paint(); } else act(k); };
    });
  }
  reset(); paint();
};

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

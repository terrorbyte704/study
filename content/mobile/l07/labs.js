// Lecture 7 labs: fragment lifecycle ordering, transaction/back-stack simulator, find-the-bug in transaction code
(function () {
  var MEAN = {
    onAttach: 'the fragment is associated with its activity',
    onCreate: 'initial creation of the fragment',
    onCreateView: 'creates and returns the fragment\u2019s view hierarchy (UI)',
    onActivityCreated: 'the activity has completed its own Activity.onCreate()',
    onStart: 'the fragment becomes visible',
    onResume: 'the fragment is interacting with the user',
    onPause: 'no longer interacting with the user',
    onStop: 'no longer visible',
    onDestroyView: 'cleans up the resources associated with its View',
    onDestroy: 'final cleanup of the fragment\u2019s state',
    onDetach: 'called right before the fragment is no longer associated with its activity'
  };
  var ALL = Object.keys(MEAN);

  // ---------- 7.3: tap the callbacks in order ----------
  labs.fraglife = function (el, u) {
    var SC = [
      { t: 'A fragment is added to a running activity and becomes active (the user can interact with it).',
        seq: ['onAttach', 'onCreate', 'onCreateView', 'onActivityCreated', 'onStart', 'onResume'],
        end: 'Coming alive: attach first, then create, build the UI, activity ready, visible, interacting.' },
      { t: 'An active fragment is removed (no back stack) and is completely destroyed.',
        seq: ['onPause', 'onStop', 'onDestroyView', 'onDestroy', 'onDetach'],
        end: 'Going away is the reverse series: not interacting, not visible, view cleaned up, state cleaned up, detached last.' },
      { t: 'An active fragment is replaced and the transaction is added to the back stack. Then the user presses Back, so it returns and becomes active again.',
        seq: ['onPause', 'onStop', 'onDestroyView', 'onCreateView', 'onActivityCreated', 'onStart', 'onResume'],
        end: 'On the back stack the fragment keeps its "self" (no onDestroy/onDetach) but loses its view; returning to the layout goes back to onCreateView (p. 25).' },
      { t: 'The host activity is stopped (user switches away), then the user comes back to it.',
        seq: ['onPause', 'onStop', 'onStart', 'onResume'],
        end: 'The activity lifecycle drives the fragment: activity onPause/onStop \u21d2 fragment onPause/onStop, activity onStart \u21d2 fragment onStart (p. 26).' }
    ];
    var si = -1, pos, chips, msg, done;
    function fresh(next) {
      si = next ? (si + 1) % SC.length : (si < 0 ? 0 : si);
      pos = 0; msg = ''; done = []; chips = u.shuffle(ALL);
      paint();
    }
    function paint() {
      var s = SC[si];
      el.innerHTML = '<div class="lab-title">\ud83e\udde9 Try it: tap the callbacks in the order they run (' + (si + 1) + '/' + SC.length + ')</div>' +
        '<div><b>Scenario:</b> ' + s.t + '</div>' +
        '<div class="lab-row"><b>Your order:</b> ' + (done.length ? done.map(function (d, i) { return (i + 1) + '. <code>' + d + '</code>'; }).join(' \u2192 ') : '<i>(tap below)</i>') + '</div>' +
        '<div class="lab-row">' + chips.map(function (c) {
          return '<button class="btn small' + (done.indexOf(c) >= 0 && s.seq.indexOf(c) === s.seq.lastIndexOf(c) ? ' on' : '') + '" data-c="' + c + '">' + c + '()</button>';
        }).join('') + '</div>' +
        '<div class="lab-row"><button class="btn small" data-a="s">Show answer</button><button class="btn small" data-a="r">Reset</button><button class="btn small primary" data-a="n">Next scenario</button></div>' +
        '<div class="lab-out">' + msg + '</div>';
      Array.prototype.forEach.call(el.querySelectorAll('[data-c]'), function (b) { b.onclick = function () { tap(b.getAttribute('data-c')); }; });
      el.querySelector('[data-a="s"]').onclick = function () {
        done = s.seq.slice(); pos = s.seq.length;
        msg = '<ol class="steps">' + s.seq.map(function (c) { return '<li><code>' + c + '()</code>: ' + MEAN[c] + '</li>'; }).join('') + '</ol><div class="verdict">' + s.end + '</div>';
        paint();
      };
      el.querySelector('[data-a="r"]').onclick = function () { fresh(false); };
      el.querySelector('[data-a="n"]').onclick = function () { fresh(true); };
    }
    function tap(c) {
      var s = SC[si];
      if (pos >= s.seq.length) { msg = '<div class="ok-msg">Already complete. Press "Next scenario".</div>'; paint(); return; }
      var want = s.seq[pos];
      if (c === want) {
        done.push(c); pos++;
        msg = '<div class="ok-msg">\u2705 <code>' + c + '()</code>: ' + MEAN[c] + '.</div>';
        if (pos === s.seq.length) msg += '<div class="ok-msg">\ud83c\udf89 Complete!</div><div class="verdict">' + s.end + '</div>';
      } else {
        msg = '<div class="bad-msg">\u274c Not <code>' + c + '()</code> yet.</div><div><code>' + c + '()</code> = ' + MEAN[c] + '. ' +
          (s.seq.indexOf(c) < 0 ? 'It does not run at all in this scenario. ' : (s.seq.slice(0, pos).indexOf(c) >= 0 && s.seq.indexOf(c, pos) < 0 ? 'It already ran. ' : '')) +
          'The next step must be: <i>' + MEAN[want] + '</i>.</div>';
      }
      paint();
    }
    fresh(false);
  };

  // ---------- 7.4: FragmentTransaction + back stack simulator ----------
  labs.backstack = function (el, u) {
    var IN = ['onAttach', 'onCreate', 'onCreateView', 'onActivityCreated', 'onStart', 'onResume'];
    var STOP = ['onPause', 'onStop', 'onDestroyView'];
    var KILL = ['onPause', 'onStop', 'onDestroyView', 'onDestroy', 'onDetach'];
    var BACK = ['onCreateView', 'onActivityCreated', 'onStart', 'onResume'];
    var st;
    function fresh() {
      st = { n: 0, cur: null, stack: [], frags: [], pend: null, log: '<div>Start a transaction with one of the operations below, then press <code>commit()</code>.</div>' };
      paint();
    }
    function mk(name) { st.n++; var f = { name: name, id: st.n, state: 'created, not added yet' }; st.frags.push(f); return f; }
    function lbl(f) { return f ? f.name + '#' + f.id : '(empty)'; }
    function begin() { if (!st.pend) st.pend = { ops: [], back: false, before: st.cur, after: st.cur }; }
    function op(kind, name) {
      begin();
      var p = st.pend;
      if (kind === 'add') {
        if (p.after) { st.log = '<div class="bad-msg">The container (as this transaction leaves it) already shows ' + lbl(p.after) + '. In this simulator the container holds one fragment: use <code>replace()</code> to swap it.</div>'; paint(); return; }
        var f = mk(name); p.ops.push({ k: 'add', f: f }); p.after = f;
      } else if (kind === 'replace') {
        var g = mk(name); p.ops.push({ k: 'replace', f: g }); p.after = g;
      } else {
        if (!p.after) { st.log = '<div class="bad-msg">Nothing is in the container to remove.</div>'; if (!p.ops.length) st.pend = null; paint(); return; }
        p.ops.push({ k: 'remove', f: p.after }); p.after = null;
      }
      st.log = '<div>\u23f3 Queued. <b>Nothing has changed on screen yet</b>: a transaction is not performed until <code>commit()</code> is called.</div>';
      paint();
    }
    function cbs(f, list, why) { return '<li><b>' + lbl(f) + '</b> ' + why + ': ' + list.map(function (c) { return '<code>' + c + '</code>'; }).join(' \u2192 ') + '</li>'; }
    function commit() {
      var p = st.pend;
      if (!p || !p.ops.length) { st.log = '<div class="bad-msg">No changes queued: add, replace or remove something first.</div>'; paint(); return; }
      var out = '';
      var old = p.before, neu = p.after;
      p.ops.forEach(function (o) { if (o.f !== old && o.f !== neu && o.k !== 'remove') { o.f.state = 'added and taken out again inside the same transaction: never shown'; out += '<li><b>' + lbl(o.f) + '</b> was added and taken out again inside the same transaction, so it never appears.</li>'; } });
      if (old && old !== neu) {
        if (p.back) { old.state = 'stopped, on the back stack (view destroyed)'; out += cbs(old, STOP, 'leaves the container but the transaction is on the back stack, so it is only stopped'); }
        else { old.state = 'destroyed and detached'; out += cbs(old, KILL, 'is replaced/removed without addToBackStack, so it is destroyed'); }
      }
      if (neu && neu !== old) { neu.state = 'active (resumed)'; out += cbs(neu, IN, 'enters the container'); }
      if (p.back) st.stack.push({ before: old, after: neu });
      st.cur = neu; st.pend = null;
      st.log = '<div class="ok-msg">\u2705 commit(): the transaction was applied.</div><ol class="steps">' + out + '</ol>' +
        (p.back ? '<div>Saved to the back stack: the Back button can undo this whole transaction.</div>' : '<div>Not saved to the back stack: <b>it is not possible to navigate back</b> to the previous state.</div>');
      paint();
    }
    function back() {
      if (st.pend) { st.log = '<div class="bad-msg">Commit (or reset) the open transaction first.</div>'; paint(); return; }
      if (!st.stack.length) { st.log = '<div class="bad-msg">\u21a9 Back stack is empty: no saved transaction, so there is no previous fragment to navigate back to.</div>'; paint(); return; }
      var top = st.stack[st.stack.length - 1];
      if (top.after !== st.cur) { st.log = '<div class="bad-msg">\u26a0\ufe0f The screen was changed by a later transaction that was <b>not</b> saved to the back stack, so it cannot be undone with Back. Press Reset and call <code>addToBackStack()</code> on every transaction to follow the slide behaviour.</div>'; paint(); return; }
      var e = st.stack.pop(), out = '';
      if (e.after) { e.after.state = 'destroyed and detached'; out += cbs(e.after, KILL, 'is popped off the screen (it is not saved anywhere)'); }
      if (e.before) { e.before.state = 'active (resumed)'; out += cbs(e.before, BACK, 'returns to the layout from the back stack, so it goes back to onCreateView'); }
      st.cur = e.before;
      st.log = '<div class="ok-msg">\u21a9 Back: the last saved transaction is reversed.</div><ol class="steps">' + out + '</ol>';
      paint();
    }
    function codeView() {
      var p = st.pend;
      if (!p) return '<pre><code>// no open transaction</code></pre>';
      var s = 'FragmentManager man = getSupportFragmentManager();\nFragmentTransaction transaction = man.beginTransaction();\n';
      p.ops.forEach(function (o) {
        if (o.k === 'remove') s += 'transaction.remove(f);   // f = man.findFragmentById(R.id.fragment_container)\n';
        else s += 'transaction.' + o.k + '(R.id.fragment_container, new ' + o.f.name + '());\n';
      });
      if (p.back) s += 'transaction.addToBackStack(null);\n';
      s += '// transaction.commit();   \u2190 not called yet';
      return '<pre><code>' + u.esc(s) + '</code></pre>';
    }
    function paint() {
      var p = st.pend;
      el.innerHTML = '<div class="lab-title">\ud83c\udfac Simulate: FragmentTransaction and the back stack</div>' +
        '<div>Queue changes, choose whether to call <code>addToBackStack(null)</code>, press <code>commit()</code>, then try <b>Back</b>. Watch which callbacks run.</div>' +
        '<table class="data"><thead><tr><th>In the container</th><th>Back stack (top first)</th></tr></thead><tbody><tr><td><b>' + lbl(st.cur) + '</b></td><td>' +
        (st.stack.length ? st.stack.slice().reverse().map(function (e) { return lbl(e.before) + ' \u2192 ' + lbl(e.after); }).join('<br>') : '(empty)') + '</td></tr></tbody></table>' +
        '<div class="lab-row"><b>1. Queue:</b><button class="btn small" data-a="a1">add(FragmentOne)</button><button class="btn small" data-a="rE">replace(FragmentExample)</button><button class="btn small" data-a="r1">replace(FragmentOne)</button><button class="btn small" data-a="rm">remove(f)</button></div>' +
        '<div class="lab-row"><b>2.</b><button class="btn small' + (p && p.back ? ' on' : '') + '" data-a="bs">addToBackStack(null): ' + (p && p.back ? 'ON' : 'off') + '</button><b>3.</b><button class="btn small primary" data-a="cm">commit()</button>' +
        '<button class="btn small" data-a="bk">\u25c0 Back button</button><button class="btn small" data-a="rs">Reset</button></div>' +
        codeView() +
        '<div class="lab-out">' + st.log + '</div>' +
        (st.frags.length ? '<details class="reveal"><summary>Fragment objects and their states</summary><div><table class="data"><tbody>' +
          st.frags.slice(-6).map(function (f) { return '<tr><td>' + lbl(f) + '</td><td>' + f.state + '</td></tr>'; }).join('') + '</tbody></table></div></details>' : '');
      var on = function (k, fn) { el.querySelector('[data-a="' + k + '"]').onclick = fn; };
      on('a1', function () { op('add', 'FragmentOne'); });
      on('rE', function () { op('replace', 'FragmentExample'); });
      on('r1', function () { op('replace', 'FragmentOne'); });
      on('rm', function () { op('remove'); });
      on('bs', function () { begin(); st.pend.back = !st.pend.back; st.log = '<div>' + (st.pend.back ? 'This transaction will be <b>saved to the back stack</b>: replaced/removed fragments are only <b>stopped</b>.' : 'Not saved: replaced/removed fragments will be <b>destroyed</b>.') + '</div>'; paint(); });
      on('cm', commit); on('bk', back); on('rs', fresh);
    }
    fresh();
  };

  // ---------- 7.4: find the bug in transaction code ----------
  labs.fragbug = function (el, u) {
    var BANK = [
      { task: 'Show FragmentOne in the container.', lines: ['FragmentManager man = getSupportFragmentManager();', 'FragmentTransaction transaction = man.beginTransaction();', 'transaction.add(R.id.fragment_container, new FragmentOne());'],
        bad: 'missing', fix: 'transaction.commit();', hint: 'Is the transaction ever applied?', why: 'A transaction is <b>not performed until <code>commit()</code></b> is called, so nothing appears.' },
      { task: 'Show FragmentOne in the container.', lines: ['FragmentManager man = getSupportFragmentManager();', 'FragmentTransaction transaction = man.beginTransaction();', 'man.add(R.id.fragment_container, new FragmentOne());', 'transaction.commit();'],
        bad: 2, fix: 'transaction.add(R.id.fragment_container, new FragmentOne());', hint: 'Which object should add() be called on?', why: '<code>beginTransaction()</code> is called on the FragmentManager, but <code>add/replace/remove/commit</code> are called on the <b>FragmentTransaction</b>.' },
      { task: 'Show FragmentOne in the container.', lines: ['FragmentManager man = getSupportFragmentManager();', 'FragmentTransaction transaction = man.beginTransaction();', 'transaction.add(R.layout.fragment_one, new FragmentOne());', 'transaction.commit();'],
        bad: 2, fix: 'transaction.add(R.id.fragment_container, new FragmentOne());', hint: 'What should the first argument of add() identify?', why: 'The first argument is the <b>container view\u2019s id</b> (<code>R.id.fragment_container</code>), not the fragment\u2019s layout file.' },
      { task: 'Replace the current fragment with FragmentExample so that <b>Back returns to the previous fragment</b>.', lines: ['FragmentManager man = getSupportFragmentManager();', 'FragmentTransaction transaction = man.beginTransaction();', 'transaction.replace(R.id.fragment_container, new FragmentExample());', 'transaction.commit();'],
        bad: 'missing', fix: 'transaction.addToBackStack(null);   // before commit()', hint: 'Can the user press Back to return?', why: 'Without <code>addToBackStack()</code> the replaced fragment is <b>destroyed</b> and it is not possible to navigate back.' },
      { task: 'Remove the fragment that is in the container.', lines: ['FragmentManager man = getSupportFragmentManager();', 'Fragment f = man.findFragmentById(R.id.fragment_container);', 'FragmentTransaction transaction = man.beginTransaction();', 'transaction.remove(R.id.fragment_container);', 'transaction.commit();'],
        bad: 3, fix: 'transaction.remove(f);', hint: 'What kind of argument does remove() take?', why: '<code>remove()</code> takes the <b>fragment object</b> that the Fragment Manager accessed with <code>findFragmentById</code>, not the container id.' },
      { task: 'Replace the current fragment with FragmentExample and allow Back.', lines: ['FragmentManager man = getSupportFragmentManager();', 'FragmentTransaction transaction = man.beginTransaction();', 'transaction.replace(R.id.fragment_container, new FragmentExample());', 'transaction.addToBackStack(null);', 'transaction.commit();'],
        bad: 'none', fix: '(no change)', hint: 'Compare each line with the p. 9 recipe.', why: 'This is the slide recipe: acquire the manager, begin, replace, save to the back stack, commit.' }
    ];
    var order, pos, ans, msg;
    function fresh() { order = u.shuffle(BANK.map(function (_, i) { return i; })); pos = 0; load(); }
    function load() { ans = null; msg = ''; paint(); }
    function paint() {
      var it = BANK[order[pos]];
      el.innerHTML = '<div class="lab-title">\ud83d\udc1e Practice: find the bug (' + (pos + 1) + '/' + BANK.length + ')</div>' +
        '<div><b>Goal:</b> ' + it.task + ' Tap the faulty line, or one of the buttons below it.</div>' +
        '<div class="lab-row" style="flex-direction:column;align-items:stretch">' + it.lines.map(function (l, i) {
          return '<button class="btn small' + (ans === i ? ' on' : '') + '" data-l="' + i + '" style="justify-content:flex-start;text-align:left;white-space:pre-wrap;word-break:break-all;font-family:var(--mono)">' + (i + 1) + '  ' + u.esc(l) + '</button>';
        }).join('') + '</div>' +
        '<div class="lab-row"><button class="btn small' + (ans === 'missing' ? ' on' : '') + '" data-l="missing">A line is missing</button><button class="btn small' + (ans === 'none' ? ' on' : '') + '" data-l="none">No error</button></div>' +
        '<div class="lab-row"><button class="btn small" data-a="s">Show answer</button><button class="btn small primary" data-a="n">Next snippet</button><button class="btn small" data-a="r">Reset</button></div>' +
        '<div class="lab-out">' + msg + '</div>';
      Array.prototype.forEach.call(el.querySelectorAll('[data-l]'), function (b) {
        b.onclick = function () { var v = b.getAttribute('data-l'); pick(/^\d+$/.test(v) ? +v : v); };
      });
      el.querySelector('[data-a="s"]').onclick = function () { ans = it.bad; msg = reveal(it); paint(); };
      el.querySelector('[data-a="n"]').onclick = function () { pos = (pos + 1) % BANK.length; load(); };
      el.querySelector('[data-a="r"]').onclick = fresh;
    }
    function reveal(it) {
      var where = it.bad === 'missing' ? 'A line is missing.' : (it.bad === 'none' ? 'There is no error.' : 'Line ' + (it.bad + 1) + ' is wrong.');
      return '<div><b>' + where + '</b> ' + it.why + '</div>' + (it.bad === 'none' ? '' : '<div><b>Fix:</b></div><pre><code>' + u.esc(it.fix) + '</code></pre>');
    }
    function pick(v) {
      var it = BANK[order[pos]];
      if (ans === v) { ans = null; msg = ''; paint(); return; }
      ans = v;
      msg = v === it.bad ? '<div class="ok-msg">\u2705 Correct!</div>' + reveal(it)
        : '<div class="bad-msg">\u274c Not that one.</div><div>' + (typeof v === 'number' ? 'Line ' + (v + 1) + ' is fine as written. ' : '') + '<b>Hint:</b> ' + it.hint + ' (Recipe: manager \u2192 beginTransaction \u2192 add/replace/remove on the transaction \u2192 addToBackStack if Back is needed \u2192 commit.)</div>';
      paint();
    }
    fresh();
  };
})();

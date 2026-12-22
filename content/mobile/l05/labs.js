// Lecture 5 labs: implicit-intent resolution simulator (5.3); find the bug in explicit intents & extras (5.4)

labs.intentResolve = function (el, u) {
  // Registered intent filters on this simulated device (taken from the lecture's examples)
  var APPS = [
    { id: 'browser', name: 'Browser', f: [['VIEW', 'http']] },
    { id: 'chrome', name: 'Chrome', f: [['VIEW', 'http']], opt: 'Chrome installed' },
    { id: 'dialer', name: 'Phone Dialer', f: [['VIEW', 'tel'], ['DIAL', 'tel'], ['DIAL', 'content'], ['CALL_BUTTON', null]], opt: 'Device has a phone dialer' },
    { id: 'contacts', name: 'Contacts', f: [['VIEW', 'content']] },
    { id: 'gmail', name: 'Gmail Compose', f: [['VIEW', 'mailto']] },
    { id: 'email', name: 'Email Compose', f: [['VIEW', 'mailto']], opt: 'Second e-mail app installed' }
  ];
  var INT = [
    { code: 'new Intent(Intent.ACTION_VIEW, Uri.parse("http://www.google.com"))', a: 'VIEW', s: 'http' },
    { code: 'new Intent(Intent.ACTION_DIAL, Uri.parse("tel:8005551234"))', a: 'DIAL', s: 'tel' },
    { code: 'new Intent(Intent.ACTION_VIEW, Uri.parse("tel:123"))', a: 'VIEW', s: 'tel' },
    { code: 'new Intent(Intent.ACTION_VIEW, Uri.parse("content://contacts/people/1"))', a: 'VIEW', s: 'content' },
    { code: 'new Intent(Intent.ACTION_DIAL, Uri.parse("content://contacts/people/1"))', a: 'DIAL', s: 'content' },
    { code: 'new Intent(Intent.ACTION_VIEW, Uri.parse("mailto:sales@company.com"))', a: 'VIEW', s: 'mailto' },
    { code: 'new Intent(Intent.ACTION_CALL_BUTTON)', a: 'CALL_BUTTON', s: null },
    { code: 'new Intent(MainActivity.this, SecondActivity.class)', explicit: true }
  ];
  var OUT = [
    { k: 'one', label: 'One activity starts directly' },
    { k: 'chooser', label: 'App Chooser: the user picks' },
    { k: 'none', label: 'No match: the app crashes' },
    { k: 'explicit', label: 'No resolution: the class is named' }
  ];
  var ii, on, guess, step;
  function reset() { ii = 0; on = { chrome: true, dialer: true, email: true }; fresh(); }
  function fresh() { guess = null; step = 0; }
  function installed() { return APPS.filter(function (a) { return !a.opt || on[a.id]; }); }
  function sc(s) { return s ? s + ':' : '(no data)'; }
  function resolve() {
    var it = INT[ii];
    if (it.explicit) return { out: 'explicit', m: [], lines: [] };
    var m = [], lines = [];
    installed().forEach(function (app) {
      var ok = null, why = '';
      app.f.forEach(function (f) { if (f[0] === it.a && f[1] === it.s) ok = f; });
      if (ok) why = '✅ <b>' + app.name + '</b>: filter ACTION_' + ok[0] + ' + ' + sc(ok[1]) + ' matches.';
      else {
        var sameA = app.f.filter(function (f) { return f[0] === it.a; });
        why = '✗ ' + app.name + ': ' + (sameA.length ? 'handles ACTION_' + it.a + ' but only for ' + sameA.map(function (f) { return sc(f[1]); }).join(', ') + ', not ' + sc(it.s) :
          'no filter for ACTION_' + it.a) + '.';
      }
      if (ok) m.push(app.name);
      lines.push(why);
    });
    return { out: m.length === 0 ? 'none' : (m.length === 1 ? 'one' : 'chooser'), m: m, lines: lines };
  }
  function trace(r) {
    var it = INT[ii], S = [];
    if (it.explicit) {
      S.push('<b>Explicit intent:</b> the target class <code>SecondActivity</code> is named in the constructor.');
      S.push('Intent resolution is <b>skipped</b>: no filters are read and no chooser can appear. Android simply starts <code>SecondActivity</code> (it must still be declared in the manifest).');
      return S;
    }
    S.push('<b>Steps 1–2:</b> the runtime keeps a list of registered apps; each app registered its intent filters in its <code>AndroidManifest.xml</code>. Installed now: ' + installed().map(function (a) { return a.name; }).join(', ') + '.');
    S.push('<b>Step 3:</b> request received: action <code>ACTION_' + it.a + '</code>, data ' + (it.s ? 'scheme <code>' + it.s + ':</code>' : '<i>none</i>') + '. No class is named, so Android must look for matches.');
    S.push('<b>Step 4:</b> match against every intent filter (action and data type):<br>' + r.lines.join('<br>'));
    if (r.out === 'chooser') S.push('<b>Step 5:</b> ' + r.m.length + ' matches (' + r.m.join(', ') + '), so the <b>App Chooser</b> is shown and the user selects the handler.');
    else if (r.out === 'one') S.push('<b>Step 5:</b> only one match (' + r.m[0] + '), so the chooser is <b>skipped</b>.');
    else S.push('<b>Step 5:</b> <b>no match</b>. A plain <code>startActivity(intent)</code> throws an exception and the app crashes; guarding it with the safety check skips the call instead:<pre><code class="language-java">if (intent.resolveActivity(getPackageManager()) != null) {\n    startActivity(intent);\n}</code></pre>');
    if (r.out !== 'none') S.push('<b>Step 6:</b> the runtime starts the ' + (r.out === 'one' ? r.m[0] : 'chosen') + ' activity.');
    return S;
  }
  function paint() {
    var r = resolve(), it = INT[ii], S = trace(r);
    var h = '<div class="lab-title">🔀 Simulate: implicit-intent resolution</div>' +
      '<div>1) Pick an intent and change which apps are installed. 2) Predict what happens. 3) Step through the six resolution steps to see why.</div>' +
      '<div class="lab-row"><label>Intent <select data-s="i">' + INT.map(function (x, k) { return '<option value="' + k + '"' + (k === ii ? ' selected' : '') + '>' + (x.explicit ? 'Explicit: SecondActivity.class' : 'ACTION_' + x.a + (x.s ? ' + ' + x.s + ':' : ' (no data)')) + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="lab-row">' + APPS.filter(function (a) { return a.opt; }).map(function (a) {
        return '<button class="btn' + (on[a.id] ? ' on' : '') + '" data-t="' + a.id + '">' + (on[a.id] ? '☑ ' : '☐ ') + a.opt + '</button>';
      }).join('') + '</div>' +
      '<pre><code class="language-java">Intent intent = ' + u.esc(it.code) + ';\nstartActivity(intent);</code></pre>' +
      '<div class="lab-row"><b>Predict:</b></div><div class="lab-row">' + OUT.map(function (o) {
        var mark = guess && o.k === r.out ? '✅ ' : (guess === o.k ? '❌ ' : '');
        return '<button class="btn' + (guess && o.k === r.out ? ' on' : '') + '" data-g="' + o.k + '">' + mark + o.label + '</button>';
      }).join('') + '</div><div class="lab-out">';
    if (guess) h += guess === r.out ? '<div class="ok-msg">✅ Right prediction.</div>' : '<div class="bad-msg">❌ Not this time. Step through to see why.</div>';
    if (step > 0) h += '<ol class="steps">' + S.slice(0, step).map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
    if (step >= S.length) h += '<div class="verdict">Outcome: ' + OUT.filter(function (o) { return o.k === r.out; })[0].label + '.</div>';
    h += '</div><div class="lab-row">' + (step < S.length ? '<button class="btn primary" data-a="st">Next step ▶</button><button class="btn" data-a="all">Show all steps</button>' : '') +
      '<button class="btn" data-a="r">Reset</button></div>';
    el.innerHTML = h;
    el.querySelector('[data-s="i"]').onchange = function (e) { ii = +e.target.value; fresh(); paint(); };
    Array.prototype.forEach.call(el.querySelectorAll('[data-t]'), function (b) {
      b.onclick = function () { var k = b.getAttribute('data-t'); on[k] = !on[k]; fresh(); paint(); };
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-g]'), function (b) {
      b.onclick = function () { var k = b.getAttribute('data-g'); guess = guess === k ? null : k; paint(); };
    });
    var st = el.querySelector('[data-a="st"]'); if (st) st.onclick = function () { step++; paint(); };
    var al = el.querySelector('[data-a="all"]'); if (al) al.onclick = function () { step = S.length; paint(); };
    el.querySelector('[data-a="r"]').onclick = function () { reset(); paint(); };
    u.tex(el);
  }
  reset(); paint();
};

labs.extrasBug = function (el, u) {
  // each snippet: lines (c = comment / not clickable), bug = index (or indices) of the faulty line
  var B = [
    { t: 'MainActivity sends "welcome back" to ChildActivity, but the child shows <code>null</code>.',
      l: ['// MainActivity', 'Intent intent = new Intent(MainActivity.this, ChildActivity.class);', 'intent.putExtra("msg", "welcome back");', 'startActivity(intent);', '// ChildActivity.onCreate(...)', 'Intent i = getIntent();', 'String text = i.getStringExtra("message");'],
      c: [0, 4], bug: [6], fix: 'String text = i.getStringExtra("msg");',
      w: 'The <b>keys must match exactly</b> on both sides. The sender used "msg", so asking for "message" finds nothing and returns <code>null</code>.' },
    { t: 'The first activity tries to pass a whole Bundle, but the code does not compile.',
      l: ['// FIRST activity', 'Bundle b = new Bundle();', 'b.putString("myname", anystring);', 'Intent in = new Intent(getApplicationContext(), secondActivity.class);', 'in.putExtra(b);', 'startActivity(in);'],
      c: [0], bug: [4], fix: 'in.putExtras(b);',
      w: '<code>putExtra</code> attaches <b>one</b> key-value pair; to attach a whole <b>Bundle</b> use <code>putExtras(b)</code>.' },
    { t: 'The second activity always crashes when it reads "myname".',
      l: ['// SECOND activity, inside onCreate(...)', 'Intent in = new Intent();', 'Bundle b = in.getExtras();', 'String s = b.getString("myname");'],
      c: [0], bug: [1], fix: 'Intent in = getIntent();',
      w: 'A <code>new Intent()</code> is empty, so it has no extras (<code>getExtras()</code> returns <code>null</code>). The receiver must take the intent it was <b>started with</b>: <code>getIntent()</code>.' },
    { t: 'The sender attaches a level number; the receiver line is wrong.',
      l: ['// sender', 'intent.putExtra("level", 406);', 'startActivity(intent);', '// receiver', 'String level = getIntent().getStringExtra("level");'],
      c: [0, 3], bug: [4], fix: 'int level = getIntent().getIntExtra("level", 0);',
      w: 'The value is an <b>int</b>, so read it with <code>getIntExtra(name, defaultValue)</code>; the default (0) is returned if the key is missing.' },
    { t: 'The parent waits for the child\'s answer, but <code>onActivityResult</code> never runs.',
      l: ['// Parent activity', 'static final int PICK_REQUEST = 1;', 'Intent intent = new Intent(this, ChildActivity.class);', 'startActivity(intent);', '@Override', 'protected void onActivityResult(int requestCode, int resultCode, Intent data) { ... }'],
      c: [0], bug: [3], fix: 'startActivityForResult(intent, PICK_REQUEST);',
      w: 'Plain <code>startActivity</code> gives <b>no notification</b> when the child finishes. Launch it as a <b>sub-activity</b> with <code>startActivityForResult(intent, requestCode)</code>.' },
    { t: 'The child should send "done" back to its parent, but the parent receives nothing.',
      l: ['// Child activity, when it is done', 'Intent result = new Intent();', 'result.putExtra("answer", "done");', 'finish();', 'setResult(RESULT_OK, result);'],
      c: [0], bug: [3, 4], fix: 'setResult(RESULT_OK, result);   // first package the result\nfinish();                       // then close: triggers onActivityResult',
      w: 'The order is wrong: the child calls <code>setResult(...)</code> <b>then</b> <code>finish()</code>. Closing first means the result is set too late.' },
    { t: 'This explicit intent does not compile.',
      l: ['Intent intent = new Intent(MainActivity.this, "ChildActivity");', 'startActivity(intent);'],
      c: [], bug: [0], fix: 'Intent intent = new Intent(MainActivity.this, ChildActivity.class);',
      w: 'The explicit constructor is <code>Intent(Context packageContext, Class&lt;?&gt; cls)</code>: pass the <b>class</b> (<code>ChildActivity.class</code>), not a String.' }
  ];
  var cur, tries, solved, wrong;
  function fresh() { var n; do { n = u.rand(0, B.length - 1, 1); } while (B[n] === cur); cur = B[n]; tries = 0; solved = false; wrong = -1; paint(); }
  function paint() {
    var rows = cur.l.map(function (line, i) {
      var isC = cur.c.indexOf(i) >= 0, isBug = cur.bug.indexOf(i) >= 0;
      var mark = solved && isBug ? '✅ ' : (wrong === i ? '❌ ' : '');
      return '<tr><td>' + (isC ? '' : '<button class="btn' + ((solved && isBug) || wrong === i ? ' on' : '') + '" data-l="' + i + '">' + mark + 'Line ' + (i + 1) + '</button>') +
        '</td><td><code>' + u.esc(line) + '</code></td></tr>';
    }).join('');
    var out = '';
    if (solved) out = (tries === 1 ? '<div class="ok-msg">✅ Found it on the first try.</div>' : (tries > 0 ? '<div class="ok-msg">✅ Found it.</div>' : '')) +
      '<div>Why: ' + cur.w + '</div><div><b>Fixed:</b></div><pre><code class="language-java">' + u.esc(cur.fix) + '</code></pre>';
    else if (wrong >= 0) out = '<div class="bad-msg">❌ That line is fine as written. Re-read the symptom and compare the sender with the receiver.</div>';
    el.innerHTML = '<div class="lab-title">🐞 Practice: find the faulty line</div>' +
      '<div><b>Symptom:</b> ' + cur.t + ' Tap the line that causes it.</div>' +
      '<div class="table-wrap"><table class="compare"><tbody>' + rows + '</tbody></table></div>' +
      '<div class="lab-out">' + out + '</div>' +
      '<div class="lab-row">' + (solved ? '' : '<button class="btn" data-a="s">Show answer</button>') + '<button class="btn primary" data-a="n">New snippet</button></div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-l]'), function (b) {
      b.onclick = function () {
        if (solved) return;
        var i = +b.getAttribute('data-l'); tries++;
        if (cur.bug.indexOf(i) >= 0) { solved = true; wrong = -1; } else wrong = i;
        paint();
      };
    });
    var s = el.querySelector('[data-a="s"]'); if (s) s.onclick = function () { solved = true; tries = 0; wrong = -1; paint(); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  fresh();
};

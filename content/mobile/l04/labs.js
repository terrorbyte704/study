// Lecture 4 labs: which alternative-resource folder does Android load (4.2); write the resource reference (4.3)

labs.qualifierPick = function (el, u) {
  var LAY = ['layout/activity_main.xml', 'layout-land/activity_main.xml', 'layout-large/activity_main.xml'];
  var DRW = ['drawable/icon.png', 'drawable-mdpi/icon.png', 'drawable-hdpi/icon.png', 'drawable-xhdpi/icon.png'];
  var VAL = ['values/strings.xml', 'values-fr/strings.xml', 'values-fr-rCA/strings.xml'];
  var SC = [
    { tree: LAY, code: 'setContentView(R.layout.activity_main);', dev: 'A phone with a <b>normal</b> screen, held in <b>portrait</b>.', a: 0,
      w: 'Neither <code>-land</code> (landscape) nor <code>-large</code> (big screens) describes this phone, so no alternative matches and Android uses the <b>default</b> <code>res/layout/</code>.' },
    { tree: LAY, code: 'setContentView(R.layout.activity_main);', dev: 'The same phone, now <b>rotated to landscape</b>.', a: 1,
      w: 'The orientation qualifier <code>land</code> matches, so the alternative in <code>layout-land/</code> is loaded. The code did not change at all.' },
    { tree: LAY, code: 'setContentView(R.layout.activity_main);', dev: 'A <b>tablet</b> with a <b>large</b> screen, held in portrait.', a: 2,
      w: 'The screen-size qualifier <code>large</code> matches big screens such as tablets, so <code>layout-large/</code> is used.' },
    { tree: DRW, code: 'imageView.setImageResource(R.drawable.icon);', dev: 'A phone with a <b>high-density (hdpi)</b> screen.', a: 2,
      w: 'The density qualifier <code>hdpi</code> matches, so <code>drawable-hdpi/icon.png</code> is drawn: same file name, folder chosen at run time.' },
    { tree: DRW, code: 'imageView.setImageResource(R.drawable.icon);', dev: 'A phone with an <b>extra-high-density (xhdpi)</b> screen.', a: 3,
      w: '<code>xhdpi</code> matches this screen, so the extra-high-density version keeps the icon sharp.' },
    { tree: DRW, code: 'imageView.setImageResource(R.drawable.icon);', dev: 'An old phone with a <b>low-density (ldpi)</b> screen.', a: 0,
      w: 'There is no <code>drawable-ldpi/</code> folder, so no alternative matches and Android falls back to the <b>default</b> <code>drawable/</code>. This is why the default folder must always exist.' },
    { tree: VAL, code: 'String s = getString(R.string.submit);', dev: 'Phone language <b>French</b>, region <b>Canada</b>.', a: 2,
      w: '<code>values-fr-rCA</code> (language <code>fr</code> + region <code>rCA</code>, joined by a dash) is the alternative made for French in Canada, so it is loaded.' },
    { tree: VAL, code: 'String s = getString(R.string.submit);', dev: 'Phone language <b>French</b>, region <b>France</b>.', a: 1,
      w: '<code>-rCA</code> is only for Canada, so <code>values-fr-rCA</code> does not match; <code>values-fr</code> (French, any region) does.' },
    { tree: VAL, code: 'String s = getString(R.string.submit);', dev: 'Phone language <b>Arabic</b>.', a: 0,
      w: 'No folder has an Arabic qualifier (<code>ar</code>), so the complete <b>default</b> <code>values/strings.xml</code> is used.' },
    { tree: ['layout/activity_main.xml', 'layout-land/activity_main_land.xml'], code: 'setContentView(R.layout.activity_main);', dev: 'A phone rotated to <b>landscape</b>.', a: 0,
      w: 'Trap: an alternative must be <b>named exactly the same</b> as the default. <code>activity_main_land.xml</code> is a different resource (<code>R.layout.activity_main_land</code>), so for <code>R.layout.activity_main</code> only the default exists, even in landscape.' },
    { tree: ['values-fr/strings.xml', 'values-fr-rCA/strings.xml'], code: 'String s = getString(R.string.submit);', dev: 'Phone language <b>English</b>.', a: -1,
      w: 'Trap: there is <b>no default</b> <code>values/</code> folder. English matches no qualifier, so there is nothing to load. Always provide a complete default.' }
  ];
  var cur, pick, show;
  function fresh() { var n; do { n = u.rand(0, SC.length - 1, 1); } while (SC[n] === cur); cur = SC[n]; pick = null; show = false; paint(); }
  function paint() {
    var done = pick !== null || show;
    var opts = cur.tree.map(function (f, i) { return { i: i, label: 'res/' + f }; }).concat([{ i: -1, label: 'None: nothing can be loaded' }]);
    el.innerHTML = '<div class="lab-title">📂 Predict: which folder does Android load?</div>' +
      '<div>The app\'s <code>res/</code> folder is listed below. Read the device, then tap the file Android will use for the line of code.</div>' +
      '<pre><code class="language-java">' + cur.code + '</code></pre>' +
      '<div><b>Device:</b> ' + cur.dev + '</div>' +
      '<div class="lab-row">' + opts.map(function (o) {
        var mark = done && o.i === cur.a ? '✅ ' : (pick === o.i ? '❌ ' : '');
        return '<button class="btn' + (done && o.i === cur.a ? ' on' : '') + '" data-i="' + o.i + '">' + mark + o.label + '</button>';
      }).join('') + '</div>' +
      '<div class="lab-out">' + (done ? (pick === null ? '' : (pick === cur.a ? '<div class="ok-msg">✅ Correct.</div>' : '<div class="bad-msg">❌ Not that one.</div>')) + '<div>Why: ' + cur.w + '</div>' : '') + '</div>' +
      '<div class="lab-row">' + (done ? '' : '<button class="btn" data-a="s">Show answer</button>') + '<button class="btn primary" data-a="n">New device</button></div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-i]'), function (b) {
      b.onclick = function () { if (pick !== null || show) return; pick = +b.getAttribute('data-i'); paint(); };
    });
    var s = el.querySelector('[data-a="s"]'); if (s) s.onclick = function () { show = true; paint(); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  fresh();
};

labs.resRef = function (el, u) {
  var T = [
    { file: 'res/values/strings.xml', decl: '&lt;string name="submit"&gt;Submit&lt;/string&gt;', where: 'java', line: 'String submit = getString(______);', a: 'R.string.submit', type: 'string', name: 'submit' },
    { file: 'res/values/strings.xml', decl: '&lt;string name="submit"&gt;Submit&lt;/string&gt;', where: 'xml', line: '&lt;Button android:text="______" ... /&gt;', a: '@string/submit', type: 'string', name: 'submit' },
    { file: 'res/values/strings.xml', decl: '&lt;string name="hello"&gt;Hello World, HelloAndroid!&lt;/string&gt;', where: 'xml', line: '&lt;TextView android:text="______" ... /&gt;', a: '@string/hello', type: 'string', name: 'hello' },
    { file: 'res/values/strings.xml', decl: '&lt;string name="app_name"&gt;Hello Android&lt;/string&gt;', where: 'java', line: 'String name = getString(______);', a: 'R.string.app_name', type: 'string', name: 'app_name' },
    { file: 'res/values/strings.xml', decl: '&lt;string-array name="planets_array"&gt; &lt;item&gt;Mercury&lt;/item&gt; ... &lt;/string-array&gt;', where: 'java', line: 'String[] planets = res.getStringArray(______);', a: 'R.array.planets_array', type: 'array', name: 'planets_array' },
    { file: 'res/drawable/myimage.png', decl: '(an image file)', where: 'java', line: 'imageView.setImageResource(______);', a: 'R.drawable.myimage', type: 'drawable', name: 'myimage' },
    { file: 'res/drawable/icon.png', decl: '(an image file)', where: 'xml', line: '&lt;activity android:icon="______" ... &gt;', a: '@drawable/icon', type: 'drawable', name: 'icon' },
    { file: 'res/layout/activity_main.xml', decl: '(a layout file)', where: 'java', line: 'setContentView(______);', a: 'R.layout.activity_main', type: 'layout', name: 'activity_main' },
    { file: 'res/layout/activity_main.xml', decl: '&lt;ImageView android:id="@+id/myimageview" ... /&gt;', where: 'java', line: 'ImageView imageView = (ImageView) findViewById(______);', a: 'R.id.myimageview', type: 'id', name: 'myimageview' }
  ];
  var cur, msg, show, last = '';
  function fresh() { var n; do { n = u.rand(0, T.length - 1, 1); } while (T[n] === cur); cur = T[n]; msg = ''; show = false; last = ''; paint(); }
  function norm(s) { return s.replace(/\s+/g, '').replace(/^["']|["']$/g, '').replace(/;$/, ''); }
  function steps() {
    var sub = cur.type === 'array' ? 'array (a string-array, not string)' : cur.type;
    return '<ol class="steps"><li><b>Resource type:</b> ' + u.esc(cur.file) + ' → R subclass <code>' + (cur.type) + '</code> = ' + sub + '.</li>' +
      '<li><b>Name:</b> <code>' + cur.name + '</code> (the <code>name</code> attribute, the file name without extension, or the id).</li>' +
      '<li><b>Where:</b> ' + (cur.where === 'java' ? 'in Java code use the static integer <code>R.' + cur.type + '.' + cur.name + '</code> (no @).' : 'in XML use <code>@' + cur.type + '/' + cur.name + '</code> (no R.).') + '</li></ol>' +
      '<div class="verdict">Answer: <code>' + cur.a + '</code></div>';
  }
  function check() {
    last = el.querySelector('input').value;
    var v = norm(last), a = cur.a;
    if (v === a) { msg = '<div class="ok-msg">✅ Correct: <code>' + a + '</code>.</div>'; }
    else {
      var why = 'Java uses <code>R.type.name</code>; XML uses <code>@type/name</code>.';
      if (cur.where === 'java' && v.charAt(0) === '@') why = 'This line is <b>Java</b>: write <code>R.' + cur.type + '.' + cur.name + '</code>, not the XML <code>@</code> form.';
      else if (cur.where === 'xml' && /^R\./.test(v)) why = 'This line is <b>XML</b>: write <code>@' + cur.type + '/' + cur.name + '</code>, not <code>R.…</code>.';
      else if (cur.type === 'array' && /string/.test(v)) why = 'A <b>string-array</b> is reached through <code>R.array</code>, not <code>R.string</code>.';
      else if (cur.type === 'id' && /layout/.test(v)) why = '<code>findViewById</code> needs a <b>view ID</b> (<code>R.id</code>); <code>R.layout</code> is a whole layout file.';
      else if (cur.type === 'layout' && /\.id\./.test(v)) why = '<code>setContentView</code> needs a <b>layout</b> (<code>R.layout</code>), not a view ID.';
      else if (/\.(png|xml)/.test(v)) why = 'Leave out the file extension: the resource name is just <code>' + cur.name + '</code>.';
      msg = '<div class="bad-msg">❌ Not quite.</div><div>' + why + '</div>';
    }
    paint();
  }
  function paint() {
    el.innerHTML = '<div class="lab-title">✍️ Practice: complete the missing resource reference</div>' +
      '<div>Type what goes in the blank. Decide two things: which <b>R subclass</b> (string, array, drawable, layout, id) and whether the line is <b>Java</b> or <b>XML</b>.</div>' +
      '<div><b>Resource:</b> <code>' + cur.file + '</code> ' + cur.decl + '</div>' +
      '<pre><code class="language-' + (cur.where === 'java' ? 'java' : 'xml') + '">' + cur.line + '</code></pre>' +
      '<div class="lab-row"><input type="text" placeholder="your answer" autocomplete="off" spellcheck="false"><button class="btn primary" data-a="c">Check</button><button class="btn" data-a="s">Show steps</button><button class="btn" data-a="n">New line</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : '') + '</div>';
    var inp = el.querySelector('input'); inp.value = last;
    inp.onkeydown = function (e) { if (e.key === 'Enter') check(); };
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { last = inp.value; show = true; paint(); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  fresh();
};

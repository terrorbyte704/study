// Lecture 2 lab: sharing free space in a LinearLayout by android:layout_weight
labs.weight = function (el, u) {
  var st;
  function fresh() {
    var w = [u.rand(1, 3, 1), u.rand(1, 3, 1), u.rand(1, 3, 1)];
    var tot = w[0] + w[1] + w[2];
    var free = tot * u.rand(20, 60, 10);
    st = { w: w, tot: tot, free: free, s: w.map(function (x) { return free * x / tot; }) };
    paint(false, "");
  }
  function steps() {
    var n = ["TextView", "EditText", "Button"];
    return '<ol class="steps"><li><b>Given:</b> free space $= ' + st.free + '$ px; weights $' + st.w.join(', ') + '$.</li>' +
      '<li><b>Total weight:</b> $' + st.w.join(' + ') + ' = ' + st.tot + '$</li>' +
      n.map(function (name, i) { return '<li><b>' + name + ':</b> $\\dfrac{' + st.w[i] + '}{' + st.tot + '} \\times ' + st.free + ' = \\mathbf{' + st.s[i] + '}$ px</li>'; }).join('') +
      '</ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: layout_weight</div>' +
      '<div>A horizontal LinearLayout has <b>' + st.free + ' px</b> of free space. Weights: TextView $= ' + st.w[0] + '$, EditText $= ' + st.w[1] + '$, Button $= ' + st.w[2] + '$. How many extra pixels does each get?</div>' +
      '<div class="lab-row">TextView <input type="number" step="any" data-k="0"> EditText <input type="number" step="any" data-k="1"> Button <input type="number" step="any" data-k="2"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = [0, 1, 2].map(function (i) { return el.querySelector('[data-k="' + i + '"]').value.trim(); });
    var ok = v.map(function (s, i) { return s !== '' && Math.abs(parseFloat(s) - st.s[i]) < 0.6; });
    var msg = ok.every(Boolean) ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite: share = weight ÷ total weight × free space.</div>';
    paint(false, msg);
    v.forEach(function (s, i) { el.querySelector('[data-k="' + i + '"]').value = s; });
  }
  fresh();
};

// Lecture 2 lab (2.3): RelativeLayout playground, place the Cancel button with relative rules
labs.relPlayground = function (el, u) {
  var W = 360, H = 230, CW = 84, CH = 32;
  var FIX = [
    { id: 'label', name: 'Email label', x: 8, y: 8, w: 344, h: 20, t: 'Email (TextView @+id/label)' },
    { id: 'inputEmail', name: 'EditText', x: 8, y: 32, w: 344, h: 30, t: 'EditText @+id/inputEmail' },
    { id: 'btnLogin', name: 'Login button', x: 8, y: 66, w: 70, h: 32, t: 'Login' }
  ];
  var V = [
    { k: 'none', xml: '', label: '(no vertical rule)', y: 8, why: 'no vertical rule, so it stays at the top edge of the parent' },
    { k: 'belowInput', xml: 'android:layout_below="@id/inputEmail"', label: 'below = inputEmail', y: 66, why: 'its top goes just under the EditText' },
    { k: 'belowLogin', xml: 'android:layout_below="@id/btnLogin"', label: 'below = btnLogin', y: 102, why: 'its top goes just under Login' },
    { k: 'aboveLogin', xml: 'android:layout_above="@id/btnLogin"', label: 'above = btnLogin', y: 30, why: 'its bottom sits just above Login' },
    { k: 'alignTop', xml: 'android:layout_alignTop="@id/btnLogin"', label: 'alignTop = btnLogin', y: 66, why: 'its top edge is lined up with Login\'s top edge' },
    { k: 'alignBottom', xml: 'android:layout_alignBottom="@id/btnLogin"', label: 'alignBottom = btnLogin', y: 66, why: 'its bottom edge is lined up with Login\'s bottom edge' },
    { k: 'parentBottom', xml: 'android:layout_alignParentBottom="true"', label: 'alignParentBottom = true', y: H - 8 - CH, why: 'it is pinned to the parent\'s bottom edge' }
  ];
  var X = [
    { k: 'none', xml: '', label: '(no horizontal rule)', x: 8, why: 'no horizontal rule, so it stays at the left edge of the parent' },
    { k: 'rightOf', xml: 'android:layout_toRightOf="@id/btnLogin"', label: 'toRightOf = btnLogin', x: 8 + 70 + 16, why: 'it starts right of Login (the gap is Login\'s layout_marginRight)' },
    { k: 'leftOf', xml: 'android:layout_toLeftOf="@id/btnLogin"', label: 'toLeftOf = btnLogin', x: 8 - CW, why: 'it ends left of Login, but Login already touches the parent\'s left edge, so Cancel is pushed off screen' },
    { k: 'alignLeft', xml: 'android:layout_alignLeft="@id/btnLogin"', label: 'alignLeft = btnLogin', x: 8, why: 'its left edge is lined up with Login\'s left edge' },
    { k: 'parentRight', xml: 'android:layout_alignParentRight="true"', label: 'alignParentRight = true', x: W - 8 - CW, why: 'it is pinned to the parent\'s right edge' },
    { k: 'centerH', xml: 'android:layout_centerHorizontal="true"', label: 'centerHorizontal = true', x: (W - CW) / 2, why: 'it is centred horizontally in the parent' }
  ];
  var GOALS = [
    { t: 'Put Cancel to the <b>right of Login, parallel to it</b> (the slide example, p. 46).', v: 'alignTop', h: 'rightOf',
      note: 'The slide uses <code>layout_toRightOf="@id/btnLogin"</code> + <code>layout_alignTop="@id/btnLogin"</code>: the first rule picks the side, the second keeps the tops level.' },
    { t: 'Put Cancel <b>directly under Login</b> with their <b>left edges lined up</b>.', v: 'belowLogin', h: 'alignLeft',
      note: '<code>layout_below="@id/btnLogin"</code> gives the row, <code>layout_alignLeft="@id/btnLogin"</code> lines up the left edges.' },
    { t: 'Pin Cancel to the <b>bottom of the screen, centred</b> (where the slide puts "Register new Account").', v: 'parentBottom', h: 'centerH',
      note: 'Parent rules are booleans: <code>layout_alignParentBottom="true"</code> + <code>layout_centerHorizontal="true"</code>.' },
    { t: 'Keep Cancel <b>on Login\'s line</b> but at the <b>right edge of the screen</b>.', v: 'alignTop', h: 'parentRight',
      note: 'Mix a sibling rule and a parent rule: <code>layout_alignTop="@id/btnLogin"</code> + <code>layout_alignParentRight="true"</code>.' },
    { t: 'Put Cancel <b>under the EditText, centred</b> on the screen.', v: 'belowInput', h: 'centerH',
      note: '<code>layout_below="@id/inputEmail"</code> + <code>layout_centerHorizontal="true"</code>.' }
  ];
  var g, vk, hk, msg;
  function find(arr, k) { for (var i = 0; i < arr.length; i++) if (arr[i].k === k) return arr[i]; }
  function target() { return { x: find(X, g.h).x, y: find(V, g.v).y }; }
  function hits(a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; }
  function newGoal() { var n; do { n = u.rand(0, GOALS.length - 1, 1); } while (GOALS[n] === g); g = GOALS[n]; vk = 'none'; hk = 'none'; msg = ''; paint(); }
  function svg() {
    var v = find(V, vk), h = find(X, hk), tg = target(), s = '';
    s += '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="Preview of the RelativeLayout">';
    s += '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="10" class="f-card"/><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="10" class="s-line" stroke-width="1.5"/>';
    FIX.forEach(function (f) {
      s += '<rect x="' + f.x + '" y="' + f.y + '" width="' + f.w + '" height="' + f.h + '" rx="5" class="s-line" stroke-width="1.2"/>' +
        '<text x="' + (f.x + 6) + '" y="' + (f.y + f.h / 2 + 5) + '" font-size="13" class="t-muted">' + f.t + '</text>';
    });
    s += '<rect x="' + tg.x + '" y="' + tg.y + '" width="' + CW + '" height="' + CH + '" rx="6" class="s-warn" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      '<text x="' + (tg.x + CW / 2) + '" y="' + (tg.y + CH + 11 > H - 2 ? tg.y - 4 : tg.y + CH + 11) + '" font-size="11" text-anchor="middle" class="t-muted">goal</text>';
    s += '<rect x="' + h.x + '" y="' + v.y + '" width="' + CW + '" height="' + CH + '" rx="6" class="f-card"/>' +
      '<rect x="' + h.x + '" y="' + v.y + '" width="' + CW + '" height="' + CH + '" rx="6" class="s-accent2" stroke-width="2.4"/>' +
      '<text x="' + (h.x + CW / 2) + '" y="' + (v.y + CH / 2 + 5) + '" font-size="14" text-anchor="middle" font-weight="700">Cancel</text>';
    return s + '</svg>';
  }
  function xml() {
    var v = find(V, vk), h = find(X, hk), lines = ['&lt;Button android:text="Cancel"', '    android:layout_width="wrap_content"', '    android:layout_height="wrap_content"'];
    if (h.xml) lines.push('    ' + h.xml); if (v.xml) lines.push('    ' + v.xml);
    return '<pre><code class="language-xml">' + lines.join('\n') + ' /&gt;</code></pre>';
  }
  function live() {
    var v = find(V, vk), h = find(X, hk), me = { x: h.x, y: v.y, w: CW, h: CH }, notes = [];
    notes.push('Vertical: ' + v.why + '. Horizontal: ' + h.why + '.');
    if (h.x < 0) notes.push('⚠️ Part of Cancel is outside the screen.');
    var over = FIX.filter(function (f) { return hits(me, f); }).map(function (f) { return f.name; });
    if (over.length) notes.push('⚠️ In this preview Cancel is drawn on top of the ' + over.join(' and ') + ': nothing stops overlaps, so the rules must reference the right widget.');
    return '<div>' + notes.join('<br>') + '</div>';
  }
  function opts(arr, cur) { return arr.map(function (o) { return '<option value="' + o.k + '"' + (o.k === cur ? ' selected' : '') + '>' + o.label + '</option>'; }).join(''); }
  function paint() {
    el.innerHTML = '<div class="lab-title">🧩 Try it: RelativeLayout playground</div>' +
      '<div>The Email label, EditText and Login button are fixed (slide p. 47 layout). Choose one vertical and one horizontal rule for <b>Cancel</b> and watch where it lands. <b>Goal:</b> ' + g.t + ' (dashed box)</div>' +
      '<div class="lab-row"><label>Vertical rule <select data-s="v">' + opts(V, vk) + '</select></label><label>Horizontal rule <select data-s="h">' + opts(X, hk) + '</select></label></div>' +
      '<figure class="fig">' + svg() + '</figure>' + live() + xml() +
      '<div class="lab-row"><button class="btn primary" data-a="c">Check goal</button><button class="btn" data-a="s">Show answer</button><button class="btn" data-a="n">New goal</button><button class="btn" data-a="r">Reset rules</button></div>' +
      '<div class="lab-out">' + msg + '</div>';
    el.querySelector('[data-s="v"]').onchange = function (e) { vk = e.target.value; msg = ''; paint(); };
    el.querySelector('[data-s="h"]').onchange = function (e) { hk = e.target.value; msg = ''; paint(); };
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { vk = g.v; hk = g.h; msg = '<div class="ok-msg">Answer applied.</div><div>' + g.note + '</div>'; paint(); };
    el.querySelector('[data-a="n"]').onclick = newGoal;
    el.querySelector('[data-a="r"]').onclick = function () { vk = 'none'; hk = 'none'; msg = ''; paint(); };
    u.tex(el);
  }
  function check() {
    var tg = target(), x = find(X, hk).x, y = find(V, vk).y;
    if (x === tg.x && y === tg.y) {
      msg = '<div class="ok-msg">✅ Cancel is exactly on the goal.</div>' +
        ((vk !== g.v || hk !== g.h) ? '<div>Your rules work here too. The textbook pair is shown below; it keeps working even if Login moves, because it references Login directly.</div>' : '') +
        '<div>' + g.note + '</div>';
    } else {
      var bad = [];
      if (y !== tg.y) bad.push('the <b>vertical</b> rule puts it at the wrong height');
      if (x !== tg.x) bad.push('the <b>horizontal</b> rule puts it in the wrong column');
      msg = '<div class="bad-msg">❌ Not yet: ' + bad.join(' and ') + '.</div><div>Sibling rules (<code>layout_below</code>, <code>layout_toRightOf</code>, <code>layout_alignTop</code>…) need <code>@id/…</code>; parent rules (<code>layout_alignParent…</code>, <code>layout_centerHorizontal</code>) take <code>"true"</code>.</div>';
    }
    paint();
  }
  newGoal();
};

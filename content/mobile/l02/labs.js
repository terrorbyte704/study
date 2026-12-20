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

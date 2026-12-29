// Lecture 1 lab: speedup and efficiency (fast is not the same as efficient)
labs.efficiency = function (el, u) {
  var st;
  function fresh() {
    var p = [4, 8, 10, 16, 20, 32][Math.floor(Math.random() * 6)];
    var t1 = u.rand(40, 200, 10);
    var s = u.round(u.rand(1.5, p * 0.9, 0.5), 1);
    var tp = u.round(t1 / s, 2);
    st = { p: p, t1: t1, tp: tp, s: u.round(t1 / tp, 2) };
    st.e = u.round(100 * st.s / p, 1);
    paint(false, '');
  }
  function steps() {
    return '<ol class="steps"><li><b>Given:</b> $T_1 = ' + st.t1 + '$ s, $T_p = ' + st.tp + '$ s, $p = ' + st.p + '$.</li>' +
      '<li><b>Speedup:</b> $S = \\dfrac{T_1}{T_p} = \\dfrac{' + st.t1 + '}{' + st.tp + '} = ' + st.s + '$</li>' +
      '<li><b>Efficiency:</b> $E = \\dfrac{S}{p} = \\dfrac{' + st.s + '}{' + st.p + '} = ' + u.round(st.s / st.p, 3) + '$</li>' +
      '<li><b>Answer:</b> $E \\approx ' + st.e + '\\%$ (ideal would be $S = ' + st.p + '$, $E = 100\\%$).</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: speedup and efficiency</div>' +
      '<div>A program takes <b>' + st.t1 + ' s</b> on 1 processor and <b>' + st.tp + ' s</b> on <b>' + st.p + '</b> processors. Find the speedup (old time ÷ new time) and the efficiency (speedup ÷ processors, in %).</div>' +
      '<div class="lab-row">Speedup S <input type="number" step="any" data-k="s"> Efficiency E (%) <input type="number" step="any" data-k="e"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var s = el.querySelector('[data-k="s"]').value.trim(), e = el.querySelector('[data-k="e"]').value.trim();
    var ok = s !== '' && e !== '' && Math.abs(parseFloat(s) - st.s) < 0.06 && Math.abs(parseFloat(e) - st.e) < 0.6;
    paint(false, ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite: S = T1 ÷ Tp, then E = S ÷ p (× 100 for %).</div>');
    el.querySelector('[data-k="s"]').value = s; el.querySelector('[data-k="e"]').value = e;
  }
  fresh();
};

// Lecture 15 lab: "What is the output?" for short Swift snippets (numbers change every time)
labs.swiftout = function (el, u) {
  var st;
  var gens = [
    function () {
      var a = u.rand(20, 99, 1), b = u.rand(3, 12, 1), op = Math.random() < 0.5 ? '/' : '%';
      var ans = op === '/' ? Math.floor(a / b) : a % b;
      return { code: 'var a = ' + a + ', b = ' + b + '\nprint(a ' + op + ' b)', ans: ans,
        steps: '<ol class="steps"><li><b>Given:</b> a = ' + a + ', b = ' + b + ' (both Int).</li><li><b>Rule:</b> ' + (op === '/' ? 'Int / Int is integer division: drop the decimals.' : '% gives the remainder.') + '</li><li><b>Compute:</b> ' + a + ' = ' + Math.floor(a / b) + ' × ' + b + ' + ' + (a % b) + '</li><li><b>Output:</b> ' + ans + '</li></ol>' };
    },
    function () {
      var a = u.rand(10, 60, 1), k = u.rand(2, 9, 1), v = a, s = [];
      v += k; s.push('a += ' + k + ' → ' + v); v -= k; s.push('a -= ' + k + ' → ' + v);
      v *= k; s.push('a *= ' + k + ' → ' + v); v = Math.floor(v / k); s.push('a /= ' + k + ' → ' + v);
      v = v % k; s.push('a %= ' + k + ' → ' + v);
      return { code: 'var a = ' + a + '\na += ' + k + '\na -= ' + k + '\na *= ' + k + '\na /= ' + k + '\na %= ' + k + '\nprint(a)', ans: v,
        steps: '<ol class="steps"><li><b>Start:</b> a = ' + a + '</li>' + s.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '<li><b>Output:</b> ' + v + '</li></ol>' };
    },
    function () {
      var da = u.rand(2, 9, 1) * 10, db = u.rand(2, 9, 1) * 10, x = u.rand(2, 12, 1), which = Math.random() < 0.5 ? 'a' : 'b';
      var A = which === 'a' ? x : da, B = which === 'b' ? x : db;
      return { code: 'func defMult(a: Int = ' + da + ', b: Int = ' + db + ') -> Int {\n    return a * b\n}\nprint(defMult(' + which + ': ' + x + '))', ans: A * B,
        steps: '<ol class="steps"><li><b>Given:</b> only <code>' + which + '</code> is passed (' + x + '); the other parameter keeps its default.</li><li>a = ' + A + ', b = ' + B + '</li><li><b>Compute:</b> ' + A + ' × ' + B + ' = ' + (A * B) + '</li></ol>' };
    },
    function () {
      var a = u.rand(3, 90, 1), b = u.rand(2, 40, 1), per = Math.random() < 0.5;
      return { code: 'let r = getNamedAreaAndPerimeter(a: ' + a + ', b: ' + b + ')\nprint(r.' + (per ? 'perimeter' : 'area') + ')', ans: per ? 2 * a + 2 * b : a * b,
        steps: '<ol class="steps"><li><b>Formula:</b> ' + (per ? 'perimeter = 2 * a + 2 * b' : 'area = a * b') + '</li><li><b>Substitute:</b> ' + (per ? '2 × ' + a + ' + 2 × ' + b + ' = ' + (2 * a) + ' + ' + (2 * b) : a + ' × ' + b) + '</li><li><b>Output:</b> ' + (per ? 2 * a + 2 * b : a * b) + '</li></ol>' };
    },
    function () {
      var n = u.rand(0, 5, 1), t = u.rand(8, 20, 1), it = Math.max(0, t - n);
      return { code: 'var n = ' + n + ', t = ' + t + ', count = 0\nwhile n < t {\n    n = n + 1\n    count = count + 1\n}\nprint(count)', ans: it,
        steps: '<ol class="steps"><li><b>Given:</b> n starts at ' + n + ', loop while n &lt; ' + t + '.</li><li>Each pass adds 1 to n, so passes run for n = ' + n + ' … ' + (t - 1) + '.</li><li><b>Count:</b> ' + t + ' − ' + n + ' = ' + it + '</li><li><b>Output:</b> ' + it + '</li></ol>' };
    },
    function () {
      var to = u.rand(8, 30, 1), by = u.rand(2, 5, 1), vals = [];
      for (var i = 1; i < to; i += by) vals.push(i);
      return { code: 'var c = 0\nfor i in stride(from: 1, to: ' + to + ', by: ' + by + ') {\n    c = c + 1\n}\nprint(c)', ans: vals.length,
        steps: '<ol class="steps"><li><b>Values of i:</b> ' + vals.join(', ') + ' (<code>to:</code> excludes ' + to + ').</li><li><b>Output:</b> ' + vals.length + ' values</li></ol>' };
    },
    function () {
      var lo = u.rand(0, 5, 1), hi = u.rand(6, 15, 1), half = Math.random() < 0.5;
      var cnt = half ? hi - lo : hi - lo + 1;
      return { code: 'var c = 0\nfor i in ' + lo + (half ? '..<' : '...') + hi + ' {\n    c = c + 1\n}\nprint(c)', ans: cnt,
        steps: '<ol class="steps"><li><b>Range:</b> ' + (half ? 'half-open ..&lt; excludes ' + hi : 'closed ... includes ' + hi) + '.</li><li><b>Count:</b> ' + (half ? hi + ' − ' + lo : hi + ' − ' + lo + ' + 1') + ' = ' + cnt + '</li></ol>' };
    }
  ];
  function fresh() { st = gens[Math.floor(Math.random() * gens.length)](); paint('', false); }
  function paint(msg, show) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: what does this Swift code print?</div>' +
      '<pre><code>' + u.esc(st.code) + '</code></pre>' +
      '<div class="lab-row">Output: <input type="number" step="1" data-k="v"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? st.steps : '') + '</div>';
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint('', true); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var v = el.querySelector('[data-k="v"]').value.trim();
    if (v === '') return;
    var ok = Number(v) === st.ans;
    paint(ok ? '<div class="ok-msg">✅ Correct!</div>' : '<div class="bad-msg">❌ Not quite. Trace it line by line, or press "Show steps".</div>', !ok ? false : true);
    el.querySelector('[data-k="v"]').value = v;
  }
  fresh();
};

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

// 15.2 lab: predict the output of if / else-if, ternary, switch (values and ranges) and repeat-while
labs.switchout = function (el, u) {
  var st;
  function pickOpts(right, pool) {
    var others = u.shuffle(pool.filter(function (p) { return p !== right; })).slice(0, 3);
    return u.shuffle(others.concat([right]));
  }
  var SP = { 10: 'slow', 20: 'moderate', 30: 'fast enough', 40: 'faster', 50: 'fastest' };
  var gens = [
    function () {
      var s = [10, 20, 30, 40, 50, 25, 0, 60, 35][u.rand(0, 8, 1)], def = 'values needs to >= 10 or <= 50', out = SP[s] || def;
      return { code: 'var speed = ' + s + '\nswitch speed {\ncase 10: print(" slow ")\ncase 20: print(" moderate")\ncase 30: print(" fast enough")\ncase 40: print(" faster ")\ncase 50: print(" fastest ")\ndefault: print("' + def + '")\n}',
        ans: out, opts: pickOpts(out, ['slow', 'moderate', 'fast enough', 'faster', 'fastest', def]),
        steps: ['speed = ' + s + '. The cases are tested top to bottom and only the first match runs (no <code>break</code> needed).', SP[s] ? 'case ' + s + ' matches \u2192 prints "' + out + '".' : 'No case equals ' + s + ', so <code>default</code> catches it.'] };
    },
    function () {
      var s = [0, 5, 10, 15, 20, 30, 40, 45, 50, 55][u.rand(0, 9, 1)], def = 'value needs to >= 10 or <= 50';
      var out = s <= 10 ? 'slow' : (SP[s] || def);
      return { code: 'var speed = ' + s + '\nswitch speed {\ncase 0...10: print(" slow ")\ncase 20: print(" moderate")\ncase 30: print(" fast enough")\ncase 40: print(" faster ")\ncase 50: print(" fastest ")\ndefault: print("' + def + '")\n}',
        ans: out, opts: pickOpts(out, ['slow', 'moderate', 'fast enough', 'faster', 'fastest', def]),
        steps: ['<code>0...10</code> is a <b>closed range</b>: it includes both 0 and 10.', s <= 10 ? s + ' is inside 0...10 \u2192 "slow".' : (SP[s] ? s + ' is outside the range but case ' + s + ' matches \u2192 "' + out + '".' : s + ' matches no case \u2192 default.')] };
    },
    function () {
      var a = u.rand(2, 60, 1), b = u.rand(2, 60, 1); if (a === b) b = a + 7;
      var out = String(a > b ? a : b);
      return { code: 'var a = ' + a + ', b = ' + b + '\nprint(a > b ? a : b)', ans: out, opts: u.shuffle([String(a), String(b), 'true', 'false']),
        steps: ['Ternary <code>condition ? x : y</code> gives x if the condition is true, otherwise y.', a + ' &gt; ' + b + ' is ' + (a > b) + ' \u2192 gives ' + out + ' (the larger value, not true/false).'] };
    },
    function () {
      var a = u.rand(5, 50, 1), b = Math.random() < 0.35 ? a : u.rand(5, 50, 1);
      var none = '(nothing is printed)', out = a < b ? a + ' is smaller than ' + b : (a > b ? a + ' is greater than ' + b : none);
      return { code: 'var a = ' + a + ', b = ' + b + '\nif a < b {\n    print("\\(a) is smaller than \\(b)")\n} else if a > b {\n    print("\\(a) is greater than \\(b)")\n}', ans: out,
        opts: u.shuffle([a + ' is smaller than ' + b, a + ' is greater than ' + b, none, a + ' is equal to ' + b]),
        steps: ['<code>\\(a)</code> inserts the value of a into the string (interpolation).', 'a &lt; b: ' + (a < b) + (a < b ? ' \u2192 first branch.' : '; a &gt; b: ' + (a > b) + (a > b ? ' \u2192 else-if branch.' : ' \u2192 neither branch runs and there is no plain <code>else</code>, so nothing is printed.'))] };
    },
    function () {
      var a = u.rand(5, 50, 1), b = Math.random() < 0.4 ? a : u.rand(5, 50, 1);
      var out = a < b ? a + ' is smaller than ' + b : a + ' is greater than ' + b;
      return { code: 'var a = ' + a + ', b = ' + b + '\nif a < b {\n    print("\\(a) is smaller than \\(b)")\n} else {\n    print("\\(a) is greater than \\(b)")\n}', ans: out,
        opts: u.shuffle([a + ' is smaller than ' + b, a + ' is greater than ' + b, '(nothing is printed)', a + ' is equal to ' + b]),
        steps: ['a &lt; b: ' + (a < b) + '.', a < b ? 'True \u2192 the if branch prints.' : 'False \u2192 the <code>else</code> branch runs for <b>every</b> other case' + (a === b ? ', even when a equals b, so it prints "' + out + '" although that is not really true.' : '.')] };
    },
    function () {
      var s = u.rand(3, 12, 1), t = u.rand(3, 12, 1), rep = Math.random() < 0.5;
      var out = rep ? (s >= t ? s + 1 : t) : (s >= t ? s : t);
      var code = rep ? 'var n = ' + s + '\nrepeat {\n    n = n + 1\n} while n < ' + t + '\nprint(n)' : 'var n = ' + s + '\nwhile n < ' + t + ' {\n    n = n + 1\n}\nprint(n)';
      var pool = [s, s + 1, t, t + 1].map(String).filter(function (x, i, a) { return a.indexOf(x) === i; });
      while (pool.length < 4) pool.push(String(+pool[pool.length - 1] + 2));
      return { code: code, ans: String(out), opts: u.shuffle(pool.slice(0, 4)),
        steps: [rep ? '<code>repeat-while</code> tests <b>last</b>: the body runs at least once.' : '<code>while</code> tests <b>first</b>: the body may run zero times.',
          rep ? (s >= t ? 'Body once: n = ' + (s + 1) + '; test ' + (s + 1) + ' &lt; ' + t + ' is false \u2192 stop.' : 'n goes up by 1 until n &lt; ' + t + ' is false, i.e. n = ' + t + '.')
            : (s >= t ? 'Test ' + s + ' &lt; ' + t + ' is false at once \u2192 body never runs, n stays ' + s + '.' : 'n goes up by 1 until n = ' + t + '.'), 'Output: ' + out] };
    }
  ];
  function fresh() { st = gens[u.rand(0, gens.length - 1, 1)](); paint(''); }
  function paint(msg) {
    el.innerHTML = '<div class="lab-title">\ud83d\udd2e Predict: what does this Swift code print?</div>' +
      '<pre><code style="white-space:pre-wrap">' + u.esc(st.code) + '</code></pre>' +
      '<div class="lab-row" style="flex-direction:column;align-items:stretch">' + st.opts.map(function (o, i) { return '<button class="btn small" data-o="' + i + '" style="justify-content:flex-start;font-family:var(--mono);white-space:normal">' + u.esc(o) + '</button>'; }).join('') + '</div>' +
      '<div class="lab-row"><button class="btn small" data-a="s">Show steps</button><button class="btn small primary" data-a="n">New code</button></div>' +
      '<div class="lab-out">' + msg + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-o]'), function (b) {
      b.onclick = function () {
        var g = st.opts[+b.getAttribute('data-o')], ok = g === st.ans;
        paint((ok ? '<div class="ok-msg">\u2705 Correct: ' : '<div class="bad-msg">\u274c It prints: ') + u.esc(st.ans) + '</div>' + steps());
      };
    });
    el.querySelector('[data-a="s"]').onclick = function () { paint(steps()); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function steps() { return '<ol class="steps">' + st.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; }
  fresh();
};

// 15.3 lab: trace array / dictionary operations and predict count and an element
labs.arraytrace = function (el, u) {
  var st;
  function arr(a) { return '[' + a.join(', ') + ']'; }
  function genArray() {
    var a = Math.random() < 0.4 ? [10, 8, 7, 9, 5, 2, 1, 0, 5, 6] : Array.from({ length: u.rand(5, 7, 1) }, function () { return u.rand(0, 10, 1); });
    var start = a.slice(), lines = ['var score = ' + arr(a)], steps = ['<b>Start:</b> <code>' + arr(a) + '</code> (count ' + a.length + ')'];
    var nops = u.rand(3, 4, 1);
    for (var i = 0; i < nops; i++) {
      var k = u.rand(0, 3, 1), v = u.rand(0, 12, 1), line, note;
      if (a.length <= 4) k = k % 2 === 0 ? 0 : 3;
      if (k === 0) { a.push(v); line = 'score.append(' + v + ')'; note = 'adds ' + v + ' at the end'; }
      else if (k === 1) { var r = a.pop(); line = 'score.removeLast()'; note = 'removes the last value (' + r + ')'; }
      else if (k === 2) { var at = u.rand(0, a.length - 1, 1), rm = a.splice(at, 1)[0]; line = 'score.remove(at: ' + at + ')'; note = 'removes the value at index ' + at + ' (' + rm + '); later values shift left'; }
      else { var p = u.rand(0, a.length, 1); a.splice(p, 0, v); line = 'score.insert(' + v + ', at: ' + p + ')'; note = 'inserts ' + v + ' at index ' + p + ' (value first, then index); later values shift right'; }
      lines.push(line); steps.push('<code>' + line + '</code> ' + note + ' \u2192 <code>' + arr(a) + '</code> (count ' + a.length + ')');
    }
    var j = u.rand(0, a.length - 1, 1);
    lines.push('print(score.count)', 'print(score[' + j + '])');
    steps.push('<b>Output:</b> count = ' + a.length + ', <code>score[' + j + ']</code> = ' + a[j] + ' (indexes start at 0).');
    return { code: lines.join('\n'), ans: [a.length, a[j]], labels: ['score.count', 'score[' + j + ']'], steps: steps, start: start };
  }
  function genDict() {
    var keys = ['AFG', 'ALB', 'ALG'], names = { AFG: 'Afghanistan', ALB: 'Albania', ALG: 'Algeria' };
    var d = keys.slice(), lines = ['var countries = ["AFG": "Afghanistan", "ALB": "Albania", "ALG": "Algeria"]'], steps = ['<b>Start:</b> AFG, ALB, ALG (3 pairs)'];
    var OPS = [
      ['countries["GER"] = "Germany"', function () { return add('GER', 'add a new key'); }],
      ['countries.updateValue("Netherlands", forKey: "NED")', function () { return add('NED', 'add a new key'); }],
      ['countries["ALB"] = nil', function () { return del('ALB'); }],
      ['countries.removeValue(forKey: "AND")', function () { return del('AND'); }],
      ['countries["AFG"] = "Afghan"', function () { return add('AFG', 'key exists'); }],
      ['countries.removeValue(forKey: "ALG")', function () { return del('ALG'); }],
      ['countries["GER"] = "Deutschland"', function () { return add('GER', 'key may exist'); }]
    ];
    function add(k) { if (d.indexOf(k) >= 0) return k + ' already exists \u2192 its value is <b>replaced</b> (keys are unique), count unchanged'; d.push(k); return 'adds ' + k; }
    function del(k) { var i = d.indexOf(k); if (i < 0) return k + ' is not in the dictionary \u2192 nothing changes'; d.splice(i, 1); return 'removes ' + k; }
    var pick = u.shuffle(OPS.map(function (_, i) { return i; })).slice(0, 4).sort(function (x, y) { return x - y; });
    pick.forEach(function (i) { var o = OPS[i]; var note = o[1](); lines.push(o[0]); steps.push('<code>' + u.esc(o[0]) + '</code>: ' + note + ' \u2192 ' + d.join(', ') + ' (' + d.length + ')'); });
    lines.push('print(countries.count)');
    steps.push('<b>Output:</b> ' + d.length + '. Setting a value to <code>nil</code> removes the pair.');
    return { code: lines.join('\n'), ans: [d.length], labels: ['countries.count'], steps: steps };
  }
  function fresh() { st = Math.random() < 0.65 ? genArray() : genDict(); paint('', false); }
  function paint(msg, show) {
    el.innerHTML = '<div class="lab-title">\ud83e\uddee Practice: trace the collection, then predict the output</div>' +
      '<div>Run the lines top to bottom (each line changes the collection), then type what each <code>print</code> shows.</div>' +
      '<pre><code style="white-space:pre-wrap">' + u.esc(st.code) + '</code></pre>' +
      '<div class="lab-row">' + st.labels.map(function (l, i) { return '<code>' + u.esc(l) + '</code> = <input type="number" step="1" data-k="' + i + '">'; }).join(' ') + '</div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New code</button></div>' +
      '<div class="lab-out">' + msg + (show ? '<ol class="steps">' + st.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') + '</div>';
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { var v = vals(); paint('', true); restore(v); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function vals() { return st.labels.map(function (_, i) { return el.querySelector('[data-k="' + i + '"]').value; }); }
  function restore(v) { v.forEach(function (x, i) { el.querySelector('[data-k="' + i + '"]').value = x; }); }
  function check() {
    var v = vals();
    if (v.some(function (x) { return x.trim() === ''; })) { paint('<div class="bad-msg">Fill in every box first.</div>', false); restore(v); return; }
    var bad = st.labels.filter(function (_, i) { return Number(v[i]) !== st.ans[i]; });
    paint(bad.length ? '<div class="bad-msg">\u274c Not quite: check ' + bad.map(function (b) { return '<code>' + u.esc(b) + '</code>'; }).join(' and ') + '. Remember remove/insert shift the later items, and <code>insert(value, at: index)</code> takes the value first.</div>'
      : '<div class="ok-msg">\u2705 Correct!</div>', !bad.length);
    restore(v);
  }
  fresh();
};

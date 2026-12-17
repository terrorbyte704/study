// Chapter 3 labs. Each lab mounts into <div class="lab" data-lab="name">.
labs.cuboids = function (el, u) {
  var POOL = ["time", "item", "location", "supplier", "branch", "customer"];
  var n, k, dims;
  function C(a, b) { var r = 1; for (var i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); }
  function combos(arr, m) { if (m === 0) return [[]]; if (arr.length < m) return []; var f = arr[0], rest = arr.slice(1);
    return combos(rest, m - 1).map(function (c) { return [f].concat(c); }).concat(combos(rest, m)); }
  function fresh() { n = u.rand(2, 6, 1); k = u.rand(1, n - 1, 1); dims = POOL.slice(0, n); paint(false, ""); }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: count the cuboids</div>' +
      '<div>A data cube has <b>' + n + '</b> dimensions: <b>' + dims.join(", ") + '</b> (no concept hierarchies).</div>' +
      '<div class="lab-row">Total cuboids <input type="number" data-k="t"> Number of ' + k + '-D cuboids <input type="number" data-k="c"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { var v = vals(); paint(true, ""); restore(v); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { return { t: el.querySelector('[data-k="t"]').value, c: el.querySelector('[data-k="c"]').value }; }
  function restore(v) { el.querySelector('[data-k="t"]').value = v.t; el.querySelector('[data-k="c"]').value = v.c; }
  function steps() {
    var rows = "";
    for (var m = 0; m <= n; m++) {
      var list = combos(dims, m).map(function (c) { return c.length ? c.join(",") : "all"; });
      rows += '<li>' + m + '-D' + (m === 0 ? ' (apex)' : m === n ? ' (base)' : '') + ': $\\binom{' + n + '}{' + m + '} = ' + C(n, m) + '$ → ' + (list.length > 10 ? list.slice(0, 10).join(" · ") + " · …" : list.join(" · ")) + '</li>';
    }
    return '<ol class="steps"><li>Each dimension is either in a cuboid or not: total $= 2^{' + n + '} = ' + Math.pow(2, n) + '$</li>' +
      '<li>$' + k + '$-D cuboids $= \\binom{' + n + '}{' + k + '} = \\dfrac{' + n + '!}{' + k + '!\\,' + (n - k) + '!} = ' + C(n, k) + '$</li></ol><ul>' + rows + '</ul>';
  }
  function check() {
    var v = vals(), okT = v.t !== "" && +v.t === Math.pow(2, n), okC = v.c !== "" && +v.c === C(n, k);
    paint(false, okT && okC ? '<div class="ok-msg">✅ Both correct!</div>' : '<div class="bad-msg">' + (okT ? "✅" : "❌") + " Total · " + (okC ? "✅" : "❌") + " " + k + "-D count</div>");
    restore(v);
  }
  fresh();
};

labs.measures = function (el, u) {
  var parts, all;
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length; return m % 2 ? s[(m - 1) / 2] : (s[m / 2 - 1] + s[m / 2]) / 2; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function fresh() {
    var sizes = u.shuffle([2, 3, 4]);
    parts = sizes.map(function (s) { var a = []; for (var i = 0; i < s; i++) a.push(u.rand(1, 40, 1)); return a; });
    all = [].concat.apply([], parts);
    paint(false, "");
  }
  function paint(show, msg) {
    var rows = parts.map(function (p, i) { return '<tr><td>' + "ABC"[i] + '</td><td>' + sum(p) + '</td><td>' + p.length + '</td><td>' + median(p) + '</td><td class="muted">' + p.join(", ") + '</td></tr>'; }).join("");
    el.innerHTML = '<div class="lab-title">🧮 Practice: combine partition summaries</div>' +
      '<div>Three branches send these sub-aggregates (raw values shown only so you can check the median):</div>' +
      '<table class="data"><thead><tr><th>Branch</th><th>sum</th><th>count</th><th>median</th><th>raw values</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="lab-row">Global sum <input type="number" step="any" data-k="s"> Global avg (2 d.p.) <input type="number" step="any" data-k="a"> True median <input type="number" step="any" data-k="m"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { var v = vals(); paint(true, ""); restore(v); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { var o = {}; ["s", "a", "m"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function restore(o) { Object.keys(o).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = o[k]; }); }
  function steps() {
    var S = sum(all), N = all.length, avgs = parts.map(function (p) { return sum(p) / p.length; });
    var sorted = all.slice().sort(function (x, y) { return x - y; });
    return '<ol class="steps"><li><b>Distributive:</b> sum $= ' + parts.map(sum).join(" + ") + ' = ' + S + '$, count $= ' + parts.map(function (p) { return p.length; }).join(" + ") + ' = ' + N + '$</li>' +
      '<li><b>Algebraic:</b> avg $= \\dfrac{' + S + '}{' + N + '} = ' + u.round(S / N, 2) + '$</li>' +
      '<li>Trap: average of the branch averages $= ' + u.round(sum(avgs) / 3, 2) + '$' + (Math.abs(sum(avgs) / 3 - S / N) > 0.005 ? ' ≠ true avg (counts differ)' : ' (equal here only by coincidence)') + '</li>' +
      '<li><b>Holistic:</b> all values sorted: ' + sorted.join(", ") + ' → median $= ' + median(all) + '$. Median of branch medians $= ' + median(parts.map(median)) + '$' + (median(parts.map(median)) !== median(all) ? ' ≠ true median' : ' (equal here only by coincidence)') + '. The median needs every raw value.</li></ol>';
  }
  function check() {
    var v = vals(), S = sum(all), N = all.length;
    var r = [["sum", v.s !== "" && Math.abs(+v.s - S) < 0.01], ["avg", v.a !== "" && Math.abs(+v.a - S / N) < 0.011], ["median", v.m !== "" && Math.abs(+v.m - median(all)) < 0.01]];
    paint(false, r.every(function (x) { return x[1]; }) ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>');
    restore(v);
  }
  fresh();
};

labs.olap = function (el, u) {
  var CITIES = ["Chicago", "New York", "Toronto", "Vancouver"], COUNTRY = ["USA", "USA", "Canada", "Canada"], Q = ["Q1", "Q2", "Q3", "Q4"];
  var T, qa, ca, cb, country;
  function fresh() {
    T = CITIES.map(function () { return Q.map(function () { return u.rand(100, 1600, 5); }); });
    qa = u.rand(0, 3, 1); country = Math.random() < 0.5 ? "USA" : "Canada"; cb = u.rand(0, 3, 1);
    paint(false, "");
  }
  function ans() {
    var r = 0; CITIES.forEach(function (c, i) { if (COUNTRY[i] === country) r += T[i][qa]; });
    var y = T[cb].reduce(function (a, b) { return a + b; }, 0);
    var d = T[2][0] + T[2][1] + T[3][0] + T[3][1];
    return { r: r, y: y, d: d };
  }
  function paint(show, msg) {
    var rows = CITIES.map(function (c, i) { return '<tr><td>' + c + ' <span class="muted">(' + COUNTRY[i] + ')</span></td>' + T[i].map(function (v) { return '<td>' + v + '</td>'; }).join("") + '</tr>'; }).join("");
    el.innerHTML = '<div class="lab-title">🧮 Practice: apply OLAP operations (sales of home entertainment)</div>' +
      '<table class="data"><thead><tr><th>city \\ quarter</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="lab-row">(a) Roll-up on location (cities → countries): <b>' + country + '</b> in <b>' + Q[qa] + '</b> = <input type="number" data-k="r"></div>' +
      '<div class="lab-row">(b) Roll-up on time (quarters → year): annual total for <b>' + CITIES[cb] + '</b> = <input type="number" data-k="y"></div>' +
      '<div class="lab-row">(c) Dice (city = Toronto or Vancouver) and (time = Q1 or Q2), then total the sub-cube = <input type="number" data-k="d"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { var v = vals(); paint(true, ""); restore(v); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { var o = {}; ["r", "y", "d"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function restore(o) { Object.keys(o).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = o[k]; }); }
  function steps() {
    var a = ans(), cs = [];
    CITIES.forEach(function (c, i) { if (COUNTRY[i] === country) cs.push(c + " " + T[i][qa]); });
    return '<ol class="steps"><li>(a) ' + country + ' = ' + cs.join(" + ") + ' = <b>' + a.r + '</b> (climb location: city → country)</li>' +
      '<li>(b) ' + CITIES[cb] + ' year = ' + T[cb].join(" + ") + ' = <b>' + a.y + '</b> (climb time: quarter → year)</li>' +
      '<li>(c) Dice keeps 4 cells: Toronto Q1 ' + T[2][0] + ', Toronto Q2 ' + T[2][1] + ', Vancouver Q1 ' + T[3][0] + ', Vancouver Q2 ' + T[3][1] + ' → total <b>' + a.d + '</b></li>' +
      '<li>A <b>slice</b> for time = Q1 would keep just the Q1 column; a <b>pivot</b> would swap rows and columns without changing any number.</li></ol>';
  }
  function check() {
    var v = vals(), a = ans();
    var r = [["roll-up (location)", +v.r === a.r && v.r !== ""], ["roll-up (time)", +v.y === a.y && v.y !== ""], ["dice", +v.d === a.d && v.d !== ""]];
    paint(false, r.every(function (x) { return x[1]; }) ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>');
    restore(v);
  }
  fresh();
};

labs.bitmap = function (el, u) {
  var bits, p, j, n;
  function fresh() {
    bits = []; for (var i = 0; i < 16; i++) bits.push(Math.random() < 0.5 ? 1 : 0);
    p = u.rand(0, 120, 1); j = u.rand(0, 7, 1); n = u.rand(10, 99999, 1) * [1, 10, 100][u.rand(0, 2, 1)] + u.rand(1, 7, 1);
    paint(false, "");
  }
  function ones(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function paint(show, msg) {
    var b0 = bits.slice(0, 8).join(""), b1 = bits.slice(8).join("");
    el.innerHTML = '<div class="lab-title">🧮 Practice: bitmap index</div>' +
      '<div>Bitmap of <code>succeed</code> for 16 trials (rows 0–15), packed into 2 bytes: <b><code>' + b0 + '</code></b> <b><code>' + b1 + '</code></b></div>' +
      '<div class="lab-row">(a) Number of succeeding trials <input type="number" data-k="c"></div>' +
      '<div class="lab-row">(b) Row-id of bit j = ' + j + ' in byte p = ' + p + ' (counting from 0) <input type="number" data-k="r"></div>' +
      '<div class="lab-row">(c) Bytes needed for a bitmap over n = ' + n.toLocaleString("en-US") + ' records <input type="number" data-k="b" style="width:9em"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { var v = vals(); paint(true, ""); restore(v); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { var o = {}; ["c", "r", "b"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function restore(o) { Object.keys(o).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = o[k]; }); }
  function steps() {
    var a = ones(bits.slice(0, 8)), b = ones(bits.slice(8));
    return '<ol class="steps"><li>(a) Lookup per byte: shcount[' + bits.slice(0, 8).join("") + '] = ' + a + ', shcount[' + bits.slice(8).join("") + '] = ' + b + ' → count $= ' + a + ' + ' + b + ' = ' + (a + b) + '$</li>' +
      '<li>(b) row-id $= p \\times 8 + j = ' + p + ' \\times 8 + ' + j + ' = ' + (p * 8) + ' + ' + j + ' = ' + (p * 8 + j) + '$</li>' +
      '<li>(c) bytes $= \\lceil ' + n + ' / 8 \\rceil = \\lceil ' + u.round(n / 8, 3) + ' \\rceil = ' + Math.ceil(n / 8) + '$ (round <b>up</b>)</li></ol>';
  }
  function check() {
    var v = vals();
    var r = [["count", v.c !== "" && +v.c === ones(bits)], ["row-id", v.r !== "" && +v.r === p * 8 + j], ["bytes", v.b !== "" && +v.b === Math.ceil(n / 8)]];
    paint(false, r.every(function (x) { return x[1]; }) ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>');
    restore(v);
  }
  fresh();
};

labs.colstore = function (el, u) {
  var A, g, n, agg, grp;
  function fresh() {
    A = [20, 40, 50, 80, 100, 200][u.rand(0, 5, 1)]; g = u.rand(1, 4, 1); n = [1000, 10000, 50000, 100000][u.rand(0, 3, 1)];
    var idx = u.shuffle(Array.from({ length: A }, function (_, i) { return i + 1; })).slice(0, g + 1);
    agg = idx[0]; grp = idx.slice(1);
    paint(false, "");
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: horizontal vs. vertical storage cost</div>' +
      '<div>A fact table has <b>A = ' + A + '</b> attributes and <b>n = ' + n.toLocaleString("en-US") + '</b> tuples. Query: <code>SUM(a' + agg + ') GROUP BY {' + grp.map(function (x) { return "a" + x; }).join(", ") + '}</code></div>' +
      '<div class="lab-row">Values read, horizontal <input type="number" data-k="h" style="width:10em"> vertical <input type="number" data-k="v" style="width:10em"> vertical as % of horizontal <input type="number" step="any" data-k="p"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + msg + (show ? steps() : "") + '</div>';
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { var v = vals(); paint(true, ""); restore(v); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  function vals() { var o = {}; ["h", "v", "p"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function restore(o) { Object.keys(o).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = o[k]; }); }
  function steps() {
    var k = g + 1;
    return '<ol class="steps"><li>Attributes touched: a' + agg + ' (aggregated) + ' + grp.map(function (x) { return "a" + x; }).join(", ") + ' (group-by) → $k = ' + k + '$</li>' +
      '<li>Horizontal (no index) scans every tuple in full: $A \\cdot n = ' + A + ' \\times ' + n + ' = ' + (A * n) + '$</li>' +
      '<li>Vertical reads only $k$ lists: $k \\cdot n = ' + k + ' \\times ' + n + ' = ' + (k * n) + '$</li>' +
      '<li>Ratio $= k/A = ' + k + '/' + A + ' = ' + u.round(100 * k / A, 2) + '\\%$</li>' +
      '<li>For contrast, fetching one whole tuple: horizontal = 1 search, vertical = ' + A + ' lists.</li></ol>';
  }
  function check() {
    var v = vals(), k = g + 1;
    var r = [["horizontal", v.h !== "" && +v.h === A * n], ["vertical", v.v !== "" && +v.v === k * n], ["%", v.p !== "" && Math.abs(+v.p - 100 * k / A) < 0.051]];
    paint(false, r.every(function (x) { return x[1]; }) ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>');
    restore(v);
  }
  fresh();
};

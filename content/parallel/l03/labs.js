// Lecture 3 labs: speedup & efficiency, FLOPS chain.
labs.speedupEff = function (el, u) {
  var p;
  function fresh() {
    var n = [2, 4, 8, 16][Math.floor(Math.random() * 4)];
    var tseq = u.rand(20, 120, 1);
    var eff = u.rand(0.45, 0.98, 0.01);
    var tpar = u.round(tseq / (n * eff), 2);
    var s = tseq / tpar;
    p = { n: n, tseq: tseq, tpar: tpar, s: s, e: s / n };
    paint(false, "");
  }
  function steps() {
    return '<ol class="steps">' +
      '<li><b>Given:</b> $T_{seq} = ' + p.tseq + '$ s, $T_{par} = ' + p.tpar + '$ s, $N = ' + p.n + '$ threads.</li>' +
      '<li><b>Speedup formula:</b> $S = T_{seq} / T_{par}$</li>' +
      '<li><b>Substitute:</b> $S = ' + p.tseq + ' / ' + p.tpar + ' = ' + u.round(p.s, 3) + '$</li>' +
      '<li><b>Efficiency:</b> $E = S / N = ' + u.round(p.s, 3) + ' / ' + p.n + ' = ' + u.round(p.e, 3) + '$ (' + u.round(p.e * 100, 1) + '% of the ideal)</li>' +
      '<li><b>Interpretation:</b> ' + (p.e > 0.85 ? 'close to 1, threads are well utilized.' : p.e > 0.6 ? 'noticeable loss (overhead or load imbalance).' : 'much of the potential benefit is lost.') + '</li></ol>';
  }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: speedup and efficiency</div>' +
      '<div>A program takes <b>' + p.tseq + ' s</b> sequentially and <b>' + p.tpar + ' s</b> with <b>' + p.n + ' threads</b>. Round to 2 decimals.</div>' +
      '<div style="margin:.45rem 0;font-size:.92rem"><b>How to do it:</b> first divide the sequential time by the parallel time (speedup), then divide that by the number of threads (efficiency). 1 would be perfect.</div>' +
      '<div class="lab-row">Speedup <input type="number" step="any" data-k="s"> Efficiency (0–1) <input type="number" step="any" data-k="e"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    if (keep) Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function vals() { return { s: el.querySelector('[data-k="s"]').value, e: el.querySelector('[data-k="e"]').value }; }
  function check() {
    var v = vals();
    var near = function (a, b) { return a.trim() !== "" && Math.abs(parseFloat(a) - b) <= 0.011 + Math.abs(b) * 0.005; };
    var r = [["Speedup", near(v.s, p.s)], ["Efficiency", near(v.e, p.e)]];
    var all = r.every(function (x) { return x[1]; });
    paint(false, all ? '<div class="ok-msg">✅ Both correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>', v);
  }
  fresh();
};

labs.flopsCalc = function (el, u) {
  var p;
  function fresh() {
    p = {
      fpc: [4, 8, 16, 32][Math.floor(Math.random() * 4)],
      ghz: u.rand(1.5, 3.5, 0.1),
      cores: [4, 8, 16, 32, 64][Math.floor(Math.random() * 5)],
      nodes: [10, 20, 50, 100, 200][Math.floor(Math.random() * 5)],
      racks: u.rand(2, 8, 1)
    };
    p.ghz = u.round(p.ghz, 1);
    p.core = p.fpc * p.ghz;
    p.node = p.core * p.cores;
    p.sys = p.node * p.nodes;
    p.hpc = p.sys * p.racks;
    paint(false, "");
  }
  function steps() {
    return '<ol class="steps">' +
      '<li><b>Core:</b> $' + p.fpc + ' \\times ' + p.ghz + ' = ' + u.round(p.core, 2) + '$ GFLOPS (GHz already means billions of cycles per second)</li>' +
      '<li><b>Node:</b> $' + u.round(p.core, 2) + ' \\times ' + p.cores + ' = ' + u.round(p.node, 2) + '$ GFLOPS</li>' +
      '<li><b>System:</b> $' + u.round(p.node, 2) + ' \\times ' + p.nodes + ' = ' + u.round(p.sys, 2) + '$ GFLOPS</li>' +
      '<li><b>HPC (racks × system):</b> $' + p.racks + ' \\times ' + u.round(p.sys, 2) + ' = ' + u.round(p.hpc, 2) + '$ GFLOPS $= ' + u.round(p.hpc / 1000, 3) + '$ TFLOPS</li></ol>';
  }
  function vals() { var o = {}; ["core", "node", "sys", "hpc"].forEach(function (k) { o[k] = el.querySelector('[data-k="' + k + '"]').value; }); return o; }
  function paint(show, msg, keep) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: FLOPS from core to racks</div>' +
      '<div><b>' + p.fpc + '</b> FLOPs/cycle · <b>' + p.ghz + ' GHz</b> · <b>' + p.cores + '</b> cores/node · <b>' + p.nodes + '</b> nodes/system · <b>' + p.racks + '</b> racks. Answer in <b>GFLOPS</b>.</div>' +
      '<div style="margin:.45rem 0;font-size:.92rem"><b>How to do it:</b> start with one core (FLOPs per cycle × GHz gives GFLOPS), then multiply by the cores, by the nodes and by the racks. Each answer is used in the next one. GFLOPS = billions of floating-point operations per second.</div>' +
      '<div class="lab-row">Core <input type="number" step="any" data-k="core"> Node <input type="number" step="any" data-k="node"></div>' +
      '<div class="lab-row">System <input type="number" step="any" data-k="sys"> All racks <input type="number" step="any" data-k="hpc"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (show ? steps() : "") + '</div>';
    if (keep) Object.keys(keep).forEach(function (k) { el.querySelector('[data-k="' + k + '"]').value = keep[k]; });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", vals()); u.tex(el); };
    el.querySelector('[data-a="new"]').onclick = fresh;
    u.tex(el);
  }
  function check() {
    var v = vals();
    var near = function (a, b) { return a.trim() !== "" && Math.abs(parseFloat(a) - b) <= 0.01 + Math.abs(b) * 0.002; };
    var r = [["Core", near(v.core, p.core)], ["Node", near(v.node, p.node)], ["System", near(v.sys, p.sys)], ["Racks", near(v.hpc, p.hpc)]];
    var all = r.every(function (x) { return x[1]; });
    paint(false, all ? '<div class="ok-msg">✅ All correct!</div>' : '<div class="bad-msg">' + r.map(function (x) { return (x[1] ? "✅ " : "❌ ") + x[0]; }).join(" · ") + '</div>', v);
  }
  fresh();
};

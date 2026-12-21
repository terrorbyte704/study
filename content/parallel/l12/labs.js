// Lecture 12 labs: FLOPS efficiency, peak FLOPS, MFLOPS from a timing run, loop-order speedups.
(function () {
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function close(g, a) { return isFinite(g) && Math.abs(g - a) <= Math.max(0.011, 0.01 * Math.abs(a)); }
  function r2(x) { return Math.round(x * 100) / 100; }

  // gen() -> {q, fields:[{k,label,ans}], steps}
  function mk(el, u, title, gen) {
    var P, show = false;
    function vals() {
      var o = {};
      P.fields.forEach(function (f) { var i = el.querySelector('[data-k="' + f.k + '"]'); o[f.k] = i ? i.value : ""; });
      return o;
    }
    function draw(v, msg) {
      var inputs = P.fields.map(function (f) {
        return '<label>' + f.label + ' <input type="number" step="any" data-k="' + f.k + '"></label>';
      }).join(" ");
      el.innerHTML = '<div class="lab-title">🧮 Practice: ' + title + '</div><div>' + P.q + '</div>' +
        '<div class="lab-row">' + inputs + '</div>' +
        '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">' +
        (show ? 'Hide steps' : 'Show steps') + '</button><button class="btn small" data-a="new">New numbers</button></div>' +
        '<div class="lab-out">' + (msg || "") + (show ? P.steps : "") + '</div>';
      Object.keys(v || {}).forEach(function (k) { var i = el.querySelector('[data-k="' + k + '"]'); if (i) i.value = v[k]; });
      el.querySelector('[data-a="check"]').onclick = check;
      el.querySelector('[data-a="steps"]').onclick = function () { show = !show; draw(vals(), ""); };
      el.querySelector('[data-a="new"]').onclick = fresh;
      u.tex(el);
    }
    function check() {
      var v = vals(), all = true;
      var lines = P.fields.map(function (f) {
        var ok = v[f.k] !== "" && close(parseFloat(v[f.k]), f.ans);
        if (!ok) all = false;
        return '<div class="' + (ok ? 'ok-msg' : 'bad-msg') + '">' + f.label + ' ' + (ok ? '✔ correct' : '✘ not yet') + '</div>';
      }).join("");
      draw(v, lines + (all ? '<div class="ok-msg">All correct!</div>' : ''));
    }
    function fresh() { P = gen(); show = false; draw({}, ""); }
    fresh();
  }

  labs.fcEff = function (el, u) {
    mk(el, u, "computational efficiency $F_c = F_e / F_h$", function () {
      var peak = pick([1, 2, 4, 5, 10]);            // PFLOPS
      var meas = ri(1, peak * 10 - 1) * 100;        // TFLOPS, below peak
      var fc = meas / (peak * 1000);
      return {
        q: '<p>A supercomputer has peak performance $F_h = ' + peak + '$ PFLOPS. An algorithm is measured at $F_e = ' + meas +
          '$ TFLOPS. Compute $F_c$ (as a decimal) and the efficiency in %.</p>',
        fields: [{ k: "fc", label: "$F_c$ =", ans: fc }, { k: "pc", label: "Efficiency (%) =", ans: fc * 100 }],
        steps: '<ol class="steps"><li><b>Given:</b> $F_h = ' + peak + '\\times 10^{15}$, $F_e = ' + meas + '\\times 10^{12}$ FLOPS.</li>' +
          '<li><b>Formula:</b> $F_c = F_e / F_h$.</li>' +
          '<li><b>Substitute:</b> $F_c = ' + meas + ' / ' + (peak * 1000) + '$ (both in TFLOPS).</li>' +
          '<li><b>Answer:</b> $F_c = ' + r2(fc * 1000) / 1000 + '$ → ' + r2(fc * 100) + '% of peak.</li></ol>'
      };
    });
  };

  labs.peakFlops = function (el, u) {
    mk(el, u, "peak FLOPS = sockets × cores × clock × FLOPs/cycle", function () {
      var s = pick([1, 2, 4]), c = pick([4, 6, 8, 12, 16]), g = pick([2, 2.5, 3, 3.2, 3.5]), f = pick([4, 8, 16, 32]);
      var peak = s * c * g * f;  // GFLOPS
      return {
        q: '<p>A system has ' + s + ' socket(s), ' + c + ' cores per socket, a clock of ' + g + ' GHz and ' + f +
          ' FLOPs per cycle. Compute the theoretical peak in GFLOPS.</p>',
        fields: [{ k: "p", label: "Peak (GFLOPS) =", ans: peak }],
        steps: '<ol class="steps"><li><b>Formula:</b> Peak = sockets × cores × clock × FLOPs/cycle.</li>' +
          '<li><b>Substitute:</b> $' + s + '\\times ' + c + '\\times (' + g + '\\times 10^{9})\\times ' + f + '$.</li>' +
          '<li><b>Compute:</b> $' + s + '\\times ' + c + '\\times ' + f + ' = ' + (s * c * f) + '$; $' + (s * c * f) + '\\times ' + g + ' = ' + r2(peak) + '$.</li>' +
          '<li><b>Answer:</b> ' + r2(peak) + ' GFLOPS.</li></ol>'
      };
    });
  };

  labs.mflops = function (el, u) {
    mk(el, u, "operations $2n^3$ and rate in MFLOPS", function () {
      var n = pick([200, 250, 300, 400, 500, 600, 800, 1000]);
      var t = ri(20, 900) / 10;
      var ops = 2 * n * n * n;
      var mf = ops / t / 1e6;
      return {
        q: '<p>A triple-loop matrix multiplication with $n = ' + n + '$ takes $' + t + '$ s. How many floating-point operations (in millions) does it do, and what rate (MFLOPS) does it reach?</p>',
        fields: [{ k: "ops", label: "Operations (millions) =", ans: ops / 1e6 }, { k: "mf", label: "Rate (MFLOPS) =", ans: mf }],
        steps: '<ol class="steps"><li><b>Formula:</b> FLOPs $= 2n^3$ (n multiplies + n adds for each of the $n^2$ entries).</li>' +
          '<li><b>Substitute:</b> $2\\times ' + n + '^3 = ' + ops.toLocaleString("en-US") + '$ = ' + r2(ops / 1e6) + ' million.</li>' +
          '<li><b>Rate:</b> $' + r2(ops / 1e6) + ' / ' + t + ' \\approx ' + r2(mf) + '$ MFLOPS.</li></ol>'
      };
    });
  };

  labs.loopOrder = function (el, u) {
    mk(el, u, "speedup between two loop orders", function () {
      var fast = ri(100, 400), mid = Math.round(fast * (4 + Math.random() * 4)), slow = Math.round(fast * (12 + Math.random() * 8));
      return {
        q: '<p>On one machine: order i,j,k takes ' + mid + ' s, order i,k,j takes ' + fast + ' s and order j,k,i takes ' + slow +
          ' s. Compute the speedup of i,k,j over i,j,k and over j,k,i.</p>',
        fields: [{ k: "s1", label: "over i,j,k (×) =", ans: mid / fast }, { k: "s2", label: "over j,k,i (×) =", ans: slow / fast }],
        steps: '<ol class="steps"><li><b>Formula:</b> speedup = slower time / faster time.</li>' +
          '<li>$' + mid + ' / ' + fast + ' \\approx ' + r2(mid / fast) + '$</li>' +
          '<li>$' + slow + ' / ' + fast + ' \\approx ' + r2(slow / fast) + '$</li>' +
          '<li><b>Why:</b> i,k,j walks C and B along rows (stride 1); j,k,i walks C and A down columns.</li></ol>'
      };
    });
  };
})();

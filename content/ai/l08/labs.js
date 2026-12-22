// Lecture 8 (Expert Systems) interactive labs.
// Mounted into <div class="lab" data-lab="cf"></div> and <div class="lab" data-lab="chaining"></div>.

labs.cf = function (el, u) {
  var cf1, cf2, comb, cond1, cond2, concl;
  var scenarios = [
    ["fever", "sore throat", "flu"],
    ["high temperature", "chest pain", "pneumonia"],
    ["cough", "fatigue", "bronchitis"],
    ["headache", "stiff neck", "infection"],
    ["engine knocking", "low oil pressure", "bearing wear"],
    ["slow boot", "high disk usage", "failing drive"]
  ];

  function fresh() {
    var sc = scenarios[Math.floor(Math.random() * scenarios.length)];
    cond1 = sc[0]; cond2 = sc[1]; concl = sc[2];
    cf1 = u.round(u.rand(0.2, 0.9, 0.05), 2);
    cf2 = u.round(u.rand(0.2, 0.85, 0.05), 2);
    comb = u.round(cf1 + cf2 * (1 - cf1), 4);
    paint(false, "");
  }

  function stepsHtml() {
    var rem = u.round(1 - cf1, 4);
    var add = u.round(cf2 * rem, 4);
    var pct = u.round(comb * 100, 2);
    return '<ol class="steps">' +
      '<li><b>Given:</b> $CF_1 = ' + cf1 + '$, $CF_2 = ' + cf2 + '$ (both support <b>' + u.esc(concl) + '</b>).</li>' +
      '<li><b>Formula:</b> $CF_{\\text{combined}} = CF_1 + CF_2 \\times (1 - CF_1)$</li>' +
      '<li><b>Substitute:</b> $CF_{\\text{combined}} = ' + cf1 + ' + ' + cf2 + ' \\times (1 - ' + cf1 + ')$</li>' +
      '<li><b>Compute:</b> $' + cf1 + ' + ' + cf2 + ' \\times ' + rem + ' = ' + cf1 + ' + ' + add + ' = \\mathbf{' + comb + '}$ (<b>' + pct + '%</b> confident).</li>' +
      '</ol>';
  }

  function paint(showSteps, msg) {
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: MYCIN Certainty Factor Combination</div>' +
      '<div><b>Rule 1:</b> <code>IF ' + u.esc(cond1) + ' THEN ' + u.esc(concl) + ' [CF = ' + cf1 + ']</code><br>' +
      '<b>Rule 2:</b> <code>IF ' + u.esc(cond2) + ' THEN ' + u.esc(concl) + ' [CF = ' + cf2 + ']</code><br>' +
      'Both conditions hold. Compute the combined certainty factor (decimal in [0, 1]).</div>' +
      '<div class="lab-row">$CF_{\\text{combined}}$ = <input type="number" step="any" data-k="ans" placeholder="e.g. 0.85"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button>' +
      '<button class="btn small" data-a="steps">Show steps</button>' +
      '<button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';
    u.tex(el);
    el.querySelector('[data-a="check"]').onclick = function () {
      var raw = el.querySelector('[data-k="ans"]').value.trim();
      var val = parseFloat(raw);
      var ok = raw !== "" && !isNaN(val) && Math.abs(val - comb) < 0.006;
      var fb = ok
        ? '<div class="ok-msg">✅ Correct! Combined CF = ' + comb + ' (' + u.round(comb * 100, 2) + '%).</div>'
        : '<div class="bad-msg">❌ Not quite. Remember: multiply $CF_2 \\times (1 - CF_1)$ first, then add $CF_1$ (never exceed 1).</div>';
      paint(false, fb);
      el.querySelector('[data-k="ans"]').value = raw;
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  fresh();
};

labs.chaining = function (el, u) {
  var prob;

  function buildProblem() {
    var pool = [
      {
        facts: ["A", "B", "C"],
        goal: "Z",
        rules: [
          { id: "R1", pre: ["A"], out: "D" },
          { id: "R2", pre: ["C", "D"], out: "F" },
          { id: "R3", pre: ["F", "B"], out: "Z" }
        ]
      },
      {
        facts: ["H", "K"],
        goal: "C",
        rules: [
          { id: "R1", pre: ["A"], out: "E" },
          { id: "R2", pre: ["B"], out: "D" },
          { id: "R3", pre: ["H"], out: "A" },
          { id: "R4", pre: ["E", "G"], out: "C" },
          { id: "R5", pre: ["E", "K"], out: "B" },
          { id: "R6", pre: ["D", "E", "K"], out: "C" },
          { id: "R7", pre: ["G", "K", "F"], out: "A" }
        ]
      },
      {
        facts: ["C"],
        goal: "E",
        rules: [
          { id: "R1", pre: ["B", "C"], out: "D" },
          { id: "R2", pre: ["A"], out: "B" },
          { id: "R3", pre: ["D"], out: "E" }
        ]
      },
      {
        facts: ["P", "Q"],
        goal: "T",
        rules: [
          { id: "R1", pre: ["S", "Q"], out: "T" },
          { id: "R2", pre: ["P"], out: "R" },
          { id: "R3", pre: ["R", "Q"], out: "S" },
          { id: "R4", pre: ["X", "P"], out: "T" }
        ]
      },
      {
        facts: ["M", "N"],
        goal: "W",
        rules: [
          { id: "R1", pre: ["N"], out: "P" },
          { id: "R2", pre: ["P", "M"], out: "Q" },
          { id: "R3", pre: ["Q", "V"], out: "W" },
          { id: "R4", pre: ["M", "Q"], out: "W" }
        ]
      },
      {
        facts: ["A", "D"],
        goal: "G",
        rules: [
          { id: "R1", pre: ["A"], out: "B" },
          { id: "R2", pre: ["B", "C"], out: "E" },
          { id: "R3", pre: ["E", "D"], out: "G" }
        ]
      }
    ];
    var pick = pool[Math.floor(Math.random() * pool.length)];
    // Run exact forward chaining (KB order, fire first unfired matching rule per cycle)
    var wm = pick.facts.slice();
    var fired = [];
    var cycles = [];
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < pick.rules.length; i++) {
        var r = pick.rules[i];
        if (fired.indexOf(r.id) !== -1) continue;
        var ok = r.pre.every(function (p) { return wm.indexOf(p) !== -1; });
        if (ok) {
          fired.push(r.id);
          if (wm.indexOf(r.out) === -1) wm.push(r.out);
          cycles.push({ rule: r.id, pre: r.pre.join(", "), out: r.out, wm: wm.slice() });
          changed = true;
          break;
        }
      }
    }
    var proved = wm.indexOf(pick.goal) !== -1;

    // Run backward chaining trace
    var bcLog = [];
    var visited = {};
    function prove(g) {
      if (pick.facts.indexOf(g) !== -1) {
        bcLog.push("<b>" + g + "</b> is already a known fact ✓");
        return true;
      }
      if (visited[g]) return false;
      visited[g] = true;
      var cands = pick.rules.filter(function (r) { return r.out === g; });
      if (cands.length === 0) {
        bcLog.push("<b>" + g + "</b> is not a fact and has no rule → fails ✗");
        return false;
      }
      for (var i = 0; i < cands.length; i++) {
        var r = cands[i];
        bcLog.push("Goal <b>" + g + "</b>: try <code>" + r.id + "</code> (needs " + r.pre.join(" AND ") + ")");
        var allOk = true;
        for (var j = 0; j < r.pre.length; j++) {
          if (!prove(r.pre[j])) { allOk = false; break; }
        }
        if (allOk) {
          bcLog.push("<code>" + r.id + "</code> succeeds → <b>" + g + "</b> proved ✓");
          return true;
        } else {
          bcLog.push("<code>" + r.id + "</code> fails ✗" + (i + 1 < cands.length ? " (backtrack to next rule)" : ""));
        }
      }
      return false;
    }
    prove(pick.goal);

    return {
      facts: pick.facts,
      goal: pick.goal,
      rules: pick.rules,
      fired: fired,
      cycles: cycles,
      finalWm: wm,
      proved: proved,
      bcLog: bcLog
    };
  }

  function fresh() {
    prob = buildProblem();
    paint(false, "");
  }

  function stepsHtml() {
    var fwdRows = prob.cycles.length
      ? prob.cycles.map(function (c, idx) {
          return '<tr><td>' + (idx + 1) + '</td><td><code>' + c.rule + '</code> (' + c.pre + ' → ' + c.out + ')</td><td>{' + c.wm.join(', ') + '}</td></tr>';
        }).join('')
      : '<tr><td>1</td><td>none</td><td>Stop immediately ({' + prob.facts.join(', ') + '})</td></tr>';
    return '<div><b>Forward chaining trace (KB order):</b></div>' +
      '<table class="data"><thead><tr><th>Cycle</th><th>Rule Fired</th><th>Working Memory</th></tr></thead><tbody>' + fwdRows + '</tbody></table>' +
      '<div><b>Backward chaining trace (Goal = ' + prob.goal + '):</b></div>' +
      '<ol class="steps">' + prob.bcLog.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      '<div><b>Verdict:</b> Goal <b>' + prob.goal + '</b> ' + (prob.proved ? 'CAN be inferred' : 'CANNOT be inferred') +
      '. Forward firing order: <code>' + (prob.fired.length ? prob.fired.join(', ') : 'none') + '</code>.</div>';
  }

  function paint(showSteps, msg) {
    var ruleLines = prob.rules.map(function (r) {
      return '<code>' + r.id + ': ' + r.pre.join(' AND ') + ' → ' + r.out + '</code>';
    }).join(' &nbsp;·&nbsp; ');
    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Forward &amp; Backward Chaining Rule Trace</div>' +
      '<div><b>Initial Facts:</b> <code>{' + prob.facts.join(', ') + '}</code> &nbsp;|&nbsp; <b>Goal:</b> <code>' + prob.goal + '</code><br>' +
      '<b>Rules:</b> ' + ruleLines + '</div>' +
      '<div class="lab-row">Can goal <b>' + prob.goal + '</b> be inferred? ' +
      '<select data-k="can"><option value="">-- choose --</option><option value="yes">Yes</option><option value="no">No</option></select>' +
      ' &nbsp; Forward firing order (e.g. R1, R2 or none): <input type="text" data-k="ord" style="width:12em" placeholder="R1, R2"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button>' +
      '<button class="btn small" data-a="steps">Show full trace</button>' +
      '<button class="btn small" data-a="new">New rule base</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';

    el.querySelector('[data-a="check"]').onclick = function () {
      var canVal = el.querySelector('[data-k="can"]').value;
      var ordVal = el.querySelector('[data-k="ord"]').value.trim();
      var okCan = (canVal === "yes" && prob.proved) || (canVal === "no" && !prob.proved);
      var normUser = ordVal.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
      var expected = prob.fired.length ? prob.fired.join(" ") : "NONE";
      var okOrd = normUser === expected || (prob.fired.length === 0 && (normUser === "" || normUser === "NONE"));
      var fb;
      if (okCan && okOrd) {
        fb = '<div class="ok-msg">✅ Exact match! Goal ' + prob.goal + ' is ' + (prob.proved ? 'inferred' : 'not inferred') + ' (order: ' + (prob.fired.length ? prob.fired.join(' → ') : 'none') + ').</div>';
      } else {
        fb = '<div class="bad-msg">' + (okCan ? '✅ Goal reachability' : '❌ Goal reachability') + ' · ' + (okOrd ? '✅ Firing order' : '❌ Firing order (scan R1..Rn each cycle)') + '</div>';
      }
      paint(false, fb);
      el.querySelector('[data-k="can"]').value = canVal;
      el.querySelector('[data-k="ord"]').value = ordVal;
    };
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, ""); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  fresh();
};

// ---- shared helper (local to this lecture's labs bundle): one-at-a-time sorter with per-item explanations ----
function l08Sorter(el, u, cfg) {
  var order, i, score, answered, picked;
  function start() { order = u.shuffle(cfg.items); i = 0; score = 0; answered = false; picked = ""; paint(); }
  function paint() {
    var it = order[i];
    var btns = cfg.cats.map(function (c) {
      var cls = "btn small";
      if (answered && c === it.a) cls += " primary"; else if (answered && c === picked) cls += " on";
      return '<button class="' + cls + '" data-c="' + u.esc(c) + '" style="min-height:36px">' + u.esc(c) + "</button>";
    }).join("");
    var fb = "";
    if (answered) {
      fb = (picked === it.a ? '<div class="ok-msg">✅ ' + u.esc(it.a) + "</div>" : '<div class="bad-msg">' + (picked ? "❌ Not " + u.esc(picked) + " — it is " : "Answer: ") + u.esc(it.a) + "</div>") + "<p>" + it.why + "</p>";
    }
    var last = i + 1 === order.length;
    el.innerHTML = '<div class="lab-title">' + cfg.title + "</div><div>" + cfg.intro + "</div>" +
      '<div class="muted" style="font-size:.85rem">Item ' + (i + 1) + " of " + order.length + " · score " + score + "</div>" +
      '<div style="margin:.5rem 0;padding:.6rem .8rem;border:1px solid var(--line2);border-radius:10px"><b>' + it.t + "</b></div>" +
      '<div class="lab-row">' + btns + "</div>" +
      '<div class="lab-row">' + (answered ? (last ? "" : '<button class="btn small primary" data-a="next" style="min-height:34px">Next →</button>')
        : '<button class="btn small" data-a="show" style="min-height:34px">Show answer</button>') +
      '<button class="btn small" data-a="restart" style="min-height:34px">Restart (shuffle)</button></div>' +
      '<div class="lab-out">' + fb + (answered && last ? '<div class="ok-msg">Finished: ' + score + " / " + order.length + " correct.</div>" : "") + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-c]"), function (b) {
      b.onclick = function () { if (answered) return; picked = b.getAttribute("data-c"); answered = true; if (picked === it.a) score++; paint(); u.tex(el); };
    });
    var nx = el.querySelector('[data-a="next"]'); if (nx) nx.onclick = function () { i++; answered = false; picked = ""; paint(); u.tex(el); };
    var sh = el.querySelector('[data-a="show"]'); if (sh) sh.onclick = function () { answered = true; picked = ""; paint(); u.tex(el); };
    el.querySelector('[data-a="restart"]').onclick = function () { start(); u.tex(el); };
  }
  start();
}

// ---- 8.3: classify IF-THEN rules into the six kinds ----
labs.ruleKindSorter = function (el, u) {
  var R = "Relation", Rec = "Recommendation", D = "Directive", S = "Strategy", H = "Heuristic", N = "Numeric";
  l08Sorter(el, u, {
    title: "🗂️ Practice: which kind of rule is it?",
    intro: "Read the rule, then tap its kind. Look at the THEN part first: a fact, advice, a command, a step sequence, a rule of thumb, or number cut-offs?",
    cats: [R, Rec, D, S, H, N],
    items: [
      { t: "IF the fuel tank is empty THEN the car won't start", a: R, why: "It only states a cause → effect fact. Nobody is told to do anything (slide p. 35)." },
      { t: "IF season is winter THEN weather is cold", a: R, why: "A plain factual relationship between a condition and a state — the Q&amp;A-bank example of a Relation rule." },
      { t: "IF the battery is dead THEN the headlights don't turn on", a: R, why: "Cause → effect fact again; no advice or order in the THEN part." },
      { t: "IF it is autumn AND it is cloudy AND light rain is forecast THEN take an umbrella", a: Rec, why: "Gentle, optional advice (slide p. 35). Ignoring it is allowed — that is what separates it from a Directive." },
      { t: "IF it is very sunny THEN wearing a hat is a good idea", a: Rec, why: "Helpful suggestion, not a mandatory fix for a fault." },
      { t: "IF the car won't start AND the fuel tank is empty THEN refuel the car", a: D, why: "A direct, concrete corrective command for a diagnosed fault (slide p. 35)." },
      { t: "IF the printer shows the paper-jam light THEN remove the jammed sheet", a: D, why: "Orders a specific corrective action for a fault → Directive." },
      { t: "IF the car won't start THEN check the fuel tank (step 1); then check the battery (step 2)", a: S, why: "An ordered, multi-step plan (step 1 → step 2) = Strategy (slide p. 35)." },
      { t: "IF the engine overheats THEN first check the coolant level; next check the radiator fan", a: S, why: "A troubleshooting sequence, so it is a Strategy rule." },
      { t: "IF the substance is liquid AND pH &lt; 6 AND it smells of vinegar THEN it is acetic acid", a: H, why: "An expert's rule of thumb that combines practical/sensory clues (slide p. 35). The pH number is just one clue; the vinegar smell makes it a Heuristic." },
      { t: "IF a mechanic hears a high-pitched squeal when braking THEN the brake pads are probably worn", a: H, why: "Experience-based shortcut from a sensory observation → Heuristic." },
      { t: "IF age &lt; 18 AND withdrawal &gt; 1000 THEN a parent's signature is required", a: N, why: "Driven entirely by explicit numeric thresholds (slide p. 35)." },
      { t: "IF parcel weight &gt; 30 kg AND length &gt; 2 m THEN the parcel is oversized", a: N, why: "The decision is made by number cut-offs → Numeric rule." }
    ]
  });
};

// ---- 8.4: step through forward OR backward chaining one decision at a time ----
labs.chainStepper = function (el, u) {
  var bank = [
    { name: "Letter rules (slide p. 48)", facts: ["A", "B", "C"], goal: "Z", modes: ["fwd"],
      rules: [["R1", ["A"], "D"], ["R2", ["C", "D"], "F"], ["R3", ["F", "B"], "Z"]] },
    { name: "Animal identification (slide p. 49)", facts: ["feathers", "long neck", "long legs"], goal: "ostrich", modes: ["fwd", "bwd"],
      rules: [["R1", ["flies", "lays eggs"], "bird"], ["R2", ["feathers"], "bird"], ["R3", ["bird", "long neck", "long legs"], "ostrich"]] },
    { name: "Letter rules (slide p. 51)", facts: ["A", "B", "C", "E"], goal: "Z", modes: ["bwd"],
      rules: [["R1", ["F", "B"], "Z"], ["R2", ["C", "D"], "F"], ["R3", ["A"], "D"]] },
    { name: "Exercise 1 (slides pp. 57–58)", facts: ["H", "K"], goal: "C", modes: ["fwd", "bwd"],
      rules: [["R1", ["A"], "E"], ["R2", ["B"], "D"], ["R3", ["H"], "A"], ["R4", ["E", "G"], "C"], ["R5", ["E", "K"], "B"], ["R6", ["D", "E", "K"], "C"], ["R7", ["G", "K", "F"], "A"]] },
    { name: "Exercise 2 (slide p. 59)", facts: ["C"], goal: "E", modes: ["fwd", "bwd"],
      rules: [["R1", ["B", "C"], "D"], ["R2", ["A"], "B"], ["R3", ["D"], "E"]] },
    { name: "Exercise 4 — medical (slide p. 62)", facts: ["SoreThroat", "Fever"], goal: "Discomfort", modes: ["bwd"],
      rules: [["R1", ["Fever", "SoreThroat"], "Flu"], ["R2", ["RunnyNose", "Sneezing"], "Cold"], ["R3", ["Flu"], "Headache"], ["R4", ["Headache"], "Discomfort"]] }
  ];
  var mode = "fwd", pi = 0, P, ev, k, msg, log, wrong;
  function has(arr, x) { return arr.indexOf(x) >= 0; }
  function rid(r) { return r[0]; }
  // Forward: one rule per cycle — the first unfired rule (KB order) whose premises are all in WM.
  function fwdEvents() {
    var wm = P.facts.slice(), fired = [], out = [];
    for (;;) {
      var pick = null;
      for (var j = 0; j < P.rules.length; j++) {
        var r = P.rules[j];
        if (!has(fired, rid(r)) && r[1].every(function (p) { return has(wm, p); })) { pick = r; break; }
      }
      out.push({ wm: wm.slice(), fired: fired.slice(), ans: pick ? rid(pick) : "NONE", rule: pick });
      if (!pick) break;
      fired.push(rid(pick)); if (!has(wm, pick[2])) wm.push(pick[2]);
    }
    return out;
  }
  // Backward: depth-first, rules tried in KB order, premises left to right, proved subgoals remembered.
  function bwdEvents() {
    var out = [], proved = {}, onPath = {}, stack = [];
    function prove(g) {
      if (has(P.facts, g) || proved[g]) { out.push({ g: g, ans: "FACT", stack: stack.slice(), note: has(P.facts, g) ? g + " is a known fact." : g + " was already proved earlier, so it counts as known." }); return true; }
      if (onPath[g]) return false;
      var cands = P.rules.filter(function (r) { return r[2] === g; });
      if (!cands.length) { out.push({ g: g, ans: "DEAD", stack: stack.slice(), note: g + " is neither a known fact nor the THEN part of any rule → dead end, this branch fails." }); return false; }
      onPath[g] = true;
      for (var c = 0; c < cands.length; c++) {
        var r = cands[c];
        out.push({ g: g, ans: rid(r), stack: stack.slice(), note: rid(r) + " concludes " + g + ", so its IF part (" + r[1].join(" AND ") + ") becomes the new subgoal(s); " + rid(r) + " is put on the stack." });
        stack.push(rid(r));
        var ok = true;
        for (var q = 0; q < r[1].length; q++) { if (!prove(r[1][q])) { ok = false; break; } }
        stack.pop();
        if (ok) { proved[g] = true; onPath[g] = false; out.push({ info: "✔ " + rid(r) + " succeeds → " + g + " is proved." }); return true; }
        out.push({ info: "✘ " + rid(r) + " fails" + (c + 1 < cands.length ? " → backtrack and try the next rule that concludes " + g + "." : "; no other rule concludes " + g + " → " + g + " fails.") });
      }
      onPath[g] = false;
      return false;
    }
    var res = prove(P.goal);
    out.push({ end: true, ok: res });
    return out;
  }
  function load() {
    var list = bank.filter(function (b) { return has(b.modes, mode); });
    if (pi >= list.length) pi = 0;
    P = list[pi];
    ev = mode === "fwd" ? fwdEvents() : bwdEvents();
    k = 0; msg = ""; log = []; wrong = 0;
    skipInfo();
    paint();
  }
  function skipInfo() { while (ev[k] && ev[k].info) { log.push(ev[k].info); k++; } }
  function ruleTxt(r) { return r[0] + ": " + r[1].join(" AND ") + " → " + r[2]; }
  function paint() {
    var list = bank.filter(function (b) { return has(b.modes, mode); });
    var probBtns = list.map(function (b, j) { return '<button class="btn small' + (j === pi ? " on" : "") + '" data-p="' + j + '" style="min-height:34px;white-space:normal;text-align:left">' + u.esc(b.name) + "</button>"; }).join("");
    var e = ev[k], body = "", choices = "";
    var rulesHtml = '<div style="overflow-x:auto"><table class="data"><tbody>' + P.rules.map(function (r) {
      var tag = "";
      if (mode === "fwd" && e && e.fired && has(e.fired, rid(r))) tag = " (fired)";
      return "<tr><td style=\"text-align:left\"><code>" + u.esc(ruleTxt(r)) + "</code>" + tag + "</td></tr>";
    }).join("") + "</tbody></table></div>";
    if (mode === "fwd") {
      var last = ev[ev.length - 1];
      if (e) {
        body = "<div><b>Cycle " + (k + 1) + "</b> — working memory: <code>{" + u.esc(e.wm.join(", ")) + "}</code></div>" +
          "<div>Which rule fires this cycle? (scan R1, R2, … in order; skip rules already fired)</div>";
        choices = P.rules.map(function (r) { return '<button class="btn small" data-ch="' + rid(r) + '" style="min-height:36px">' + rid(r) + "</button>"; }).join("") +
          '<button class="btn small" data-ch="NONE" style="min-height:36px">None → stop</button>';
      } else {
        var reached = has(last.wm, P.goal);
        body = '<div class="ok-msg">Stopped: no unfired rule matches. Final WM <code>{' + u.esc(last.wm.join(", ")) + "}</code>. Goal <b>" + u.esc(P.goal) + "</b> " +
          (reached ? "WAS inferred" : "was NOT inferred") + ". Firing order: " + (last.fired.length ? last.fired.join(" → ") : "none") + ". Mistakes: " + wrong + ".</div>";
      }
    } else {
      if (e && !e.end) {
        body = "<div><b>Current goal: " + u.esc(e.g) + "</b> &nbsp; <span class=\"muted\">stack: " + (e.stack.length ? e.stack.join(" ▸ ") : "empty") + "</span></div>" +
          "<div>Known facts: <code>{" + u.esc(P.facts.join(", ")) + "}</code>. What do you do with this goal?</div>";
        choices = '<button class="btn small" data-ch="FACT" style="min-height:36px">✓ Known / already proved</button>' +
          P.rules.map(function (r) { return '<button class="btn small" data-ch="' + rid(r) + '" style="min-height:36px">Try ' + rid(r) + "</button>"; }).join("") +
          '<button class="btn small" data-ch="DEAD" style="min-height:36px">✗ Dead end</button>';
      } else if (e && e.end) {
        body = (e.ok ? '<div class="ok-msg">Goal ' + u.esc(P.goal) + " PROVED. Stacked rules fire in reverse order as each subgoal is closed." : '<div class="bad-msg">Goal ' + u.esc(P.goal) + " CANNOT be proved — every branch hit a dead end.") + " Mistakes: " + wrong + ".</div>";
      }
    }
    el.innerHTML = '<div class="lab-title">🔁 Simulate: ' + (mode === "fwd" ? "forward (data-driven)" : "backward (goal-driven)") + " chaining, one decision at a time</div>" +
      '<div class="lab-row"><button class="btn small' + (mode === "fwd" ? " on" : "") + '" data-m="fwd" style="min-height:34px">Forward chaining</button>' +
      '<button class="btn small' + (mode === "bwd" ? " on" : "") + '" data-m="bwd" style="min-height:34px">Backward chaining</button></div>' +
      '<div class="lab-row">' + probBtns + "</div>" +
      "<div>Facts: <code>{" + u.esc(P.facts.join(", ")) + "}</code> · Goal: <code>" + u.esc(P.goal) + "</code></div>" + rulesHtml +
      (log.length ? '<ol class="steps">' + log.map(function (s) { return "<li>" + u.esc(s) + "</li>"; }).join("") + "</ol>" : "") +
      body + '<div class="lab-row">' + choices + "</div>" +
      '<div class="lab-row"><button class="btn small" data-a="hint" style="min-height:34px"' + (e && !e.end ? "" : " disabled") + '>Show this step</button><button class="btn small" data-a="reset" style="min-height:34px">Reset</button></div>' +
      '<div class="lab-out">' + msg + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-m]"), function (b) { b.onclick = function () { mode = b.getAttribute("data-m"); pi = 0; load(); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-p]"), function (b) { b.onclick = function () { pi = +b.getAttribute("data-p"); load(); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-ch]"), function (b) { b.onclick = function () { choose(b.getAttribute("data-ch")); }; });
    el.querySelector('[data-a="reset"]').onclick = load;
    var h = el.querySelector('[data-a="hint"]'); if (h) h.onclick = function () { if (ev[k] && !ev[k].end) accept("👀 Shown: "); };
  }
  function accept(prefix) {
    var e = ev[k];
    if (mode === "fwd") {
      var why = e.rule ? e.ans + " fires: all its premises (" + e.rule[1].join(", ") + ") are in WM → add " + e.rule[2] + "." : "No unfired rule has all its premises in WM → chaining stops.";
      log.push("Cycle " + (k + 1) + ": " + (e.rule ? e.ans + " fires → add " + e.rule[2] : "nothing fires → stop"));
      msg = '<div class="ok-msg">' + prefix + u.esc(why) + "</div>";
    } else {
      var rr = P.rules.filter(function (x) { return rid(x) === e.ans; })[0];
      log.push("Goal " + e.g + " → " + (rr ? "try " + e.ans + " (needs " + rr[1].join(", ") + ")" : e.ans === "FACT" ? "✓ known" : "✗ dead end (no fact, no rule)"));
      msg = '<div class="ok-msg">' + prefix + u.esc(e.note) + "</div>";
    }
    k++; skipInfo(); paint();
  }
  function choose(c) {
    var e = ev[k]; if (!e || e.end) return;
    if (c === e.ans) { accept("✅ "); return; }
    wrong++;
    var why;
    if (mode === "fwd") {
      var r = P.rules.filter(function (x) { return rid(x) === c; })[0];
      if (c === "NONE") why = e.ans + " can still fire — all of its premises are in WM.";
      else if (has(e.fired, c)) why = c + " already fired; a rule fires only once.";
      else {
        var miss = r[1].filter(function (p) { return !has(e.wm, p); });
        why = miss.length ? c + " cannot fire: " + miss.join(", ") + " is not in WM yet (an AND rule needs ALL premises)." : c + " does match, but " + e.ans + " comes earlier in the KB scan, so it fires first.";
      }
    } else {
      var cands = P.rules.filter(function (x) { return x[2] === e.g; }).map(rid);
      if (c === "FACT") why = e.g + " is not a known fact and has not been proved yet.";
      else if (c === "DEAD") why = "Not a dead end: " + (e.ans === "FACT" ? e.g + " is already known." : cands.join(" and ") + " conclude" + (cands.length === 1 ? "s " : " ") + e.g + ".");
      else if (e.ans === "FACT") why = e.g + " is already known — no rule needed.";
      else if (!has(cands, c)) why = c + " concludes " + P.rules.filter(function (x) { return rid(x) === c; })[0][2] + ", not " + e.g + ". Backward chaining looks for rules whose THEN part equals the goal.";
      else why = c + " does conclude " + e.g + ", but rules are tried in KB order — " + e.ans + " is tried " + (e.ans === "DEAD" ? "" : "next") + ".";
    }
    msg = '<div class="bad-msg">❌ ' + u.esc(why) + "</div>";
    var out = el.querySelector(".lab-out"); if (out) out.innerHTML = msg;
  }
  load();
};

// ---- 8.4: predict which rule each conflict-resolution strategy picks ----
labs.conflictLab = function (el, u) {
  var bank = [
    { name: "Traffic junction", wm: [[1, "light is red"], [3, "police officer waves you on"], [4, "ambulance siren heard"]],
      rules: [["R1", 1, ["light is red"], "stop"], ["R2", 3, ["light is red", "police officer waves you on"], "go"], ["R3", 2, ["ambulance siren heard"], "pull over"]],
      meta: "" },
    { name: "Clinic triage", wm: [[1, "fever"], [2, "rash"], [5, "headache"]],
      rules: [["R1", 2, ["fever", "rash"], "suspect measles"], ["R2", 1, ["fever"], "give paracetamol"], ["R3", 3, ["headache"], "suggest rest"]],
      meta: "A meta-rule such as \"rules from domain experts outrank novice rules\" (slide p. 55) would prefer the expert measles rule R1." },
    { name: "Factory floor", wm: [[1, "motor overload"], [2, "smoke detected"], [3, "worker in zone"], [6, "badge scanned"]],
      rules: [["R1", 1, ["motor overload"], "shut down conveyor"], ["R2", 3, ["smoke detected", "worker in zone"], "open emergency exit"], ["R3", 2, ["badge scanned"], "log entry"]],
      meta: "A meta-rule such as \"rules for rescuing human lives outrank rules for clearing equipment overloads\" (slide p. 55) would pick R2." }
  ];
  var S = [["prio", "Highest priority"], ["spec", "Most specific"], ["rec", "Most recent data"]];
  var bi = -1, B, pick, checked;
  function tagOf(f) { for (var j = 0; j < B.wm.length; j++) if (B.wm[j][1] === f) return B.wm[j][0]; return 0; }
  function answer(s) {
    var best = null, val = null;
    B.rules.forEach(function (r) {
      var v = s === "prio" ? -r[1] : s === "spec" ? r[2].length : Math.max.apply(null, r[2].map(tagOf));
      if (best === null || v > val) { best = r; val = v; }
    });
    return best[0];
  }
  function why(s) {
    var a = answer(s), r = B.rules.filter(function (x) { return x[0] === a; })[0];
    if (s === "prio") return a + " has priority " + r[1] + " (1 = highest), the best in the conflict set.";
    if (s === "spec") return a + " has " + r[2].length + " conditions — the longest match carries the most information. (Most specific ≠ shortest!)";
    return a + " matches the newest time-tagged fact in WM (t = " + Math.max.apply(null, r[2].map(tagOf)) + ").";
  }
  function fresh() {
    var prev = bi; do { bi = Math.floor(Math.random() * bank.length); } while (bi === prev);
    B = bank[bi]; pick = {}; checked = false; paint();
  }
  function paint() {
    var wm = B.wm.map(function (f) { return "<li>t = " + f[0] + ": " + u.esc(f[1]) + "</li>"; }).join("");
    var rules = B.rules.map(function (r) {
      return "<tr><td><b>" + r[0] + "</b></td><td style=\"text-align:left\">IF " + u.esc(r[2].join(" AND ")) + " THEN " + u.esc(r[3]) + "</td><td>" + r[1] + "</td></tr>";
    }).join("");
    var rows = S.map(function (s) {
      var a = answer(s[0]);
      var bt = B.rules.map(function (r) {
        var cls = "btn small" + (pick[s[0]] === r[0] ? " on" : "");
        return '<button class="' + cls + '" data-s="' + s[0] + '" data-r="' + r[0] + '" style="min-height:34px">' + r[0] + "</button>";
      }).join("");
      var fb = checked ? (pick[s[0]] === a ? ' <span class="ok-msg">✅ ' + u.esc(why(s[0])) + "</span>" : ' <span class="bad-msg">❌ ' + u.esc(why(s[0])) + "</span>") : "";
      return '<div class="lab-row"><b style="min-width:9.5em">' + s[1] + ":</b> " + bt + fb + "</div>";
    }).join("");
    el.innerHTML = '<div class="lab-title">⚖️ Predict: which rule fires under each conflict-resolution strategy?</div>' +
      "<div><b>" + u.esc(B.name) + "</b> — all three rules match, so they form the <b>conflict set</b>. For each strategy, tap the rule the inference engine fires.</div>" +
      '<div class="lab-row"><div><b>Working memory</b> (time tags):<ul>' + wm + "</ul></div></div>" +
      '<div style="overflow-x:auto"><table class="data"><thead><tr><th>Rule</th><th>IF … THEN …</th><th>Priority (1 = highest)</th></tr></thead><tbody>' + rules + "</tbody></table></div>" +
      rows +
      '<div class="lab-row"><button class="btn small primary" data-a="check" style="min-height:34px">Check</button><button class="btn small" data-a="show" style="min-height:34px">Show answer</button><button class="btn small" data-a="new" style="min-height:34px">New scenario</button></div>' +
      '<div class="lab-out">' + (checked ? "<p>Same conflict set, three different winners — the strategy alone decides." + (B.meta ? " " + u.esc(B.meta) : "") + "</p>" : "") + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-s]"), function (b) {
      b.onclick = function () { var s = b.getAttribute("data-s"), r = b.getAttribute("data-r"); pick[s] = pick[s] === r ? "" : r; checked = false; paint(); };
    });
    el.querySelector('[data-a="check"]').onclick = function () { checked = true; paint(); };
    el.querySelector('[data-a="show"]').onclick = function () { S.forEach(function (s) { pick[s[0]] = answer(s[0]); }); checked = true; paint(); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }
  fresh();
};

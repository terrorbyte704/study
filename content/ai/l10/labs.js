// Lecture 10 (NLP Part 2) interactive labs.

// ---- helpers (local to this lecture's labs bundle) ----
function l10Sorter(el, u, cfg) {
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

// Draw a parse tree as an inline SVG. Tree = [label, child, child, ...]; a leaf (word) is a plain string.
// House style (same as the lesson figures): phrase nodes = cyan boxes, POS tags (nodes whose children are all words) = green
// boxes, words = amber on the bottom row joined by dotted lines; the `hot` label is drawn in red with a thick edge.
function l10Tree(t, u, hot) {
  var leaves = [], maxD = 0, BH = 24, dy = 54;
  function bw(s) { return 7 * s.length + 18; }
  function walk(n, d) {
    if (typeof n === "string") { leaves.push(n); return { w: n, leaf: true, d: d, i: leaves.length - 1 }; }
    if (d > maxD) maxD = d;
    var node = { label: n[0], d: d, kids: [], hot: hot && n[0] === hot };
    for (var j = 1; j < n.length; j++) node.kids.push(walk(n[j], d + 1));
    node.pos = node.kids.length > 0 && node.kids.every(function (k) { return k.leaf; });
    return node;
  }
  var root = walk(t, 0);
  var xs = [], x = 8;
  leaves.forEach(function (w) { var wd = Math.max(44, w.length * 7.6 + 14); xs.push(x + wd / 2); x += wd; });
  var wordY = maxD * dy + BH + 34 + 10, parts = [], lines = [];
  function pos(n) {
    if (n.leaf) { n.x = xs[n.i]; n.y = wordY; return; }
    n.kids.forEach(pos);
    n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2; n.y = n.d * dy + 10;
  }
  pos(root);
  var minX = 1e9, maxX = -1e9;
  function draw(n) {
    var c = n.hot ? "hot" : n.pos ? "accent" : "accent2", w = bw(n.label);
    minX = Math.min(minX, n.x - w / 2); maxX = Math.max(maxX, n.x + w / 2);
    n.kids.forEach(function (k) {
      if (k.leaf) {
        lines.push('<line x1="' + k.x.toFixed(1) + '" y1="' + (n.y + BH) + '" x2="' + k.x.toFixed(1) + '" y2="' + (k.y - 15) + '" class="s-muted" stroke-width="1.4" stroke-dasharray="3 3"/>');
        parts.push('<text x="' + k.x.toFixed(1) + '" y="' + k.y + '" text-anchor="middle" font-size="13" font-weight="700" class="f-warn">' + u.esc(k.w) + "</text>");
        minX = Math.min(minX, k.x - k.w.length * 3.8); maxX = Math.max(maxX, k.x + k.w.length * 3.8);
      } else {
        var kc = k.hot ? "s-hot" : k.pos ? "s-accent" : "s-accent2";
        lines.push('<line x1="' + n.x.toFixed(1) + '" y1="' + (n.y + BH) + '" x2="' + k.x.toFixed(1) + '" y2="' + k.y + '" class="' + kc + '" stroke-width="' + (k.hot ? 2.4 : 1.6) + '"/>');
        draw(k);
      }
    });
    parts.push('<rect x="' + (n.x - w / 2).toFixed(1) + '" y="' + n.y + '" width="' + w + '" height="' + BH + '" rx="6" class="f-' + c + '" opacity=".18"/>' +
      '<rect x="' + (n.x - w / 2).toFixed(1) + '" y="' + n.y + '" width="' + w + '" height="' + BH + '" rx="6" fill="none" class="s-' + c + '" stroke-width="1.6"/>' +
      '<text x="' + n.x.toFixed(1) + '" y="' + (n.y + 16) + '" text-anchor="middle" font-size="12" font-weight="700" class="f-' + c + '">' + u.esc(n.label) + "</text>");
  }
  draw(root);
  var x0 = Math.floor(minX - 8), W = Math.ceil(maxX + 8 - x0), H = wordY + 10;
  return '<div style="overflow-x:auto"><svg viewBox="' + x0 + " 0 " + W + " " + H + '" width="' + W + '" role="img" aria-label="parse tree">' + lines.join("") + parts.join("") + "</svg></div>";
}

// ---- 10.1: POS tagging in context (disambiguation) ----
labs.posTagger = function (el, u) {
  var N = "Noun", Pr = "Pronoun", V = "Verb", A = "Adjective", Ad = "Adverb", Ar = "Article", P = "Preposition", C = "Conjunction", I = "Interjection";
  l10Sorter(el, u, {
    title: "🏷️ Practice: tag the underlined word in its sentence",
    intro: "Tap the part of speech of the <u>underlined</u> word. Same spelling ≠ same tag — use the neighbouring words, exactly like a POS tagger does.",
    cats: [N, Pr, V, A, Ad, Ar, P, C, I],
    items: [
      { t: "You need many <u>books</u>.", a: N, why: "Things we read, the object of “need” → Noun (slide p. 10)." },
      { t: "She <u>books</u> her flights online.", a: V, why: "Comes right after the subject “She” and means reserve/arrange → Verb (slide p. 10). Same spelling as the noun above!" },
      { t: "Turn on the <u>light</u>.", a: N, why: "The article “the” right before it signals a Noun (slide p. 11)." },
      { t: "A <u>light</u> color.", a: A, why: "Sits between “A” and the noun “color” and describes it → Adjective (slide p. 11)." },
      { t: "<u>Light</u> a candle.", a: V, why: "A command whose object is “a candle” → Verb (slide p. 11)." },
      { t: "<u>The</u> cat sat on the mat.", a: Ar, why: "“the” signals that a noun follows → Article / determiner (Penn tag DT)." },
      { t: "The cat sat <u>on</u> the mat.", a: P, why: "Shows the relationship between “sat” and “the mat” → Preposition (Penn tag IN — not interjection!)." },
      { t: "John is hungry. <u>He</u> wants to eat.", a: Pr, why: "Replaces the noun “John” → Pronoun." },
      { t: "The dog runs <u>quickly</u>.", a: Ad, why: "Describes the verb “runs” → Adverb." },
      { t: "She eats <u>very</u> slowly.", a: Ad, why: "Describes another adverb (“slowly”) → Adverb. Adjectives only describe nouns." },
      { t: "A <u>brown</u> dog.", a: A, why: "Describes the noun “dog” → Adjective." },
      { t: "I was tired <u>so</u> I went to sleep.", a: C, why: "Connects two clauses → Conjunction." },
      { t: "I left <u>after</u> the meeting.", a: P, why: "Followed by a noun phrase (“the meeting”) and relates it to “left” → Preposition. “after” appears in both the preposition and the conjunction lists — context decides." },
      { t: "I left <u>after</u> she arrived.", a: C, why: "Followed by a whole clause (“she arrived”), so it connects clauses → Conjunction." },
      { t: "<u>Oops</u>! I spilled the milk.", a: I, why: "An exclamation expressing a strong feeling → Interjection." }
    ]
  });
};

// ---- 10.2: build a leftmost derivation by choosing phrase-structure rules ----
labs.derivationLab = function (el, u) {
  var bank = [
    { name: "The boy hit the ball (slides pp. 20–22)", words: ["the", "boy", "hit", "the", "ball"],
      rules: [["S", ["NP", "VP"]], ["NP", ["Det", "N"]], ["VP", ["V", "NP"]], ["Det", ["the"]], ["N", ["boy"]], ["N", ["ball"]], ["V", ["hit"]]] },
    { name: "Ali swims in streams and pools (Past 2024 Essay 1)", words: ["Ali", "swims", "in", "streams", "and", "pools"],
      rules: [["S", ["NP", "VP"]], ["NP", ["PropN"]], ["NP", ["N", "Conj", "N"]], ["VP", ["V", "PP"]], ["PP", ["P", "NP"]], ["PropN", ["Ali"]], ["V", ["swims"]], ["P", ["in"]], ["N", ["streams"]], ["N", ["pools"]], ["Conj", ["and"]]] },
    { name: "The tall boy hit the red ball in the yard (slides pp. 24–27)", words: ["the", "tall", "boy", "hit", "the", "red", "ball", "in", "the", "yard"],
      rules: [["S", ["NP", "VP"]], ["NP", ["DET", "ADJP", "N"]], ["NP", ["DET", "N"]], ["VP", ["V", "NP", "PP"]], ["PP", ["P", "NP"]], ["ADJP", ["ADJ"]], ["DET", ["the"]], ["ADJ", ["tall"]], ["ADJ", ["red"]], ["N", ["boy"]], ["N", ["ball"]], ["N", ["yard"]], ["V", ["hit"]], ["P", ["in"]]] }
  ];
  var bi = 0, G, form, hist, nts, msg, memo;
  function isNT(s) { return nts[s] === true; }
  function can(syms, i) {                     // can the symbol list derive words[i..end] exactly?
    var key = syms.join(" ") + "|" + i;
    if (key in memo) return memo[key];
    var res;
    if (!syms.length) res = i === G.words.length;
    else if (syms.length > G.words.length - i) res = false;
    else if (!isNT(syms[0])) res = syms[0] === G.words[i] && can(syms.slice(1), i + 1);
    else res = G.rules.some(function (r) { return r[0] === syms[0] && can(r[1].concat(syms.slice(1)), i); });
    memo[key] = res; return res;
  }
  function leftmost() { for (var j = 0; j < form.length; j++) if (isNT(form[j].s)) return j; return -1; }
  function wordsBefore(j) { return form.slice(0, j).length; }
  var rootNode;
  function load(k) {
    bi = k; G = bank[bi]; nts = {}; memo = {};
    G.rules.forEach(function (r) { nts[r[0]] = true; });
    rootNode = ["S"]; form = [{ s: "S", node: rootNode }]; hist = []; msg = "";
    paint();
  }
  function apply(ri, shown) {
    var j = leftmost(); if (j < 0) return;
    var r = G.rules[ri], cur = form[j];
    if (r[0] !== cur.s) {
      msg = '<div class="bad-msg">❌ The leftmost non-terminal is <b>' + u.esc(cur.s) + "</b>, but this rule rewrites " + u.esc(r[0]) + ". Like the slide table, always expand the leftmost non-terminal first.</div>";
      return paint();
    }
    var rest = form.slice(j + 1).map(function (f) { return f.s; });
    if (!can(r[1].concat(rest), wordsBefore(j))) {
      msg = '<div class="bad-msg">❌ ' + u.esc(r[0] + " → " + r[1].join(" ")) + " is a legal rule, but then the string can no longer become “" + u.esc(G.words.join(" ")) +
        "” (the next word must be “" + u.esc(G.words[j]) + "”). Pick the rule that fits.</div>";
      return paint();
    }
    var kids = r[1].map(function (s) { return isNT(s) ? { s: s, node: [s] } : { s: s, node: s }; });
    kids.forEach(function (c) { cur.node.push(c.node); });
    form = form.slice(0, j).concat(kids, form.slice(j + 1));
    hist.push({ rule: r[0] + " → " + r[1].join(" "), str: form.map(function (f) { return f.s; }).join(" + ") });
    msg = shown ? '<div class="ok-msg">👀 Applied ' + u.esc(r[0] + " → " + r[1].join(" ")) + ".</div>" : '<div class="ok-msg">✅ ' + u.esc(r[0] + " → " + r[1].join(" ")) + "</div>";
    paint();
  }
  function hintIdx() {
    var j = leftmost(); if (j < 0) return -1;
    var rest = form.slice(j + 1).map(function (f) { return f.s; });
    for (var ri = 0; ri < G.rules.length; ri++) {
      var r = G.rules[ri];
      if (r[0] === form[j].s && can(r[1].concat(rest), wordsBefore(j))) return ri;
    }
    return -1;
  }
  function paint() {
    var j = leftmost(), done = j < 0;
    var cur = form.map(function (f, ix) {
      return ix === j ? '<b style="text-decoration:underline">' + u.esc(f.s) + "</b>" : (isNT(f.s) ? u.esc(f.s) : "<i>" + u.esc(f.s) + "</i>");
    }).join(" + ");
    var ruleBtns = G.rules.map(function (r, ri) {
      return '<button class="btn small" data-r="' + ri + '" style="min-height:36px"' + (done ? " disabled" : "") + ">" + u.esc(r[0] + " → " + r[1].join(" ")) + "</button>";
    }).join("");
    var table = '<div style="overflow-x:auto"><table class="data"><thead><tr><th>Step</th><th>Current string</th><th>Rule applied</th></tr></thead><tbody>' +
      hist.map(function (h, ix) { return "<tr><td>" + (ix + 1) + '</td><td style="text-align:left">' + u.esc(h.str) + "</td><td>" + u.esc(h.rule) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    el.innerHTML = '<div class="lab-title">🌳 Try it: derive the sentence rule by rule, then see its parse tree</div>' +
      '<div class="lab-row">' + bank.map(function (b, k) { return '<button class="btn small' + (k === bi ? " on" : "") + '" data-b="' + k + '" style="min-height:34px;white-space:normal;text-align:left">' + u.esc(b.name) + "</button>"; }).join("") + "</div>" +
      "<div>Target: <b>“" + u.esc(G.words.join(" ")) + "”</b>. Tap the rule that rewrites the <u>underlined</u> (leftmost) non-terminal.</div>" +
      '<div style="margin:.5rem 0;padding:.5rem .8rem;border:1px solid var(--line2);border-radius:10px">' + cur + "</div>" +
      '<div class="lab-row">' + ruleBtns + "</div>" +
      '<div class="lab-row"><button class="btn small" data-a="hint" style="min-height:34px"' + (done ? " disabled" : "") + '>Show next step</button><button class="btn small" data-a="reset" style="min-height:34px">Reset</button></div>' +
      '<div class="lab-out">' + msg + (hist.length ? table : "") +
      (done ? '<div class="ok-msg">🎉 Derivation complete in ' + hist.length + " steps — only terminals (words) remain. Each rule you applied became one set of branches:</div>" + l10Tree(rootNode, u) : "") + "</div>";
    Array.prototype.forEach.call(el.querySelectorAll("[data-r]"), function (b) { b.onclick = function () { apply(+b.getAttribute("data-r"), false); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-b]"), function (b) { b.onclick = function () { load(+b.getAttribute("data-b")); }; });
    el.querySelector('[data-a="reset"]').onclick = function () { load(bi); };
    var h = el.querySelector('[data-a="hint"]'); if (h) h.onclick = function () { var ri = hintIdx(); if (ri >= 0) apply(ri, true); };
  }
  load(0);
};

// ---- 10.4: attach the PP and watch the tree + meaning change; then predict attachments ----
labs.ppAttach = function (el, u) {
  var trees = {
    VP: ["S", ["NP", ["PRO", "I"]], ["VP", ["V", "saw"], ["NP", ["Det", "a"], ["N", "man"]], ["PP", ["P", "with"], ["NP", ["Det", "a"], ["N", "telescope"]]]]],
    NP: ["S", ["NP", ["PRO", "I"]], ["VP", ["V", "saw"], ["NP", ["NP", ["Det", "a"], ["N", "man"]], ["PP", ["P", "with"], ["NP", ["Det", "a"], ["N", "telescope"]]]]]]
  };
  var info = {
    VP: "<b>PP under VP</b> → “with a telescope” modifies the verb <i>saw</i>. Functional role: <b>Instrument</b> (how the seeing was done). Meaning: <i>I used the telescope to see the man.</i> This is the default reading.",
    NP: "<b>PP inside NP</b> → “with a telescope” modifies the noun <i>man</i>. Functional role: <b>Modifier / attribute</b>. Meaning: <i>the man was holding the telescope.</i>"
  };
  var quiz = [
    { t: "I saw the man with a telescope last night.", a: "VP", why: "Extra time context with nothing contrasting the man → the default reading: the telescope is the instrument of “saw” (slide p. 46)." },
    { t: "I saw the man with a telescope and the woman with binoculars.", a: "NP", why: "The parallel “the woman with binoculars” describes what each person had, so the PP describes the man → NP attachment (slide p. 46)." },
    { t: "Labelled: NP-Agent(I) V(saw) NP-Patient(a man) PP-Instrument(with a telescope)", a: "VP", why: "Golden rule (slide p. 47): an Instrument can attach only to a verb (action), never to a noun → the PP locks onto the VP." },
    { t: "The artist used a pencil to draw the girl. (Past 223 Q33 — which tree is accurate?)", a: "VP", why: "“to draw the girl” is the purpose of the action “used”, so it hangs directly under the VP (Tree 2). Nesting it inside the NP “a pencil” would describe a special kind of pencil (Tree 1 — less accurate)." }
  ];
  var att = "VP", ans = {};
  function paint() {
    var qs = quiz.map(function (q, qi) {
      var btn = ["VP", "NP"].map(function (k) {
        var cls = "btn small" + (ans[qi] === k ? (k === q.a ? " primary" : " on") : "");
        return '<button class="' + cls + '" data-q="' + qi + '" data-k="' + k + '" style="min-height:34px">Attach to ' + k + "</button>";
      }).join("");
      var fb = ans[qi] ? (ans[qi] === q.a ? '<div class="ok-msg">✅ ' + q.a + " attachment.</div>" : '<div class="bad-msg">❌ It is ' + q.a + " attachment.</div>") + "<p>" + q.why + "</p>" : "";
      return '<div style="margin:.6rem 0;padding:.5rem .8rem;border:1px solid var(--line2);border-radius:10px"><div><b>' + (qi + 1) + ".</b> " + q.t + '</div><div class="lab-row">' + btn + "</div>" + fb + "</div>";
    }).join("");
    el.innerHTML = '<div class="lab-title">🌲 Try it: move “with a telescope” and watch the meaning change</div>' +
      "<div>Both trees are grammatical — that is what makes the sentence syntactically ambiguous. Tap where the PP hangs:</div>" +
      '<div class="lab-row"><button class="btn small' + (att === "VP" ? " on" : "") + '" data-att="VP" style="min-height:34px">PP under VP (verb)</button>' +
      '<button class="btn small' + (att === "NP" ? " on" : "") + '" data-att="NP" style="min-height:34px">PP inside NP (noun)</button></div>' +
      l10Tree(trees[att], u, "PP") + "<p>" + info[att] + "</p>" +
      "<div><b>Predict:</b> for each case, choose the attachment.</div>" + qs +
      '<div class="lab-row"><button class="btn small" data-a="show" style="min-height:34px">Show all answers</button><button class="btn small" data-a="reset" style="min-height:34px">Reset</button></div>';
    Array.prototype.forEach.call(el.querySelectorAll("[data-att]"), function (b) { b.onclick = function () { att = b.getAttribute("data-att"); paint(); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-q]"), function (b) {
      b.onclick = function () { var qi = +b.getAttribute("data-q"), k = b.getAttribute("data-k"); ans[qi] = ans[qi] === k ? undefined : k; paint(); };
    });
    el.querySelector('[data-a="show"]').onclick = function () { quiz.forEach(function (q, qi) { ans[qi] = q.a; }); paint(); };
    el.querySelector('[data-a="reset"]').onclick = function () { ans = {}; att = "VP"; paint(); };
  }
  paint();
};

// Lecture 3 interactive labs. Shared search-stepper engine is local to this IIFE.
(function () {

  // ===== Search stepper engine (shared code, local to this file) =====
  // Tap the frontier entry you predict is expanded next; the engine checks the strategy's rule and explains.
  var SN = { FREE: "You choose", BFS: "BFS", DFS: "DFS", DLS: "DLS", IDS: "IDS", UCS: "UCS", GREEDY: "Greedy", ASTAR: "A*" };
  var RULE = {
    FREE: "Any frontier node may be expanded next. A search <b>strategy</b> is exactly the rule that fixes this order.",
    BFS: "BFS uses a <b>FIFO queue</b>: the <b>oldest</b> frontier entry is expanded first (level by level).",
    DFS: "DFS uses a <b>LIFO stack</b>: the <b>newest</b> frontier entry is expanded first (dive deep, then backtrack).",
    DLS: "DLS = DFS (LIFO stack) with depth limit $L$: a node at depth $L$ is popped but gets <b>no children</b>.",
    IDS: "IDS runs DLS with $L = 0, 1, 2, \\dots$, restarting from the root each time, until the goal is popped.",
    UCS: "UCS uses a <b>priority queue on $g(n)$</b>: the lowest path cost so far is expanded first (ties alphabetical).",
    GREEDY: "Greedy best-first uses a <b>priority queue on $f(n) = h(n)$</b>: the node that looks closest to the goal first (ties alphabetical).",
    ASTAR: "A* uses a <b>priority queue on $f(n) = g(n) + h(n)$</b>: lowest estimated total cost first (ties alphabetical)."
  };
  function isLIFO(st) { return st === "DFS" || st === "DLS" || st === "IDS"; }
  function isPQ(st) { return st === "UCS" || st === "GREEDY" || st === "ASTAR"; }

  function buildAdj(P) {
    var adj = {};
    Object.keys(P.nodes).forEach(function (n) { adj[n] = []; });
    P.edges.forEach(function (e) {
      adj[e[0]].push({ to: e[1], w: e[2] });
      if (!P.directed) adj[e[1]].push({ to: e[0], w: e[2] });
    });
    Object.keys(adj).forEach(function (n) { adj[n].sort(function (a, b) { return a.to < b.to ? -1 : 1; }); });
    return adj;
  }
  function simNew(P, st, mode, L) {
    var S = { P: P, st: st, mode: mode, adj: buildAdj(P), fr: [], ord: 0, order: [], log: [], done: false, fail: false,
      goalE: null, peak: 1, L: st === "IDS" ? 0 : L, cut: false, explored: {}, iters: [], cur: [], root: null, mistakes: 0 };
    S.root = simMk(S, P.start, null, 0);
    S.fr.push(S.root);
    return S;
  }
  function simMk(S, s, par, w) {
    var e = { s: s, p: par, g: par ? par.g + w : 0, w: w, d: par ? par.d + 1 : 0, h: S.P.h ? S.P.h[s] : 0,
      ord: S.ord++, kids: [], skipped: [], exp: false };
    if (par) par.kids.push(e);
    return e;
  }
  function simVal(S, e) { return S.st === "UCS" ? e.g : S.st === "GREEDY" ? e.h : e.g + e.h; }
  function simBefore(S, a, b) { // true if a pops before b
    if (S.st === "BFS" || S.st === "FREE") return a.ord < b.ord;
    if (isLIFO(S.st)) return a.ord > b.ord;
    var va = simVal(S, a), vb = simVal(S, b);
    if (va !== vb) return va < vb;
    if (a.s !== b.s) return a.s < b.s;
    return a.ord < b.ord;
  }
  function simPick(S) {
    if (!S.fr.length) return -1;
    var b = 0;
    for (var i = 1; i < S.fr.length; i++) if (simBefore(S, S.fr[i], S.fr[b])) b = i;
    return b;
  }
  function simPopOrder(S) { return S.fr.slice().sort(function (a, b) { return simBefore(S, a, b) ? -1 : 1; }); }
  function simExpand(S, idx) {
    var e = S.fr.splice(idx, 1)[0];
    var r = { e: e, added: [], skipped: [], replaced: [], goal: false, cutoff: false, restart: null, fail: false, L: S.L };
    e.exp = true; S.order.push(e); S.cur.push(e);
    if (e.s === S.P.goal) {
      r.goal = true; S.done = true; S.goalE = e; S.iters.push({ L: S.L, v: S.cur });
      S.log.push({ r: r, fr: [] });
      return r;
    }
    if (S.mode === "graph") S.explored[e.s] = true;
    if ((S.st === "DLS" || S.st === "IDS") && e.d >= S.L) { r.cutoff = true; S.cut = true; }
    else {
      var fresh = [];
      S.adj[e.s].forEach(function (nb) {
        var g2 = e.g + nb.w;
        if (S.mode === "graph") {
          if (S.explored[nb.to]) { r.skipped.push({ s: nb.to, why: "already explored" }); e.skipped.push({ s: nb.to, why: "already explored" }); return; }
          var k = null;
          S.fr.forEach(function (x) { if (x.s === nb.to) k = x; });
          if (k) {
            if ((S.st === "UCS" || S.st === "ASTAR") && g2 < k.g) {
              var old = k.g, pk = k.p.kids;
              pk.splice(pk.indexOf(k), 1);
              k.p = e; k.g = g2; k.w = nb.w; k.d = e.d + 1; e.kids.push(k);
              r.replaced.push({ e: k, old: old });
            } else {
              var why = "already in the frontier" + (isPQ(S.st) ? " with g = " + k.g + " ≤ " + g2 : "");
              r.skipped.push({ s: nb.to, why: why }); e.skipped.push({ s: nb.to, why: why });
            }
            return;
          }
        }
        fresh.push(simMk(S, nb.to, e, nb.w));
      });
      if (isLIFO(S.st) && fresh.length) {
        var base = fresh[0].ord;
        fresh.forEach(function (x, i) { x.ord = base + fresh.length - 1 - i; });
      }
      S.fr = S.fr.concat(fresh);
      r.added = fresh;
    }
    if (S.fr.length > S.peak) S.peak = S.fr.length;
    if (!S.fr.length) {
      S.iters.push({ L: S.L, v: S.cur });
      if (S.st === "IDS" && S.cut) {
        r.restart = S.L + 1; S.L++; S.cut = false; S.explored = {}; S.cur = [];
        S.root = simMk(S, S.P.start, null, 0); S.fr = [S.root];
      } else { r.fail = true; S.done = true; S.fail = true; }
    }
    S.log.push({ r: r, fr: simPopOrder(S) });
    return r;
  }
  function simPath(e) { var p = []; while (e) { p.unshift(e.s); e = e.p; } return p; }
  function simRun(P, st, mode, L) {
    var S = simNew(P, st, mode, L), guard = 0;
    while (!S.done && guard++ < 500) simExpand(S, simPick(S));
    return S;
  }
  // ===== UI =====
  function stepper(el, u, cfg) {
    var uid = "stp" + Math.floor(Math.random() * 1e6);
    var P, st, mode, L, S, exam = false, showTrace = false, msg = "";
    var BTN = ' style="min-height:34px"';

    function load(i) {
      P = cfg.problems[i]; P.idx = i;
      if (!P.goal0) P.goal0 = P.goal;
      if (P.strategies.indexOf(st) < 0) st = P.strategies[0];
      if (!P.modes || P.modes.indexOf(mode) < 0) mode = (P.modes || ["tree"])[0];
      if (P.limits && P.limits.indexOf(L) < 0) L = P.limits[P.limits.length - 1];
      reset();
    }
    function reset() { S = simNew(P, st, mode, L); msg = ""; paint(); }
    function nm(s) { return (P.short && P.short[s]) || s; }
    function valTxt(e) {
      if (st === "UCS" || st === "FREE") return e.p ? "g = " + e.p.g + " + " + e.w + " = " + e.g : "g = 0";
      if (st === "GREEDY") return "h = " + e.h;
      if (st === "ASTAR") return (e.p ? "g = " + e.p.g + " + " + e.w + " = " + e.g : "g = 0") + ", f = " + e.g + " + " + e.h + " = " + (e.g + e.h);
      return "depth " + e.d;
    }
    function keyName() { return st === "UCS" ? "g" : st === "GREEDY" ? "h" : "f"; }
    function short(e) {
      if (isPQ(st)) return nm(e.s) + "(" + simVal(S, e) + ")";
      if (st === "FREE" && P.weighted) return nm(e.s) + "(" + e.g + ")";
      return nm(e.s);
    }
    function chipSub(e) {
      var via = e.p ? "← " + nm(e.p.s) : "start";
      if (exam) return via;
      if (st === "UCS" || st === "FREE") return via + (P.weighted ? " · g=" + e.g : "");
      if (st === "GREEDY") return via + " · h=" + e.h;
      if (st === "ASTAR") return via + " · g=" + e.g + ", h=" + e.h;
      return via + " · d=" + e.d;
    }
    function reason(e) {
      if (st === "BFS") return "oldest entry in the FIFO queue";
      if (isLIFO(st)) return "newest entry on the LIFO stack";
      if (st === "UCS") return "lowest g = " + e.g;
      if (st === "GREEDY") return "lowest h = " + e.h;
      if (st === "ASTAR") return "lowest f = " + e.g + " + " + e.h + " = " + (e.g + e.h);
      return "";
    }
    function onPath(e) { var a = []; var x = e.p; while (x) { a.push(x.s); x = x.p; } return a; }
    function okMsg(r, auto) {
      var e = r.e, out = [];
      out.push((auto ? "▶️ Done for you: " : "✅ ") + "<b>Expand " + nm(e.s) + "</b>" + (reason(e) ? " — " + reason(e) : "") + ".");
      if (r.goal) {
        out.push("🎯 <b>Goal test passes</b>: " + nm(e.s) + " is the goal and it was just <b>popped</b> → STOP.");
        return '<div class="ok-msg">' + out.join("<br>") + "</div>" + summary();
      }
      out.push("Goal test: " + nm(e.s) + " is not the goal.");
      var txt = [];
      if (r.cutoff) txt.push("✂️ Depth " + e.d + " = L → cutoff: no children are generated.");
      if (r.added.length) txt.push("Added: " + r.added.map(function (x) { return "<b>" + nm(x.s) + "</b>" + (st === "BFS" || isLIFO(st) ? "" : " (" + valTxt(x) + ")"); }).join(", ") +
        (isLIFO(st) && r.added.length > 1 ? " — pushed so that " + nm(r.added[0].s) + " ends up on top." : "."));
      else if (!r.cutoff) txt.push("No children added.");
      r.skipped.forEach(function (k) { txt.push("✂ Skipped " + nm(k.s) + " (" + k.why + ")."); });
      r.replaced.forEach(function (k) { txt.push("♻️ " + nm(k.e.s) + " updated: cheaper path via " + nm(e.s) + ", g " + k.old + " → " + k.e.g + "."); });
      if (S.mode === "tree" && !P.directed) r.added.forEach(function (x) {
        if (onPath(x).indexOf(x.s) >= 0) txt.push("🔁 " + nm(x.s) + " repeats a state already on this path — tree search does not check for repeated states.");
      });
      if (r.added.some(function (x) { return x.s === P.goal; }) || r.replaced.some(function (x) { return x.e.s === P.goal; }))
        txt.push("⚠️ The goal " + nm(P.goal) + " was only <b>generated</b> — the goal test happens when it is <b>popped</b>, so keep going.");
      if (r.restart !== null) txt.push("🔄 Frontier empty, but a cutoff happened → IDS <b>restarts from the root</b> with L = " + r.restart + ".");
      if (r.fail) txt.push("❌ Frontier empty: the goal was <b>not found</b>" + (st === "DLS" ? " — it is deeper than L = " + S.L + ", so DLS is not complete." : "."));
      return '<div class="ok-msg">' + out.join("<br>") + '</div><div>' + txt.join("<br>") + "</div>" + (r.fail ? summary() : "");
    }
    function whyWrong(p, c) {
      var t = "❌ Not " + nm(p.s) + (p.p ? " (via " + nm(p.p.s) + ")" : "") + ". ";
      if (st === "BFS") t += "BFS takes the <b>oldest</b> entry (FIFO): " + nm(c.s) + " has been waiting longer.";
      else if (isLIFO(st)) t += "The stack pops the <b>newest</b> entry (LIFO): " + nm(c.s) + " was pushed more recently.";
      else {
        var vp = simVal(S, p), vc = simVal(S, c), k = keyName();
        var ex = function (e) { return st === "ASTAR" ? e.g + " + " + e.h + " = " + (e.g + e.h) : String(simVal(S, e)); };
        if (vp > vc) t += nm(p.s) + " has " + k + " = " + ex(p) + ", but " + nm(c.s) + (c.p ? " (via " + nm(c.p.s) + ")" : "") + " has a smaller " + k + " = " + ex(c) + ".";
        else if (p.s !== c.s) t += "Tie at " + k + " = " + vc + ": ties are broken alphabetically → " + nm(c.s) + ".";
        else t += "Both are " + nm(c.s) + " with the same " + k + ": the older entry goes first.";
      }
      return '<div class="bad-msg">' + t + " Try again.</div>";
    }
    function summary() {
      var h = "";
      if (S.goalE) {
        var path = simPath(S.goalE);
        h += "<p><b>Path:</b> " + path.map(nm).join(" → ") + (P.weighted ? " · <b>Cost:</b> " + S.goalE.g : " · <b>Depth:</b> " + S.goalE.d) + "</p>";
      }
      if (st === "IDS") h += "<p><b>Iterations:</b> " + S.iters.map(function (it) { return "L = " + it.L + ": " + it.v.map(function (x) { return nm(x.s); }).join(", ") + " (" + it.v.length + ")"; }).join("<br>") +
        "<br><b>Total visits:</b> " + S.iters.map(function (it) { return it.v.length; }).join(" + ") + " = " + S.order.length + "</p>";
      else h += "<p><b>Expanded order:</b> " + S.order.map(short).join(", ") + " (" + S.order.length + " expansions)</p>";
      h += "<p><b>Peak frontier size:</b> " + S.peak + " entries · <b>Wrong guesses:</b> " + S.mistakes + "</p>";
      var rm = P.remark && (P.remark[st + "-" + mode] || P.remark[st]);
      if (rm) h += '<p>💡 ' + rm + "</p>";
      return h;
    }
    function svg() {
      // House style (same look as tools/graphsvg.py and labs.uninformedTrace in l04): every edge cost in a pill badge on the
      // middle of its own edge, "h=…" level with the node, start cyan, goal green fill + "Goal", expanded amber with
      // expansion-order badges, frontier (generated, not yet expanded) dashed amber, solution path green & thick.
      var r = P.r, body = [], bdg = [], xs = [], ys = [];
      var expd = {}, inFr = {}, pathE = {}, pathN = {}, ordr = {};
      S.cur.forEach(function (e, i) { expd[e.s] = true; (ordr[e.s] = ordr[e.s] || []).push(i + 1); });
      S.fr.forEach(function (e) { inFr[e.s] = true; });
      if (S.goalE) { var x = S.goalE; pathN[x.s] = true; while (x.p) { pathE[x.p.s + ">" + x.s] = pathE[x.s + ">" + x.p.s] = true; pathN[x.p.s] = true; x = x.p; } }
      var showH = !!(P.h && (st === "GREEDY" || st === "ASTAR"));
      function f1(v) { return (+v).toFixed(1); }
      function grow(cx, cy, w, hh) { xs.push(cx - w / 2, cx + w / 2); ys.push(cy - hh / 2, cy + hh / 2); }
      function pill(cx, cy, txt) {
        txt = String(txt); var bw = Math.max(20, 8 + 7 * txt.length);
        grow(cx, cy, bw, 18);
        return '<rect x="' + f1(cx - bw / 2) + '" y="' + f1(cy - 9) + '" width="' + bw + '" height="18" rx="9" class="f-card"/>' +
          '<rect x="' + f1(cx - bw / 2) + '" y="' + f1(cy - 9) + '" width="' + bw + '" height="18" rx="9" fill="none" class="s-warn" stroke-width="1.2"/>' +
          '<text x="' + f1(cx) + '" y="' + f1(cy + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" class="f-warn">' + u.esc(txt) + "</text>";
      }
      function txt(X, Y, side, s, cls, bold, below) { // text beside a node: l r t b tr tl br bl
        var w = 6.4 * s.length, tx, ty, an;
        if (typeof side === "object") { tx = X + side[0]; ty = Y + side[1]; an = side[2] || "middle"; grow(an === "start" ? tx + w / 2 : an === "end" ? tx - w / 2 : tx, ty - 3, w, 13); }
        else if (side === "l") { tx = X - r - 5; ty = Y + 4; an = "end"; grow(tx - w / 2, ty - 3, w, 13); }
        else if (side === "r") { tx = X + r + 5; ty = Y + 4; an = "start"; grow(tx + w / 2, ty - 3, w, 13); }
        else if (side === "t") { tx = X; ty = Y - r - 6; an = "middle"; grow(tx, ty - 3, w, 13); }
        else if (side === "b") { tx = X; ty = Y + r + 14 + below; an = "middle"; grow(tx, ty - 3, w, 13); }
        else {
          ty = side.charAt(0) === "t" ? Y - r + 1 : Y + r + 8;
          if (side.charAt(1) === "r") { tx = X + r * 0.7 + 2; an = "start"; grow(tx + w / 2, ty - 3, w, 13); }
          else { tx = X - r * 0.7 - 2; an = "end"; grow(tx - w / 2, ty - 3, w, 13); }
        }
        return '<text x="' + f1(tx) + '" y="' + f1(ty) + '" text-anchor="' + an + '" font-size="' + (bold ? 11.5 : 10.5) + '"' + (bold ? ' font-weight="700"' : "") + ' class="' + cls + '">' + u.esc(s) + "</text>";
      }
      var pad = P.directed ? 3 : 0;
      P.edges.forEach(function (ed) {
        var a = P.nodes[ed[0]], b = P.nodes[ed[1]], key = ed[0] + ed[1], on = pathE[ed[0] + ">" + ed[1]];
        var cls = on ? "s-accent" : "s-line", sw = on ? 3 : 1.7;
        var mk = P.directed ? ' marker-end="url(#' + uid + (on ? "g" : "m") + ')"' : "";
        var t = P.bt && P.bt[key] != null ? P.bt[key] : 0.5, bend = (P.bend && P.bend[key]) || 0, bx, by;
        var dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.sqrt(dx * dx + dy * dy);
        if (bend) {
          var cx = (a[0] + b[0]) / 2 - dy / ln * bend * 2, cy = (a[1] + b[1]) / 2 + dx / ln * bend * 2;
          var d1x = cx - a[0], d1y = cy - a[1], l1 = Math.sqrt(d1x * d1x + d1y * d1y), d2x = b[0] - cx, d2y = b[1] - cy, l2 = Math.sqrt(d2x * d2x + d2y * d2y);
          body.push('<path d="M' + f1(a[0] + d1x / l1 * r) + " " + f1(a[1] + d1y / l1 * r) + " Q" + f1(cx) + " " + f1(cy) + " " + f1(b[0] - d2x / l2 * (r + pad)) + " " + f1(b[1] - d2y / l2 * (r + pad)) +
            '" fill="none" class="' + cls + '" stroke-width="' + sw + '"' + mk + "/>");
          bx = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0]; by = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1];
        } else {
          var ux = dx / ln, uy = dy / ln;
          body.push('<line x1="' + f1(a[0] + ux * r) + '" y1="' + f1(a[1] + uy * r) + '" x2="' + f1(b[0] - ux * (r + pad)) + '" y2="' + f1(b[1] - uy * (r + pad)) +
            '" class="' + cls + '" stroke-width="' + sw + '"' + mk + "/>");
          bx = a[0] + dx * t; by = a[1] + dy * t;
        }
        if (P.weighted) bdg.push(pill(bx, by, ed[2])); else grow(bx, by, 4, 4);
      });
      var nodesSvg = [];
      Object.keys(P.nodes).forEach(function (n) {
        var c = P.nodes[n], X = c[0], Y = c[1], isG = n === P.goal, isS = n === P.start, below = 0;
        var stroke = isG ? "s-accent" : isS ? "s-accent2" : pathN[n] ? "s-accent" : expd[n] || inFr[n] ? "s-warn" : "s-line";
        var dash = inFr[n] && !expd[n] ? ' stroke-dasharray="4 3"' : "";
        var C = '<circle cx="' + X + '" cy="' + Y + '" r="' + r + '"';
        nodesSvg.push(C + ' class="f-card"/>');
        if (isG) nodesSvg.push(C + ' class="f-accent" opacity=".35"/>');
        else if (isS) nodesSvg.push(C + ' class="f-accent2" opacity=".18"/>');
        nodesSvg.push(C + ' class="' + stroke + '" stroke-width="' + (isG || isS || pathN[n] ? 2.4 : 2) + '"' + dash + "/>");
        var inner = (P.inner && P.inner[n]) || n;
        nodesSvg.push('<text x="' + X + '" y="' + f1(Y + 4.6) + '" text-anchor="middle" font-size="' + (r < 14 ? 12 : 13) + '" font-weight="700">' + u.esc(inner) + "</text>");
        grow(X, Y, 2 * r + 4, 2 * r + 4);
        if (P.inner) { var ls = (P.ls && P.ls[n]) || "b"; nodesSvg.push(txt(X, Y, ls, nm(n), "t-muted", false, 0)); if (ls === "b") below += 13; if (ls === "b2") below += 0; }
        if (showH) { var hs = (P.hs && P.hs[n]) || "l"; nodesSvg.push(txt(X, Y, hs, "h=" + P.h[n], "f-warn", true, below)); if (hs === "b") below += 14; }
        if (ordr[n]) {
          var ot = ordr[n].join(","), ow = Math.max(19, 7 + 6.5 * ot.length), op = (P.op && P.op[n]) || "tr";
          var ox = op === "t" ? X : op.charAt(1) === "l" ? X - r - 3 - (ow - 19) / 2 : X + r + 3 + (ow - 19) / 2, oy = op === "t" ? Y - r - 11 : op.charAt(0) === "b" ? Y + r : Y - r;
          nodesSvg.push('<rect x="' + f1(ox - ow / 2) + '" y="' + f1(oy - 9.5) + '" width="' + f1(ow) + '" height="19" rx="9.5" class="f-card"/>' +
            '<rect x="' + f1(ox - ow / 2) + '" y="' + f1(oy - 9.5) + '" width="' + f1(ow) + '" height="19" rx="9.5" fill="none" class="s-accent2" stroke-width="1.6"/>' +
            '<text x="' + f1(ox) + '" y="' + f1(oy + 4) + '" text-anchor="middle" font-size="10" font-weight="700" class="f-accent2">' + ot + "</text>");
          grow(ox, oy, ow + 1, 20);
        }
        if (isG) { var gy = Y + r + 14 + below; nodesSvg.push('<text x="' + X + '" y="' + gy + '" text-anchor="middle" font-size="11" font-weight="700" class="f-accent">Goal</text>'); grow(X, gy - 3, 30, 12); }
      });
      var x0 = Math.min.apply(null, xs) - 10, y0 = Math.min.apply(null, ys) - 10, x1 = Math.max.apply(null, xs) + 10, y1 = Math.max.apply(null, ys) + 10;
      var parts = ['<tspan class="f-accent2" font-weight="700">cyan</tspan> = start'];
      if (P.weighted) parts.push('<tspan class="f-warn" font-weight="700">badge</tspan> = edge cost');
      if (showH) parts.push('<tspan class="f-warn" font-weight="700">h=</tspan> heuristic');
      parts.push("dashed amber = in frontier", 'amber + <tspan class="f-accent2" font-weight="700">①②…</tspan> = expanded (order)', '<tspan class="f-accent" font-weight="700">green</tspan> = goal / solution path');
      var lines = [], curL = [], maxW = Math.max(x1 - x0, 300);
      parts.forEach(function (p) {
        var cand = curL.concat([p]), plain = cand.join(" · ").replace(/<[^>]+>/g, "");
        if (curL.length && 5.6 * plain.length + 12 > maxW) { lines.push(curL); curL = [p]; } else curL = cand;
      });
      if (curL.length) lines.push(curL);
      var leg = "";
      lines.forEach(function (l) {
        var need = 5.6 * l.join(" · ").replace(/<[^>]+>/g, "").length + 12;
        if (need > x1 - x0) { var ex = (need - (x1 - x0)) / 2; x0 -= ex; x1 += ex; }
      });
      lines.forEach(function (l) { y1 += 15; leg += '<text x="' + f1((x0 + x1) / 2) + '" y="' + f1(y1 - 3) + '" text-anchor="middle" font-size="10.5" class="t-muted">' + l.join(" · ") + "</text>"; });
      y1 += 3;
      var W = x1 - x0, H = y1 - y0;
      var out = '<svg viewBox="' + f1(x0) + " " + f1(y0) + " " + f1(W) + " " + f1(H) + '" width="100%" style="min-width:' + (P.minW || 340) + "px;max-width:" + Math.round(W) + 'px;display:block;margin:6px auto" role="img" aria-label="' + u.esc(P.label) + ' search graph">';
      if (P.directed) out += '<defs><marker id="' + uid + 'm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-muted"/></marker>' +
        '<marker id="' + uid + 'g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-accent"/></marker></defs>';
      return out + body.join("") + nodesSvg.join("") + bdg.join("") + leg + "</svg>";
    }
    function stateCounts(e, m) { m[e.s] = (m[e.s] || 0) + 1; e.kids.forEach(function (k) { stateCounts(k, m); }); return m; }
    function tree(e, cnt) {
      var anc = onPath(e), rep = anc.indexOf(e.s) >= 0, dup = !rep && cnt[e.s] > 1;
      var inFr = S.fr.indexOf(e) >= 0;
      var tag = e.exp ? (e.s === P.goal ? " 🎯" : " ✔") : inFr ? " ◌" : "";
      var h = "<li><b>" + u.esc(nm(e.s)) + "</b>" + (P.weighted ? ' <span class="muted">g=' + e.g + "</span>" : "") + tag + (rep ? " 🔁" : dup ? " ⧉" : "");
      if (e.kids.length || e.skipped.length) {
        h += '<ul style="margin:0;padding-left:1.1em">' + e.kids.map(function (k) { return tree(k, cnt); }).join("") +
          e.skipped.map(function (k) { return '<li class="muted">✂ ' + u.esc(nm(k.s)) + " (" + k.why + ")</li>"; }).join("") + "</ul>";
      }
      return h + "</li>";
    }
    function countTree(e) { var n = 1; e.kids.forEach(function (k) { n += countTree(k); }); return n; }
    function traceTable() {
      var T = simRun(P, st, mode, L);
      var rows = T.log.map(function (lg, i) {
        var r = lg.r, note = [];
        if (r.goal) note.push("🎯 goal popped → stop");
        if (r.cutoff) note.push("cutoff (depth = L)");
        if (r.added.length) note.push("add " + r.added.map(function (x) { return isPQ(st) ? nm(x.s) + "(" + (st === "UCS" ? x.g : st === "GREEDY" ? x.h : x.g + x.h) + ")" : nm(x.s); }).join(", "));
        r.replaced.forEach(function (k) { note.push(nm(k.e.s) + " g " + k.old + "→" + k.e.g); });
        r.skipped.forEach(function (k) { note.push("skip " + nm(k.s)); });
        if (r.restart !== null) note.push("restart, L = " + r.restart);
        if (r.fail) note.push("goal not found");
        var pv = isPQ(st) ? "(" + (st === "UCS" ? r.e.g : st === "GREEDY" ? r.e.h : r.e.g + r.e.h) + ")" : "";
        return "<tr><td>" + (i + 1) + "</td>" + (st === "IDS" || st === "DLS" ? "<td>" + r.L + "</td>" : "") + "<td><b>" + u.esc(nm(r.e.s) + pv) + "</b></td><td>" + u.esc(note.join("; ")) +
          "</td><td>" + u.esc(lg.fr.map(function (x) { return isPQ(st) ? nm(x.s) + "(" + (st === "UCS" ? x.g : st === "GREEDY" ? x.h : x.g + x.h) + ")" : nm(x.s); }).join(", ") || "—") + "</td></tr>";
      }).join("");
      var res = T.goalE ? "Path " + simPath(T.goalE).map(nm).join(" → ") + (P.weighted ? ", cost " + T.goalE.g : "") : "Goal not found";
      return '<div style="overflow-x:auto"><table class="data"><thead><tr><th>#</th>' + (st === "IDS" || st === "DLS" ? "<th>L</th>" : "") +
        "<th>Popped</th><th>What happens</th><th>Frontier after (next to pop first)</th></tr></thead><tbody>" + rows + "</tbody></table></div><p><b>Result:</b> " + u.esc(res) + "</p>";
    }
    function paint() {
      var h = '<div class="lab-title">' + cfg.title + "</div>";
      h += "<div>" + cfg.intro + "</div>";
      if (cfg.problems.length > 1) h += '<div class="lab-row">Problem: ' + cfg.problems.map(function (q, i) {
        return '<button class="btn small' + (q === P ? " primary" : "") + '" data-p="' + i + '"' + BTN + ">" + q.label + "</button>"; }).join(" ") + "</div>";
      h += '<div class="lab-row">Strategy: ' + P.strategies.map(function (s) {
        return '<button class="btn small' + (s === st ? " primary" : "") + '" data-s="' + s + '"' + BTN + ">" + SN[s] + "</button>"; }).join(" ");
      if (P.modes && P.modes.length > 1) h += " &nbsp; Search: " + P.modes.map(function (m) {
        return '<button class="btn small' + (m === mode ? " primary" : "") + '" data-m="' + m + '"' + BTN + ">" + (m === "tree" ? "Tree search" : "Graph search (closed list)") + "</button>"; }).join(" ");
      h += "</div>";
      if (st === "DLS" && P.limits) h += '<div class="lab-row">Depth limit L: ' + P.limits.map(function (l) {
        return '<button class="btn small' + (l === L ? " primary" : "") + '" data-l="' + l + '"' + BTN + ">L = " + l + "</button>"; }).join(" ") + "</div>";
      h += '<p class="muted" style="margin:.4rem 0">' + RULE[st] + (P.note ? " " + P.note : "") + "</p>";
      h += '<div style="overflow-x:auto">' + svg() + "</div>";
      if ((st === "GREEDY" || st === "ASTAR") && P.h) h += '<div class="lab-row"><b>h(n)</b> ' + Object.keys(P.h).map(function (n) { return '<span class="tag">' + u.esc(nm(n)) + " " + P.h[n] + "</span>"; }).join(" ") + "</div>";
      var stat = "<b>Start</b> " + nm(P.start) + " · <b>Goal</b> " + nm(P.goal);
      if (st === "IDS" || st === "DLS") stat += " · <b>Current L</b> = " + S.L;
      stat += " · <b>Expanded" + (st === "IDS" ? " (this iteration)" : "") + ":</b> " + (S.cur.length ? S.cur.map(short).join(", ") : "—");
      if (st === "IDS" && S.iters.length) stat += "<br><b>Earlier iterations:</b> " + S.iters.filter(function (it) { return it.v !== S.cur; }).map(function (it) { return "L=" + it.L + ": " + it.v.map(function (x) { return nm(x.s); }).join(","); }).join(" | ");
      h += '<p style="margin:.4rem 0">' + stat + "</p>";
      if (P.goals && !S.order.length) h += '<div class="lab-row"><button class="btn small" data-a="goal"' + BTN + ">🎯 New goal</button></div>";
      if (!S.done) {
        var list = exam ? S.fr.slice().sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : a.ord - b.ord; }) : S.fr.slice().sort(function (a, b) { return a.ord - b.ord; });
        h += '<p style="margin:.5rem 0 .2rem"><b>Frontier</b> <span class="muted">(' + (exam ? "alphabetical — order &amp; values hidden" : "oldest → newest") + ")</span> — tap the entry expanded next:</p>";
        h += '<div class="lab-row">' + list.map(function (e) {
          return '<button class="btn small" data-i="' + S.fr.indexOf(e) + '"' + BTN + "><b>" + u.esc(nm(e.s)) + '</b> <small class="muted">' + u.esc(chipSub(e)) + "</small></button>"; }).join(" ") + "</div>";
      }
      h += '<div class="lab-row"><button class="btn small primary" data-a="auto"' + BTN + (S.done ? " disabled" : "") + ">▶ Do this step for me</button>" +
        '<button class="btn small" data-a="trace"' + BTN + ">" + (showTrace ? "Hide full trace" : "Show full trace") + "</button>" +
        '<button class="btn small" data-a="reset"' + BTN + ">↺ Reset</button>" +
        '<label><input type="checkbox" data-a="exam"' + (exam ? " checked" : "") + "> Exam mode (hide queue order &amp; values)</label></div>";
      h += '<div class="lab-out">' + (msg || '<span class="muted">Make your first prediction: which frontier entry is expanded first?</span>') + "</div>";
      if (cfg.tree) { var cnt = stateCounts(S.root, {}); h += '<details class="explain" open><summary>Search tree so far: ' + countTree(S.root) + " nodes for " + Object.keys(cnt).length + ' different states</summary><div><p class="muted" style="margin:.2rem 0">✔ expanded · ◌ in frontier · 🎯 goal · 🔁 loop (state already on its own path) · ⧉ same state elsewhere in the tree · ✂ not added</p><ul style="margin:0;padding-left:1em">' + tree(S.root, cnt) + "</ul></div></details>"; }
      if (showTrace) h += traceTable();
      el.innerHTML = h;
      el.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { load(+b.getAttribute("data-p")); }; });
      el.querySelectorAll("[data-s]").forEach(function (b) { b.onclick = function () { st = b.getAttribute("data-s"); reset(); }; });
      el.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { mode = b.getAttribute("data-m"); reset(); }; });
      el.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { L = +b.getAttribute("data-l"); reset(); }; });
      el.querySelectorAll("[data-i]").forEach(function (b) { b.onclick = function () { choose(+b.getAttribute("data-i")); }; });
      el.querySelector('[data-a="auto"]').onclick = function () { if (!S.done) { msg = okMsg(simExpand(S, simPick(S)), true); paint(); } };
      el.querySelector('[data-a="trace"]').onclick = function () { showTrace = !showTrace; paint(); };
      el.querySelector('[data-a="reset"]').onclick = reset;
      el.querySelector('[data-a="exam"]').onchange = function () { exam = this.checked; paint(); };
      var gb = el.querySelector('[data-a="goal"]');
      if (gb) gb.onclick = function () { var c = P.goals.filter(function (g) { return g !== P.goal; }); P.goal = c[Math.floor(Math.random() * c.length)]; reset(); };
      u.tex(el);
    }
    function choose(i) {
      if (S.done) return;
      var want = simPick(S);
      if (st === "FREE" || i === want) msg = okMsg(simExpand(S, i), false);
      else { S.mistakes++; msg = whyWrong(S.fr[i], S.fr[want]); }
      paint();
    }
    load(0);
  }
  // ===== end of engine =====

var ROM_NODES = {Oradea: [121, 34], Zerind: [78, 108], Arad: [46, 179], Timisoara: [52, 331], Lugoj: [184, 388], Mehadia: [190, 461], Drobeta: [184, 535], Craiova: [347, 555], Sibiu: [262, 244], Fagaras: [445, 259], "Rimnicu Vilcea": [310, 331], Pitesti: [473, 408], Bucharest: [622, 483], Giurgiu: [523, 592], Urziceni: [726, 442], Hirsova: [872, 442], Eforie: [923, 546], Vaslui: [825, 268], Iasi: [758, 154], Neamt: [632, 97]};
var ROM_EDGES = [["Oradea","Zerind",71],["Oradea","Sibiu",151],["Zerind","Arad",75],["Arad","Sibiu",140],["Arad","Timisoara",118],["Timisoara","Lugoj",111],["Lugoj","Mehadia",70],["Mehadia","Drobeta",75],["Drobeta","Craiova",120],["Sibiu","Fagaras",99],["Sibiu","Rimnicu Vilcea",80],["Rimnicu Vilcea","Craiova",146],["Rimnicu Vilcea","Pitesti",97],["Craiova","Pitesti",138],["Fagaras","Bucharest",211],["Pitesti","Bucharest",101],["Bucharest","Giurgiu",90],["Bucharest","Urziceni",85],["Urziceni","Hirsova",98],["Hirsova","Eforie",86],["Urziceni","Vaslui",142],["Vaslui","Iasi",92],["Iasi","Neamt",87]];
var ROM_IN = { Oradea:"Or", Zerind:"Ze", Arad:"Ar", Timisoara:"Ti", Lugoj:"Lu", Mehadia:"Me", Drobeta:"Dr", Craiova:"Cr", Sibiu:"Si", Fagaras:"Fa", "Rimnicu Vilcea":"RV", Pitesti:"Pi", Bucharest:"Bu", Giurgiu:"Gi", Urziceni:"Ur", Hirsova:"Hi", Eforie:"Ef", Vaslui:"Va", Iasi:"Ia", Neamt:"Ne" };
var ROM_LS = {Oradea: [18.5, 11.7, "start"], Zerind: [-18.5, 11.7, "end"], Arad: [18.5, -3.7, "start"], Timisoara: [0.0, 31.0, "middle"], Lugoj: [-18.5, 11.7, "end"], Mehadia: [18.5, 11.7, "start"], Drobeta: [0.0, 31.0, "middle"], Craiova: [18.5, -3.7, "start"], Sibiu: [18.4, 22.4, "start"], Fagaras: [-18.5, 11.7, "end"], "Rimnicu Vilcea": [-18.4, 22.4, "end"], Pitesti: [0.0, 44.0, "middle"], Bucharest: [18.5, 11.7, "start"], Giurgiu: [0.0, 31.0, "middle"], Urziceni: [18.4, 22.4, "start"], Hirsova: [-9.9, 28.0, "end"], Eforie: [18.5, 11.7, "start"], Vaslui: [18.5, 11.7, "start"], Iasi: [-18.5, 11.7, "end"], Neamt: [0.0, 31.0, "middle"]};
var ROM_HS = {Oradea: [-20.0, 4.0, "end"], Zerind: [20.0, 4.0, "start"], Arad: [-18.5, 11.7, "end"], Timisoara: [-20.0, 4.0, "end"], Lugoj: [18.5, 11.7, "start"], Mehadia: [-20.0, 4.0, "end"], Drobeta: [-20.0, 4.0, "end"], Craiova: [-18.5, 11.7, "end"], Sibiu: [-18.5, 11.7, "end"], Fagaras: [18.5, 11.7, "start"], "Rimnicu Vilcea": [-20.0, 4.0, "end"], Pitesti: [-20.0, 4.0, "end"], Bucharest: [-20.0, 4.0, "end"], Giurgiu: [20.0, 4.0, "start"], Urziceni: [0.0, 31.0, "middle"], Hirsova: [18.5, 11.7, "start"], Eforie: [-20.0, 4.0, "end"], Vaslui: [-20.0, 4.0, "end"], Iasi: [18.5, 11.7, "start"], Neamt: [-20.0, 4.0, "end"]};
var ROM_OP = {Oradea: "tr", Zerind: "tl", Arad: "tl", Timisoara: "tr", Lugoj: "tr", Mehadia: "tr", Drobeta: "tr", Craiova: "br", Sibiu: "tr", Fagaras: "tr", "Rimnicu Vilcea": "tr", Pitesti: "tr", Bucharest: "t", Giurgiu: "tl", Urziceni: "tl", Hirsova: "tr", Eforie: "tr", Vaslui: "tr", Iasi: "tr", Neamt: "tr"};
var ROM_H = { Arad:366, Bucharest:0, Craiova:160, Drobeta:242, Eforie:161, Fagaras:176, Giurgiu:77, Hirsova:151, Iasi:226, Lugoj:244, Mehadia:241, Neamt:234, Oradea:380, Pitesti:100, "Rimnicu Vilcea":193, Sibiu:253, Timisoara:329, Urziceni:80, Vaslui:199, Zerind:374 };

  labs.treeVsGraph = function (el, u) {
    stepper(el, u, {
      title: "🌳 Simulate: grow the Arad → Bucharest search tree",
      intro: "Tap <b>any</b> frontier city to expand it (or ▶ to follow breadth-first order, as on slide p. 19). Then switch between <b>Tree search</b> and <b>Graph search</b> and compare the trees below: count the repeated states.",
      tree: true,
      problems: [
        { label: "Romania", start: "Arad", goal: "Bucharest", directed: false, weighted: true, modes: ["tree", "graph"], strategies: ["FREE", "BFS"],
          r: 15, minW: 560, nodes: ROM_NODES, edges: ROM_EDGES, inner: ROM_IN, ls: ROM_LS, hs: ROM_HS, op: ROM_OP,
          remark: { "BFS-tree": "Tree search needed <b>16 expansions</b> and expanded Arad <b>4 times</b>, because every neighbour lists Arad again. Switch to Graph search and run BFS again.",
            "BFS-graph": "Graph search needed only <b>9 expansions</b>: the closed list stopped every repeated city — the price is the memory for that list.",
            "FREE-tree": "Count the 🔁 and ⧉ tags: tree search never checks whether a state was seen before, so the same city appears again and again.",
            "FREE-graph": "With the closed list (explored set) no city is added twice, so every node in the tree is a different city." } }
      ]
    });
  };

  labs.vacuumWorldSim = function (el, u) {
    // State numbering exactly as in the 8-state graph above: [vacuum position, dirt Left, dirt Right]
    var ST = { 1: ["L", 1, 1], 2: ["R", 1, 1], 3: ["L", 1, 0], 4: ["R", 1, 0], 5: ["L", 0, 1], 6: ["R", 0, 1], 7: ["L", 0, 0], 8: ["R", 0, 0] };
    var ACT = { L: "Left", R: "Right", S: "Suck" };
    var cur, start, path, cost, predict = false, pending = null, msg = "";
    function num(p, a, b) { for (var k in ST) if (ST[k][0] === p && ST[k][1] === a && ST[k][2] === b) return +k; }
    function result(s, a) {
      var x = ST[s], p = x[0], dl = x[1], dr = x[2], why = "";
      if (a === "L") { if (p === "L") why = "Left in the leftmost square has no effect (self-loop)."; p = "L"; }
      if (a === "R") { if (p === "R") why = "Right in the rightmost square has no effect (self-loop)."; p = "R"; }
      if (a === "S") {
        if ((p === "L" && !dl) || (p === "R" && !dr)) why = "Suck in a clean square has no effect (self-loop).";
        if (p === "L") dl = 0; else dr = 0;
      }
      return { s: num(p, dl, dr), why: why };
    }
    function goal(s) { return !ST[s][1] && !ST[s][2]; }
    function shortest(s) {
      var q = [[s, []]], seen = {}; seen[s] = 1;
      while (q.length) {
        var c = q.shift();
        if (goal(c[0])) return c[1];
        ["L", "R", "S"].forEach(function (a) { var n = result(c[0], a).s; if (!seen[n]) { seen[n] = 1; q.push([n, c[1].concat([a])]); } });
      }
      return [];
    }
    function room(x, dirty, vac) {
      return '<rect x="' + x + '" y="10" width="80" height="56" rx="6" class="f-card"/><rect x="' + x + '" y="10" width="80" height="56" rx="6" class="s-line" stroke-width="1.6"/>' +
        (vac ? '<rect x="' + (x + 10) + '" y="20" width="28" height="20" rx="5" class="f-accent2"/><text x="' + (x + 24) + '" y="34" text-anchor="middle" font-size="11" font-weight="700">V</text>' : "") +
        (dirty ? '<circle cx="' + (x + 54) + '" cy="50" r="5" class="f-warn"/><circle cx="' + (x + 64) + '" cy="44" r="3.5" class="f-warn"/>' : "");
    }
    function pic(s) {
      var x = ST[s];
      return '<svg viewBox="0 0 200 92" width="200" role="img" aria-label="Vacuum world state S' + s + '">' + room(16, x[1], x[0] === "L") + room(104, x[2], x[0] === "R") +
        '<text x="100" y="86" text-anchor="middle" font-size="12" font-weight="700" class="' + (goal(s) ? "f-accent" : "f-warn") + '">S' + s + (goal(s) ? " (goal)" : "") + "</text></svg>";
    }
    function fresh(s) { start = cur = s; path = []; cost = 0; pending = null; msg = ""; paint(); }
    function apply(a) {
      var r = result(cur, a), prev = cur;
      cur = r.s; cost += 1; path.push(a);
      var m = "RESULT(S" + prev + ", " + ACT[a] + ") = <b>S" + cur + "</b> · path cost now " + cost + ".";
      if (r.why) m += " ⚠️ " + r.why + " It still costs 1 step.";
      if (goal(cur)) {
        var best = shortest(start).length;
        m += '<br>🎯 <b>Goal test passes</b>: all squares are clean. You used ' + cost + " step" + (cost > 1 ? "s" : "") + "; the shortest solution from S" + start + " has " + best + " (" + (cost === best ? "optimal!" : "try again for fewer") + ").";
      } else m += " Goal test: not all squares are clean yet.";
      return m;
    }
    function act(a) {
      if (goal(cur)) return;
      if (predict) { pending = a; msg = "Predict: <b>RESULT(S" + cur + ", " + ACT[a] + ") = ?</b> Tap the state you will land in."; paint(); return; }
      msg = '<div class="ok-msg">' + apply(a) + "</div>"; paint();
    }
    function guess(k) {
      var r = result(cur, pending), a = pending; pending = null;
      var head = k === r.s ? '<div class="ok-msg">✅ Correct prediction.</div>' : '<div class="bad-msg">❌ You predicted S' + k + ", but the transition model gives S" + r.s + ".</div>";
      msg = head + "<div>" + apply(a) + "</div>"; paint();
    }
    function paint() {
      var h = '<div class="lab-title">🧹 Simulate: the Vacuum World transition model</div>' +
        "<div>Apply actions to the current state and watch RESULT(s, a), the goal test and the path cost. Tick <b>Predict</b> to name the next state before it is revealed.</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin:.5rem 0">' + pic(cur) +
        "<div><b>Start:</b> S" + start + "<br><b>Path:</b> " + (path.length ? path.map(function (a) { return ACT[a]; }).join(" → ") : "—") + "<br><b>Path cost:</b> " + cost + "</div></div>";
      if (pending) h += '<div class="lab-row">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return '<button class="btn small" data-g="' + k + '" style="min-height:34px">S' + k + "</button>"; }).join(" ") + "</div>";
      else h += '<div class="lab-row">' + ["L", "R", "S"].map(function (a) { return '<button class="btn small primary" data-x="' + a + '" style="min-height:34px"' + (goal(cur) ? " disabled" : "") + ">" + ACT[a] + "</button>"; }).join(" ") + "</div>";
      h += '<div class="lab-row"><button class="btn small" data-a="new" style="min-height:34px">New start state</button><button class="btn small" data-a="s1" style="min-height:34px">Start from S1</button>' +
        '<button class="btn small" data-a="sol" style="min-height:34px">Show shortest solution</button><button class="btn small" data-a="reset" style="min-height:34px">↺ Reset</button>' +
        '<label><input type="checkbox" data-a="pred"' + (predict ? " checked" : "") + "> Predict</label></div>";
      h += '<div class="lab-out">' + (msg || '<span class="muted">Choose an action.</span>') + "</div>";
      el.innerHTML = h;
      el.querySelectorAll("[data-x]").forEach(function (b) { b.onclick = function () { act(b.getAttribute("data-x")); }; });
      el.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { guess(+b.getAttribute("data-g")); }; });
      el.querySelector('[data-a="new"]').onclick = function () { fresh(u.rand(1, 6, 1)); };
      el.querySelector('[data-a="s1"]').onclick = function () { fresh(1); };
      el.querySelector('[data-a="reset"]').onclick = function () { fresh(start); };
      el.querySelector('[data-a="pred"]').onchange = function () { predict = this.checked; pending = null; paint(); };
      el.querySelector('[data-a="sol"]').onclick = function () {
        var sol = shortest(start), s = start, steps = sol.map(function (a) { var n = result(s, a).s; var t = "S" + s + " –" + ACT[a] + "→ S" + n; s = n; return t; });
        msg = "<b>Shortest solution from S" + start + "</b> (" + sol.length + " steps, path cost " + sol.length + "): " + steps.join(", ") + "."; paint();
      };
    }
    fresh(1);
  };

  labs.puzzleSim = function (el, u) {
    var GOAL = [1, 2, 3, 4, 5, 6, 7, 8, 0], SLIDE = [1, 2, 3, 0, 4, 6, 7, 5, 8];
    var DIR = { U: [-1, 0, "Up"], D: [1, 0, "Down"], L: [0, -1, "Left"], R: [0, 1, "Right"] };
    var OPP = { U: "Down", D: "Up", L: "Right", R: "Left" };
    var b, start, path, msg = "";
    function bi(s) { return s.indexOf(0); }
    function legal(s) { var i = bi(s), r = Math.floor(i / 3), c = i % 3; return Object.keys(DIR).filter(function (k) { var nr = r + DIR[k][0], nc = c + DIR[k][1]; return nr >= 0 && nr < 3 && nc >= 0 && nc < 3; }); }
    function move(s, k) { var i = bi(s), j = i + DIR[k][0] * 3 + DIR[k][1], t = s.slice(); t[i] = t[j]; t[j] = 0; return t; }
    function isGoal(s) { return s.join() === GOAL.join(); }
    function where(s) { var n = legal(s).length; return n === 2 ? "a corner" : n === 3 ? "an edge" : "the centre"; }
    function solve(s) {
      var q = [[s, []]], seen = {}; seen[s.join()] = 1;
      while (q.length) {
        var c = q.shift();
        if (isGoal(c[0])) return c[1];
        if (c[1].length > 14) continue;
        legal(c[0]).forEach(function (k) { var n = move(c[0], k), key = n.join(); if (!seen[key]) { seen[key] = 1; q.push([n, c[1].concat([k])]); } });
      }
      return null;
    }
    function board(s) {
      var h = '<svg viewBox="0 0 132 132" width="132" role="img" aria-label="8-puzzle board">';
      s.forEach(function (t, i) {
        var x = 4 + (i % 3) * 42, y = 4 + Math.floor(i / 3) * 42;
        h += '<rect x="' + x + '" y="' + y + '" width="40" height="40" rx="6" class="' + (t ? "f-card" : "f-accent2") + '"' + (t ? "" : ' opacity=".35"') + "/>" +
          '<rect x="' + x + '" y="' + y + '" width="40" height="40" rx="6" class="s-line" stroke-width="1.4"/>' +
          (t ? '<text x="' + (x + 20) + '" y="' + (y + 26) + '" text-anchor="middle" font-size="17" font-weight="700">' + t + "</text>" : "");
      });
      return h + "</svg>";
    }
    function fresh(s) { b = s.slice(); start = s.slice(); path = []; msg = ""; paint(); }
    function scramble() {
      var s = GOAL.slice(), last = null, n = u.rand(4, 8, 1);
      for (var i = 0; i < n; i++) {
        var opts = legal(s).filter(function (k) { return !last || DIR[k][2] !== OPP[last]; });
        var k = opts[Math.floor(Math.random() * opts.length)]; s = move(s, k); last = k;
      }
      if (isGoal(s)) s = SLIDE.slice();
      fresh(s);
    }
    function act(k) {
      if (isGoal(b)) return;
      var L = legal(b);
      if (L.indexOf(k) < 0) {
        msg = '<div class="bad-msg">❌ ' + DIR[k][2] + " is not applicable: the blank is in " + where(b) + ", so only " + L.length + " actions are possible here (" + L.map(function (x) { return DIR[x][2]; }).join(", ") + ").</div>";
        paint(); return;
      }
      var j = bi(b) + DIR[k][0] * 3 + DIR[k][1], tile = b[j];
      b = move(b, k); path.push(k);
      msg = '<div class="ok-msg">Blank ' + DIR[k][2] + " = tile " + tile + " slides " + OPP[k] + ". Path cost now " + path.length + ".</div>";
      msg += isGoal(b) ? '<div class="ok-msg">🎯 Goal test passes: the board matches {(1,2,3),(4,5,6),(7,8,_)}. Shortest possible from this start: ' + solve(start).length + " moves.</div>"
        : "<div>Goal test: not the goal yet. The blank is now in " + where(b) + " → " + legal(b).length + " applicable actions.</div>";
      paint();
    }
    function paint() {
      var h = '<div class="lab-title">🧩 Simulate: 8-puzzle actions = moves of the blank</div>' +
        "<div>Move the <b>blank</b> to reach the goal board. Notice which actions are applicable (2 in a corner, 3 on an edge, 4 in the centre) and that each move costs 1.</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin:.5rem 0">' + board(b) +
        "<div><b>Moves so far:</b> " + (path.length ? path.map(function (k) { return DIR[k][2]; }).join(" → ") : "—") + "<br><b>Path cost:</b> " + path.length + "</div></div>" +
        '<div class="lab-row">' + ["U", "D", "L", "R"].map(function (k) { return '<button class="btn small primary" data-k="' + k + '" style="min-height:34px"' + (isGoal(b) ? " disabled" : "") + ">Blank " + DIR[k][2] + "</button>"; }).join(" ") + "</div>" +
        '<div class="lab-row"><button class="btn small" data-a="slide" style="min-height:34px">Slide example (p. 32)</button><button class="btn small" data-a="new" style="min-height:34px">New scramble</button>' +
        '<button class="btn small" data-a="sol" style="min-height:34px">Show shortest solution</button><button class="btn small" data-a="reset" style="min-height:34px">↺ Reset</button></div>' +
        '<div class="lab-out">' + (msg || '<span class="muted">Pick a move for the blank.</span>') + "</div>";
      el.innerHTML = h;
      el.querySelectorAll("[data-k]").forEach(function (x) { x.onclick = function () { act(x.getAttribute("data-k")); }; });
      el.querySelector('[data-a="slide"]').onclick = function () { fresh(SLIDE); };
      el.querySelector('[data-a="new"]').onclick = scramble;
      el.querySelector('[data-a="reset"]').onclick = function () { fresh(start); };
      el.querySelector('[data-a="sol"]').onclick = function () {
        var sol = solve(start) || [], s = start.slice();
        msg = "<b>Shortest solution from the start board</b> (" + sol.length + " moves, path cost " + sol.length + "): " + sol.map(function (k) { var j = bi(s) + DIR[k][0] * 3 + DIR[k][1], t = s[j]; s = move(s, k); return "Blank " + DIR[k][2] + " (tile " + t + " " + OPP[k] + ")"; }).join(" → ") + ".";
        paint();
      };
    }
    fresh(SLIDE);
  };

})();


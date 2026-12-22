// Lecture 1 interactive lab: sort definitions and approaches into Russell & Norvig's four schools.
labs.schoolsSort = function (el, u) {
  var Q = { TH: "Thinking Humanly", TR: "Thinking Rationally", AH: "Acting Humanly", AR: "Acting Rationally" };
  var ITEMS = [
    { t: "“The exciting new effort to make computers think... machines with minds, in the full and literal sense.” (Haugeland, 1985)", a: "TH", why: "It is about <b>minds / thinking</b>, and the yardstick is the <b>human</b> mind (“machines with minds”)." },
    { t: "“[The automation of] activities that we associate with human thinking, activities such as decision-making, problem solving, learning...” (Bellman, 1978)", a: "TH", why: "It explicitly names <b>human thinking</b> activities: inner thought, human yardstick." },
    { t: "“The study of mental faculties through the use of computational models.” (Charniak &amp; McDermott, 1985)", a: "TR", why: "Mental faculties = <b>thinking</b>; computational models = the ideal, formal route rather than copying people." },
    { t: "“The study of the computations that make it possible to perceive, reason, and act.” (Winston, 1992)", a: "TR", why: "The famous trap: it ends with “act”, but its subject is the <b>computations behind reasoning</b>, so it sits in Thinking Rationally (past-exam MCQ)." },
    { t: "“The art of creating machines that perform functions that require intelligence when performed by people.” (Kurzweil, 1990)", a: "AH", why: "<b>Performing functions</b> = outward behaviour, measured against what <b>people</b> do." },
    { t: "“The study of how to make computers do things at which, at the moment, people are better.” (Rich &amp; Knight, 1991)", a: "AH", why: "<b>Doing things</b> (behaviour), compared with <b>people</b>." },
    { t: "“Computational Intelligence is the study of the design of intelligent agents.” (Poole et al., 1998)", a: "AR", why: "Designing <b>intelligent agents</b> that act well is the rational-agent (standard model) view." },
    { t: "“AI... is concerned with intelligent behavior in artifacts.” (Nilsson, 1998)", a: "AR", why: "<b>Intelligent behaviour</b> (acting) judged by being correct, not by being human-like." },
    { t: "The Turing Test (Imitation Game): the machine passes if the interrogator cannot tell its written answers from a person's.", a: "AH", why: "It judges <b>behaviour</b> only, by whether it is indistinguishable from a <b>human</b>." },
    { t: "Cognitive modeling: combine AI computer models with psychology experiments to build testable theories of the human mind.", a: "TH", why: "It tries to get <b>inside the human mind</b> (cognitive science)." },
    { t: "Laws of Thought: “right thinking” with formal logic and syllogisms (Socrates is a man; all men are mortal → Socrates is mortal).", a: "TR", why: "Logic is about <b>thinking</b>, judged by ideal correctness rather than by human habits." },
    { t: "Rational agent: do the right thing, i.e. the action expected to maximize goal achievement given the available information.", a: "AR", why: "<b>Acting</b> to achieve the <b>best outcome</b>: the standard model this course focuses on." }
  ];
  var order, k, score, answered, misses, msg;
  function start() { order = u.shuffle(ITEMS.slice()); k = 0; score = 0; answered = false; misses = []; msg = ""; paint(); }
  function pick(q) {
    if (answered) return;
    var it = order[k]; answered = true;
    if (q === it.a) { score++; msg = '<div class="ok-msg">✅ ' + Q[it.a] + ".</div><div>" + it.why + "</div>"; }
    else { misses.push(it); msg = '<div class="bad-msg">❌ Not ' + Q[q] + " — it is <b>" + Q[it.a] + "</b>.</div><div>" + it.why + "</div>"; }
    paint();
  }
  function cell(q) { return '<button class="btn small" data-q="' + q + '" style="min-height:40px;width:100%;white-space:normal"' + (answered ? " disabled" : "") + ">" + Q[q] + "</button>"; }
  function paint() {
    var h = '<div class="lab-title">🗂️ Practice: place each definition in the right school of thought</div>' +
      "<div>Ask two questions: <b>inner thinking or outward acting?</b> and <b>copy humans or do the ideal (rational) thing?</b> Then tap the quadrant.</div>";
    if (k < order.length) {
      h += '<p style="margin:.6rem 0"><b>Item ' + (k + 1) + " / " + order.length + "</b> · score " + score + "</p>" +
        '<div class="callout note"><p>' + order[k].t + "</p></div>" +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.45rem;max-width:460px;margin:.5rem 0">' + cell("TH") + cell("TR") + cell("AH") + cell("AR") + "</div>" +
        '<p class="muted" style="margin:.2rem 0">Rows: Thinking / Acting · Columns: Humanly / Rationally</p>' +
        '<div class="lab-out">' + (msg || '<span class="muted">Tap a quadrant.</span>') + "</div>" +
        '<div class="lab-row"><button class="btn small primary" data-a="next" style="min-height:34px"' + (answered ? "" : " disabled") + ">Next →</button>" +
        '<button class="btn small" data-a="reset" style="min-height:34px">↺ Start again (reshuffled)</button></div>';
    } else {
      h += '<div class="lab-out"><div class="' + (score === order.length ? "ok-msg" : "bad-msg") + '">Score: ' + score + " / " + order.length + "</div>" +
        (misses.length ? "<p><b>Review these:</b></p><ul>" + misses.map(function (it) { return "<li>" + it.t + " → <b>" + Q[it.a] + "</b></li>"; }).join("") + "</ul>" : "<p>Perfect: all twelve placed correctly.</p>") + "</div>" +
        '<div class="lab-row"><button class="btn small primary" data-a="reset" style="min-height:34px">↺ Start again (reshuffled)</button></div>';
    }
    el.innerHTML = h;
    el.querySelectorAll("[data-q]").forEach(function (b) { b.onclick = function () { pick(b.getAttribute("data-q")); }; });
    var nx = el.querySelector('[data-a="next"]');
    if (nx) nx.onclick = function () { k++; answered = false; msg = ""; paint(); };
    el.querySelector('[data-a="reset"]').onclick = start;
  }
  start();
};

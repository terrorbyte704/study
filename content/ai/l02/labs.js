// Lecture 2 interactive labs: PEAS Classifier & Agent Architecture / Learning Elements Matcher
labs.peasLab = function (el, u) {
  var systems = [
    {
      name: "Automated Taxi Driver (p. 18)",
      items: [
        { text: "Safe, fast, legal, comfortable trip, maximize profits", ans: "P", why: "Defines how success of the taxi trip is scored (Performance measure)." },
        { text: "Roads, other traffic, pedestrians, customers", ans: "E", why: "The external physical world and people the taxi operates among (Environment)." },
        { text: "Steering wheel, accelerator, brake, signal, horn", ans: "A", why: "Physical controls the taxi uses to act on the road (Actuators)." },
        { text: "Cameras, sonar, speedometer, GPS, odometer, engine sensors, keyboard", ans: "S", why: "Input devices supplying percepts about surroundings and car state (Sensors)." }
      ]
    },
    {
      name: "Interactive English Tutor (p. 19)",
      items: [
        { text: "Maximize student's score on test", ans: "P", why: "Measures how successful the tutoring agent is (Performance measure)." },
        { text: "Set of students", ans: "E", why: "The external users the tutor interacts with (Environment)." },
        { text: "Screen display (exercises, suggestions, corrections)", ans: "A", why: "Output channel showing lessons and feedback to the student (Actuators)." },
        { text: "Keyboard", ans: "S", why: "Input device reading the student's typed answers (Sensors)." }
      ]
    },
    {
      name: "Medical Diagnosis System (p. 20)",
      items: [
        { text: "Healthy patient, minimize costs, lawsuits", ans: "P", why: "Criteria measuring clinical and financial success (Performance measure)." },
        { text: "Patient, hospital, staff", ans: "E", why: "External clinical setting and people involved (Environment)." },
        { text: "Screen display (questions, tests, diagnoses, treatments, referrals)", ans: "A", why: "Output interface presenting questions and recommendations (Actuators)." },
        { text: "Keyboard (entry of symptoms, findings, patient's answers)", ans: "S", why: "Input channel feeding symptoms and answers into the system (Sensors)." }
      ]
    },
    {
      name: "Satellite Image Analysis System (p. 21)",
      items: [
        { text: "Correct image categorization", ans: "P", why: "Success criterion: accuracy of classifying scenes (Performance measure)." },
        { text: "Downlink from orbiting satellite", ans: "E", why: "External data source supplying raw satellite transmissions (Environment)." },
        { text: "Display categorization of scene", ans: "A", why: "Output action presenting the classified scene label (Actuators)." },
        { text: "Color pixel arrays", ans: "S", why: "Raw visual input arrays perceived by the system (Sensors)." }
      ]
    }
  ];

  var labels = { P: "P — Performance measure", E: "E — Environment", A: "A — Actuators", S: "S — Sensors" };
  var sysIdx = 0;
  var round = [];

  function fresh(nextIdx) {
    if (typeof nextIdx === "number") {
      sysIdx = nextIdx;
    } else {
      var pick = Math.floor(Math.random() * systems.length);
      if (systems.length > 1 && pick === sysIdx) pick = (pick + 1) % systems.length;
      sysIdx = pick;
    }
    round = u.shuffle(systems[sysIdx].items.slice());
    paint(false, "", {});
  }

  function stepsHtml() {
    return '<ol class="steps">' + round.map(function (it) {
      return '<li><b>' + u.esc(it.text) + '</b> → <b>' + u.esc(labels[it.ans]) + '</b>: ' + u.esc(it.why) + '</li>';
    }).join("") + '</ol>';
  }

  function paint(showSteps, msg, saved) {
    var sysBtns = systems.map(function (s, i) {
      var shortName = s.name.split(" (")[0];
      return '<button class="btn small' + (i === sysIdx ? " primary" : "") + '" data-sys="' + i + '">' + u.esc(shortName) + '</button>';
    }).join(" ");

    var rows = round.map(function (it, idx) {
      var curVal = (saved && saved[idx]) || "";
      var opts = ['<option value="">-- Choose PEAS --</option>'].concat(
        ["P", "E", "A", "S"].map(function (k) {
          return '<option value="' + k + '"' + (curVal === k ? " selected" : "") + '>' + u.esc(labels[k]) + '</option>';
        })
      ).join("");
      return '<tr><td>' + u.esc(it.text) + '</td><td><select data-i="' + idx + '">' + opts + '</select></td></tr>';
    }).join("");

    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Classify PEAS Components — ' + u.esc(systems[sysIdx].name) + '</div>' +
      '<div class="lab-row">System: ' + sysBtns + '</div>' +
      '<table class="compare"><thead><tr><th>Slide Description</th><th>PEAS Component</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';

    el.querySelectorAll("[data-sys]").forEach(function (b) {
      b.onclick = function () { fresh(parseInt(b.getAttribute("data-sys"), 10)); };
    });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", readVals()); };
    el.querySelector('[data-a="new"]').onclick = function () { fresh(); };
  }

  function readVals() {
    var vals = {};
    round.forEach(function (_, idx) {
      var sel = el.querySelector('[data-i="' + idx + '"]');
      vals[idx] = sel ? sel.value : "";
    });
    return vals;
  }

  function check() {
    var vals = readVals();
    var score = 0;
    var parts = round.map(function (it, idx) {
      var ok = vals[idx] === it.ans;
      if (ok) score++;
      return (ok ? "✅" : "❌") + " Item " + (idx + 1);
    });
    var msg = score === round.length
      ? '<div class="ok-msg">✅ All 4 PEAS components matched correctly for ' + u.esc(systems[sysIdx].name) + '!</div>'
      : '<div class="bad-msg">' + score + '/' + round.length + ' correct · ' + parts.join(" · ") + '</div>';
    paint(false, msg, vals);
  }

  fresh(0);
};

labs.agentArchLab = function (el, u) {
  var archPool = [
    { text: "Thermostat activating heating via rule: if it is 8 PM, turn on heating (p. 23)", ans: "Simple Reflex", why: "Uses a fixed condition–action rule on current percept with no memory." },
    { text: "Frog snapping at small moving object, avoiding large moving object, else NO-OP (p. 25)", ans: "Simple Reflex", why: "Pure preprogrammed reflex rules reacting only to current (size, motion)." },
    { text: "Location-blind vacuum cleaner randomizing Left/Right when it perceives Clean (p. 23)", ans: "Simple Reflex", why: "Classic simple reflex limitation + randomized action workaround." },
    { text: "Robot vacuum storing a map of already-cleaned areas to avoid repeating loops (p. 27)", ans: "Model-Based Reflex", why: "Uses memory and an updated internal world model alongside reflexes." },
    { text: "Tesla's Autopilot updating internal traffic state from continuous sensor data (p. 27)", ans: "Model-Based Reflex", why: "Slide p. 27 example of a model-based reflex agent tracking changing conditions." },
    { text: "Amazon's Kiva Robots planning optimal paths to retrieve and deliver inventory (p. 31)", ans: "Goal-Based", why: "Uses search and planning to evaluate action sequences toward a goal." },
    { text: "Autonomous car asking 'what will happen if I do...?' to plan a route to its destination (pp. 30–31)", ans: "Goal-Based", why: "Reviews candidate actions and plans sequences reaching a destination goal." },
    { text: "Navigation system optimizing fuel efficiency while minimizing traffic time and toll costs (p. 34)", ans: "Utility-Based", why: "Uses a utility function over multiple criteria to maximize degree of success." },
    { text: "E-commerce site storing user activity to improve product recommendation accuracy over time (p. 36)", ans: "Learning Agent", why: "Autonomously adds new experiences to its knowledge base to improve over time." }
  ];

  var learnPool = [
    { text: "Improves the agent's knowledge from percepts/sensors and modifies how actions are chosen (p. 38)", ans: "Learning Element", why: "The Learning Element uses critic feedback to make changes to the Performance Element." },
    { text: "Responsible for selecting external actions upon learning (p. 38)", ans: "Performance Element", why: "The Performance Element drives the effectors to perform actions in the environment." },
    { text: "Evaluates how well the agent is doing against a performance standard and sends feedback (pp. 37–38)", ans: "Critic", why: "The Critic compares percepts to the performance standard and feeds back to the Learning Element." },
    { text: "Suggests exploratory actions (experiments) leading to new and informative experiences (pp. 37–38)", ans: "Problem Generator", why: "The Problem Generator proposes experiments so the agent discovers better strategies." }
  ];

  var mode = "arch";
  var round = [];

  function choicesForMode() {
    return mode === "arch"
      ? ["Simple Reflex", "Model-Based Reflex", "Goal-Based", "Utility-Based", "Learning Agent"]
      : ["Learning Element", "Performance Element", "Critic", "Problem Generator"];
  }

  function fresh() {
    var pool = mode === "arch" ? archPool : learnPool;
    round = u.shuffle(pool.slice()).slice(0, 4);
    paint(false, "", {});
  }

  function stepsHtml() {
    return '<ol class="steps">' + round.map(function (it) {
      return '<li><b>' + u.esc(it.ans) + ':</b> ' + u.esc(it.why) + '</li>';
    }).join("") + '</ol>';
  }

  function readVals() {
    var vals = {};
    round.forEach(function (_, idx) {
      var sel = el.querySelector('[data-i="' + idx + '"]');
      vals[idx] = sel ? sel.value : "";
    });
    return vals;
  }

  function paint(showSteps, msg, saved) {
    var optsList = choicesForMode();
    var rows = round.map(function (it, idx) {
      var curVal = (saved && saved[idx]) || "";
      var opts = ['<option value="">-- Select --</option>'].concat(
        optsList.map(function (c) {
          return '<option value="' + u.esc(c) + '"' + (curVal === c ? " selected" : "") + '>' + u.esc(c) + '</option>';
        })
      ).join("");
      return '<tr><td>' + u.esc(it.text) + '</td><td><select data-i="' + idx + '">' + opts + '</select></td></tr>';
    }).join("");

    el.innerHTML =
      '<div class="lab-title">🧮 Practice: Match AI Agent Architectures &amp; Learning Agent Elements</div>' +
      '<div class="lab-row">Mode: ' +
        '<button class="btn small' + (mode === "arch" ? " primary" : "") + '" data-m="arch">5 Agent Types</button> ' +
        '<button class="btn small' + (mode === "learn" ? " primary" : "") + '" data-m="learn">4 Learning Elements</button>' +
      '</div>' +
      '<table class="compare"><thead><tr><th>Slide Scenario / Role</th><th>Classification</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="lab-row"><button class="btn small primary" data-a="check">Check</button><button class="btn small" data-a="steps">Show steps</button><button class="btn small" data-a="new">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || "") + (showSteps ? stepsHtml() : "") + '</div>';

    el.querySelectorAll("[data-m]").forEach(function (b) {
      b.onclick = function () { mode = b.getAttribute("data-m"); fresh(); };
    });
    el.querySelector('[data-a="check"]').onclick = check;
    el.querySelector('[data-a="steps"]').onclick = function () { paint(true, "", readVals()); };
    el.querySelector('[data-a="new"]').onclick = fresh;
  }

  function check() {
    var vals = readVals();
    var score = 0;
    var parts = round.map(function (it, idx) {
      var ok = vals[idx] === it.ans;
      if (ok) score++;
      return (ok ? "✅" : "❌") + " Row " + (idx + 1);
    });
    var msg = score === round.length
      ? '<div class="ok-msg">✅ All 4 classifications correct!</div>'
      : '<div class="bad-msg">' + score + '/' + round.length + ' correct · ' + parts.join(" · ") + '</div>';
    paint(false, msg, vals);
  }

  fresh();
};

// ---- Added: agent-program simulator ----

// Simulate simple reflex vs. model-based reflex vacuum agents (sub-lesson 2.3).
labs.vacuumAgentSim = function (el, u) {
  var AG = {
    reflex: { name: "Simple reflex", blind: false, code: ["function Reflex-Vacuum-Agent([location, status]) returns an action", "  if status = Dirty then return Suck", "  else if location = A then return Right", "  else if location = B then return Left"] },
    fixed: { name: "Location-blind reflex (fixed rule)", blind: true, code: ["function Blind-Reflex-Agent([status])   // cannot sense its location", "  if status = Dirty then return Suck", "  else return Right                     // one fixed rule"] },
    random: { name: "Location-blind reflex (randomized)", blind: true, code: ["function Blind-Reflex-Agent([status])   // cannot sense its location", "  if status = Dirty then return Suck", "  else return Random(Left, Right)       // slide p. 23 fix: randomize"] },
    model: { name: "Model-based reflex", blind: false, code: ["function Model-Based-Vacuum([location, status])", "  model[location] ← status              // update the internal state", "  if status = Dirty then return Suck    // model[location] becomes Clean", "  else if model[other room] = Clean then return Do nothing", "  else return move to the other room"] }
  };
  var ag = "reflex", pos, dirt, model, steps, wasted, line, msg, last;
  function other(p) { return p === "A" ? "B" : "A"; }
  function newWorld() {
    pos = Math.random() < 0.5 ? "A" : "B";
    dirt = { A: Math.random() < 0.6, B: Math.random() < 0.6 };
    if (!dirt.A && !dirt.B) dirt[other(pos)] = true;
    reset();
  }
  function reset() { model = { A: "?", B: "?" }; steps = 0; wasted = 0; line = -1; msg = ""; last = null; start0 = { pos: pos, A: dirt.A, B: dirt.B }; paint(); }
  var start0 = null;
  function restore() { pos = start0.pos; dirt = { A: start0.A, B: start0.B }; reset(); }
  function decide() {
    var dirty = dirt[pos];
    if (ag === "reflex") return dirty ? { a: "Suck", l: 1, why: "status = Dirty → Suck." } : pos === "A" ? { a: "Right", l: 2, why: "Clean and location = A → Right." } : { a: "Left", l: 3, why: "Clean and location = B → Left." };
    if (ag === "fixed") return dirty ? { a: "Suck", l: 1, why: "status = Dirty → Suck." } : { a: "Right", l: 2, why: "It only knows “Clean”, so its single rule says Right — wherever it is." };
    if (ag === "random") return dirty ? { a: "Suck", l: 1, why: "status = Dirty → Suck." } : { a: Math.random() < 0.5 ? "Left" : "Right", l: 2, rnd: true, why: "It only knows “Clean”, so it flips a coin between Left and Right." };
    model[pos] = dirty ? "Dirty" : "Clean";
    if (dirty) return { a: "Suck", l: 2, why: "status = Dirty → Suck (and the model now records this room as Clean)." };
    if (model[other(pos)] === "Clean") return { a: "Do nothing", l: 3, why: "Its internal model remembers that room " + other(pos) + " is already clean → no need to move." };
    return { a: other(pos) === "B" ? "Right" : "Left", l: 4, why: "The model does not know room " + other(pos) + " is clean yet → go and look." };
  }
  function step(pred) {
    var d = decide(), note = "", allClean = !dirt.A && !dirt.B;
    line = d.l; steps++;
    if (d.a === "Suck") { dirt[pos] = false; if (ag === "model") model[pos] = "Clean"; }
    else if (d.a === "Right") { if (pos === "B") { wasted++; note = "⚠️ Right in room B has no effect: it bumps the wall."; } pos = "B"; }
    else if (d.a === "Left") { if (pos === "A") { wasted++; note = "⚠️ Left in room A has no effect: it bumps the wall."; } pos = "A"; }
    if (allClean && (d.a === "Left" || d.a === "Right") && !note) { wasted++; note = "⚠️ Both rooms are already clean, but the agent keeps moving: without memory it cannot know that."; }
    if (ag === "fixed" && note.indexOf("bumps") >= 0 && dirt.A) note += " Room A stays dirty forever — the deterministic reflex rule is <b>stuck</b> (the slide p. 23 dilemma).";
    var head = "";
    if (pred) {
      var ok = pred === d.a || (d.rnd && (pred === "Left" || pred === "Right"));
      head = ok ? '<div class="ok-msg">✅ ' + (d.rnd ? "Either Left or Right is possible — it chose " + d.a + "." : "Correct: " + d.a + ".") + "</div>"
        : '<div class="bad-msg">❌ You predicted ' + pred + ", but the program returns " + d.a + ".</div>";
    } else head = "<div><b>Action:</b> " + d.a + "</div>";
    msg = head + "<div>" + d.why + (note ? "<br>" + note : "") + (ag === "model" && d.a === "Do nothing" ? "<br>✅ The model-based agent stops wasting moves: it remembers the areas already cleaned." : "") + "</div>";
    paint();
  }
  function rooms() {
    var r = function (x, n) {
      return '<rect x="' + x + '" y="8" width="96" height="60" rx="6" class="f-card"/><rect x="' + x + '" y="8" width="96" height="60" rx="6" class="s-line" stroke-width="1.6"/>' +
        '<text x="' + (x + 8) + '" y="24" font-size="12" font-weight="700" class="t-muted">' + n + "</text>" +
        (dirt[n] ? '<circle cx="' + (x + 66) + '" cy="52" r="6" class="f-warn"/><circle cx="' + (x + 78) + '" cy="45" r="4" class="f-warn"/><circle cx="' + (x + 58) + '" cy="44" r="3" class="f-warn"/>' : "") +
        (pos === n ? '<rect x="' + (x + 14) + '" y="32" width="34" height="24" rx="6" class="f-accent2"/><text x="' + (x + 31) + '" y="48" text-anchor="middle" font-size="12" font-weight="700">V</text>' : "");
    };
    return '<svg viewBox="0 0 220 76" width="220" role="img" aria-label="Two-room vacuum world">' + r(8, "A") + r(116, "B") + "</svg>";
  }
  function paint() {
    var A = AG[ag], percept = A.blind ? "[" + (dirt[pos] ? "Dirty" : "Clean") + "]" : "[" + pos + ", " + (dirt[pos] ? "Dirty" : "Clean") + "]";
    var code = A.code.map(function (c, i) { var t = u.esc(c); return i === line ? "<mark>" + t + "</mark>" : t; }).join("\n");
    var h = '<div class="lab-title">🤖 Simulate: simple reflex vs. model-based reflex vacuum agents</div>' +
      "<div>Pick an agent, then <b>predict</b> the action its program returns for the current percept (or just step). Watch where each agent wastes moves or gets stuck.</div>" +
      '<div class="lab-row">' + Object.keys(AG).map(function (k) { return '<button class="btn small' + (k === ag ? " primary" : "") + '" data-g="' + k + '" style="min-height:34px">' + AG[k].name + "</button>"; }).join(" ") + "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin:.4rem 0">' + rooms() +
      "<div><b>Percept:</b> <code>" + percept + "</code>" + (ag === "model" ? "<br><b>Internal model:</b> A = " + model.A + ", B = " + model.B : "") +
      "<br><b>Steps:</b> " + steps + " · <b>Wasted moves:</b> " + wasted + "</div></div>" +
      '<pre><code>' + code + "</code></pre>" +
      '<div class="lab-row">Predict: ' + ["Suck", "Left", "Right", "Do nothing"].map(function (a) { return '<button class="btn small primary" data-p="' + a + '" style="min-height:34px">' + a + "</button>"; }).join(" ") + "</div>" +
      '<div class="lab-row"><button class="btn small" data-a="step" style="min-height:34px">▶ Step without predicting</button><button class="btn small" data-a="new" style="min-height:34px">New world</button><button class="btn small" data-a="reset" style="min-height:34px">↺ Reset this world</button></div>' +
      '<div class="lab-out">' + (msg || '<span class="muted">What will the agent do with this percept?</span>') + "</div>";
    el.innerHTML = h;
    el.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { ag = b.getAttribute("data-g"); restore(); }; });
    el.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { step(b.getAttribute("data-p")); }; });
    el.querySelector('[data-a="step"]').onclick = function () { step(null); };
    el.querySelector('[data-a="new"]').onclick = newWorld;
    el.querySelector('[data-a="reset"]').onclick = restore;
  }
  newWorld();
};


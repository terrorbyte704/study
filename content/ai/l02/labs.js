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

// Lecture 9 (NLP Part 1) interactive labs.

// ---- helper (local to this lecture's labs bundle): one-at-a-time sorter with per-item explanations ----
function l09Sorter(el, u, cfg) {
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

// ---- 9.1: which of the 5 NLP steps does this job? ----
labs.nlpStepSorter = function (el, u) {
  var L = "Lexical", Sy = "Syntactic", Se = "Semantic", D = "Discourse", P = "Pragmatic";
  l09Sorter(el, u, {
    title: "🗂️ Practice: which NLP step handles this?",
    intro: "Tap the step of the 5-step NLP pipeline that does (or catches) each job. Ask: word pieces → grammar → literal sense → link to other sentences → intended meaning?",
    cats: [L, Sy, Se, D, P],
    items: [
      { t: "Splitting “Alice gave Bob the red book.” into the tokens Alice | gave | Bob | the | red | book | .", a: L, why: "Tokenization (dividing text into paragraphs, sentences and words) is part of Lexical (morphological) analysis — Past 223 Q28." },
      { t: "Dividing a long document into paragraphs and sentences", a: L, why: "Lexical analysis divides the whole text into paragraphs, sentences and words before anything else happens." },
      { t: "Rejecting “sat the mat cat on the” as word salad", a: Sy, why: "The words are real but their order breaks grammar rules → caught by Syntactic analysis (parsing)." },
      { t: "Grammar rules that specify how words are organized into valid sentences", a: Sy, why: "Exactly the Q&amp;A-bank definition of Syntactic analysis (p. 17)." },
      { t: "Finding Subject = Alice, Verb = gave, Object = book", a: Sy, why: "Arranging words to show the structural relationships among them is the parser's job (syntax), not meaning yet." },
      { t: "Rejecting “hot ice-cream” as meaningless, even though its grammar is fine", a: Se, why: "Valid adjective + noun grammar, but the literal meaning contradicts itself → Semantic analysis checks meaningfulness." },
      { t: "Building the literal meaning give(Alice, Bob, book)", a: Se, why: "Computing a literal, context-independent meaning representation is Semantic analysis." },
      { t: "Working out that “he” means Bob and “it” means the book", a: D, why: "Connecting a sentence to the sentences/clauses around it (resolving he / it) is Discourse integration — not Pragmatics." },
      { t: "In “Sara lost her keys. She looked everywhere.”, linking “She” to Sara", a: D, why: "The pronoun is resolved by looking at the previous sentence → Discourse integration." },
      { t: "Understanding that “Can you open the window?” is a polite request, not a question about ability", a: P, why: "Re-interpreting what was literally said into what was meant, using situation and intent → Pragmatic analysis (Past 223 Q25)." },
      { t: "Recognising the sarcasm in “Great, another Monday!”", a: P, why: "Jokes, sarcasm, tone and indirect requests are handled by Pragmatic analysis." }
    ]
  });
};

// ---- 9.3: classify the type of ambiguity (and name its solver) ----
labs.ambiguitySorter = function (el, u) {
  var L = "Lexical", Sy = "Syntactic", Se = "Semantic", P = "Pragmatic", R = "Referential";
  l09Sorter(el, u, {
    title: "🗂️ Practice: what type of ambiguity is this?",
    intro: "Tap the ambiguity type. Run the 5-second test: one word with two senses? two bracket groupings? a pronoun with two candidates? clear words but hidden intent? same structure, different who-does-what?",
    cats: [L, Sy, Se, P, R],
    items: [
      { t: "He went to the bank.", a: L, why: "One word, two dictionary senses (money institution vs. river side); grammar is clear. Solver: <b>Word Sense Disambiguation (WSD)</b> using context words." },
      { t: "I saw a bat in the garage.", a: L, why: "“bat” = flying animal or sports bat — a single word with two senses. Solver: <b>WSD</b>." },
      { t: "Mary bought a new pen.", a: L, why: "“pen” = writing tool or an animal enclosure: one word, two senses → Lexical. Solver: <b>WSD</b>." },
      { t: "I saw the man with a telescope.", a: Sy, why: "Two valid groupings: saw [the man] [with a telescope] (instrument) vs. saw [the man with a telescope] (modifier). Solver: <b>parser + probabilities/context</b>." },
      { t: "Old men and women were waiting.", a: Sy, why: "Bracket it two ways: [old men] and [women] vs. old [men and women]. Two structures → Syntactic (structural). Solver: <b>parser + context</b>." },
      { t: "Visiting relatives can be boring.", a: Se, why: "Same grammatical structure, but the meaning flips between the <i>act</i> of visiting and the <i>relatives who visit</i> (slides pp. 16–20). Solver: <b>Semantic Role Labeling (SRL)</b>." },
      { t: "Can you open the window?", a: P, why: "Words and grammar are clear; the intended meaning (polite request vs. ability question) depends on the situation. Solver: <b>intent classification</b>." },
      { t: "Do you know what time it is?", a: P, why: "Literally a yes/no question, but intended as an indirect request for the time → Pragmatic. Solver: <b>intent classification</b>." },
      { t: "John told Tom that he won the prize.", a: R, why: "Unclear whether “he” = John or Tom → Referential (anaphoric). Solver: <b>coreference resolution</b>." },
      { t: "Sara called Mona because she needed help.", a: R, why: "“she” could point to Sara or Mona → Referential (anaphoric) ambiguity, not Lexical. Solver: <b>coreference resolution</b>." }
    ]
  });
};

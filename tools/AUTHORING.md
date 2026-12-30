# Study Hub — Lecture Authoring Guide

You are writing **one lecture** of a finals study site for a university student. The site engine already exists.
You only write content files. A finished example lives in `content/data-mining/ch11/`. **Read all of it before you
start and match its structure, depth and style.**

## Goal
Teach every slide from **0 to 100 for studying from scratch** (NOT a shallow review!), so the student can learn the material deeply and answer any exam question (MCQ, True/False, fill-in-the-blank, descriptive/essay, calculations) **from these lessons alone**.
- **Complete depth, zero copy-paste bloat:** Never drop a concept, formula, worked example, or edge case — **and** never parrot slide bullets verbatim three times across bullets + tiles + summary boxes. Teach each concept **once** in the clearest, highest-signal format (comparison table, visual diagram, decision rule, worked calculation, or crisp explanation). Keep prose tight (≤ 2–3 lines per paragraph) and cut filler intro sentences.
- **Per-subsection questions are required:** Every lecture MUST include `questions.txt` with questions mapped to every sub-lesson (`sub=<id>`) so each sub-lesson has a Concept Check and the lecture has a full Mastery Exam + Final Exam Simulator pool.
- **Teach in the main text, example first (this replaces the old "add many Explain simply boxes" rule):** every sub-lesson is ONE explanation from top to bottom. Start with a small concrete situation (real numbers, a few lines of code), explain what happened, then name it, then give the slide's formal wording. Explain each technical word in plain words the first time it appears. Say each thing once. The main text must make sense without opening any box and stay short. Every section with a confusing idea also gets a collapsed `<details class="explain">` box ("Explain simply: ..."), usually 3-6 per sub-lesson, that explains it in a DIFFERENT way (everyday example, tiny numbers, slower trace). Students skip the box when they already understand, so never repeat the main text in it and never hide slide facts there. Comparison tables come after both things are understood. End with "🔥 What to write in the exam". Model: `content/parallel/l04/4.5.html`.
- **Links between sub-lessons are automatic** (`xrefs` in `assets/app.js`): write "in 5.4", "(see 6.3)", "lesson 11.1" or "Lecture 10" and it becomes a link. A bare number without such words stays plain text.
- **Never rank or guess:** no tiers, priorities, estimated marks or "likely in the exam" labels on lessons. Only repeat what the instructor, the blueprint or a real past exam says, and name which one.
- **Never reset a student's progress:** don't change sub-lesson ids, `Q:` lines in `questions.txt`/`cards.txt`, option order or question count. When renaming or merging an `<h3>`, keep the old full title in `data-was="Old title p. 29|Older title"` so saved bookmarks still work.
  - **Clean math inside `details.explain`:** NEVER put `\frac`, `\dfrac`, `\sum`, `\sqrt`, or multi-step equations inline inside `<p>` prose! Put every formula or calculation inside `<div class="math-line">$$ ... $$</div>` on its own line; keep inline `$...$` strictly to tiny single variables/numbers (`$N = 8$`, `$0$`, `$1$`).
- **Readable math formatting (NEVER cram multi-term formulas into table cells!):** Put every formula in its own full-width `<div class="formula">$$ ... $$</div>` (or stacked `.tile` cards with `.formula` + `.math-line` steps), never squeezed into a narrow table column where expressions wrap mid-parenthesis. Put worked substitutions on separate stacked lines (`Given` → `Formula` → `Substitute` → `Result`).
- **Visual-first teaching (real slide figures + SVGs):** Include **at least 1–2 purposeful visuals per sub-lesson**, and **never describe a graph/plot/diagram in text alone** — show a real cropped slide image (`tools/slides.ps1` → `img/*.jpg` or `img/*.png`) or a clean dark-mode `<svg>` right beside it.
- **100% strict on-syllabus scope:** Only include topics, formulas, and questions present in THIS term's slides. Explicitly badge `Self-study` / `Read-only` slide items.

## Workflow (Windows-Native — No Python/Node Needed)
1. **Read the slides & past exams first.** Read every page of the lecture's PDF/PPTX in `sources/<sid>/` (for PPTX, extract media with `tools\slides.ps1 pptx`; for PDF diagrams you want to inspect or crop, use `tools\slides.ps1 render` / `crop`). Also check `sources/_exam-info/` and `sources/<sid>/_past-exams/` (if present) to calibrate exam difficulty, format, and whether formulas are given on the exam. Look for handwritten notes, stars, highlights, or repeated past-exam topics.
2. **Plan sub-lessons (HARD CAP: 4–6 sub-lessons per lecture).** Group slides into **4–6 cohesive learning units** per lecture (3–4 for short decks ≤ 30 slides; max 6 even for 70+ slide decks). **Never create a separate sub-lesson for 1–2 slides** — merge closely related topics and use `<h3>` headings inside one well-structured sub-lesson instead. IDs are `<chapter>.<k>`, e.g. `4.1`–`4.6`. Every page goes into `coverage` (`lecture.json`): mapped to a sub-lesson, or `"skip"` with a reason (title, outline/agenda, "thank you", duplicate, references-only).
3. **Write** the files below in `content/<sid>/<lec>/` (see `content/data-mining/ch11/` or `content/ai/l04/` as finished exemplars).
4. **Verify & Build (PowerShell 5.1 — use `;`, not `&&`):**
   - Verify one subject (safe for parallel subagents): `powershell -ExecutionPolicy Bypass -File tools\build.ps1 -VerifyOnly -Subject <sid>`
   - Full build (updates `subjects/<sid>/<lec>.js`, `subjects/manifest.js`, `subjects/version.json`, and cache-busting `?v=` stamps in `index.html` & `subject.html`): `powershell -ExecutionPolicy Bypass -File tools\build.ps1`
   - Fix **every** ERROR and warning and re-run until it prints `OK` with 0 errors.
   - Slide rendering & figure cropping:
     - `powershell -ExecutionPolicy Bypass -File tools\slides.ps1 render -Pdf "sources\<sid>\<file>.pdf" -Pages 1,2 -Out "sources\<sid>\_png\<lec>"`
     - `powershell -ExecutionPolicy Bypass -File tools\slides.ps1 crop -Pdf "sources\<sid>\<file>.pdf" -Pages 5 -Box 0.05,0.2,0.95,0.85 -Save "content\<sid>\<lec>\img\<name>.jpg"`
     - `powershell -ExecutionPolicy Bypass -File tools\slides.ps1 pptx -Pptx "sources\<sid>\<file>.pptx" -Out "sources\<sid>\_png\<lec>-media"`
   - Git binary on this machine (if not in PATH): `C:\Users\Abdulhadi\AppData\Local\GitHubDesktop\app-4.0.1\resources\app\git\cmd\git.exe`
5. Reply with a ≤8-line report: sub-lessons, pages skipped and why, anything unclear (unreadable, ambiguous, or a slide that seems wrong), and the verify result.

## Files (in `content/<sid>/<lec>/`)
| file | content |
|---|---|
| `lecture.json` | `{"title", "summary", "sublessons":[{"id","title","pages":[..],"file"}], "coverage":[{"page":n,"sub":"4.1"} or {"page":n,"sub":"skip","why":"title"}]}`. Multi-source lectures add `"src":"<file name>"` to each coverage entry. `summary` is 2–4 plain sentences (HTML allowed, no LaTeX). |
| `<id>.html` | one HTML fragment per sub-lesson (no `<html>`/`<body>`, no `<h1>`, no `.callout.intuition`; start directly with `<h3>`). |
| `cards.txt` | key-fact flashcards (format below). 3–6 per sub-lesson for A, 2–4 for B, 1–2 for C. |
| `cheatsheet.html` | the lecture's one-page summary: all formulas (with when to use), comparison tables, must-know lists. Dense; no intuition boxes. |
| `content/<sid>/fullreview.html` (course level, optional) | exam plan shown at the top of the Full Review page: blueprint → lectures → marks, must-memorise formulas (no formula sheet), past-final question map, study order. Same HTML rules as other fragments; no labs; images only as inline SVG. Built to `subjects/<sid>/_fullreview.js` (manifest subject gets `fr`). |
| `review.html` | optional chapter review shown on the ⚡ Chapter Review page: how the chapter is examined (with past-final ids), one-line must-knows, formulas/code to memorise, comparisons, True/False traps, answer templates for likely essays, a 60-second checklist. Uses only facts already in the lecture. `<h3>` sections only (each gets a 🔖 bookmark button). Model: `content/ai/l04/review.html`. |
| `labs.js` | optional interactive practice for formulas (see Labs). |
| `img/` | only real figures you cropped via `tools\slides.ps1` (JPEG/PNG/WebP, ≤900px wide), referenced as `src="img/name.jpg"`. |

## Exam format decides depth, never inclusion
**Other subjects:** your prompt gives that subject's exam format and blueprint.
Data Mining blueprint (35 marks): CLO1 describe concepts (9), CLO2 classify data/applicability (12),
CLO3 evaluate use and management of approaches (7), CLO4 apply analysis concepts to datasets (7). **Formulas are
given in the exam and a calculator is allowed, so applying formulas to data matters more than memorising them.** There are no past
exams yet.
- **A**: algorithms, formulas and calculations, comparisons and pros/cons, anything with a worked example, core definitions.
  - Full depth: clear tables/visuals, collapsed `<details class="explain">` step-by-step unpackers on every non-obvious formula or worked step, a 🔥 exam-focus box saying how it is likely asked, and ⚠️ common mistakes.
  - Every formula gets all four parts:
    - (a) the `$$` formula plus a symbol table
    - (b) boundary/extreme cases: what happens at 0, at the maximum, with equal values, with outliers…
    - (c) a worked example with every arithmetic step
    - (d) a lab if numbers can be practised
- **B**: core content. Explain every bullet, with a worked example for each formula. Add a symbol table for 3+ symbols and collapsed `<details class="explain">` accordions for any abstract concept (never `.callout.intuition`).
- **C**: background, history or lists to know briefly. Use a compact table or tiles, one line each on why it matters.
- Slide worked examples: reconstruct them **exactly** with every intermediate number. **Unsolved slide exercises: solve them fully.**
  Double-check all arithmetic carefully.

## HTML components (styled by the engine; use these, don't invent styling)
```html
<div class="callout exam"><div class="callout-title">🔥 Exam focus</div><p>…</p></div>
<div class="callout warn"><div class="callout-title">⚠️ Common mistakes</div><ul><li>…</li></ul></div>
<div class="callout key"><div class="callout-title">🔑 Definition</div><p>…</p></div>
<div class="callout note"><div class="callout-title">📝 Note</div><p>…</p></div>
<details class="explain"><summary>Explain: why this step works</summary><div><p>…</p></div></details>  <!-- collapsed deeper help -->
<div class="math-line">$$ \text{step} = \dots $$</div>                                              <!-- readable stacked math line -->
<div class="grid"><div class="tile"><h4>Title</h4><p>…</p></div> …</div>        <!-- cards; .grid.two for wider -->
<table class="compare"><thead><tr><th></th><th>X</th><th>Y</th></tr></thead><tbody>…</tbody></table>
<table class="data">…</table>                                              <!-- numeric datasets, centered -->
<div class="formula">$$ … $$</div>
<table class="symbols"><thead><tr><th>Symbol</th><th>Type</th><th>Meaning</th></tr></thead><tbody><tr><td>$Q_1$</td><td>scalar</td><td>…</td></tr></tbody></table>
<div class="worked"><div class="worked-title">🧮 Worked example: …</div>
  <ol class="steps"><li><b>Given:</b> …</li><li><b>Formula:</b> …</li><li><b>Substitute:</b> …</li><li><b>Compute:</b> …</li></ol>
  <div class="verdict">Answer: …</div></div>
<details class="reveal"><summary>Show solution</summary><div>…</div></details>
<dl class="defs"><dt>Term</dt><dd>…</dd></dl>
<figure class="fig"><svg viewBox="0 0 400 200" width="400">…</svg><figcaption>…</figcaption></figure>
<pre><code class="language-sql">SELECT …</code></pre>
<span class="tag">…</span> <span class="src">p. 12</span> <kbd>…</kbd> <code>…</code>
<div class="lab" data-lab="name"></div>                                    <!-- mounts labs.name -->
```
- **Figures (≥ 1 per sub-lesson):** Draw crisp, information-rich inline SVGs using the theme classes `s-accent f-accent s-accent2 f-accent2 s-hot f-hot s-warn f-warn s-muted f-muted f-card s-line` and `<text>` (inherits theme colors, works in dark/light). Prefer real conceptual diagrams (trees, plots, pipelines, tables-to-cubes, step-by-step algorithm snapshots, memory/distance visuals) over generic 3-box text flowcharts. Give the `svg` a `viewBox` and a `width` (≤ 720). Only crop a real image (`img/name.webp` or `.png`, ≤900px) when the figure is too complex to redraw (photos, dense plots). **Never** screenshot text, bullet, code or table slides.
- **Math:** KaTeX. Inline `$…$`, display `$$…$$` (inside `.formula`). **Never write a currency dollar sign**: auto-render would treat it as math. Write `USD 7,500` (or `7,500 dollars`), even inside math (`\text{USD}`).
  Don't put math inside `<code>`.
- **Escaping:** text `<` must be `&lt;` (e.g. `x &lt; 3`, `&lt;stdio.h&gt;`); `&` in text should be `&amp;`. Only the tags above are allowed
  (verify flags anything else). No `<script>`, no `onclick=`, no `<h1>`. Use `<h3>`/`<h4>` for headings inside a sub-lesson.
- **Links:** only URLs that appear in the source (verify checks this). Never invent one.
- Keep sentences short and concrete. Prefer tables and tiles over walls of text. Use the slide's own examples first,
  then add one fresh example where it helps understanding.

## cards.txt
```
@11.2
Q: What is the key difference between noise and an outlier?
A: Noise is small random variation with no meaning; an outlier differs <b>significantly</b> and may signal something worth investigating.

@11.6
Q: Formula for the IQR fences?
A: Lower $= Q_1 - 1.5\times IQR$, upper $= Q_3 + 1.5\times IQR$, where $IQR = Q_3 - Q_1$.
```
`@id` sets the sub-lesson for the following cards. Answers may span lines until a blank line. HTML and `$math$` are allowed.
One fact per card. Ask what an exam would ask (definitions, differences, which method when, formula, direction of an effect).

## labs.js (interactive practice, for formula sub-lessons)
```js
labs.iqr = function (el, u) {   // el = the <div class="lab">, u = {tex(el), rand(a,b,step), round(x,d), shuffle(arr), esc(s)}
  el.innerHTML = `<div class="lab-title">🧮 Practice: …</div> … <button class="btn small">New numbers</button> <div class="lab-out"></div>`;
  // build inputs; on "Check", compare with tolerance, show step-by-step solution (Given → Formula → Substitute → Answer), then u.tex(el)
};
```
Plain browser JS (ES2017+), no libraries, self-contained, no global variables except `labs.<name>`. Use classes `lab-title lab-row lab-out
ok-msg bad-msg btn small primary`. In JS strings, LaTeX backslashes must be doubled (`"\\frac{a}{b}"`) or use `String.raw`.
Each lab must work: "New numbers" generates a fresh problem, the student types an answer, "Check" says correct/incorrect,
and "Show steps" reveals the full working.

---

# Question bank (`questions.txt`)

Questions live in `content/<sid>/<lec>/questions.txt`. Every question belongs to ONE sub-lesson (`sub=`). The engine shows
them as the sub-lesson's **Concept check**, in the **Practice bank** (= the lecture's mastery exam when filtered), and in the
**Exam simulator** (weighted by the blueprint). There are five formats, mirroring the real exam:

```
=== mcq | sub=6.17 | src=past:2023-220ai Q21 | marks=0.75
Q: A COVID-19 patient tests <b>negative</b>. What is this outcome called?
- True negative || A true negative needs the patient to really be healthy.
* False negative || The patient is positive but the test says negative.
- False positive || That is a healthy person testing positive.
- True positive || The test would have to say positive.
E: "False/True" = was the test right; "positive/negative" = what the test said.

=== tf | sub=3.11 | src=past:2023-220ai Q30
Q: Drill-across executes queries involving more than one fact table.
ANS: true
E: …                                   (for false statements add  FIX: <the corrected statement>)

=== blank | sub=2.5 | src=twin:2024-221 Q1.8
Q: The ______ displays the five-number summary.
ANS: box plot | boxplot | box-plot      (first = official term, rest = accepted spellings)
E: …

=== calc | sub=11.8 | src=past:2024-221 Q9 | marks=3
Q: <p>Five-number summary …</p><table class="data">…</table>
ANS: IQR = 5.1
ANS: Lower boundary = 2.85 ; tol=0.01   (one ANS per numeric answer; optional tolerance; percentages as numbers, e.g. 30)
S: <ol class="steps"><li><b>Formula:</b> …</li><li><b>Substitute:</b> …</li><li><b>Compute:</b> …</li></ol>
   (S: continues over following lines until the next key; full worked solution)
E: …

=== essay | sub=8.6 | src=past:2024-221 Q8 | marks=2
Q: Explain why k-means is sensitive to outliers and how k-medoids helps.
R: k-means minimises squared distances to a mean (centroid)
R: one outlier drags the mean / squared error is dominated by it
R: k-medoids uses an actual data point (medoid) as centre and absolute-error cost
R: so outliers have far less influence → more robust
M: <p>Model answer as a student should write it…</p>   (multi-line; for drawing questions: the drawing as SVG/table + what examiners look for)
E: …
```
**Header:** `=== <type> | sub=<id> | src=<source> | marks=<n>` (marks optional). Sources:
- `past:<exam> Q<n>`: a real past-final question, kept as close to verbatim as possible (fix typos only). Recollected questions
  with missing options/numbers: reconstruct faithfully and say so in E:.
- `twin:<exam> Q<n>`: a NEW question modelled on that past question (same concept/skill, new numbers or scenario, same difficulty).
- **Out-of-syllabus past questions:** **DO NOT include** past-exam questions on material that is NOT in this term's slides — strictly exclude them so students never waste time studying dropped topics.
- `gen`: a new practice question written from the lesson.

**Rules**
- Questions may only test what the lesson teaches (100% on-syllabus against this term's slides).
- Every MCQ: 4 options, exactly one `*`, and EVERY option has `|| why` (why right / why wrong, specific). Options are parallel
  and similar in length; no "all of the above" unless the past exam used it; never put explanations in option text.
  Across the file, spread correct letters evenly over A–D (~25% each) and make the correct option the longest ≤25% of the time.
- True/False: about half false; every false one has FIX:. Blanks: the key term only; list accepted spellings.
- Calculations: verify every number carefully; the S: solution shows Given → Formula → Substitute → Compute → Answer.
- **Exam-provided formulas (`F:`):** ONLY when a course's final exam gives students a formula sheet (e.g. CIS 517 Data Mining), add an `F:` line right after `Q:` on every `calc` (and formula-based) question containing the **EXACT formula as written in the slides** (`$$ ... $$`) — **NEVER invent, rewrite, or change the slide formula**. If the exam does **NOT** provide formulas (e.g. ARTI 401 AI), **omit `F:`** so students practice recalling them.
- **`ANS:` math formatting:** Always write mathematical notation in `ANS:` labels using proper KaTeX (`Manhattan ($L_1$)`, `Supremum ($L_\infty$)`, `$Q_1$`, `$\|d_1\|$`, `$F_1$ (%)`) — NEVER raw ASCII like `L_inf`, `L1`, `||d1||`, or `C1 x`.
- Descriptive: 3–6 R: marking points, as an examiner would tick them; M: is a complete, exam-length model answer.
- Tables/data go in the stem as HTML tables (`<table class="data">`). Figures: inline SVG, or an image in img/.
- Same HTML/KaTeX/escaping rules as lessons (`&lt;`, no currency `$`).
- Run verify: it checks structure, MCQ letter balance and longest-option rate, and renders all math.

### Fill in the code (`code` questions and in-lesson drills)
Question block — one `C:` line per line of code (indentation after `C: ` is kept, code is raw text, not HTML); every `[[answer|alt|alt]]` becomes a typing box (whitespace and a trailing `;` are ignored when checking; Java/Swift case matters):
```
=== code | sub=5.3 | src=past:2019 Q? | marks=2
Q: Complete the explicit intent that sends "welcome back" to <code>Child</code>.
C: Intent i = new Intent(MainActivity.this, [[Child.class]]);
C: i.[[putExtra]]("msg", "welcome back");
C: [[startActivity]](i);
E: Explicit intent = context + target class; extras carry the data.
```
In-lesson quick practice (no scoring) — HTML-escape the code (`&lt;`), blanks the same way:
`<pre class="codefill" data-title="Quick practice: start the second activity">Intent i = new Intent(this, [[Second.class]]);
[[startActivity]](i);</pre>`
Keep each to ≤ 8 blanks and blank the parts past finals actually blank out (method names, class names, key arguments).

## Hard rules added after student feedback
- **Never describe a slide picture in words instead of showing it.** If a lesson relies on what a screenshot/photo/map/chart/diagram looks like, put the cropped slide image (`img/…jpg`, ≤900 px) or a faithful SVG redraw on the page. No "the slide shows…", no meta remarks about garbled/typo'd slides — just give the correct content.
- **Tables must fit their column.** `table.compare` first cells wrap (no `nowrap`); long signatures in `<code>` wrap at spaces. After adding a table, check at 1300 px and 390 px that no column is pushed off-screen.
- **Every code blank must have exactly one deducible answer.** If the line's purpose isn't forced by the visible code/stem, add a short intent comment at the end of the line (`// prints how many items are in the array`) — never the answer word itself. Never blank an author-invented name the student can't see elsewhere.
- **Only slide content.** Don't add topics that are not in this term's slides, even if older finals asked them.

# Study Hub · Finals

Static study site (GitHub Pages). Open `index.html` and pick a subject.

- `index.html`: home (subjects sorted by exam date) · `subject.html?s=<id>`: one subject
- `assets/`: engine (core.js, app.js, home.js, styles.css)
- `content/<subject>/<lecture>/`: lesson sources (HTML fragments, cards.txt, cheatsheet.html, labs.js, lecture.json)
- `subjects/`: **built** files (`python3 tools/build.py` regenerates them from `content/`)
- `tools/`: build, verify, page extraction, and AUTHORING.md (the content spec)
- `sources/`: course lecture slides, blueprints, and past exams (downloadable from GitHub)

Progress is stored in your browser (localStorage). Use Export/Import on the home page to move it between devices.

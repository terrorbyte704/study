"""Build lecture data files + manifest from content/.
usage: python3 tools/build.py            (run from the repo root or anywhere)

content/subjects.json                 subject + lecture list (order, exam info)
content/<sid>/<lec>/lecture.json      metadata, sub-lesson list, page coverage
content/<sid>/<lec>/<sub>.html        one HTML fragment per sub-lesson
content/<sid>/<lec>/cards.txt         key-fact flashcards  (@sub / Q: / A: blocks)
content/<sid>/<lec>/cheatsheet.html   cheat-sheet fragment (optional)
content/<sid>/<lec>/review.html       rapid-review fragment (optional)
content/<sid>/fullreview.html        course-level exam plan shown at the top of Full Review (optional)
                                     -> subjects/<sid>/_fullreview.js, manifest subject gets "fr": <version>
content/<sid>/<lec>/labs.js           interactive labs: labs.name = function(el, u){...} (optional)
content/<sid>/<lec>/img/*             figures, referenced as src="img/<file>"
-> subjects/<sid>/<lec>.js  and  subjects/manifest.js
"""
import json, os, re, hashlib, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = os.path.join(ROOT, "content")


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def parse_cards(path):
    cards, cur, sub, field = [], None, None, None
    def flush():
        nonlocal cur
        if cur and cur.get("q") and cur.get("a"):
            cur["q"], cur["a"] = cur["q"].strip(), cur["a"].strip()
            cur["id"] = hashlib.sha1(cur["q"].encode()).hexdigest()[:8]
            cards.append(cur)
        cur = None
    for raw in read(path).splitlines():
        line = raw.rstrip()
        if line.startswith("@"):
            flush(); sub = line[1:].strip(); field = None
        elif line.startswith("Q:"):
            flush(); cur = {"sub": sub, "q": line[2:].strip(), "a": ""}; field = "q"
        elif line.startswith("A:") and cur is not None:
            cur["a"] = line[2:].strip(); field = "a"
        elif line.strip() == "":
            if field == "a": flush(); field = None
        elif cur is not None and field:
            cur[field] += "\n" + line
    flush()
    return cards


def atomic_write(path, text):
    tmp = path + f".tmp{os.getpid()}"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(tmp, path)


QTYPES = ("mcq", "tf", "blank", "code", "essay", "calc")


def parse_questions(path):
    """questions.txt -> list of dicts. Block format (see tools/AUTHORING.md):
    === mcq | sub=6.5 | src=past:2024-221 Q1.1 | marks=1
    Q: stem (HTML, may continue on following lines)
    - wrong option || why it is wrong
    * correct option || why it is right
    ANS: value            (tf: true/false · blank: term | alt | alt · calc: Label = 2.85 ; tol=0.01)
    FIX: corrected statement (tf false)   R: rubric point (essay)   M: model answer (essay, multi-line)
    S: worked solution (calc/any, multi-line)   E: core takeaway (all)
    C: one line of code (type "code"; repeat C: per line; [[answer|alt]] marks a blank)"""
    qs, cur, field = [], None, None
    def flush():
        if cur is not None:
            for k in ("q", "formula", "model", "steps", "e", "fix"):
                if isinstance(cur.get(k), str): cur[k] = cur[k].strip()
            cur["id"] = hashlib.sha1((cur["type"] + cur.get("q", "")).encode()).hexdigest()[:10]
            qs.append(cur)
    for raw in read(path).splitlines():
        line = raw.rstrip()
        if line.startswith("==="):
            flush()
            parts = [x.strip() for x in line[3:].split("|")]
            cur = {"type": parts[0].lower(), "options": [], "rubric": [], "parts": [], "q": ""}
            for kv in parts[1:]:
                if "=" in kv:
                    k, v = kv.split("=", 1); cur[k.strip()] = v.strip()
            field = None
            continue
        if cur is None or (not line.strip() and field not in ("q", "formula", "model", "steps", "e")):
            continue
        cm = re.match(r"^C:(?: (.*)|$)", raw)
        if cm and cur is not None:
            cur["code"] = (cur["code"] + "\n" if "code" in cur else "") + (cm.group(1) or "").rstrip()
            field = None
            continue
        m = re.match(r"^(Q|F|ANS|FIX|R|M|S|E):\s?(.*)$", line)
        if m:
            k, v = m.group(1), m.group(2)
            if k == "Q": cur["q"] = v; field = "q"
            elif k == "F": cur["formula"] = v; field = "formula"
            elif k == "E": cur["e"] = v; field = "e"
            elif k == "FIX": cur["fix"] = v; field = "fix"
            elif k == "M": cur["model"] = v; field = "model"
            elif k == "S": cur["steps"] = v; field = "steps"
            elif k == "R": cur["rubric"].append(v); field = None
            elif k == "ANS":
                field = None
                if cur["type"] == "calc":
                    val, tol = v, None
                    if ";" in v:
                        val, t = v.split(";", 1); t = t.strip()
                        tol = float(t.split("=", 1)[1]) if t.startswith("tol") else None
                    label, num = val.rsplit("=", 1) if "=" in val else ("Answer", val)
                    cur["parts"].append({"label": label.strip(), "value": float(num.strip().rstrip("%")), "tol": tol})
                elif cur["type"] == "tf":
                    cur["ans"] = v.strip().lower().startswith("t")
                else:
                    cur["ans"] = [a.strip() for a in v.split("|") if a.strip()]
            continue
        om = re.match(r"^([-*])\s+(.*)$", line)
        if om and cur["type"] == "mcq" and field != "model" and field != "steps":
            t, _, why = om.group(2).partition("||")
            cur["options"].append({"t": t.strip(), "why": why.strip(), "ok": om.group(1) == "*"})
            field = None
            continue
        if field:
            cur[field] = (cur.get(field) or "") + "\n" + line
    flush()
    return qs


def build_lecture(sid, lec):
    d = os.path.join(C, sid, lec["id"])
    L = json.loads(read(os.path.join(d, "lecture.json")))
    img_base = f"content/{sid}/{lec['id']}/img/"
    subs = []
    for s in L["sublessons"]:
        html = read(os.path.join(d, s.get("file", s["id"] + ".html")))
        html = re.sub(r'(src|href)="img/', lambda m: f'{m.group(1)}="{img_base}', html)
        subs.append({"id": s["id"], "title": s["title"], "tier": s["tier"], "pages": s.get("pages", []), "html": html.strip()})
    cards = parse_cards(os.path.join(d, "cards.txt")) if os.path.exists(os.path.join(d, "cards.txt")) else []
    cheat = read(os.path.join(d, "cheatsheet.html")).strip() if os.path.exists(os.path.join(d, "cheatsheet.html")) else ""
    cheat = re.sub(r'src="img/', f'src="{img_base}', cheat)
    review = read(os.path.join(d, "review.html")).strip() if os.path.exists(os.path.join(d, "review.html")) else ""
    review = re.sub(r'src="img/', f'src="{img_base}', review)
    qp = os.path.join(d, "questions.txt")
    questions = parse_questions(qp) if os.path.exists(qp) else []
    for q in questions:
        for k in ("q", "formula", "model", "steps", "e", "fix"):
            if q.get(k): q[k] = re.sub(r'src="img/', f'src="{img_base}', q[k])
    for c in cards:
        for k in ("q", "a"):
            if c.get(k): c[k] = re.sub(r'src="img/', f'src="{img_base}', c[k])
    data = {"id": lec["id"], "n": lec["n"], "title": L.get("title", lec["title"]), "sources": lec["sources"],
            "inExam": lec.get("inExam", True), "summary": L.get("summary", ""), "sublessons": subs, "cards": cards, "cheatsheet": cheat, "review": review, "questions": questions}
    key = json.dumps(f"{sid}/{lec['id']}")
    js = f"(window.SH_DATA=window.SH_DATA||{{}})[{key}]={json.dumps(data, ensure_ascii=False)};\n"
    lp = os.path.join(d, "labs.js")
    if os.path.exists(lp):
        js += f"window.SH_DATA[{key}].labs=(function(){{var labs={{}};\n{read(lp)}\nreturn labs;}})();\n"
    out = os.path.join(ROOT, "subjects", sid)
    os.makedirs(out, exist_ok=True)
    atomic_write(os.path.join(out, lec["id"] + ".js"), js)
    return {"built": True, "v": hashlib.sha1(js.encode()).hexdigest()[:8], "title": data["title"],
            "subs": [{"id": s["id"], "title": s["title"], "tier": s["tier"]} for s in subs],
            "cards": [c["id"] for c in cards], "qs": len(questions), "rv": bool(review)}


def main():
    cfg = json.loads(read(os.path.join(C, "subjects.json")))
    man = {"built": __import__("datetime").datetime.now().isoformat(timespec="minutes"), "subjects": []}
    for s in cfg["subjects"]:
        ms = {k: v for k, v in s.items() if k != "lectures"}
        ms["lectures"] = []
        for lec in s["lectures"]:
            m = {k: lec[k] for k in ("id", "n", "title", "inExam") if k in lec}
            built = False
            if os.path.exists(os.path.join(C, s["id"], lec["id"], "lecture.json")):
                try:
                    m.update(build_lecture(s["id"], lec)); built = True
                    print(f"  built {s['id']}/{lec['id']}: {len(m['subs'])} sub-lessons, {len(m['cards'])} cards")
                except Exception as e:  # another lecture may be half-written; skip it, keep going
                    print(f"  SKIPPED {s['id']}/{lec['id']}: {type(e).__name__}: {e}")
            if not built:
                m.update({"built": False, "subs": [], "cards": [], "qs": 0})
            ms["lectures"].append(m)
        frp = os.path.join(C, s["id"], "fullreview.html")
        if os.path.exists(frp):
            fr = read(frp).strip()
            js = f'(window.SH_DATA=window.SH_DATA||{{}})["{s["id"]}/_fullreview"]=' + json.dumps(fr, ensure_ascii=False) + ";\n"
            os.makedirs(os.path.join(ROOT, "subjects", s["id"]), exist_ok=True)
            atomic_write(os.path.join(ROOT, "subjects", s["id"], "_fullreview.js"), js)
            ms["fr"] = hashlib.sha1(js.encode()).hexdigest()[:8]
            print(f"  built {s['id']}/_fullreview")
        man["subjects"].append(ms)
    asset_sig = "".join(hashlib.sha1(read(os.path.join(ROOT, p)).encode()).hexdigest()[:8]
                        for p in ("assets/styles.css", "assets/core.js", "assets/app.js", "assets/quiz.js", "assets/home.js")
                        if os.path.exists(os.path.join(ROOT, p)))
    build_v = hashlib.sha1((json.dumps(man, ensure_ascii=False) + asset_sig).encode()).hexdigest()[:8]
    man["v"] = build_v
    atomic_write(os.path.join(ROOT, "subjects", "manifest.js"), "window.SH_MANIFEST=" + json.dumps(man, ensure_ascii=False, indent=1) + ";\n")
    atomic_write(os.path.join(ROOT, "subjects", "version.json"), json.dumps({"v": build_v, "built": man["built"]}) + "\n")
    for hf in ("index.html", "subject.html"):
        hp = os.path.join(ROOT, hf)
        if os.path.exists(hp):
            h = re.sub(r'((?:href|src)="(?:assets|subjects)/[^"?]+)(?:\?v=[^"]*)?"', rf'\1?v={build_v}"', read(hp))
            atomic_write(hp, h)
    print(f"manifest & version.json written (v={build_v})")


if __name__ == "__main__":
    main()

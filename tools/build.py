"""Build lecture data files + manifest from content/.
usage: python3 tools/build.py            (run from the repo root or anywhere)

content/subjects.json                 subject + lecture list (order, exam info)
content/<sid>/<lec>/lecture.json      metadata, sub-lesson list, page coverage
content/<sid>/<lec>/<sub>.html        one HTML fragment per sub-lesson
content/<sid>/<lec>/cards.txt         key-fact flashcards  (@sub / Q: / A: blocks)
content/<sid>/<lec>/cheatsheet.html   cheat-sheet fragment (optional)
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
    data = {"id": lec["id"], "n": lec["n"], "title": L.get("title", lec["title"]), "sources": lec["sources"],
            "inExam": lec.get("inExam", True), "summary": L.get("summary", ""), "sublessons": subs, "cards": cards, "cheatsheet": cheat}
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
            "cards": [c["id"] for c in cards]}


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
                m.update({"built": False, "subs": [], "cards": []})
            ms["lectures"].append(m)
        man["subjects"].append(ms)
    atomic_write(os.path.join(ROOT, "subjects", "manifest.js"), "window.SH_MANIFEST=" + json.dumps(man, ensure_ascii=False, indent=1) + ";\n")
    print("manifest written")


if __name__ == "__main__":
    main()

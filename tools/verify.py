"""Verify content before building/publishing.
usage: python3 tools/verify.py --sources <dir with <sid>/ source files> [sid[/lec] ...]
needs: pymupdf, python-pptx, node + katex (npm i katex; NODE_PATH pointing at its node_modules)
Checks: lecture.json schema · page coverage of every source page · HTML tag whitelist & balance (catches unescaped <stdio.h>, x<y)
        · KaTeX renders every $..$ / $$..$$ · images exist · links match URLs found in the source PDFs · labs referenced exist · cards valid.
Exit code 1 if any ERROR."""
import json, os, re, sys, subprocess, argparse
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = os.path.join(ROOT, "content")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import parse_cards, read  # noqa

VOID = {"br", "hr", "img", "input", "wbr", "col", "source", "area", "meta", "link"}
HTML_TAGS = set("""a abbr b blockquote br caption code col colgroup dd del details dfn div dl dt em figcaption figure h2 h3 h4 h5 h6 hr i img
input ins kbd label li mark ol option p pre q s samp section select small span strong sub summary sup table tbody td tfoot th thead tr u ul var
button textarea aside article header footer nav main""".split())
SVG_TAGS = set("""svg g path circle rect line polyline polygon text tspan defs marker ellipse title desc use lineargradient radialgradient stop
clippath pattern""".split())
ALLOWED = HTML_TAGS | SVG_TAGS
SVG_SELF_CLOSE_OK = SVG_TAGS


class Checker(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.errors, self.imgs, self.links, self.labs = [], [], [], [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag not in ALLOWED:
            self.errors.append(f"unknown tag <{tag}> (unescaped '<' in text? write &lt;)")
            return
        if tag == "img": self.imgs.append(a.get("src", ""))
        if tag == "a" and a.get("href", "").startswith("http"): self.links.append(a["href"])
        if "data-lab" in a: self.labs.append(a["data-lab"])
        for k in a:
            if k.startswith("on"): self.errors.append(f"inline handler {k}= not allowed (use labs.js)")
        if tag not in VOID: self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        if tag in SVG_SELF_CLOSE_OK or tag in VOID:
            a = dict(attrs)
            if tag == "img": self.imgs.append(a.get("src", ""))
            return
        if tag not in ALLOWED: self.errors.append(f"unknown tag <{tag}/>"); return
        self.errors.append(f"<{tag}/> self-closing is not valid HTML for this tag")

    def handle_endtag(self, tag):
        if tag in VOID: return
        if tag not in ALLOWED: self.errors.append(f"unknown closing tag </{tag}>"); return
        if self.stack and self.stack[-1] == tag: self.stack.pop(); return
        if tag in self.stack:
            while self.stack and self.stack[-1] != tag:
                self.errors.append(f"<{self.stack.pop()}> not closed before </{tag}>")
            self.stack.pop()
        else:
            self.errors.append(f"stray </{tag}>")

    def finish(self):
        self.close()
        for t in self.stack: self.errors.append(f"<{t}> never closed")
        return self


def math_segments(html):
    """Return (list of (tex, display), problems). Mirrors KaTeX auto-render: $$..$$ first, then $..$; ignores <pre>/<code>."""
    probs = []
    txt = re.sub(r"<(pre|code|script|style)\b.*?</\1>", " ", html, flags=re.S | re.I)
    if "\\$" in txt:
        probs.append("contains \\$ — currency dollar signs break math rendering; write USD instead")
        txt = txt.replace("\\$", "")
    segs = []
    for m in re.finditer(r"\$\$(.+?)\$\$", txt, flags=re.S):
        segs.append((m.group(1), True))
    rest = re.sub(r"\$\$(.+?)\$\$", " ", txt, flags=re.S)
    if rest.count("$") % 2:
        probs.append("odd number of $ signs (unclosed inline math, or a currency $ — write USD instead)")
    for m in re.finditer(r"\$(.+?)\$", rest, flags=re.S):
        segs.append((m.group(1), False))
    import html as H
    return [(H.unescape(t), d) for t, d in segs], probs


def source_pages(path):
    if path.lower().endswith(".pptx"):
        from pptx import Presentation
        return len(Presentation(path).slides)
    import fitz
    return len(fitz.open(path))


def source_urls(path):
    urls = set()
    if path.lower().endswith(".pdf"):
        import fitz
        for p in fitz.open(path):
            urls |= set(re.findall(r"https?://[^\s)>\]\"']+", p.get_text()))
            for l in p.get_links():
                if l.get("uri"): urls.add(l["uri"])
    else:
        from pptx import Presentation
        for s in Presentation(path).slides:
            for sh in s.shapes:
                if sh.has_text_frame:
                    urls |= set(re.findall(r"https?://[^\s)>\]\"']+", sh.text_frame.text))
                    for para in sh.text_frame.paragraphs:
                        for r in para.runs:
                            if r.hyperlink and r.hyperlink.address: urls.add(r.hyperlink.address)
    return urls


def verify_lecture(sid, lec, src_dir, katex_jobs):
    E, W = [], []
    d = os.path.join(C, sid, lec["id"])
    try:
        L = json.loads(read(os.path.join(d, "lecture.json")))
    except Exception as e:
        return [f"lecture.json: {e}"], W
    subs = L.get("sublessons", [])
    ids = [s.get("id") for s in subs]
    if not subs: E.append("no sublessons")
    if len(ids) != len(set(ids)): E.append("duplicate sublesson ids")
    for s in subs:
        for k in ("id", "title", "tier"):
            if not s.get(k): E.append(f"sublesson missing {k}: {s}")
        if s.get("tier") not in ("A", "B", "C"): E.append(f"{s.get('id')}: tier must be A/B/C")
        f = os.path.join(d, s.get("file", f"{s.get('id')}.html"))
        if not os.path.exists(f): E.append(f"{s.get('id')}: missing file {os.path.basename(f)}")
    # coverage
    cov = L.get("coverage", [])
    srcs = lec["sources"]
    urls = set()
    for src in srcs:
        p = os.path.join(src_dir, sid, src)
        if not os.path.exists(p):
            W.append(f"source not found for coverage/URL check: {p}"); continue
        n = source_pages(p); urls |= source_urls(p)
        got = {c["page"] for c in cov if c.get("src", srcs[0]) == src}
        missing = sorted(set(range(1, n + 1)) - got)
        if missing: E.append(f"coverage: {src} pages not mapped: {missing}")
        extra = sorted(x for x in got if x < 1 or x > n)
        if extra: E.append(f"coverage: {src} has pages out of range: {extra}")
    for c in cov:
        if c.get("sub") != "skip" and c.get("sub") not in ids: E.append(f"coverage page {c.get('page')}: unknown sub {c.get('sub')}")
        if c.get("sub") == "skip" and not c.get("why"): E.append(f"coverage page {c.get('page')}: skip needs a 'why'")
    for s in subs:
        if not any(c.get("sub") == s["id"] for c in cov): W.append(f"{s['id']}: no source page maps to it")
    # labs
    labs_js = read(os.path.join(d, "labs.js")) if os.path.exists(os.path.join(d, "labs.js")) else ""
    lab_names = set(re.findall(r"labs\.(\w+)\s*=", labs_js)) | set(re.findall(r"labs\[\s*['\"]([\w-]+)['\"]\s*\]\s*=", labs_js))
    # fragments
    frags = [(s["id"], read(os.path.join(d, s.get("file", s["id"] + ".html")))) for s in subs if os.path.exists(os.path.join(d, s.get("file", s["id"] + ".html")))]
    if os.path.exists(os.path.join(d, "cheatsheet.html")): frags.append(("cheatsheet", read(os.path.join(d, "cheatsheet.html"))))
    else: W.append("no cheatsheet.html")
    cards = parse_cards(os.path.join(d, "cards.txt")) if os.path.exists(os.path.join(d, "cards.txt")) else []
    if not cards: W.append("no flashcards (cards.txt)")
    for i, c in enumerate(cards):
        if c["sub"] not in ids: E.append(f"card {i + 1} '{c['q'][:40]}': @sub '{c['sub']}' is not a sublesson id")
        frags.append((f"card{i + 1}", c["q"] + "\n" + c["a"]))
    for name, h in frags:
        ch = Checker(); ch.feed(h); ch.finish()
        E += [f"{name}: {e}" for e in ch.errors]
        for src in ch.imgs:
            if src.startswith("http"): E.append(f"{name}: external image {src}")
            elif src.startswith("img/") and not os.path.exists(os.path.join(d, src)): E.append(f"{name}: image not found {src}")
            elif not src.startswith("img/") and not src.startswith("data:"): E.append(f"{name}: image src must start with img/ : {src}")
        for u in ch.links:
            if u not in urls: E.append(f"{name}: link not found in source PDFs (never invent URLs): {u}")
        for lab in ch.labs:
            if lab not in lab_names: E.append(f"{name}: data-lab '{lab}' not defined in labs.js")
        segs, probs = math_segments(h)
        E += [f"{name}: {p}" for p in probs]
        for tex, disp in segs:
            katex_jobs.append({"where": f"{sid}/{lec['id']}/{name}", "tex": tex, "display": disp})
        if "${" in h: W.append(f"{name}: contains '${{' — check it is intended")
    # labs syntax
    if labs_js:
        r = subprocess.run(["node", "-e", "var labs={};\n" + labs_js], capture_output=True, text=True)
        if r.returncode: E.append("labs.js: " + (r.stderr.strip().splitlines() or ["error"])[-1])
    return E, W


KATEX_JS = r"""
const katex = require('katex'); let data=''; process.stdin.on('data',d=>data+=d).on('end',()=>{
 const jobs = JSON.parse(data); const bad=[];
 for (const j of jobs){ try{ katex.renderToString(j.tex,{displayMode:j.display,throwOnError:true,strict:'ignore'}); }catch(e){ bad.push({where:j.where,tex:j.tex.slice(0,80),err:String(e.message).slice(0,160)}); } }
 console.log(JSON.stringify(bad)); });
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sources", required=True)
    ap.add_argument("only", nargs="*")
    a = ap.parse_args()
    cfg = json.loads(read(os.path.join(C, "subjects.json")))
    total_e, jobs, results = 0, [], []
    for s in cfg["subjects"]:
        for lec in s["lectures"]:
            tag = f"{s['id']}/{lec['id']}"
            if a.only and not any(tag == o or s["id"] == o for o in a.only): continue
            if not os.path.exists(os.path.join(C, s["id"], lec["id"], "lecture.json")): continue
            E, W = verify_lecture(s["id"], lec, a.sources, jobs)
            results.append((tag, E, W))
    r = subprocess.run(["node", "-e", KATEX_JS], input=json.dumps(jobs), capture_output=True, text=True)
    bad = json.loads(r.stdout or "[]") if r.returncode == 0 else [{"where": "katex", "tex": "", "err": r.stderr[-300:]}]
    for tag, E, W in results:
        E += [f"{b['where'].split('/')[-1]}: KaTeX error in ${b['tex']}$ → {b['err']}" for b in bad if b["where"].startswith(tag + "/")]
        print(f"\n== {tag}: {'OK' if not E else str(len(E)) + ' ERROR(S)'}" + (f", {len(W)} warning(s)" if W else ""))
        for e in E: print("  ERROR", e)
        for w in W: print("  warn ", w)
        total_e += len(E)
    if any(b["where"] == "katex" for b in bad): print("KaTeX checker failed:", bad); total_e += 1
    print(f"\nmath expressions checked: {len(jobs)} · total errors: {total_e}")
    sys.exit(1 if total_e else 0)


if __name__ == "__main__":
    main()

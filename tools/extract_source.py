"""Page inventory for one source file.
usage: python3 tools/extract_source.py <pdf> <outdir>
Writes <outdir>/pages.md (text per page + image count + URLs) and <outdir>/png/p###.png (page renders, 110 dpi)."""
import sys, os, re, fitz
pdf, out = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(out, "png"), exist_ok=True)
d = fitz.open(pdf)
url_re = re.compile(r"https?://[^\s)>\]\"']+")
lines = [f"# {os.path.basename(pdf)} — {len(d)} pages\n"]
all_urls = set()
for i, p in enumerate(d, 1):
    t = p.get_text().strip()
    urls = set(url_re.findall(t))
    for l in p.get_links():
        if l.get("uri"): urls.add(l["uri"])
    all_urls |= urls
    imgs = len(p.get_images())
    draws = len(p.get_drawings())
    lines.append(f"\n## Page {i}  [images:{imgs} vector-drawings:{draws}]" + (f"  URLs: {' '.join(sorted(urls))}" if urls else ""))
    lines.append(t if t else "(no text — look at the PNG)")
    p.get_pixmap(dpi=110).save(os.path.join(out, "png", f"p{i:03d}.png"))
open(os.path.join(out, "pages.md"), "w").write("\n".join(lines))
open(os.path.join(out, "urls.txt"), "w").write("\n".join(sorted(all_urls)))
print(f"{len(d)} pages, {len(all_urls)} urls -> {out}")

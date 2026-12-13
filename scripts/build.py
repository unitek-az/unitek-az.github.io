"""index.html "UNITEK Manager" proqramından gəlir və hər yeniləmədə üstündən yazılır.
Düymələrin skriptini faylın özünə yox, yayımlanan nüsxəyə əlavə edirik."""
import pathlib, shutil

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "_site"
shutil.rmtree(out, ignore_errors=True)
out.mkdir()

for name in ["admin.html", ".nojekyll"]:
    if (root / name).exists():
        shutil.copy2(root / name, out / name)
shutil.copytree(root / "extra", out / "extra")

tag = '\n<link rel="stylesheet" href="extra/extra.css"><script src="extra/extra.js" defer></script>\n'
html = (root / "index.html").read_text(encoding="utf-8")
i = html.rfind("</body>")
html = html + tag if i == -1 else html[:i] + tag + html[i:]
(out / "index.html").write_text(html, encoding="utf-8")
print("ok:", sorted(p.name for p in out.iterdir()))

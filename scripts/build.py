"""Yayımlanacaq faylları _site qovluğuna yığır."""
import pathlib, shutil

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "_site"
shutil.rmtree(out, ignore_errors=True)
out.mkdir()

for name in ["index.html", "admin.html", ".nojekyll"]:
    if (root / name).exists():
        shutil.copy2(root / name, out / name)
shutil.copytree(root / "data", out / "data")
(out / "extra").mkdir()
shutil.copy2(root / "extra" / "admin-key.json", out / "extra" / "admin-key.json")
print("ok:", sorted(p.name for p in out.iterdir()))

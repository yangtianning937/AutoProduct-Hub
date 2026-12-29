"""Check the bundled Australian reference dataset before publishing."""
from pathlib import Path
import json
from urllib.parse import urlparse

root = Path(__file__).resolve().parents[1]
data = root / "src/data"
cars = json.loads((data / "vehicles.json").read_text())
sources = json.loads((data / "sources.json").read_text())
ids = set()
variants = set()
for car in cars:
    key = (car["brand"], car["model"], car["trim"])
    if car["id"] in ids or key in variants or not all(key):
        raise ValueError(f"Duplicate or incomplete vehicle: {key}")
    ids.add(car["id"])
    variants.add(key)
    for field in "price range power battery length width height screen".split():
        if type(car[field]) not in (int, float) or car[field] <= 0:
            raise ValueError(f"{key} invalid {field}")
    for field in "blind panorama carplay aeb acc".split():
        if type(car[field]) is not bool:
            raise ValueError(f"{key} invalid {field}")
    family = car["family"]
    links = sources[family]
    if len(links) < 2 or not (root / "public/images" / (family + ".jpg")).is_file():
        raise ValueError(f"Missing references or illustration: {family}")
    for link in links:
        url = urlparse(link)
        if url.scheme != "https" or not url.hostname:
            raise ValueError(link)
if not ids:
    raise ValueError("Empty catalogue")
print(f"Validated {len(variants)} variants, {len(sources)} source groups (offline).")

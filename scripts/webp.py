import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
photos = json.loads((root / "images.js").read_text(encoding="utf8").split("const PHOTOS = ")[1].strip().rstrip(";"))
folder = root / "photos"
folder.mkdir(exist_ok=True)


def convert(name):
    slug = re.sub("[^a-z0-9]+", "-", name.lower()).strip("-")
    target = folder / (slug + ".webp")
    if target.exists():
        return
    url = photos[name]["url"]
    original = url.replace("thumb.wikimedia.org", "upload.wikimedia.org")
    if "/thumb/" in original:
        original = original.replace("/thumb/", "/").rsplit("/", 1)[0]
    thumb = original.replace("/commons/", "/commons/thumb/") + "/960px-" + original.rsplit("/", 1)[1]
    for source in dict.fromkeys([thumb, original, url, thumb.replace("960px-", "500px-")]):
        try:
            data = subprocess.check_output(["curl", "-fsL", "--max-time", "25", source])
            with Image.open(BytesIO(data)) as image:
                image.thumbnail((1200, 1200))
                ImageOps.exif_transpose(image).save(target, quality=82)
            return
        except (OSError, subprocess.CalledProcessError):
            continue
    print("Failed:", name, flush=True)


with ThreadPoolExecutor(4) as pool:
    list(pool.map(convert, photos))

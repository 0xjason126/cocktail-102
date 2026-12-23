from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFilter

root = Path(__file__).resolve().parents[1]
output = root / "studio"
output.mkdir(exist_ok=True)
for source in (root / "photos").glob("*.webp"):
    with Image.open(source) as original:
        canvas = Image.new("RGB", original.size, "#342522")
        canvas.paste(original, mask=original.getchannel("A") if "A" in original.getbands() else None)
        frame = ImageOps.fit(canvas, (400, 480))
        frame = ImageOps.autocontrast(frame, cutoff=0.5)
        tone = ImageOps.colorize(frame.convert("L"), "#111124", "#ffe7c0")
        frame = Image.blend(frame, tone, 0.19)
        mask = Image.new("L", frame.size)
        ImageDraw.Draw(mask).ellipse((20, -20, 380, 490), fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(78))
        frame = Image.composite(frame, Image.blend(frame, Image.new("RGB", frame.size, "#150e14"), .65), mask)
        frame.save(output / source.name, quality=78)

for size in (192, 512):
    badge = Image.new("RGB", (size, size), "#141215")
    draw = ImageDraw.Draw(badge)
    for box, color in [((.18,.18,.82,.82),"#ffa574"),((.33,.1,.84,.61),"#141215"),((.58,.24,.73,.39),"#fff1d9")]:
        draw.ellipse(tuple(round(value*size) for value in box), fill=color)
    badge.save(output / f"icon-{size}.png")

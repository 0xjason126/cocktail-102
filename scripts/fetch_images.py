#!/usr/bin/env python3
"""为每款酒找一张自由授权真实照片。

路线：英文维基百科对应条目的主图（page_image_free）→ Wikimedia Commons
核对授权（只接受 CC0 / Public domain / CC BY / CC BY-SA）与作者。
生成 ../images.js 与 ../CREDITS.md；找不到的酒保留原创 SVG 插画兜底。
"""
import json, re, time, urllib.parse, urllib.request, html

UA = {"User-Agent": "cocktail-102/1.0 (https://github.com/0xjason126/cocktail-102)"}
ALLOWED = ("cc0", "public domain", "cc by", "cc-by")

def api(host, params):
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode({**params, "format": "json"})
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

def clean(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

def chunks(xs, n):
    for i in range(0, len(xs), n):
        yield xs[i:i + n]

def main():
    names = re.findall(r'\{n:"([^"]+)"', open("data.js").read())
    # 候选条目标题：原名 / (cocktail) / (drink)，外加少数已知别名
    alias = {"Planters Punch": ["Planter's punch"], "Pina Colada": ["Piña colada"],
             "Mai-Tai": ["Mai Tai"], "Dark 'N' Stormy": ["Dark 'n' stormy"],
             "Corpse Reviver #2": ["Corpse reviver"], "Spritz": ["Spritz (cocktail)", "Aperol spritz"],
             "IBA Tiki": [], "Ve.N.To": [], "Fernandito": ["Fernet con coca"],
             "Grand Margarita": [], "Tommy's Margarita": ["Tommy's margarita"],
             "Don's Special Daiquiri": [], "Chartreuse Swizzle": [], "Illegal": [],
             "Spicy Fifty": [], "Rabo de Galo": ["Rabo-de-galo"],
             "Ramos Fizz": [], "Russian Spring Punch": [], "Porn Star Martini": ["Pornstar martini"],
             "South Side": ["Southside (cocktail)"], "White Lady": ["White lady (cocktail)"],
             "Clover Club": ["Clover Club cocktail"], "Paradise": ["Paradise (cocktail)"],
             "Porto Flip": ["Porto flip"], "Cardinale": ["Cardinale (cocktail)"],
             "French Connection": ["French Connection (cocktail)"],
             "Missionary's Downfall": ["Missionary's downfall"],
             "Pisco Punch": ["Pisco punch"], "Sherry Cobbler": ["Sherry cobbler"],
             "Tipperary": ["Tipperary (cocktail)"], "Horse's Neck": ["Horse's neck"],
             "Three Dots and a Dash": ["Three Dots and a Dash (cocktail)"]}
    cand = {}
    for n in names:
        cand[n] = [] if n in ("Russian Spring Punch", "Ramos Fizz", "Grand Margarita") else alias.get(n, []) + [n, n + " (cocktail)", n + " (drink)"]
    all_titles = sorted({t for v in cand.values() for t in v})
    pages = {}   # final title -> page
    title_map = {}  # requested -> final
    for batch in chunks(all_titles, 40):
        d = api("en.wikipedia.org", {"action": "query", "titles": "|".join(batch),
                "prop": "pageimages|pageprops", "piprop": "thumbnail|name",
                "pithumbsize": 800, "redirects": 1})
        q = d.get("query") or {}
        for r in q.get("normalized", []) + q.get("redirects", []):
            title_map[r["from"]] = r["to"]
        for p in (q.get("pages") or {}).values():
            pages[p["title"]] = p
        time.sleep(0.2)
    def resolve(t):
        seen = set()
        while t in title_map and t not in seen:
            seen.add(t); t = title_map[t]
        return t
    chosen = {}  # drink -> (file, thumb)
    for n in names:
        for t in cand[n]:
            p = pages.get(resolve(t))
            if not p or "missing" in p:
                continue
            props = p.get("pageprops") or {}
            if "disambiguation" in props:
                continue
            desc = (props.get("wikibase-shortdesc") or "").lower()
            if desc and not any(k in desc for k in ("cocktail", "drink", "aperitif", "mixed")):
                continue
            if p.get("pageimage") and props.get("page_image_free"):
                chosen[n] = p["pageimage"]
                break
    print(f"wikipedia 主图命中 {len(chosen)}/{len(names)}")
    # Commons 核授权
    files = sorted(set(chosen.values()))
    info = {}
    for batch in chunks(files, 40):
        d = api("commons.wikimedia.org", {"action": "query",
                "titles": "|".join("File:" + f for f in batch),
                "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": 800})
        q = d.get("query") or {}
        fmap = {}
        for r in q.get("normalized", []) + q.get("redirects", []):
            fmap[r["from"]] = r["to"]
        for p in (q.get("pages") or {}).values():
            ii = (p.get("imageinfo") or [{}])[0]
            if ii:
                info[p["title"].removeprefix("File:")] = ii
        for a, b in fmap.items():
            if b.removeprefix("File:") in info:
                info[a.removeprefix("File:")] = info[b.removeprefix("File:")]
        time.sleep(0.2)
    out, missing = {}, []
    for n in names:
        f = chosen.get(n)
        ii = info.get(f) if f else None
        if not ii or not ii.get("thumburl"):
            missing.append(n); continue
        meta = ii.get("extmetadata") or {}
        lic = clean((meta.get("LicenseShortName") or {}).get("value", ""))
        if not any(lic.lower().startswith(a) for a in ALLOWED):
            missing.append(n); print("LICENSE SKIP", n, lic); continue
        out[n] = {"url": ii["thumburl"].split("?")[0],
                  "author": clean((meta.get("Artist") or {}).get("value", "")) or "Wikimedia Commons contributor",
                  "license": lic, "source": ii.get("descriptionurl", "")}
    with open("images.js", "w") as fh:
        fh.write("// 照片来自 Wikimedia Commons（维基百科条目主图），均为自由授权\n")
        fh.write("// （CC0/PD/CC BY/CC BY-SA），作者与授权见 CREDITS.md；无照片的酒用原创 SVG 插画兜底。\n")
        fh.write("const PHOTOS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
    with open("CREDITS.md", "w") as fh:
        fh.write("# 照片出处与授权\n\n以下照片来自 Wikimedia Commons，按各自授权使用，感谢原作者。\n\n")
        for n, p in out.items():
            fh.write(f"- **{n}** — {p['author']}，{p['license']}，[来源]({p['source']})\n")
        if missing:
            fh.write("\n未找到合适自由授权照片、使用原创 SVG 插画的酒：\n\n" + "、".join(missing) + "\n")
    print(f"{len(out)} photos, {len(missing)} missing: {missing}")

if __name__ == "__main__":
    main()

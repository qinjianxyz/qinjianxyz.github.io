#!/usr/bin/env python3
"""Optional Chrome export of the editorial share layouts. Run after build.mjs."""
import argparse
import html
import re
from functools import partial
from threading import Thread
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright
from preview import PreviewServer, PublicHandler, ROOT

# Retain the same fonts, paper and accent as the reading editions.
LAYOUT = """
<!doctype html><html lang="{lang}"><meta charset="utf-8">
<link rel="stylesheet" href="/assets/ray.css">
<style>
body {{width:1200px;height:630px;background:#faf5ec;position:relative;isolation:isolate}}
.landscape {{width:1250px;mask-image:linear-gradient(to right,transparent 23%,#0001 48%,black 66%)}}
header {{position:absolute;left:75px;top:64px;display:flex;align-items:center;gap:21px}}
header img {{width:47px}} header p {{font-weight:600;letter-spacing:.12em;color:var(--accent);font-size:20px}}
main {{position:absolute;left:75px;top:152px;bottom:118px;display:grid;align-content:center;width:626px}}
h1 {{font:450 78px/1.04 var(--serif);letter-spacing:-.025em}}
h1:lang(zh-CN) {{font-size:61px;line-height:1.28;line-break:strict}}
body.home h1 {{font-size:111px;font-weight:450;font-style:italic;line-height:1.02;letter-spacing:-.04em}}
main p {{font-size:26px;max-width:30ch;margin-top:13px}}
footer {{position:absolute;bottom:51px;left:75px;font-size:21px;letter-spacing:.04em}}
</style><body class="{kind}">
<img alt="" class="landscape" src="/media/education/ridge.webp">
<header><img alt="" src="/assets/mark.svg"><p>{label}</p></header>
<main><h1>{title}</h1>{subtitle}</main>
<footer>qinjianxyz.github.io</footer></body></html>"""


def export(browser, base, write):
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    tree = ElementTree.parse(ROOT / "sitemap.xml")
    target = ROOT / "media/social" if write else ROOT / "artifacts/social"
    target.mkdir(exist_ok=True, parents=True)
    count = 0
    for loc in tree.iterfind(".//{*}loc"):
        path = urlsplit(loc.text).path
        if not re.fullmatch(r"/(?:zh/)?(?:(?:outlook|writing)(?:/[\w-]+)?\.html)?", path):
            continue
        page.goto(base + path)
        dest = urlsplit(page.locator('meta[property="og:image"]').get_attribute("content")).path
        assert re.fullmatch(r"/media/social/(?:en|zh)-[\w-]+\.jpg", dest), dest
        lang = page.locator("html").get_attribute("lang")
        zh = lang.startswith("zh")
        home = path.endswith("/")
        if home:
            label = "秦剑　/　投资与工程" if zh else "INVESTING & ENGINEERING"
        elif "outlook" in path:
            label = "RAY QIN　/　RQS 研究" if zh else "RAY QIN  /  RQS RESEARCH"
        else:
            label = "RAY QIN　/　文章" if zh else "RAY QIN  /  WRITING"
        title = "Ray Qin" if home else page.locator("h1").inner_text()
        subtitle = "<p>" + html.escape(page.locator(".hero-role").inner_text()) + "</p>" if home else ""
        page.set_content(LAYOUT.format(lang=lang, label=label, title=html.escape(title).replace("，年轻人", "，<br>年轻人"),
                                       kind="home" if home else "inner", subtitle=subtitle))
        page.evaluate("""async () => {
          await Promise.all([...document.images].map(img => img.decode()));
          await document.fonts.ready;
          const h = document.querySelector("h1");
          let size = parseFloat(getComputedStyle(h).fontSize);
          while (h.offsetHeight > 302 && size > 47) h.style.fontSize = (--size) + 'px';
          if (h.offsetHeight > 302) throw Error('Headline too tall');
        }""")
        page.screenshot(path=target / dest.split("/")[-1], type="jpeg", quality=91)
        count += 1
    print(f"Rendered {count} share layouts at 1200 x 630.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Update the checked-in cards")
    args = parser.parse_args()
    with PreviewServer(("127.0.0.1", 0), partial(PublicHandler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as p:
                chrome = p.chromium.launch(channel="chrome")
                export(chrome, "http://%s:%d" % server.server_address, args.write)
                chrome.close()
        finally:
            server.shutdown()

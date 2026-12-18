#!/usr/bin/env python3
"""Review generated pages in an isolated Chrome session. Writes only ignored artifacts."""
import argparse
import asyncio
import json
import threading
from contextlib import contextmanager
from functools import partial
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.async_api import async_playwright
from playwright.sync_api import expect, sync_playwright
from preview import PreviewServer, PublicHandler, ROOT

OUT = ROOT / "artifacts" / "browser-qa"
WIDTHS = [320, 390, 768, 1024, 1440]
TOPICS = ["young-adults", "retirement", "sovereign-debt", "energy", "ai"]


@contextmanager
def serve():
    with PreviewServer(("127.0.0.1", 0), partial(PublicHandler, directory=str(ROOT))) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield "http://%s:%d" % server.server_address
        finally:
            server.shutdown()
            thread.join()


def viewport(browser, width, **options):
    return browser.new_context(
        viewport={"width": width, "height": 844 if width < 600 else 900},
        is_mobile=width < 600, has_touch=width < 600,
        device_scale_factor=1, reduced_motion="reduce", **options)


# Include lazy and initially collapsed pictures. The empty dialog has no src.
DECODE = """async () => {
        await document.fonts.ready;
        const images = [...document.images].filter(i => i.getAttribute('src'));
        const errors = [];
        await Promise.all(images.map(async im => {
            im.loading = 'eager';
            try { await im.decode(); } catch { errors.push(im.getAttribute('src')); }
            if (!im.naturalWidth || !im.naturalHeight) errors.push(im.getAttribute('src'));
        }));
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        return {count: images.length, errors, overflow: document.documentElement.scrollWidth - innerWidth};
    }"""


def decoded(page):
    return page.evaluate(DECODE)


async def concurrent_loads(base, report):
    """Exercise the preview server's connection queue with separate cold caches."""
    results = report["concurrent_loads"] = []
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(channel="chrome")

        async def visit(path):
            page = await browser.new_page()
            errors = []
            page.on("requestfailed", lambda r: errors.append([r.failure, urlsplit(r.url).path]))
            page.on("response", lambda r: errors.append([r.status, urlsplit(r.url).path]) if r.status >= 400 else None)
            try:
                await page.goto(base + path)
                result = await page.evaluate(DECODE)
                photos = await page.locator(".memory:visible").count()
                if errors or result["errors"] or result["overflow"] or photos != 5:
                    report["errors"].append(["concurrent", path, errors, result, photos])
                return result["count"]
            finally:
                await page.close()

        try:
            for _ in range(3):
                counts = await asyncio.gather(*(visit(path) for path in ["/", "/zh/"] * 3))
                results.append({"pages": len(counts), "decoded": sum(counts)})
        finally:
            await browser.close()


def audit(page, axe):
    page.add_script_tag(path=str(axe))
    return page.evaluate("""async () => {
        const report = await axe.run(document, {runOnly: {type:'tag',
            values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});
        return report.violations.map(v => ({id:v.id,impact:v.impact,
            nodes:v.nodes.slice(0,5).map(n=>[n.target,n.failureSummary])}));
    }""")


def crawl(browser, base, report, axe):
    tree = ElementTree.parse(ROOT / "sitemap.xml")
    routes = [urlsplit(loc.text).path for loc in tree.iterfind(".//{*}loc")]
    policies = [path for path in routes if path.startswith(("/pulse/", "/life-garden/", "/lens-duo/"))]
    paths = [path for path in routes if path not in policies]
    report["support_views"] = report["social_images"] = 0
    seen = set()
    for width in WIDTHS:
        ctx = viewport(browser, width)
        page = ctx.new_page()
        failures = report["errors"]

        def problem(message):
            failures.append([width, urlsplit(page.url).path, message])

        page.on("pageerror", lambda err: problem(str(err)))
        page.on("requestfailed", lambda request: problem([request.failure, urlsplit(request.url).path]))
        page.on("response", lambda r: problem([r.status, urlsplit(r.url).path]) if r.status >= 400 else None)
        for path in paths:
            response = page.goto(base + path)
            assert response.ok, (path, response.status)
            result = decoded(page)
            report["views"] += 1
            report["decoded"] += result["count"]
            if result["errors"] or result["overflow"]:
                problem(result)
            if not page.evaluate("document.fonts.check('16px \"DM Sans\"') && document.fonts.check('450 24px Newsreader')"):
                problem("Fonts did not load")
            if width in (390, 1440):
                name = path.strip("/").replace("/", "-").removesuffix(".html") or "home"
                page.screenshot(path=OUT / f"{width}-{name}.png")
                card = urlsplit(page.locator('meta[property="og:image"]').get_attribute('content')).path
                if card not in seen:
                    size = page.evaluate("""async src => {
                        const image = new Image();
                        image.src = src;
                        await image.decode();
                        return [image.naturalWidth, image.naturalHeight];
                    }""", card)
                    if card.startswith("/media/social/") and size != [1200, 630]:
                        problem([card, size])
                    seen.add(card)
                    report["social_images"] += 1
                if axe:
                    report["axe_views"] += 1
                    for violation in audit(page, axe):
                        report["violations"].append([width, path, violation])
            if path.endswith(("/work.html", "/outlook.html", "/about.html")):
                page.evaluate("""() => document.querySelectorAll('main details').forEach(d=>d.open=true)""")
                expanded = decoded(page)
                if expanded["overflow"] or expanded["errors"]:
                    problem(expanded)
        for path in policies:
            assert page.goto(base + path).ok, path
            result = decoded(page)
            report["support_views"] += 1
            if result["errors"] or result["overflow"]:
                problem(result)
        print(f'{width}px: {len(paths)} pages, {len(failures)} errors so far, {len(report["violations"])} automated findings', flush=True)
        ctx.close()


def journeys(browser, base, report):
    for width in (390, 1440):
        ctx = viewport(browser, width)
        ctx.add_init_script("navigator.clipboard.writeText = async text => { window.copied = text; }")
        page = ctx.new_page()
        page.set_default_timeout(6000)
        page.on("pageerror", lambda err: report["errors"].append([width, page.url, str(err)]))
        for root, other in [("/", "/zh/"), ("/zh/", "/")]:
            def visit(path):
                page.goto(base + root + path)
                page.evaluate("document.fonts.ready")

            visit("")
            if width == 390:
                menu = page.locator(".mobile-menu summary")
                menu.tap()
                expect(page.locator(".mobile-menu nav")).to_be_visible()
                page.keyboard.press("Escape")
                expect(menu).to_be_focused()
            page.locator(".album-open").click()
            dlg = page.locator("dialog")
            expect(dlg).to_be_visible()
            for i in range(5):
                expect(dlg.locator(".image-count")).to_have_text(f"{i+1} / 5")
                dlg.locator("img").evaluate("img=>img.decode()")
                page.keyboard.press("ArrowRight")
            if width == 390:
                dlg.locator("img").evaluate("""image => {
                    const point = x => new Touch({identifier:1, target:image, clientX:x, clientY:100});
                    image.dispatchEvent(new TouchEvent("touchstart", {touches:[point(240)]}));
                    image.dispatchEvent(new TouchEvent("touchend", {changedTouches:[point(55)]}));
                }""")
                expect(dlg.locator(".image-count")).to_have_text("2 / 5")
            page.keyboard.press("Escape")
            expect(page.locator(".album-open")).to_be_focused()
            page.locator('#contact a[href$="#mission"]').click()
            page.wait_for_url(base + root + "about.html#mission")
            expect(page.locator("#mission")).to_be_in_viewport()
            visit("")
            page.locator('#contact a[href$="work.html#contact"]').click()
            page.wait_for_url(base + root + "work.html#contact")
            expect(page.locator('#contact a[href="https://t.me/rayq_ai"]')).to_be_in_viewport()
            visit("")
            page.locator(".app-projects a[href$='#prism-duo-tests']").click()
            expect(page.locator("#prism-duo-tests .case-content")).to_be_visible()
            visit("")
            page.locator(".hero-intro a[href$='#consulting']").click()
            page.wait_for_url(base + root + "about.html#consulting")
            conversation = page.locator("#consulting")
            rate = conversation.locator("[data-nosnippet] span")
            expect(conversation).to_contain_text("不收费" if root == "/zh/" else "I don’t charge for coffee chats.")
            expect(rate).to_have_text("每小时 500 美元" if root == "/zh/" else "US$500 an hour")
            expect(rate).to_be_in_viewport()
            expect(conversation.locator('a[href="https://t.me/rayq_ai"]')).to_be_in_viewport()
            page.locator(".language-link").click()
            page.wait_for_url(base + other + "about.html#consulting")
            expect(rate).to_be_in_viewport()
            visit("work.html#contact")
            page.locator('#contact a[href$="#consulting"]').click()
            page.wait_for_url(base + root + "about.html#consulting")
            expect(rate).to_be_in_viewport()
            page.goto(base + root + "services.html", wait_until="commit")
            page.wait_for_url(base + root + "about.html#consulting")
            for topic in TOPICS:
                visit("#outlook")
                page.locator(".thesis-home-link[href$='#" + topic + "']").click()
                expect(page.locator("#" + topic + " .thesis-counter")).to_be_visible()
                page.locator("#" + topic + " [data-copy-link]").click()
                url = page.locator("link[rel=canonical]").get_attribute("href") + "#" + topic
                page.wait_for_function("url => window.copied === url", arg=url)
                page.locator(".language-link").click()
                page.wait_for_url(base + other + "outlook.html#" + topic)
                expect(page.locator("#" + topic + " .thesis-chain")).to_be_visible()
            page.locator("[data-expand]").click()
            expect(page.locator(".thesis-detail[open]")).to_have_count(5)
            page.locator("[data-expand]").click()
            expect(page.locator(".thesis-detail[open]")).to_have_count(0)
            page.locator(".sample-invite a").click()
            page.locator(".note-detail summary").first.click()
            expect(page.locator(".housing-table")).to_contain_text("60.73%")
            visit("search.html")
            q = page.locator("#site-query")
            q.fill("coffee chat")
            expect(page.locator('#index-results li:visible a[href$="#consulting"]')).to_have_count(1)
            q.fill("AI 个人")
            expect(page.locator('a[href$="#personal-ai"]')).to_be_visible()
            q.fill("袖里护微芒")
            expect(page.locator("#index-results li:visible")).to_have_count(1)
            page.locator(".language-link").click()
            expect(q).to_have_value("袖里护微芒")
            q.fill("zzznomatch")
            expect(page.locator("#index-results li:visible")).to_have_count(0)
            page.locator("#index-search button").click()
            expect(q).to_have_value("")
            q.fill("anvil")
            expect(page.locator("#index-results li:visible")).to_have_count(0)
            q.fill("jetson")
            page.locator("#index-results li:visible a").first.click()
            page.wait_for_url(base + other + "work.html#autonomous-vehicle")
            expect(page.locator("#car-side")).to_be_visible()
            page.locator("#show-car-hardware").click()
            expect(page.locator("#car-side")).to_be_hidden()
            expect(page.locator("#car-hardware")).to_be_visible()
            page.locator(".language-link").click()
            page.wait_for_url(base + root + "work.html#car-hardware")
            expect(page.locator("#car-hardware")).to_be_in_viewport()
            for selector in ["#car-hardware", "#pulse"]:
                photo = page.locator(selector + " .image-button").first
                photo.click()
                for i in (2, 1) if selector == "#car-hardware" else (1, 2):
                    expect(dlg.locator(".image-count")).to_have_text(f"{i} / 2")
                    dlg.locator("img").evaluate("img => img.decode()")
                    page.keyboard.press("ArrowRight")
                page.keyboard.press("Escape")
                expect(photo).to_be_focused()
            page.locator(".project-nav a[href='#ziprecruiter']").click()
            expect(page.locator(".career h2")).to_be_in_viewport()
            page.locator(".project-nav a[href='#contact']").click()
            expect(page.locator('#contact a[href="https://t.me/rayq_ai"]')).to_be_in_viewport()
            visit("about.html#mission")
            page.locator('.about-hero a[href$="#young-adults"]').click()
            page.wait_for_url(base + root + "outlook.html#young-adults")
            visit("about.html#mission")
            page.locator('.about-hero a[href$="#ziprecruiter"]').first.click()
            page.wait_for_url(base + root + "work.html#ziprecruiter")
            page.locator(".project-nav a[href='#prism-duo']").click()
            practice = page.locator("[data-sales]")
            total = practice.locator("output")
            expect(total).to_have_text("613")
            practice.locator("[data-next-table]").click()
            expect(total).to_have_text("703")
            tea = practice.locator("[data-key=tea]")
            tea.fill("-2")
            expect(total).to_have_text("—")
            expect(practice.locator("[data-save]")).to_be_disabled()
            tea.fill("0")
            expect(total).to_have_text("443")
            with page.expect_download() as event:
                practice.locator("[data-save]").click()
            download = event.value
            assert download.suggested_filename == "sales.csv"
            assert download.path().read_text() == "category,units\nrice,318\ntea,0\ncoffee,125\n"
            practice.locator("[data-reset]").click()
            expect(total).to_have_text("613")
            page.locator("#show-prism-weekly").click()
            expect(page.locator("#prism-weekly dd").last).to_have_text("703")
            page.locator("#show-prism-weekly").press("ArrowRight")
            expect(page.locator("#prism-voice")).to_be_visible()
            crystal = page.locator("#prism-voice video")
            expect(crystal).to_be_visible()
            assert crystal.evaluate("v => v.paused && v.readyState === 0 && v.preload === 'none'")
            crystal.evaluate("""async v => {
              v.muted = true; await v.play();
              if (v.videoWidth !== 600 || v.duration !== 6) throw Error('Unexpected crystal render');
            }""")
            page.locator("#show-prism-screen").click()
            expect(page.locator("#prism-screen img")).to_be_visible()
            assert crystal.evaluate("v => v.paused")
            visit("work.html#prism-weekly")
            expect(page.locator("#prism-weekly")).to_be_visible()
            page.locator(".project-nav a[href='#lens-duo']").click()
            expect(page.locator("#lens-duo")).to_have_count(1)
            expect(page.locator("#lens-example")).to_be_hidden()
            flower = page.locator("#lens-flower input")
            expect(flower).to_be_visible()
            flower.press("ArrowRight")
            expect(flower).to_have_value("59")
            page.locator("#show-lens-photo-example").click()
            slider = page.locator("#lens-photo-example input")
            slider.focus()
            slider.press("ArrowRight")
            expect(slider).to_have_value("51")
            slider.press("End")
            expect(slider).to_have_value("100")
            page.locator("#show-lens-photo-example").press("ArrowRight")
            expect(page.locator("#lens-example video")).to_be_visible()
            page.locator("#lens-example video").evaluate("""async v => {
              v.muted = true; await v.play();
              if (!v.videoWidth) throw Error('No video frame');
            }""")
            page.locator("#show-lens-example").press("End")
            assert page.locator("#lens-example video").evaluate("v => v.paused")
            expect(page.locator("#lens-detail img")).to_be_visible()
            page.locator("#show-lens-detail").press("Home")
            expect(flower).to_be_visible()
            expect(flower).to_have_value("59")
            expect(slider).to_have_value("100")
            visit("work.html#lens-example")
            expect(page.locator("#show-lens-example")).to_be_in_viewport()
            expect(page.locator("#lens-example video")).to_be_in_viewport()
            page.locator(".language-link").click()
            page.wait_for_url(base + other + "work.html#lens-example")
            expect(page.locator("#show-lens-example")).to_be_in_viewport()
            expect(page.locator("#lens-example video")).to_be_in_viewport()
            visit("art.html")
            page.locator(".art-card a").nth(1).click()
            art_src = page.locator(".artwork-full img").evaluate("async img => { await img.decode(); return img.currentSrc; }")
            assert art_src.endswith("-screen.webp" if width == 390 else ".png"), art_src
            page.locator(".image-button").click()
            dlg.locator("img").evaluate("i=>i.decode()")
            assert dlg.locator("img").get_attribute("src").endswith(".png")
            page.keyboard.press("Escape")
            expect(page.locator(".image-button")).to_be_focused()
            page.locator(".art-pagination a").last.click()
            expect(page.locator("h1")).to_be_visible()
            visit("writing/the-illusion-of-certainty.html")
            if width == 390:
                page.locator(".essay-aside summary").click()
            entry = page.locator(".essay-aside ol a").nth(2)
            link = entry.get_attribute("href")
            entry.click()
            page.wait_for_url(base + root + "writing/the-illusion-of-certainty.html" + link)
            page.locator(".language-link").click()
            counterpart = ("#t" if root == "/" else "#p") + link[2:]
            page.wait_for_url(base + other + "writing/the-illusion-of-certainty.html" + counterpart)
            expect(page.locator(counterpart)).to_be_in_viewport()
            report["journeys"].append(f"{width} {root}")
        ctx.close()


def resilience(browser, base, report):
    ctx = viewport(browser, 390, java_script_enabled=False)
    page = ctx.new_page()
    for root in ("/", "/zh/"):
        page.goto(base + root)
        expect(page.locator(".thesis-home-reading")).to_have_count(5)
        page.locator(".memory").first.click()
        expect(page.locator("img")).to_be_visible()
        page.goto(base + root + "work.html")
        expect(page.locator(".project-view:visible")).to_have_count(10)
        expect(page.locator("#lens-flower img:visible")).to_have_count(2)
        expect(page.locator("#prism-tally input").first).to_have_attribute("readonly", "")
        expect(page.locator("#prism-tally output")).to_have_text("613")
        expect(page.locator("#prism-tally [data-save]")).to_be_hidden()
        expect(page.locator(".view-options:visible")).to_have_count(0)
        expect(page.locator("#lens-example video")).to_be_visible()
        expect(page.locator("#car-hardware .image-button")).to_have_attribute("href", "/media/projects/car.jpeg")
        page.goto(base + root + "search.html")
        expect(page.locator(".index-group:visible")).to_have_count(5)
        page.goto(base + root + "outlook.html")
        page.locator("#ai summary").click()
        expect(page.locator("#ai .thesis-counter")).to_be_visible()
    ctx.close()
    report["no_js"] = True
    ctx = viewport(browser, 390)
    page = ctx.new_page()
    page.set_default_timeout(7500)
    for url in ("**/ridge.webp", "**/album/ray-outdoors.webp", "**/ray-outdoors.jpg",
                "**/art/a-star-within-the-sleeve.png", "**/art/a-star-within-the-sleeve-screen.webp"):
        page.route(url, lambda route: route.abort())
    page.goto(base)
    expect(page.locator(".landscape")).to_have_attribute("src", "/media/education/mist-small.webp")
    expect(page.locator(".memory-outdoors img")).to_have_attribute("src", "/media/education/ray-outdoors-640.jpg")
    page.locator(".memory-outdoors").click()
    expect(page.locator("dialog img")).to_have_attribute("src", "/media/education/ray-outdoors-640.jpg")
    page.locator("dialog img").evaluate("img=>img.decode()")
    page.keyboard.press("Escape")
    page.goto(base + "/art/a-star-within-the-sleeve.html")
    expect(page.locator(".artwork-full img")).to_have_attribute("src", "/media/art/a-star-within-the-sleeve-640.jpg")
    assert not decoded(page)["errors"]
    page.route("**/education/autonomous-car.jpg", lambda route: route.abort())
    page.goto(base + "/work.html")
    expect(page.locator("#car-side img")).to_have_attribute("src", "/media/education/autonomous-car-640.jpg")
    page.locator("#car-side .image-button").click()
    expect(page.locator("dialog img")).to_have_attribute("src", "/media/education/autonomous-car-640.jpg")
    page.locator("dialog img").evaluate("img=>img.decode()")
    page.keyboard.press("Escape")
    page.route("**/media/**", lambda route: route.abort())
    page.goto(base)
    expect(page.locator(".memory-board")).to_be_hidden()
    expect(page.locator(".landscape")).to_be_hidden()
    expect(page.locator(".hero-intro")).to_be_visible()
    expect(page.locator(".thesis-home-reading")).to_have_count(5)
    ctx.close()
    report["fallback"] = True
    ctx = viewport(browser, 390)
    page = ctx.new_page()
    session = ctx.new_cdp_session(page)
    session.send("Network.enable")
    session.send("Network.emulateNetworkConditions", {"offline": False, "latency": 150,
                 "downloadThroughput": 200000, "uploadThroughput": 75000})
    page.goto(base, timeout=30000)
    result = decoded(page)
    assert not result["errors"] and not result["overflow"], result
    report["slow_network"] = result
    ctx.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--axe", type=Path, help="Optional local path to axe.min.js")
    parser.add_argument("--only", choices=["crawl", "journeys", "resilience", "concurrent"])
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    report = {"views": 0, "decoded": 0, "axe_views": 0, "violations": [], "errors": [], "journeys": []}
    try:
        with serve() as base:
            if args.only in (None, "concurrent"):
                asyncio.run(concurrent_loads(base, report))
            if args.only != "concurrent":
                with sync_playwright() as pw:
                    browser = pw.chromium.launch(channel="chrome")
                    report["chrome"] = browser.version
                    if args.only in (None, "crawl"):
                        crawl(browser, base, report, args.axe)
                    if args.only in (None, "journeys"):
                        journeys(browser, base, report)
                    if args.only in (None, "resilience"):
                        resilience(browser, base, report)
                    browser.close()
        assert not report["errors"] and not report["violations"], "See the local browser QA report"
        report["passed"] = True
    finally:
        report.setdefault("passed", False)
        (OUT / ((args.only or "report") + ".json")).write_text(json.dumps(report, indent=2, ensure_ascii=False))
    print("Passed", args.only or "all browser checks")

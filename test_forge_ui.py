from playwright.sync_api import sync_playwright

URL = "file:///D:/myproject/changanhuanxiang/index.html"
ALLOWED = {
    (51, -13), (48, -12), (45, -11), (43, -10), (41, -9),
    (25, 26), (24, 24), (23, 22), (21, 20),
}

def blue_pair(card):
    vals = card.locator(".cf-val.blue").all_inner_texts()
    return tuple(int(v.replace("−", "-").replace("+", "")) for v in vals)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 560, "height": 1100})
    errors = []
    page.on("console", lambda m: errors.append(f"console:{m.type}:{m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"pageerror:{e}"))
    page.goto(URL, wait_until="load")
    page.wait_for_timeout(1200)
    root = page.locator("#cahx-forge")
    assert root.count() == 1
    assert page.locator(".cf-slot").count() == 6

    panel_heights = []
    card_heights = []
    for slot in ["weapon", "necklace", "helmet", "clothes", "belt", "shoes"]:
        page.locator(f'.cf-slot[data-slot="{slot}"]').click()
        panel_heights.append(round(page.locator(".cf-panel").bounding_box()["height"], 1))
        cards = page.locator(".cf-compare .cf-item")
        left = round(cards.nth(0).bounding_box()["height"], 1)
        right = round(cards.nth(1).bounding_box()["height"], 1)
        assert left == right, (slot, left, right)
        card_heights.append(left)
        page.locator("#cf-reset").click()
        assert blue_pair(page.locator("#cf-new-card")) in ALLOWED
        panel_heights.append(round(page.locator(".cf-panel").bounding_box()["height"], 1))
        left = round(cards.nth(0).bounding_box()["height"], 1)
        right = round(cards.nth(1).bounding_box()["height"], 1)
        assert left == right, (slot, "result", left, right)
        card_heights.append(left)
        page.locator("#cf-reset").click()

    assert len(set(panel_heights)) == 1, panel_heights
    assert len(set(card_heights)) == 1, card_heights

    assert page.locator("#cf-replace").count() == 0
    assert page.locator(".cf-actions .cf-btn").count() == 1

    mobile_results = []
    for width, height in [(375, 812), (320, 667)]:
        page.set_viewport_size({"width": width, "height": height})
        page.wait_for_timeout(200)
        mobile_panels = []
        mobile_cards = []
        for slot in ["weapon", "necklace", "helmet", "clothes", "belt", "shoes"]:
            page.locator(f'.cf-slot[data-slot="{slot}"]').click()
            mobile_panels.append(round(page.locator(".cf-panel").bounding_box()["height"], 1))
            cards = page.locator(".cf-compare .cf-item")
            left = round(cards.nth(0).bounding_box()["height"], 1)
            right = round(cards.nth(1).bounding_box()["height"], 1)
            assert left == right, (slot, "mobile", left, right)
            mobile_cards.append(left)
            page.locator("#cf-reset").click()
            assert blue_pair(page.locator("#cf-new-card")) in ALLOWED
            assert page.locator("#cf-reset").inner_text().strip() == "重置"
            mobile_panels.append(round(page.locator(".cf-panel").bounding_box()["height"], 1))
            left = round(cards.nth(0).bounding_box()["height"], 1)
            right = round(cards.nth(1).bounding_box()["height"], 1)
            assert left == right, (slot, "mobile-result", left, right)
            mobile_cards.append(left)
        assert len(set(mobile_panels)) == 1, mobile_panels
        assert len(set(mobile_cards)) == 1, mobile_cards
        dimensions = page.evaluate(
            "() => ({w: innerWidth, h: innerHeight, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight})"
        )
        assert dimensions["sw"] <= dimensions["w"] + 1, (width, dimensions)
        assert dimensions["sh"] <= dimensions["h"] + 1, (width, dimensions)
        bottom = page.locator(".cf-bottom").bounding_box()
        assert bottom["y"] + bottom["height"] <= height + 1, (width, bottom)
        mobile_results.append((width, height, mobile_panels[0], mobile_cards[0]))
    page.set_viewport_size({"width": 560, "height": 1100})
    page.wait_for_timeout(200)
    page.locator('.cf-slot[data-slot="weapon"]').click()
    page.screenshot(path="D:/myproject/changanhuanxiang/preview.png", full_page=True)
    print("mobile results:", mobile_results)
    print("single action button: OK")
    print("one-screen mobile: OK")
    print("panel heights:", sorted(set(panel_heights)))
    print("card heights:", sorted(set(card_heights)))
    print("errors:", errors)
    print("status OK")
    browser.close()

import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
errors = []

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROME, headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
    page.on("response", lambda r: errors.append(f"HTTP_{r.status}: {r.url}") if r.status >= 400 and not r.url.endswith("favicon.ico") else None)

    page.goto("http://localhost:8765/web-dev-g2/#overview", wait_until="networkidle")
    assert page.locator(".hero-card h1, .hero h1").first.is_visible(), "Missing overview hero h1"
    unit_cards = page.locator("#overview .card, .wrap .grid .card").count()
    assert unit_cards >= 4, f"Expected >= 4 unit cards in overview, got {unit_cards}"

    page.goto("http://localhost:8765/web-dev-g2/#glossary", wait_until="domcontentloaded")
    page.wait_for_timeout(120)
    g_count = page.locator(".gitem").count()
    assert g_count > 0, f"Expected glossary items, got {g_count}"
    search_input = page.locator(".search input, input.search").first
    if search_input.count() > 0:
        search_input.fill("flexbox")
        page.wait_for_timeout(100)
        filtered = page.locator(".gitem:visible").count()
        assert 0 < filtered < g_count, f"Glossary filter failed: {filtered}/{g_count}"

    page.goto("http://localhost:8765/web-dev-g2/playground.html", wait_until="networkidle")
    assert page.locator(".lc-card").is_visible(), "Missing compiler in playground.html"

    # Sidebar checks on Desktop 1440x900
    page.goto("http://localhost:8765/web-dev-g2/#overview", wait_until="networkidle")
    assert page.locator(".sidebar").is_visible(), "Sidebar should be visible on desktop"
    page.locator(".sb-search").fill("Flexbox")
    page.wait_for_timeout(100)
    assert page.locator(".sb-topic-btn").count() > 0, "Sidebar search should list matching topics"
    page.locator(".sb-search").fill("")
    page.locator(".menu-btn").click()
    page.wait_for_timeout(150)
    assert "sb-collapsed" in (page.locator(".shell").get_attribute("class") or "")
    page.locator(".menu-btn").click()
    page.wait_for_timeout(150)
    assert "sb-collapsed" not in (page.locator(".shell").get_attribute("class") or "")

    # Responsive checks on IDE width (900), Tablet (768), and Mobile (375)
    for vp_name, vp in [
        ("ide900", {"width": 900, "height": 800}),
        ("tablet", {"width": 768, "height": 1024}),
        ("mobile", {"width": 375, "height": 812}),
    ]:
        page.set_viewport_size(vp)
        for url in [
            "http://localhost:8765/web-dev-g2/#overview",
            "http://localhost:8765/web-dev-g2/#unit10/u10l1/1",
            "http://localhost:8765/web-dev-g2/#training",
            "http://localhost:8765/web-dev-g2/#exams",
            "http://localhost:8765/web-dev-g2/#activities",
            "http://localhost:8765/web-dev-g2/#extensions",
            "http://localhost:8765/web-dev-g2/#glossary",
            "http://localhost:8765/web-dev-g2/playground.html",
        ]:
            page.goto(url, wait_until="domcontentloaded")
            page.wait_for_timeout(150)
            ov = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            if ov > 1:
                errors.append(f"OVERFLOW_{vp_name}_{url}: +{ov}px")
        if vp_name == "mobile":
            page.goto("http://localhost:8765/web-dev-g2/#unit9/u9l1/0", wait_until="domcontentloaded")
            page.wait_for_timeout(150)
            # Drawer toggle
            page.locator(".menu-btn").click()
            page.wait_for_timeout(180)
            assert "sb-open-mobile" in (page.locator(".shell").get_attribute("class") or "")
            page.locator(".sb-close-btn").click()
            page.wait_for_timeout(150)
            # Mobile pane switcher check
            assert page.locator(".lc-pane-switch").is_visible(), "Missing mobile pane switcher"
            page.locator(".lc-pane-switch").get_by_role("button", name="Code Editor", exact=True).click()
            assert page.locator(".lc-main").get_attribute("data-pane") == "code"
            page.locator(".lc-pane-switch").get_by_role("button", name="Live Preview", exact=True).click()
            assert page.locator(".lc-main").get_attribute("data-pane") == "preview"
            page.locator(".lc-pane-switch").get_by_role("button", name="Split", exact=True).click()
            # Fullscreen expand check
            page.get_by_role("button", name="⛶ Expand").click()
            page.wait_for_timeout(120)
            assert "fullscreen" in (page.locator(".lc-card").get_attribute("class") or "")
            page.get_by_role("button", name="✕ Exit Fullscreen").click()

    page.set_viewport_size({"width": 1440, "height": 900})

    # Verify W3Schools Tryit features (default stacked, Side toggle, gutter white-space, Run, Dark toggle)
    page.goto("http://localhost:8765/web-dev-g2/#unit9/u9l1/0", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    assert "stacked" in (page.locator(".lc-main").get_attribute("class") or ""), "Expected stacked layout by default in book"
    ws = page.evaluate("getComputedStyle(document.querySelector('.lc-gutter')).whiteSpace")
    assert ws == "pre", f"Expected gutter whiteSpace pre, got {ws}"
    page.get_by_role("button", name="Run ❯").click()
    page.get_by_role("button", name="◫ Side").click()
    assert "stacked" not in (page.locator(".lc-main").get_attribute("class") or "")
    page.get_by_role("button", name="⊟ Stack").click()
    assert "stacked" in (page.locator(".lc-main").get_attribute("class") or "")
    page.get_by_role("button", name="◐ Dark").click()
    assert "dark-ed" in (page.locator(".lc-card").get_attribute("class") or "")
    assert page.get_by_role("button", name="⬇ .html").is_visible(), "Missing .html download button"

    # Verify Field Training (Git simulator + all 12 Sessions solutions pass)
    page.goto("http://localhost:8765/web-dev-g2/#training", wait_until="domcontentloaded")
    page.wait_for_timeout(200)
    page.get_by_role("button", name="Run Next Git Step →").click()
    ft_count = page.locator(".lc-card").count()
    assert ft_count == 12, f"Expected 12 Field Training labs, got {ft_count}"
    for i in range(ft_count):
        page.locator(".lc-card").nth(i).get_by_role("button", name="Show Solution").click()
        page.wait_for_timeout(150)
        cls = page.locator(".lc-card").nth(i).locator(".lc-fb").get_attribute("class") or ""
        assert "ok" in cls.split(), f"Field Lab {i} solution failed: {page.locator('.lc-card').nth(i).locator('.lc-fb').inner_text()}"

    # Verify Exams, Spot & Fix Bug (8/8) & Predict Output
    page.goto("http://localhost:8765/web-dev-g2/#exams", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    page.locator(".tf-row .opt").first.click()
    page.get_by_role("button", name="Check Matches ✓").click()
    page.get_by_role("button", name="Spot & Fix the Bug (8)").click()
    page.wait_for_timeout(200)
    dbg_count = page.locator(".lc-card").count()
    assert dbg_count == 8, f"Expected 8 Debug labs, got {dbg_count}"
    for i in range(dbg_count):
        page.locator(".lc-card").nth(i).get_by_role("button", name="Show Solution").click()
        page.wait_for_timeout(150)
        cls = page.locator(".lc-card").nth(i).locator(".lc-fb").get_attribute("class") or ""
        assert "ok" in cls.split(), f"Debug Lab {i} solution failed: {page.locator('.lc-card').nth(i).locator('.lc-fb').inner_text()}"
    page.get_by_role("button", name="Predict the Output (6)").click()
    page.wait_for_timeout(100)
    assert page.locator(".q").count() == 6

    # Verify All 5 Activities (Selector Target, Grid Garden, Flexbox Pond, JS Code Bot, Bootstrap Grid)
    page.goto("http://localhost:8765/web-dev-g2/#activities", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    assert page.locator(".act-card").count() == 5, "Expected 5 coding games in #activities"
    assert page.locator(".sel-stage").is_visible(), "Missing Selector Target stage"
    assert page.locator(".gg-board").is_visible(), "Missing Grid Garden board"
    assert page.locator(".fx-board").is_visible(), "Missing Flexbox Pond board"
    assert page.locator(".bot-board").is_visible(), "Missing JS Code Bot board"
    for idx, wait_ms, expected_txt in [
        (0, 150, "Exact Match"),
        (1, 150, "Level Cleared"),
        (2, 150, "Level Cleared"),
        (3, 850, "Goal Reached"),
        (4, 150, "Responsive Grid Perfect"),
    ]:
        page.locator(".act-card").nth(idx).get_by_role("button", name="Show Solution").click()
        page.wait_for_timeout(wait_ms)
        st_txt = page.locator(".act-card").nth(idx).locator(".vis-status").inner_text()
        assert expected_txt in st_txt, f"Game {idx} expected '{expected_txt}', got '{st_txt}'"

    # Verify VS Code Extensions & Emmet section
    page.goto("http://localhost:8765/web-dev-g2/#extensions", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    ext_total = page.locator(".ext-card").count()
    assert ext_total == 10, f"Expected 10 extensions, got {ext_total}"
    page.get_by_role("button", name="JavaScript", exact=True).click()
    assert page.locator(".ext-card").count() == 2
    page.get_by_role("button", name="ul>li*3", exact=True).click()
    assert "<ul>" in page.locator(".vis-code-live").inner_text()

    # Verify visual lab widgets render & respond across all 4 units
    for v_url, btn_label in [
        ("http://localhost:8765/web-dev-g2/#unit9/u9l1/0", "Next Request Step →"),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l2/2", 'colspan="2"'),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l2/3", "<iframe>"),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l4/2", "absolute"),
        ("http://localhost:8765/web-dev-g2/#unit10/u10l3/2", "Mobile Stack"),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l1/8", "==="),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l3/1", '.push("DOM")'),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l4/2", 'box.classList.toggle("pill")'),
        ("http://localhost:8765/web-dev-g2/#unit12/u12l2/1", "Mobile (xs < 576px)"),
        ("http://localhost:8765/web-dev-g2/#unit12/u12l3/3", "btn-outline-*"),
    ]:
        page.goto(v_url, wait_until="domcontentloaded")
        page.wait_for_timeout(120)
        assert page.locator(".vis-lab").is_visible(), f"Missing .vis-lab at {v_url}"
        page.locator(".vis-lab").get_by_role("button", name=btn_label).first.click()

    page.goto("http://localhost:8765/web-dev-g2/", wait_until="networkidle")
    meta = page.evaluate("""
      [UNIT_9, UNIT_10, UNIT_11, UNIT_12].map(u => ({
        uid: u.id,
        lessons: u.lessons.map(l => ({ lid: l.id, count: l.topics.length }))
      }))
    """)

    checked = 0
    sol_passed = 0
    sol_total = 0
    quiz_checked = False
    for u in meta:
        for l in u["lessons"]:
            for tidx in range(l["count"]):
                page.goto(f"http://localhost:8765/web-dev-g2/#{u['uid']}/{l['lid']}/{tidx}", wait_until="domcontentloaded")
                page.wait_for_timeout(120)
                checked += 1
                assert page.locator("section.block").first.is_visible(), f"Missing section.block at {u['uid']}/{l['lid']}/{tidx}"
                assert page.locator(".lc-card").is_visible(), f"Missing compiler at {u['uid']}/{l['lid']}/{tidx}"
                if not quiz_checked and page.locator(".q .opt").count() > 0:
                    page.locator(".q .opt").first.click()
                    page.wait_for_timeout(100)
                    assert page.locator(".q .fb.show").first.is_visible(), f"Missing .fb.show after clicking MCQ at {u['uid']}/{l['lid']}/{tidx}"
                    quiz_checked = True
                sol_btn = page.get_by_role("button", name="Show Solution")
                if sol_btn.count() > 0:
                    sol_total += 1
                    sol_btn.click()
                    page.wait_for_timeout(180)
                    fb = page.locator(".lc-fb").inner_text()
                    cls = page.locator(".lc-fb").get_attribute("class") or ""
                    if "ok" in cls.split():
                        sol_passed += 1
                    else:
                        errors.append(f"SOLUTION_NOT_OK at {u['uid']}/{l['lid']}/{tidx}: {fb}")

    assert quiz_checked, "Never tested an MCQ question"
    print(f"TOPICS_CHECKED: {checked} | SOLUTIONS_PASSED: {sol_passed}/{sol_total} | GLOSSARY: {g_count}")
    browser.close()

print("ERRORS:", len(errors))
for e in errors[:20]:
    print(e)
sys.exit(1 if errors else 0)

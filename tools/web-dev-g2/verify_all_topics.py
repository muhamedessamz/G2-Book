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

    # Verify Light Landing Page (root URL -> #home without sidebar)
    page.goto("http://localhost:8765/web-dev-g2/", wait_until="networkidle")
    assert page.locator(".landing-shell").is_visible(), "Root URL should open Light Landing Page"
    assert page.locator(".landing-paths .lp-card").count() == 3, "Expected 3 pathway cards on Landing Page"
    assert page.locator(".sidebar").count() == 0, "Sidebar should not clutter Landing Page"

    # Verify General Topics Hub (#general) & Detail Page
    page.goto("http://localhost:8765/web-dev-g2/#general", wait_until="domcontentloaded")
    page.wait_for_timeout(120)
    assert page.locator(".beyond-card").count() == 8, f"Expected 8 general topics, got {page.locator('.beyond-card').count()}"
    page.locator(".beyond-card").first.click()
    page.wait_for_timeout(140)
    assert page.locator(".return-bar").count() >= 1, "Missing return bar on General Topic detail page"
    assert page.locator(".lc-card").is_visible(), "Missing live compiler on General Topic detail page"

    # Verify Curriculum Extras Hub (#extras) + Topic Bottom Card -> Extra -> Exact Return Flow
    page.goto("http://localhost:8765/web-dev-g2/#extras", wait_until="domcontentloaded")
    page.wait_for_timeout(120)
    assert page.locator(".beyond-card").count() == 12, f"Expected 12 curriculum extras, got {page.locator('.beyond-card').count()}"

    page.goto("http://localhost:8765/web-dev-g2/#unit10/u10l3/0", wait_until="domcontentloaded")
    page.wait_for_timeout(140)
    assert page.locator(".extra-link-card").is_visible(), "Missing subtle Extra Topic card at bottom of u10l3/0"
    page.locator(".extra-link-card").get_by_role("button", name="Explore Extra Topic →").click()
    page.wait_for_timeout(140)
    assert "#extra/ex-fluid-clamp" in page.url, f"Expected #extra/ex-fluid-clamp, got {page.url}"
    assert page.locator(".lc-card").is_visible(), "Missing live compiler on Extra Topic page"
    page.locator(".return-bar button").first.click()
    page.wait_for_timeout(140)
    assert "#unit10/u10l3/0" in page.url, f"Return button did not go back to #unit10/u10l3/0, got {page.url}"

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
    pg_theme = page.locator("#pgThemeBtn")
    assert pg_theme.is_visible(), "Missing playground dark toggle"
    pg_theme.click()
    assert page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark", "Playground dark toggle failed"
    pg_theme.click()
    assert page.evaluate("document.documentElement.getAttribute('data-theme')") != "dark", "Playground dark toggle revert failed"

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

    # Verify zero progress-tracking / completion counters in DOM
    assert page.locator(".scorebar").count() == 0, "Tracking .scorebar still exists in DOM"
    sb_txt = page.locator(".sidebar").inner_text()
    assert "/109 topics" not in sb_txt and "done" not in sb_txt.lower(), f"Tracking text in sidebar: {sb_txt}"

    # Verify Dark Mode toggle
    theme_btn = page.get_by_role("button", name="Toggle dark theme")
    assert theme_btn.is_visible(), "Missing global Dark Mode toggle button"
    theme_btn.click()
    assert page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark", "Dark mode did not activate"
    theme_btn.click()
    assert page.evaluate("document.documentElement.getAttribute('data-theme')") != "dark", "Dark mode did not turn off"

    # Responsive checks on Desktop (1366), IDE (900), Tablet (768), and Mobile (390)
    for vp_name, vp in [
        ("desktop1366", {"width": 1366, "height": 850}),
        ("ide900", {"width": 900, "height": 800}),
        ("tablet", {"width": 768, "height": 1024}),
        ("mobile390", {"width": 390, "height": 844}),
    ]:
        page.set_viewport_size(vp)
        for url in [
            "http://localhost:8765/web-dev-g2/#home",
            "http://localhost:8765/web-dev-g2/#overview",
            "http://localhost:8765/web-dev-g2/#general",
            "http://localhost:8765/web-dev-g2/#extras",
            "http://localhost:8765/web-dev-g2/#extra/ex-fluid-clamp",
            "http://localhost:8765/web-dev-g2/#unit10/u10l1/1",
            "http://localhost:8765/web-dev-g2/#training",
            "http://localhost:8765/web-dev-g2/#exams",
            "http://localhost:8765/web-dev-g2/#activities",
            "http://localhost:8765/web-dev-g2/#extensions",
            "http://localhost:8765/web-dev-g2/#bootstrap",
            "http://localhost:8765/web-dev-g2/#glossary",
            "http://localhost:8765/web-dev-g2/playground.html",
        ]:
            page.goto(url, wait_until="domcontentloaded")
            page.wait_for_timeout(150)
            ov = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            if ov > 1:
                errors.append(f"OVERFLOW_{vp_name}_{url}: +{ov}px")
        if vp_name == "mobile390":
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

    # Verify Build It · 10 Guided Projects tab inside #training
    page.get_by_role("button", name="Build It · 10 Guided Projects").click()
    page.wait_for_timeout(150)
    assert page.locator(".lc-card").count() == 1, "Expected 1 active Build-It step compiler"
    page.locator(".lc-card").first.get_by_role("button", name="✓ Check Code").click()
    page.wait_for_timeout(150)
    assert "ok" not in (page.locator(".lc-card .lc-fb").first.get_attribute("class") or "").split(), "Build-It Step 1 starter should fail"
    page.locator(".lc-card").first.get_by_role("button", name="Show Solution").click()
    page.wait_for_timeout(150)
    assert "ok" in (page.locator(".lc-card .lc-fb").first.get_attribute("class") or "").split(), "Build-It Step 1 solution should pass"

    # Verify Exams, Spot & Fix Bug (22/22) & Predict Output (20)
    page.goto("http://localhost:8765/web-dev-g2/#exams", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    page.locator(".tf-row .opt").first.click()
    page.get_by_role("button", name="Check Matches ✓").click()
    assert page.locator(".fill-inp").count() == 3, "Expected 3 Code Completion fills in Unit Exam Part D"
    page.locator(".fill-actions button", has_text="Show Answer").first.click()
    assert "right" in (page.locator(".fill-inp").first.get_attribute("class") or "")
    page.get_by_role("button", name="Spot & Fix the Bug (22)").click()
    page.wait_for_timeout(200)
    dbg_count = page.locator(".lc-card").count()
    assert dbg_count == 22, f"Expected 22 Debug labs, got {dbg_count}"
    for i in range(dbg_count):
        page.locator(".lc-card").nth(i).get_by_role("button", name="Show Solution").click()
        page.wait_for_timeout(150)
        cls = page.locator(".lc-card").nth(i).locator(".lc-fb").get_attribute("class") or ""
        assert "ok" in cls.split(), f"Debug Lab {i} solution failed: {page.locator('.lc-card').nth(i).locator('.lc-fb').inner_text()}"
    page.get_by_role("button", name="Predict the Output (20)").click()
    page.wait_for_timeout(100)
    assert page.locator(".q").count() == 20
    page.get_by_role("button", name="Unit Assignments (8)").click()
    page.wait_for_timeout(160)
    asg_count = page.locator(".lc-card").count()
    assert asg_count == 8, f"Expected 8 Unit Assignments, got {asg_count}"
    for i in range(asg_count):
        page.locator(".lc-card").nth(i).get_by_role("button", name="✓ Check Code").click()
        page.wait_for_timeout(130)
        assert "ok" not in (page.locator(".lc-card").nth(i).locator(".lc-fb").get_attribute("class") or "").split(), f"Assignment {i} starter passed unexpectedly"
        page.locator(".lc-card").nth(i).get_by_role("button", name="Show Solution").click()
        page.wait_for_timeout(140)
        assert "ok" in (page.locator(".lc-card").nth(i).locator(".lc-fb").get_attribute("class") or "").split(), f"Assignment {i} solution failed"

    # Verify All 11 Activities (Selector Target, Grid Garden, Flexbox Pond, JS Code Bot, Bootstrap Grid, Fix Page, Declaration Deck, Shape Battle, Specificity Showdown, Eyeball, Render Match)
    page.goto("http://localhost:8765/web-dev-g2/#activities", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    assert page.locator(".games-hub-grid .game-hub-card").count() == 11, f"Expected 11 launcher cards in #activities hub, got {page.locator('.games-hub-grid .game-hub-card').count()}"
    assert page.locator(".act-card").count() == 11, f"Expected 11 coding games in #activities, got {page.locator('.act-card').count()}"
    assert page.locator(".sel-stage").is_visible(), "Missing Selector Target stage"
    assert page.locator(".gg-board").is_visible(), "Missing Grid Garden board"
    assert page.locator(".fx-board").is_visible(), "Missing Flexbox Pond board"
    assert page.locator(".bot-board").is_visible(), "Missing JS Code Bot board"
    for idx, wait_ms, expected_txt in [
        (0, 150, "Exact Match"),
        (1, 150, "Water covers every carrot cleanly"),
        (2, 150, "Every frog landed cleanly"),
        (3, 850, "Goal Reached"),
        (4, 150, "Responsive Grid Perfect"),
        (5, 150, "Page Fixed"),
        (6, 150, "Declaration Deck Matched"),
        (7, 150, "Shape Matched Target"),
        (9, 120, "Matched"),
        (10, 120, "All 4 pairs matched"),
    ]:
        page.locator(".act-card").nth(idx).get_by_role("button", name="Show Solution").click()
        page.wait_for_timeout(wait_ms)
        st_txt = page.locator(".act-card").nth(idx).locator(".vis-status").inner_text()
        assert expected_txt in st_txt, f"Game {idx} expected '{expected_txt}', got '{st_txt}'"
    # Game 8 = Specificity Showdown
    page.locator(".act-card").nth(8).locator(".spec-rule-btn").first.click()
    page.wait_for_timeout(120)
    assert "Rule A wins" in page.locator(".act-card").nth(8).locator(".vis-status").inner_text()

    # Verify VS Code Extensions, Emmet & UI Component Kit
    page.goto("http://localhost:8765/web-dev-g2/#extensions", wait_until="domcontentloaded")
    page.wait_for_timeout(150)
    ext_total = page.locator(".ext-card").count()
    assert ext_total == 10, f"Expected 10 extensions, got {ext_total}"
    assert page.locator(".uikit-card").count() == 4, "Expected 4 UI Component Kit cards"
    page.get_by_role("button", name="JavaScript", exact=True).click()
    assert page.locator(".ext-card").count() == 2
    page.get_by_role("button", name="ul>li*3", exact=True).click()
    assert "<ul>" in page.locator(".vis-code-live").first.inner_text()

    # Verify Bootstrap 5 Official Docs Cheat Sheet (#bootstrap)
    page.goto("http://localhost:8765/web-dev-g2/#bootstrap", wait_until="domcontentloaded")
    page.wait_for_timeout(200)
    assert page.locator(".bs-doc-card").count() == 16, f"Expected 16 Bootstrap doc sections, got {page.locator('.bs-doc-card').count()}"
    assert page.locator(".bs-doc-iframe").count() == 15, "Expected 15 live Bootstrap preview iframes"
    page.get_by_role("button", name="JS Plugins & Data API (3)").click()
    assert page.locator(".bs-doc-card").count() == 3
    page.get_by_role("button", name="All (16)").click()
    page.locator("input[aria-label='Search Bootstrap 5 docs']").fill("carousel")
    assert page.locator(".bs-doc-card").count() == 1

    # Verify Arabic toggle & Official Textbook Theory drawer across all 4 units
    for ar_url in [
        "http://localhost:8765/web-dev-g2/#unit9/u9l1/0",
        "http://localhost:8765/web-dev-g2/#unit10/u10l1/0",
        "http://localhost:8765/web-dev-g2/#unit11/u11l1/0",
        "http://localhost:8765/web-dev-g2/#unit12/u12l1/0",
    ]:
        page.goto(ar_url, wait_until="domcontentloaded")
        page.wait_for_timeout(120)
        assert page.locator(".book-theory-tgl").is_visible(), f"Missing Textbook Theory drawer at {ar_url}"
        page.locator(".book-theory-tgl").click()
        page.wait_for_timeout(80)
        assert page.locator(".book-theory-body").is_visible(), f"Textbook Theory body did not open at {ar_url}"
        page.locator(".bt-ar-wrap .ar-tgl").click()
        page.wait_for_timeout(60)
        assert page.locator('.bt-ar-wrap .ar-box[dir="rtl"]:visible').is_visible(), f"Textbook Theory Arabic toggle failed at {ar_url}"
        assert page.locator(".ar-tgl").count() >= 3, f"Missing Arabic toggles at {ar_url}"
        page.locator("section.block .ar-tgl").first.click()
        page.wait_for_timeout(80)
        assert page.locator('section.block .ar-box[dir="rtl"]:visible').first.is_visible(), f"RTL Arabic box did not expand at {ar_url}"
        code_ar_btn = page.get_by_role("button", name="شرح الكود بالعربي")
        assert code_ar_btn.is_visible(), f"Missing Arabic code explanation button at {ar_url}"
        code_ar_btn.click()
        page.wait_for_timeout(60)
        assert page.locator('section.block .ar-box[dir="rtl"]:visible').count() >= 2, f"Arabic code explanation did not open at {ar_url}"
        assert page.locator("section.video-slot iframe").is_visible(), f"Expected embedded YouTube video at {ar_url}"
        if page.locator(".vid-tabs button").count() >= 2:
            first_id = page.locator("section.video-slot").get_attribute("data-video-id")
            page.locator(".vid-tabs button").nth(1).click()
            second_id = page.locator("section.video-slot").get_attribute("data-video-id")
            assert first_id and second_id and first_id != second_id, f"Video instructor switcher failed at {ar_url}"

    # Verify Ctrl+K Command Palette & Architectural SVG Diagrams
    page.locator(".ctx-cmdk-btn").click()
    page.wait_for_timeout(80)
    assert page.locator(".cmdk-modal").is_visible(), "Command Palette modal did not open"
    page.locator(".cmdk-input").fill("Flexbox")
    page.wait_for_timeout(60)
    assert page.locator(".cmdk-item").count() >= 1, "Command Palette returned no results for Flexbox"
    page.keyboard.press("Escape")
    page.wait_for_timeout(60)
    assert page.locator(".cmdk-modal").count() == 0, "Command Palette did not close on Escape"

    for svg_url in [
        "http://localhost:8765/web-dev-g2/#unit9/u9l3/0",
        "http://localhost:8765/web-dev-g2/#unit10/u10l1/0",
        "http://localhost:8765/web-dev-g2/#unit10/u10l2/1",
        "http://localhost:8765/web-dev-g2/#unit11/u11l3/4",
        "http://localhost:8765/web-dev-g2/#unit11/u11l5/4",
        "http://localhost:8765/web-dev-g2/#unit12/u12l1/4",
    ]:
        page.goto(svg_url, wait_until="domcontentloaded")
        page.wait_for_timeout(120)
        assert page.locator(".vis-svg-box svg").first.is_visible(), f"Missing architectural SVG diagram at {svg_url}"

    # Verify visual lab widgets render & respond across all 4 units
    for v_url, btn_label in [
        ("http://localhost:8765/web-dev-g2/#unit9/u9l1/0", "Next Request Step →"),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l1/1", "3. Structure"),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l2/2", 'colspan="2"'),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l2/3", "<iframe>"),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l4/1", "clear: both on Footer"),
        ("http://localhost:8765/web-dev-g2/#unit9/u9l4/2", "absolute"),
        ("http://localhost:8765/web-dev-g2/#unit10/u10l2/3", "auto-fill"),
        ("http://localhost:8765/web-dev-g2/#unit10/u10l3/2", "Mobile Stack"),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l1/8", "==="),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l2/4", "Step Line ⏭"),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l3/1", '.push("DOM")'),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l3/2", "JS Object"),
        ("http://localhost:8765/web-dev-g2/#unit11/u11l4/2", 'box.classList.toggle("pill")'),
        ("http://localhost:8765/web-dev-g2/#unit12/u12l2/0", "container-fluid"),
        ("http://localhost:8765/web-dev-g2/#unit12/u12l2/1", "Mobile (xs < 576px)"),
        ("http://localhost:8765/web-dev-g2/#unit12/u12l3/3", "btn-outline-*"),
        ("http://localhost:8765/web-dev-g2/#unit12/u12l4/0", 'Toggle Collapse (data-bs-target="#faqBox")'),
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
    starter_failed = 0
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
                assert page.locator("section.video-slot").count() == 1, f"Missing .video-slot at {u['uid']}/{l['lid']}/{tidx}"
                if not quiz_checked and page.locator(".q .opt").count() > 0:
                    page.locator(".q .opt").first.click()
                    page.wait_for_timeout(100)
                    assert page.locator(".q .fb.show").first.is_visible(), f"Missing .fb.show after clicking MCQ at {u['uid']}/{l['lid']}/{tidx}"
                    quiz_checked = True
                sol_btn = page.get_by_role("button", name="Show Solution")
                chk_btn = page.get_by_role("button", name="✓ Check Code")
                if chk_btn.count() > 0:
                    chk_btn.click()
                    page.wait_for_timeout(140)
                    chk_cls = page.locator(".lc-fb").get_attribute("class") or ""
                    if "ok" not in chk_cls.split():
                        starter_failed += 1
                    else:
                        errors.append(f"STARTER_PASSED at {u['uid']}/{l['lid']}/{tidx}: {page.locator('.lc-fb').inner_text()}")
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
    print(f"TOPICS_CHECKED: {checked} | STARTER_MUST_FAIL: {starter_failed}/{sol_total} | SOLUTIONS_PASSED: {sol_passed}/{sol_total} | GLOSSARY: {g_count}")
    browser.close()

print("ERRORS:", len(errors))
for e in errors[:20]:
    print(e)
sys.exit(1 if errors else 0)

// Playwright verification: screenshots + layout/behaviour checks at 1440x900 and 390x844.
// Usage: npm run build && npm run screenshots
// Set BASE_URL to reuse an already-running preview server instead of spawning `vite preview`.
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

const PORT = 4173;
const BASE = process.env.BASE_URL || `http://localhost:${PORT}`;
const OUT = path.resolve("screenshots");
const failures = [];
const saved = [];
const notes = [];
const fail = (msg) => { failures.push(msg); console.log("  FAIL " + msg); };

let server;
async function startServer() {
  if (process.env.BASE_URL) return;
  server = spawn("npm", ["run", "preview", "--", "--port", String(PORT), "--strictPort"], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(BASE); if (r.ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("preview server did not start");
}

const imagesReady = (page) =>
  page.evaluate(async () => {
    await Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => {
      // Lazy images below the fold never fire load/error until fetched; force them (and cap the wait),
      // then put the attribute back so assertions on loading="lazy" still see the source value.
      const was = i.loading;
      i.loading = "eager";
      const done = () => { i.loading = was; clearTimeout(t); r(); };
      const t = setTimeout(done, 5000);
      i.onload = i.onerror = done;
      if (i.complete) done();
    })));
  });

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await imagesReady(page);
  await page.waitForTimeout(600);
}

// Scroll through the page so lazy images load, then return to the top.
async function loadLazy(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await imagesReady(page);
  await page.waitForTimeout(200);
}

async function open(page, hash) {
  await page.goto("about:blank");
  await page.goto(`${BASE}/#${hash}`, { waitUntil: "load" });
  await settle(page);
}

async function checkOverflow(page, label) {
  const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bw: document.body.scrollWidth }));
  if (r.sw > r.iw + 1 || r.bw > r.iw + 1) fail(`${label}: horizontal overflow scrollWidth=${r.sw} body=${r.bw} innerWidth=${r.iw}`);
}

async function record(page, name) {
  await page.screenshot({ path: path.join(OUT, name) });
  const dims = await page.evaluate(() => `${window.innerWidth}x${window.innerHeight} scrollW=${document.documentElement.scrollWidth}`);
  saved.push(`${name} (${dims})`);
  console.log("  saved", name);
}

// Viewport screenshot.
const shot = (page, name) => record(page, name);

// Full-content screenshot: grow the viewport to the document height so fixed
// headers and sticky bars render in place (Playwright fullPage drops fixed elements).
async function shotFull(page, name) {
  const size = page.viewportSize();
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  const height = Math.min(Math.max(docH, size.height), 3600);
  await page.setViewportSize({ width: size.width, height });
  await loadLazy(page);
  await settle(page);
  await record(page, name);
  await page.setViewportSize(size);
  await page.waitForTimeout(150);
}

function watchErrors(page, label) {
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push(e.message));
  return () => { for (const e of errs.splice(0)) fail(`${label}: console error: ${e}`); };
}

await rm(OUT, { recursive: true, force: true });
await mkdir(path.join(OUT, "desktop"), { recursive: true });
await mkdir(path.join(OUT, "mobile"), { recursive: true });
await startServer();
const browser = await chromium.launch({ channel: "chrome" });

try {
  /* ================= DESKTOP 1440x900 ================= */
  console.log("desktop 1440x900");
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    let stop = watchErrors(page, "desktop");

    // Home
    await open(page, "home");
    await checkOverflow(page, "desktop home");
    await shot(page, "desktop/01-home.png");
    if (!(await page.locator("h1", { hasText: "Khant Si Thu Phyo" }).isVisible())) fail("desktop home: h1 name not visible");
    const underline = await page.locator("h1 + p span").first().evaluate((el) => getComputedStyle(el).borderBottomColor);
    if (underline !== "rgb(24, 210, 110)") fail(`desktop home: highlight underline colour ${underline}`);
    if ((await page.locator("header:visible").count()) !== 0) fail("desktop home: top bar should not render on home");
    if (await page.locator("nav[aria-label=Mobile]").isVisible()) fail("desktop home: mobile tab bar visible on desktop");
    const nameFs = await page.locator("h1").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    notes.push(`home h1 font-size ${nameFs}px, subtitle ${await page.locator("h1 + p").evaluate((el) => parseFloat(getComputedStyle(el).fontSize))}px`);
    stop();

    // About
    await open(page, "about");
    stop = watchErrors(page, "desktop about");
    await checkOverflow(page, "desktop about");
    await shotFull(page, "desktop/02-about.png");
    for (const t of ["232", "521", "1,463", "15"]) if (!(await page.getByText(t, { exact: true }).first().isVisible())) fail(`desktop about: stat ${t} missing`);
    if (await page.getByText("TESTIMONIALS", { exact: true }).count()) fail("desktop about: empty testimonials block should stay hidden");
    if (await page.getByText("PhEmailone").count()) fail("desktop about: typo 'PhEmailone' still present");
    if (await page.getByText("City: City").count()) fail("desktop about: duplicated City still present");
    const bar = await page.locator('[role="progressbar"][aria-label="HTML"] > div').evaluate((el) => el.style.width);
    if (bar !== "100%") fail(`desktop about: HTML skill bar width ${bar}`);
    const photoBox = await page.locator('main img').first().boundingBox();
    if (!photoBox || Math.abs(photoBox.width - photoBox.height) > 1) fail(`desktop about: photo not square ${JSON.stringify(photoBox)}`);
    const headerBox = await page.locator("header:visible").boundingBox();
    if (!headerBox || Math.round(headerBox.height) !== 84) fail(`desktop about: header height ${headerBox?.height}`);
    stop();

    // Resume
    await open(page, "resume");
    stop = watchErrors(page, "desktop resume");
    await checkOverflow(page, "desktop resume");
    await shotFull(page, "desktop/03-resume.png");
    if (await page.getByText("Sumary").count()) fail("desktop resume: typo 'Sumary' still present");
    const resumeColBoxes = await page.locator("main section > div.mt-7 > div").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) }; }));
    if (resumeColBoxes.length !== 2) fail(`desktop resume: expected 2 columns, got ${resumeColBoxes.length}`);
    else if (resumeColBoxes[1].left < resumeColBoxes[0].right) fail(`desktop resume: columns not side by side ${JSON.stringify(resumeColBoxes)}`);
    else if (resumeColBoxes[1].width <= resumeColBoxes[0].width) fail(`desktop resume: experience column should be wider than the summary column ${JSON.stringify(resumeColBoxes)}`);
    const resumeGrid = await page.locator("main section > div.mt-7").evaluate((el) => getComputedStyle(el).display);
    if (resumeGrid !== "grid") fail(`desktop resume: layout wrapper should be a grid, got ${resumeGrid}`);
    const resHeads = (await page.locator("main h3").allTextContents()).map((t) => t.trim());
    if (JSON.stringify(resHeads) !== JSON.stringify(["Summary", "Education", "Professional Experience"])) fail(`desktop resume: headings ${JSON.stringify(resHeads)}`);
    if ((await page.locator("main h3 > span.bg-accent").count()) !== 3) fail("desktop resume: expected an accent bar on each section heading");
    if ((await page.locator("main ol").count()) !== 2) fail(`desktop resume: expected 2 timelines (education, experience), got ${await page.locator("main ol").count()}`);
    const resItems = await page.locator("main ol > li").count();
    if (resItems !== 4) fail(`desktop resume: expected 4 timeline entries, got ${resItems}`);
    const resDots = await page.locator("main ol > li > span.rounded-full").evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor));
    if (resDots.length !== 4 || resDots.some((c) => c !== "rgb(24, 210, 110)")) fail(`desktop resume: expected 4 accent timeline nodes, got ${JSON.stringify(resDots)}`);
    if ((await page.locator("main ol > li h4").count()) !== 4) fail("desktop resume: expected an h4 title per timeline entry");
    const resSummary = (await page.locator("main section > div.mt-7 > div").first().textContent()) || "";
    for (const s of ["ALICE BARKLEY", "Portland par 127, Orlando, FL", "(123) 456-7891", "alice.barkley@example.com"]) if (!resSummary.includes(s)) fail(`desktop resume: summary panel missing ${s}`);
    if (await page.locator("aside").count()) fail("desktop resume: sidebar must not render");
    stop();

    // Portfolio: all
    await open(page, "portfolio");
    stop = watchErrors(page, "desktop portfolio");
    await checkOverflow(page, "desktop portfolio");
    await shotFull(page, "desktop/04-portfolio-all.png");
    const countAll = await page.locator("main ul.grid > li").count();
    if (countAll !== 9) fail(`desktop portfolio: expected 9 items, got ${countAll}`);
    const gridCols = await page.locator("main ul.grid > li").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    if (gridCols !== 3) fail(`desktop portfolio: expected 3 grid columns, got ${gridCols}`);
    const firstCell = await page.locator("main ul.grid > li > button").first().boundingBox();
    if (firstCell && Math.abs(firstCell.width / firstCell.height - 4 / 3) > 0.03) fail(`desktop portfolio: cell ratio ${(firstCell.width / firstCell.height).toFixed(2)}`);
    const imgsOk = await page.locator("main ul.grid > li img").evaluateAll((els) => els.length === 9 && els.every((i) => i.getAttribute("loading") === "lazy" && i.complete && i.naturalWidth > 0));
    if (!imgsOk) fail("desktop portfolio: all 9 images should be lazy and loaded");
    const filterText = (await page.locator('[role="group"][aria-label="Filter works"] button').allTextContents()).map((t) => t.replace(/\s+/g, " ").trim());
    if (JSON.stringify(filterText) !== JSON.stringify(["All 9", "Web App 3", "Mobile App 2", "Cyber Sec 2", "CTF 2"])) fail(`desktop portfolio: filter labels/counts ${JSON.stringify(filterText)}`);
    const overlay = page.locator("main ul.grid > li > button > span").first();
    if ((await overlay.evaluate((el) => getComputedStyle(el).opacity)) !== "0") fail("desktop portfolio: hover overlay should be hidden at rest");
    await page.locator("main ul.grid > li > button").first().hover();
    await page.waitForTimeout(450);
    if ((await overlay.evaluate((el) => getComputedStyle(el).opacity)) !== "1") fail("desktop portfolio: hover overlay not shown on hover");
    const overlayText = (await overlay.textContent()) || "";
    if (!overlayText.includes("Task Board Web App") || !overlayText.toUpperCase().includes("WEB APP")) fail(`desktop portfolio: overlay text missing title/category (${overlayText})`);

    // Portfolio: filtered
    await page.getByRole("button", { name: "Mobile App", exact: true }).click();
    await page.waitForTimeout(300);
    const countFiltered = await page.locator("main ul.grid > li").count();
    if (countFiltered !== 2) fail(`desktop portfolio filter Mobile App: expected 2 items, got ${countFiltered}`);
    if ((await page.getByRole("button", { name: "Mobile App", exact: true }).getAttribute("aria-pressed")) !== "true") fail("desktop portfolio: active filter aria-pressed missing");
    if ((await page.getByRole("button", { name: "All", exact: true }).getAttribute("aria-pressed")) !== "false") fail("desktop portfolio: inactive filter aria-pressed should be false");
    const filteredAlts = await page.locator("main ul.grid > li img").evaluateAll((els) => els.map((e) => e.alt));
    if (JSON.stringify(filteredAlts) !== JSON.stringify(["Habit Tracker App", "Expense Tracker App"])) fail(`desktop portfolio filter Mobile App: unexpected titles ${JSON.stringify(filteredAlts)}`);
    await shot(page, "desktop/05-portfolio-filter-card.png");

    // Portfolio: lightbox (details, next/prev, keys, scroll lock, backdrop, Escape)
    await page.getByRole("button", { name: "All", exact: true }).click();
    await page.waitForTimeout(200);
    await page.locator("main ul.grid > li > button").first().click();
    await page.waitForSelector('[role="dialog"]');
    await page.waitForTimeout(350);
    await checkOverflow(page, "desktop portfolio lightbox");
    const dlg = await page.locator('[role="dialog"]').boundingBox();
    if (!dlg || dlg.x < 0 || dlg.y < 0 || dlg.x + dlg.width > 1440 || dlg.y + dlg.height > 900) fail(`desktop portfolio lightbox: dialog outside viewport ${JSON.stringify(dlg)}`);
    const lbImg = await page.locator('[role="dialog"] img').boundingBox();
    if (!lbImg || lbImg.width < 900) fail(`desktop portfolio lightbox: image should be large, got width ${lbImg?.width}`);
    const dialogText = async () => (await page.locator('[role="dialog"]').textContent()) || "";
    if (!(await dialogText()).includes("1 / 9") || !(await dialogText()).includes("Task Board Web App")) fail(`desktop portfolio lightbox: title/counter missing (${(await dialogText()).slice(0, 120)})`);
    if ((await page.evaluate(() => document.body.style.overflow)) !== "hidden") fail("desktop portfolio lightbox: body scroll not locked");
    await shot(page, "desktop/06-portfolio-lightbox.png");
    await page.getByRole("button", { name: "Next work" }).click();
    await page.waitForTimeout(250);
    if (!(await dialogText()).includes("2 / 9") || !(await dialogText()).includes("Vulnerability Lab")) fail(`desktop portfolio lightbox: Next did not advance (${(await dialogText()).slice(0, 120)})`);
    await shot(page, "desktop/07-portfolio-lightbox-next.png");
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(200);
    if (!(await dialogText()).includes("3 / 9")) fail("desktop portfolio lightbox: ArrowRight did not advance");
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(200);
    if (!(await dialogText()).includes("2 / 9")) fail("desktop portfolio lightbox: ArrowLeft did not go back");
    await page.getByRole("button", { name: "Previous work" }).click();
    await page.waitForTimeout(200);
    if (!(await dialogText()).includes("1 / 9")) fail("desktop portfolio lightbox: Previous did not go back");
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(200);
    if (!(await dialogText()).includes("9 / 9")) fail("desktop portfolio lightbox: ArrowLeft should wrap to the last item");
    await page.keyboard.press("Escape");
    await page.waitForSelector('[role="dialog"]', { state: "detached" });
    if ((await page.evaluate(() => document.body.style.overflow)) === "hidden") fail("desktop portfolio lightbox: body scroll still locked after close");
    await page.locator("main ul.grid > li > button").first().click();
    await page.waitForSelector('[role="dialog"]');
    await page.waitForTimeout(300);
    await page.mouse.click(8, 8);
    await page.waitForSelector('[role="dialog"]', { state: "detached" });
    stop();

    // Contact: empty + validation + missing endpoint
    await open(page, "contact");
    stop = watchErrors(page, "desktop contact");
    await checkOverflow(page, "desktop contact");
    await shotFull(page, "desktop/08-contact.png");
    await page.getByRole("button", { name: "Send Message" }).click();
    await page.waitForTimeout(150);
    const errCount = await page.locator("form p.text-red-400").count();
    if (errCount !== 4) fail(`desktop contact: expected 4 validation errors, got ${errCount}`);
    if ((await page.locator("#contact-name").getAttribute("aria-invalid")) !== "true") fail("desktop contact: aria-invalid not set on name");
    await shotFull(page, "desktop/09-contact-validation.png");
    // invalid email keeps the email error
    await page.fill("#contact-name", "Khant");
    await page.fill("#contact-email", "not-an-email");
    await page.fill("#contact-subject", "Hello");
    await page.fill("#contact-message", "Test message");
    await page.getByRole("button", { name: "Send Message" }).click();
    await page.waitForTimeout(150);
    const emailErr = await page.locator("#contact-email-error").textContent();
    if (!emailErr || !/valid email/i.test(emailErr)) fail(`desktop contact: invalid email not rejected (${emailErr})`);
    if ((await page.locator("form p.text-red-400").count()) !== 1) fail("desktop contact: expected only the email error");
    // valid data, no endpoint configured in this build -> missing-endpoint message
    await page.fill("#contact-email", "khant@example.com");
    await page.getByRole("button", { name: "Send Message" }).click();
    await page.waitForTimeout(300);
    const statusText = await page.locator("form p[role=alert], form p[role=status]").first().textContent().catch(() => "");
    if (!statusText || !/not configured/i.test(statusText)) fail(`desktop contact: expected missing-endpoint message, got "${statusText}"`);
    else notes.push(`missing-endpoint message: "${statusText.trim()}"`);
    await shotFull(page, "desktop/10-contact-missing-endpoint.png");
    stop();

    // Blog listing: vertical timeline (no sidebar)
    await open(page, "blog");
    stop = watchErrors(page, "desktop blog");
    await checkOverflow(page, "desktop blog");
    await shotFull(page, "desktop/11-blog.png");
    const tlItems = await page.locator("main ol > li").count();
    if (tlItems !== 5) fail(`desktop blog: expected 5 timeline entries, got ${tlItems}`);
    if ((await page.locator("main ul.grid").count()) !== 0) fail("desktop blog: old card grid should be gone");
    const tlLefts = await page.locator("main ol > li").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    if (tlLefts !== 1) fail(`desktop blog: timeline should be a single column, got ${tlLefts} left offsets`);
    const tlDates = await page.locator("main ol time").evaluateAll((els) => els.map((e) => e.getAttribute("datetime")));
    const sortedDates = [...tlDates].sort().reverse();
    if (tlDates.length !== 5 || JSON.stringify(tlDates) !== JSON.stringify(sortedDates) || tlDates[0] !== "2021-01-04") fail(`desktop blog: expected 5 entries newest-first, got ${JSON.stringify(tlDates)}`);
    const railColor = await page.locator("main ol").evaluate((el) => getComputedStyle(el).borderLeftColor);
    if (railColor !== "rgb(24, 210, 110)") fail(`desktop blog: timeline rail colour ${railColor}`);
    const tlNodes = await page.locator("main ol > li > span.rounded-full").count();
    if (tlNodes !== 5) fail(`desktop blog: expected 5 timeline nodes, got ${tlNodes}`);
    if ((await page.locator('main ol a[href^="#blog/"]').count()) !== 5) fail("desktop blog: expected 5 post links in the timeline");
    if ((await page.locator("main ol").getByText("Read more", { exact: true }).count()) !== 5) fail("desktop blog: expected a Read more label per post");
    const blogImgOk = await page.locator("main ol img").evaluateAll((els) => els.length === 1 && els.every((e) => e.complete && e.naturalWidth > 0));
    if (!blogImgOk) fail("desktop blog: post thumbnail missing or broken");
    if ((await page.locator("aside").count()) !== 0) fail("desktop blog: sidebar must not render on the listing");
    if ((await page.locator('a[href*="khantsithuphyo.github.io"]').count()) !== 0) fail("desktop blog: external live-blog link present");
    const headerBlog = await page.locator("header a", { hasText: "My Blog" }).first();
    if ((await headerBlog.getAttribute("href")) !== "#blog") fail(`desktop blog: header My Blog href is ${await headerBlog.getAttribute("href")}`);
    if ((await headerBlog.getAttribute("aria-current")) !== "page") fail("desktop blog: header My Blog not marked active");

    // Blog post + sidebar (only on this route)
    await page.locator("main ol a[href^='#blog/']").first().click();
    await page.waitForFunction(() => location.hash.startsWith("#blog/"));
    await settle(page);
    await checkOverflow(page, "desktop blog post");
    await shotFull(page, "desktop/12-blog-post.png");
    if ((await page.locator(".blog-body h2").count()) === 0) fail("desktop blog post: body has no headings");
    const aside = await page.locator("aside").boundingBox();
    const article = await page.locator("main article").boundingBox();
    if (!aside) fail("desktop blog post: sidebar aside missing");
    else if (!article || aside.x < article.x + article.width - 1) fail(`desktop blog post: sidebar not beside the article ${JSON.stringify({ aside, article })}`);
    if ((await page.locator("header a", { hasText: "My Blog" }).first().getAttribute("aria-current")) !== "page") fail("desktop blog post: header My Blog not marked active");
    // sidebar post link -> back / forward history
    const postHash = await page.evaluate(() => location.hash);
    const otherHref = (await page.locator("aside ul a").evaluateAll((els) => els.map((e) => e.getAttribute("href")))).find((h) => h !== postHash);
    await page.locator(`aside ul a[href="${otherHref}"]`).click();
    await page.waitForFunction((h) => location.hash === h, otherHref);
    await settle(page);
    await page.goBack();
    await page.waitForFunction((h) => location.hash === h, postHash);
    await settle(page);
    await page.goForward();
    await page.waitForFunction((h) => location.hash === h, otherHref);
    await settle(page);
    if (!(await page.locator("main article h2").first().isVisible())) fail("desktop blog post: article missing after history navigation");
    // unknown slug falls back to the listing without a sidebar
    await open(page, "blog/does-not-exist");
    if ((await page.locator("main ol > li").count()) !== 5 || (await page.locator("aside").count()) !== 0) fail("desktop blog: unknown slug should fall back to listing without sidebar");
    stop();

    // Sidebar only on post routes; My Blog is always internal; Services is gone
    for (const route of ["home", "about", "resume", "portfolio", "contact", "blog"]) {
      await open(page, route);
      if ((await page.locator("aside").count()) !== 0) fail(`desktop ${route}: sidebar must not render`);
      if ((await page.locator('a[href="#services"]').count()) !== 0) fail(`desktop ${route}: Services link still present`);
      if ((await page.getByRole("link", { name: "Services", exact: true }).count()) !== 0) fail(`desktop ${route}: Services nav link still present`);
      const anchors = await page.locator("a", { hasText: "My Blog" }).evaluateAll((els) => els.map((e) => ({ href: e.getAttribute("href"), target: e.getAttribute("target") })));
      if (anchors.length === 0) fail(`desktop ${route}: My Blog link missing`);
      for (const a of anchors) if (a.href !== "#blog" || a.target) fail(`desktop ${route}: My Blog link not internal ${JSON.stringify(a)}`);
    }
    await open(page, "services");
    if ((await page.locator("main").count()) !== 0 || !(await page.locator("h1", { hasText: "Khant Si Thu Phyo" }).isVisible())) fail("desktop #services: removed route should fall back to home");
    await ctx.close();
  }

  /* ================= MOBILE 390x844 ================= */
  console.log("mobile 390x844");
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    let stop = watchErrors(page, "mobile");

    // Home (viewport + full content)
    await open(page, "home");
    await checkOverflow(page, "mobile home");
    await shot(page, "mobile/01-home.png");
    if (!(await page.locator("nav[aria-label=Mobile]").isVisible())) fail("mobile home: bottom tab bar not visible");
    const tabLinks = await page.locator("nav[aria-label=Mobile] > *").evaluateAll((els) => els.map((e) => ({ h: Math.round(e.getBoundingClientRect().height), w: Math.round(e.getBoundingClientRect().width) })));
    if (tabLinks.length !== 5) fail(`mobile home: expected 5 tabs, got ${tabLinks.length}`);
    for (const t of tabLinks) if (t.h < 44 || t.w < 44) fail(`mobile home: tab touch target too small ${JSON.stringify(t)}`);
    if ((await page.locator("header:visible").count()) !== 0) fail("mobile home: compact top bar should not render on home");
    notes.push(`mobile home document height ${await page.evaluate(() => document.documentElement.scrollHeight)} (viewport 844)`);
    await shotFull(page, "mobile/01b-home-full.png");
    stop();

    // About
    await open(page, "about");
    stop = watchErrors(page, "mobile about");
    await checkOverflow(page, "mobile about");
    await shotFull(page, "mobile/02-about.png");
    const statCols = await page.locator("main section div.grid.grid-cols-2").first().evaluate((el) => new Set([...el.children].map((k) => Math.round(k.getBoundingClientRect().left))).size);
    if (statCols !== 2) fail(`mobile about: stats should be 2 columns, got ${statCols}`);
    const interestCols = await page.locator("main section ul.grid").first().evaluate((el) => new Set([...el.children].map((k) => Math.round(k.getBoundingClientRect().left))).size);
    if (interestCols !== 2) fail(`mobile about: interests should be 2 columns, got ${interestCols}`);
    const photoBox = await page.locator("main img").first().boundingBox();
    if (!photoBox || photoBox.width > 330) fail(`mobile about: photo should be single column, width=${photoBox?.width}`);
    const mobileHeader = await page.locator("header:visible").boundingBox();
    if (!mobileHeader || mobileHeader.height > 64) fail(`mobile about: compact top bar missing/too tall ${JSON.stringify(mobileHeader)}`);
    // long scroll: bottom bar stays pinned while scrolled to the bottom and never covers the last content
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(250);
    const barBox = await page.locator("nav[aria-label=Mobile]").boundingBox();
    if (!barBox || Math.abs(barBox.y + barBox.height - 844) > 1) fail(`mobile about: bottom bar not pinned at bottom after long scroll ${JSON.stringify(barBox)}`);
    const lastInterest = await page.locator("main ul.grid").first().locator("li").last().boundingBox();
    if (lastInterest && barBox && lastInterest.y + lastInterest.height > barBox.y - 1) fail("mobile about: last content hidden behind bottom bar");
    await shot(page, "mobile/03-about-scrolled-bottom.png");
    stop();

    // Resume
    await open(page, "resume");
    stop = watchErrors(page, "mobile resume");
    await checkOverflow(page, "mobile resume");
    await shotFull(page, "mobile/04-resume.png");
    const mResCols = await page.locator("main section > div.mt-7 > div").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    if (mResCols !== 1) fail(`mobile resume: columns should stack in one column, got ${mResCols} left offsets`);
    const mResItems = await page.locator("main ol > li").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { left: r.left, right: r.right, h: r.height }; }));
    if (mResItems.length !== 4) fail(`mobile resume: expected 4 timeline entries, got ${mResItems.length}`);
    for (const r of mResItems) if (r.left < 0 || r.right > 390 + 1) fail(`mobile resume: timeline entry overflows the viewport ${JSON.stringify(r)}`);
    if ((await page.locator("main ol > li > span.rounded-full").count()) !== 4) fail("mobile resume: expected 4 timeline nodes");
    if ((await page.locator("main h3 > span.bg-accent").count()) !== 3) fail("mobile resume: expected 3 section headings with accent bars");
    stop();

    // Portfolio
    await open(page, "portfolio");
    stop = watchErrors(page, "mobile portfolio");
    await checkOverflow(page, "mobile portfolio");
    await shotFull(page, "mobile/05-portfolio.png");
    const mobCols = await page.locator("main ul.grid > li").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    if (mobCols !== 2) fail(`mobile portfolio: expected 2 grid columns, got ${mobCols}`);
    const mobCards = await page.locator("main ul.grid > li > button").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
    if (mobCards.length !== 9) fail(`mobile portfolio: expected 9 items, got ${mobCards.length}`);
    for (const h of mobCards) if (h < 44) fail(`mobile portfolio: card touch target height ${h} < 44`);
    await page.locator("main ul.grid > li > button").first().click();
    await page.waitForSelector('[role="dialog"]');
    await page.waitForTimeout(350);
    await checkOverflow(page, "mobile portfolio lightbox");
    const dlg = await page.locator('[role="dialog"]').boundingBox();
    if (!dlg || dlg.x < 0 || dlg.y < 0 || dlg.x + dlg.width > 390 || dlg.y + dlg.height > 844) fail(`mobile lightbox: dialog outside viewport ${JSON.stringify(dlg)}`);
    if ((await page.evaluate(() => document.body.style.overflow)) !== "hidden") fail("mobile portfolio lightbox: body scroll not locked");
    await shot(page, "mobile/06-portfolio-lightbox.png");
    const mobDialogText = async () => (await page.locator('[role="dialog"]').textContent()) || "";
    if (!(await mobDialogText()).includes("1 / 9")) fail("mobile portfolio lightbox: counter missing");
    await page.getByRole("button", { name: "Next work" }).click();
    await page.waitForTimeout(250);
    if (!(await mobDialogText()).includes("2 / 9")) fail("mobile portfolio lightbox: Next did not advance");
    await checkOverflow(page, "mobile portfolio lightbox next");
    await shot(page, "mobile/06b-portfolio-lightbox-next.png");
    await page.getByRole("button", { name: "Close" }).click();
    await page.waitForSelector('[role="dialog"]', { state: "detached" });
    if ((await page.evaluate(() => document.body.style.overflow)) === "hidden") fail("mobile portfolio lightbox: body scroll still locked after close");
    stop();

    // More sheet + navigation through it (Services is removed)
    await page.locator("nav[aria-label=Mobile] button", { hasText: "More" }).click();
    await page.waitForSelector('[role="dialog"]');
    await page.waitForTimeout(400);
    await checkOverflow(page, "mobile more sheet");
    await shot(page, "mobile/07-more-sheet.png");
    const sheetLinks = (await page.locator('[role="dialog"] ul a').allTextContents()).map((t) => t.trim());
    if (JSON.stringify(sheetLinks) !== JSON.stringify(["Contact", "My Blog"])) fail(`mobile more sheet: links ${JSON.stringify(sheetLinks)}`);
    if ((await page.locator('[role="dialog"]').getByText("Services", { exact: true }).count()) !== 0) fail("mobile more sheet: Services should be gone");
    const sheetRows = await page.locator('[role="dialog"] ul a').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
    for (const h of sheetRows) if (h < 44) fail(`mobile more sheet: row height ${h} < 44`);
    const sheetBox = await page.locator('[role="dialog"]').boundingBox();
    if (!sheetBox || Math.abs(sheetBox.y + sheetBox.height - 844) > 1) fail(`mobile more sheet: sheet not anchored to bottom ${JSON.stringify(sheetBox)}`);

    // Contact via the sheet + validation on mobile
    stop = watchErrors(page, "mobile contact");
    await page.locator('[role="dialog"] a', { hasText: "Contact" }).click();
    await page.waitForSelector('[role="dialog"]', { state: "detached" });
    await page.waitForFunction(() => location.hash === "#contact");
    await settle(page);
    await checkOverflow(page, "mobile contact");
    await shotFull(page, "mobile/08-contact.png");
    await page.getByRole("button", { name: "Send Message" }).click();
    await page.waitForTimeout(150);
    if ((await page.locator("form p.text-red-400").count()) !== 4) fail("mobile contact: expected 4 validation errors");
    await shotFull(page, "mobile/09-contact-validation.png");
    const moreActive = await page.locator("nav[aria-label=Mobile] button[aria-expanded]").evaluate((el) => el.className.includes("text-accent"));
    if (!moreActive) fail("mobile contact: More tab should be highlighted for Contact");
    stop();

    // Blog via the More sheet (internal navigation, timeline listing has no sidebar)
    await page.locator("nav[aria-label=Mobile] button", { hasText: "More" }).click();
    await page.waitForSelector('[role="dialog"]');
    await page.locator('[role="dialog"] a', { hasText: "My Blog" }).click();
    await page.waitForSelector('[role="dialog"]', { state: "detached" });
    await page.waitForFunction(() => location.hash === "#blog");
    await settle(page);
    stop = watchErrors(page, "mobile blog");
    await checkOverflow(page, "mobile blog");
    await shotFull(page, "mobile/10-blog.png");
    if ((await page.locator("main ol > li").count()) !== 5) fail("mobile blog: expected 5 timeline posts");
    if ((await page.locator("main ul.grid").count()) !== 0) fail("mobile blog: old card grid should be gone");
    const mTlLefts = await page.locator("main ol > li").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    if (mTlLefts !== 1) fail(`mobile blog: timeline should be a single column, got ${mTlLefts} left offsets`);
    const mTlDates = await page.locator("main ol time").evaluateAll((els) => els.map((e) => e.getAttribute("datetime")));
    if (mTlDates.length !== 5 || JSON.stringify(mTlDates) !== JSON.stringify([...mTlDates].sort().reverse()) || mTlDates[0] !== "2021-01-04") fail(`mobile blog: expected 5 entries newest-first, got ${JSON.stringify(mTlDates)}`);
    if ((await page.locator("main ol > li > span.rounded-full").count()) !== 5) fail("mobile blog: expected 5 timeline nodes");
    const mTlRects = await page.locator("main ol > li").evaluateAll((els) => els.map((e) => e.getBoundingClientRect()));
    for (const r of mTlRects) if (r.right > 390 + 1 || r.left < 0) fail(`mobile blog: timeline entry overflows viewport ${JSON.stringify({ left: r.left, right: r.right })}`);
    const mTlLinks = await page.locator("main ol a[href^='#blog/']").evaluateAll((els) => els.map((e) => ({ h: Math.round(e.getBoundingClientRect().height), href: e.getAttribute("href") })));
    if (mTlLinks.length !== 5) fail(`mobile blog: expected 5 post links in the timeline, got ${mTlLinks.length}`);
    for (const l of mTlLinks) if (l.h < 44) fail(`mobile blog: timeline link touch target ${l.h}px < 44 (${l.href})`);
    if ((await page.locator("aside").count()) !== 0) fail("mobile blog: sidebar must not render on the listing");
    if ((await page.locator('a[href*="khantsithuphyo.github.io"]').count()) !== 0) fail("mobile blog: external live-blog link present");
    const moreActiveBlog = await page.locator("nav[aria-label=Mobile] button[aria-expanded]").evaluate((el) => el.className.includes("text-accent"));
    if (!moreActiveBlog) fail("mobile blog: More tab should be highlighted on blog routes");

    // Blog post: sidebar stacks below the article
    await page.locator("main ol a[href^='#blog/']").first().click();
    await page.waitForFunction(() => location.hash.startsWith("#blog/"));
    await settle(page);
    await checkOverflow(page, "mobile blog post");
    await shotFull(page, "mobile/11-blog-post.png");
    const mAside = await page.locator("aside").boundingBox();
    const mArticle = await page.locator("main article").boundingBox();
    if (!mAside || !mArticle) fail("mobile blog post: article or sidebar missing");
    else if (mAside.y < mArticle.y + mArticle.height - 1) fail(`mobile blog post: sidebar should stack below the article ${JSON.stringify({ mAside, mArticle })}`);
    const sideLinks = await page.locator("aside a").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
    for (const h of sideLinks) if (h < 44) fail(`mobile blog post: sidebar link height ${h} < 44`);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);
    await checkOverflow(page, "mobile blog post (scrolled)");
    await page.locator("main article a", { hasText: "Back to blog" }).click();
    await page.waitForFunction(() => location.hash === "#blog");
    await settle(page);
    if ((await page.locator("aside").count()) !== 0) fail("mobile blog: sidebar still rendered after returning to the listing");
    stop();
    await ctx.close();
  }
} finally {
  await browser.close();
  if (server) server.kill();
}

console.log("\nSaved screenshots:");
for (const n of saved) console.log("  -", n);
if (notes.length) {
  console.log("\nNotes:");
  for (const n of notes) console.log("  -", n);
}
if (failures.length) {
  console.log(`\n${failures.length} check(s) FAILED:`);
  for (const f of failures) console.log("  -", f);
  process.exit(1);
}
console.log("\nAll checks passed.");

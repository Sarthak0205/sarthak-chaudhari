import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";
import { projects } from "../src/data/projects.js";
import { credentials } from "../src/data/credentials.js";
import { internship } from "../src/data/experience.js";
import { metadata, pages } from "../src/data/metadata.js";
import { variants, variantPath } from "../src/data/images.js";
import { colors, getButtonStyles } from "../src/ui/theme.js";

const sizes = [[375, 812], [430, 932], [768, 1024], [1366, 768], [1920, 1080]];
const routes = ["/", "/projects", "/experience", "/skills", "/credentials", "/resume", "/contact"];
const certificate = credentials.find(item => item.type === "certification");
const paper = credentials.find(item => item.type === "research-paper");
let server, browser, origin;

before(async () => {
  server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false }, logLevel: "error" });
  origin = "http://127.0.0.1:" + server.httpServer.address().port;
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  console.log("Chromium", browser.version());
});

after(async () => {
  await browser?.close();
  server?.httpServer.closeAllConnections();
  server?.httpServer.close();
});

async function openPage(t, width, height, reducedMotion = "reduce") {
  const page = await browser.newPage({
    baseURL: origin, viewport: { width, height }, hasTouch: width <= 768,
    isMobile: width <= 768, reducedMotion,
  });
  t.after(() => page.close());
  page.setDefaultTimeout(6000);
  return page;
}

async function go(page, path, status = 200) {
  const response = await page.goto(path, { waitUntil: "domcontentloaded" });
  assert.equal(response.status(), status, path);
  await page.locator("main h1").waitFor();
  assert.equal(await page.title(), metadata(path).title);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.evaluate(() => document.querySelector("link[rel=canonical]")?.href ?? null), metadata(path).canonical ?? null);
}

async function scan(page, label, incomplete) {
  if (!(await page.evaluate(() => Boolean(window.axe)))) {
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  }
  const result = await page.evaluate(async () => {
    const { violations, incomplete } = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
    });
    return {
      failures: violations.map(v => [v.id, v.nodes.map(node => [node.target, node.failureSummary])]),
      incomplete: incomplete.map(rule => rule.id),
    };
  });
  result.incomplete.forEach(rule => incomplete.add(rule));
  assert.deepEqual(result.failures, [], label + " " + JSON.stringify(result.failures));
}

async function checkLayout(page) {
  const failures = await page.evaluate(() => {
    const issues = [];
    if (document.documentElement.scrollWidth > innerWidth) issues.push("page overflow");
    for (const node of document.querySelectorAll("article, dialog, dialog div, .project-actions, button, nav")) {
      if (node.clientWidth && node.scrollWidth > node.clientWidth + 1) issues.push(node.outerHTML.slice(0, 100));
    }
    return issues;
  });
  assert.deepEqual(failures, [], page.url() + " " + JSON.stringify(failures));
}

async function checkImage(image) {
  await image.scrollIntoViewIfNeeded();
  const box = await image.evaluate(async node => {
    await node.decode();
    const rect = node.getBoundingClientRect();
    const parent = node.parentElement.getBoundingClientRect();
    return [rect.height, parent.height, rect.left, rect.right - innerWidth];
  });
  assert.ok(box[0] > 50 && box[1] >= box[0] - 1 && box[2] >= 0 && box[3] <= 1, JSON.stringify(box));
}

async function checkDialog(page) {
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  assert.ok(await dialog.evaluate(el => el.contains(document.activeElement)));
  await page.keyboard.press("Shift+Tab");
  assert.ok(await dialog.evaluate(el => [...el.querySelectorAll("button,a[href]")].at(-1) === document.activeElement));
  await page.keyboard.press("Tab");
  assert.ok(await dialog.evaluate(el => el.querySelector("button") === document.activeElement));
  await checkLayout(page);
  await checkImage(dialog.locator("img:not([aria-hidden])"));
  return dialog;
}

test("clean URLs, raw metadata, crawler resources and linked assets", async t => {
  const config = JSON.parse(readFileSync("vercel.json"));
  assert.equal(config.cleanUrls, true);
  assert.equal(config.trailingSlash, false);
  assert.equal(config.buildCommand, "npm run build");
  assert.equal(config.outputDirectory, "dist");
  assert.equal(config.rewrites, undefined);
  const site = "https://sarthak-chaudhari.vercel.app";
  const paths = [...routes, ...projects.map(p => "/projects/" + p.id)];
  const sitemap = await fetch(origin + "/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const parser = await openPage(t, 1366, 768);
  const urls = await parser.evaluate(xml => {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    if (doc.querySelector("parsererror") || doc.documentElement.namespaceURI !== "http://www.sitemaps.org/schemas/sitemap/0.9") {
      throw Error("Invalid sitemap");
    }
    return [...doc.querySelectorAll("urlset > url > loc")].map(loc => loc.textContent);
  }, await sitemap.text());
  assert.deepEqual(urls.sort(), paths.map(path => site + path).sort());
  const robots = await fetch(origin + "/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get("content-type"), /text\/plain/);
  assert.equal((await robots.text()).trim(), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml`);
  assert.equal(pages.size, paths.length);
  const titles = new Set();
  const descriptions = new Set();
  for (const path of paths) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type"), /text\/html/);
    // Parse the server response without executing React or allowing it to repair missing tags.
    const head = await parser.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const fields = {};
      for (const el of doc.head.querySelectorAll("meta[name], meta[property], link[rel=canonical]")) {
        const key = el.name || el.getAttribute("property") || el.rel;
        if (key in fields) throw Error("Duplicate " + key);
        fields[key] = el.content || el.getAttribute("href");
      }
      const schema = doc.querySelector('script[type="application/ld+json"]');
      const preloads = [...doc.querySelectorAll('link[rel="modulepreload"]')].map(el => el.getAttribute("href"));
      return { title: doc.title, fields, preloads, schema: schema && JSON.parse(schema.textContent) };
    }, await response.text());
    const fields = head.fields;
    assert.equal(head.preloads.some(url => url.includes("/Projects-")), path.startsWith("/projects"));
    assert.equal(head.preloads.some(url => url.includes("/ProjectDetailModal-")), path.startsWith("/projects/"));
    for (const url of head.preloads) {
      const chunk = await fetch(origin + url, { method: "HEAD" });
      assert.equal(chunk.status, 200);
      assert.match(chunk.headers.get("content-type"), /javascript/);
    }
    assert.equal(head.title, metadata(path).title);
    assert.equal(fields.canonical, site + path);
    assert.equal(fields.robots, "index,follow");
    assert.ok(fields.description);
    titles.add(head.title);
    descriptions.add(fields.description);
    assert.equal(fields["og:url"], site + path);
    assert.equal(fields["og:type"], "website");
    assert.ok(fields["twitter:card"]);
    for (const key of ["og:", "twitter:"]) {
      assert.equal(fields[key + "title"], head.title);
      assert.equal(fields[key + "description"], fields.description);
      assert.ok(fields[key + "image:alt"]);
      assert.equal(fields[key + "image"], fields["og:image"]);
    }
    const image = new URL(fields["og:image"]);
    assert.equal(image.origin, site);
    const asset = await fetch(origin + image.pathname, { method: "HEAD" });
    assert.equal(asset.status, 200);
    assert.match(asset.headers.get("content-type"), /image\//);
    if (path === "/") assert.equal(head.schema.mainEntity.name, "Sarthak Chaudhari");
    if (path === "/credentials") {
      assert.equal(head.schema.headline, paper.title);
      assert.equal(head.schema.identifier, "https://doi.org/" + paper.doi);
      assert.deepEqual(head.schema.author.map(person => person.name), paper.authors);
    }
  }
  assert.equal(titles.size, paths.length);
  assert.equal(descriptions.size, paths.length);
  for (const file of [internship.certificate, certificate.documentUrl, "/assets/S_Resume.pdf"]) {
    const response = await fetch(origin + file);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /application\/pdf/);
    assert.equal(Buffer.from(await response.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");
  }
  for (const [src, widths] of Object.entries(variants)) {
    for (const path of [src, ...widths.map(width => variantPath(src, width))]) {
      const response = await fetch(origin + path, { method: "HEAD" });
      assert.equal(response.status, 200, path);
      assert.match(response.headers.get("content-type"), /image\//);
    }
  }
  assert.equal((await fetch(origin + "/missing.png")).status, 404);
});

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("primary buttons, muted project labels and red text meet 4.5:1", t => {
  const button = getButtonStyles();
  assert.equal(button.color, "#fff");
  const stops = button.background.match(/#[0-9a-f]{6}/gi);
  assert.equal(stops.length, 2);
  const pairs = stops.map(stop => ["#ffffff", stop]);
  // Also cover a brighter surface than the project cards and the active nav tint.
  pairs.push([colors.textSoft, "#222222"], [colors.primary, "#3b2020"], [colors.textMuted, "#222222"]);
  for (const [foreground, background] of pairs) {
    const ratio = (luminance(foreground) + 0.05) / (luminance(background) + 0.05);
    t.diagnostic(`${foreground} on ${background} = ${ratio.toFixed(2)}:1`);
    assert.ok(ratio >= 4.5);
  }
});

for (const [width, height] of sizes) {
  test(`${width}×${height} routes, images, keyboard, evidence, dialogs and axe`, async t => {
    const page = await openPage(t, width, height);
    const errors = [];
    const incomplete = new Set();
    page.on("pageerror", err => errors.push(err.message));
    page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
    page.on("response", res => { if (res.status() >= 400) errors.push(res.url()); });
    for (const path of routes) {
      await go(page, path);
      if (path === "/resume") {
        const download = page.locator("a[download]");
        await download.waitFor();
        const [file] = await Promise.all([page.waitForEvent("download"), download.click()]);
        assert.equal(await file.failure(), null);
        assert.deepEqual(readFileSync(await file.path()), readFileSync("public/assets/S_Resume.pdf"));
      }
      if (path === "/experience") {
        assert.ok((await page.locator("main").innerText()).includes(internship.duration));
        assert.equal(await page.locator("main a").getAttribute("href"), internship.certificate);
      }
      await checkLayout(page);
      await scan(page, path, incomplete);
      for (const image of await page.locator("main img").all()) await checkImage(image);
      if (path === "/credentials") {
        assert.equal(await page.locator(".publication a").first().getAttribute("href"), paper.publicationUrl);
        await page.getByText("Certifications", { exact: true }).click();
        const opener = page.locator("button[aria-haspopup=dialog]");
        await opener.focus();
        await page.keyboard.press("Enter");
        const dialog = await checkDialog(page);
        await scan(page, "certificate", incomplete);
        assert.equal(await dialog.locator("a").getAttribute("href"), certificate.documentUrl);
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        assert.ok(await opener.evaluate(node => node === document.activeElement));
        await page.getByText("Research Papers", { exact: true }).click();
        assert.equal(await opener.count(), 0);
      }
    }
    for (const project of projects) {
      await go(page, "/projects/" + project.id);
      const dialog = await checkDialog(page);
      await scan(page, project.id, incomplete);
      const links = await dialog.locator("a").evaluateAll(nodes => nodes.map(n => n.getAttribute("href")));
      for (const link of [project.github, ...project.sources.map(s => s.href), project.live, project.api, project.docs].filter(Boolean)) {
        assert.ok(links.includes(link), link);
      }
      if (project.id === "trainwise") assert.match(await dialog.innerText(), /may overlap with training data/);
      for (const item of project.gallery || []) {
        const thumb = dialog.getByRole("button", { name: "View " + item.title + " screenshot" });
        await thumb.click();
        assert.equal(await thumb.getAttribute("aria-pressed"), "true");
        assert.equal(await dialog.locator(".case-image-link").getAttribute("href"), item.image);
        await checkImage(dialog.locator("img:not([aria-hidden])"));
      }
      await page.keyboard.press("Escape");
      await page.waitForURL(origin + "/projects");
      await dialog.waitFor({ state: "hidden" });
    }
    t.diagnostic("13 axe scans. Manual review flags " + [...incomplete].join(", "));
    assert.deepEqual(errors, []);
  });
}

// The URL changes before React replaces the outgoing page. Wait for the target
// tree and its layout effects, then require stable frames before measuring scroll.
async function settle(page, path, selector) {
  await page.waitForURL(origin + path);
  await page.locator(selector).waitFor();
  await page.locator("dialog[open]").waitFor({ state: "detached" });
  await page.waitForFunction(async expected => {
    if (document.title !== expected) return false;
    const position = () => [scrollY, document.body.scrollHeight, document.querySelector("main h1")?.getBoundingClientRect().top].join();
    const start = position();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return start === position();
  }, metadata(path).title);
}

for (const [width, height] of sizes.filter(([width]) => width <= 768)) {
  test(`${width}×${height} skip link, menu, scroll restoration and project history`, async t => {
    const page = await openPage(t, width, height);
    await go(page, "/");
    await page.keyboard.press("Tab");
    assert.ok(await page.locator(".skip-link").evaluate(node =>
      node === document.activeElement && getComputedStyle(node).outlineStyle === "solid"));
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.activeElement === document.querySelector("main"));
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
    const toggle = page.getByRole("button", { name: "Toggle navigation menu" });
    await toggle.tap();
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
    await page.keyboard.press("Escape");
    assert.equal(await toggle.getAttribute("aria-expanded"), "false");
    assert.ok(await toggle.evaluate(node => node === document.activeElement));
    await toggle.tap();
    await page.locator("nav a").first().tap();
    await settle(page, "/", "#about");
    assert.equal(await toggle.getAttribute("aria-expanded"), "false");
    await page.waitForFunction(() => document.activeElement === document.querySelector("main"));
    const previous = await page.evaluate(() => {
      scrollTo(0, 900);
      return scrollY;
    });
    assert.ok(previous > 0);
    await toggle.tap();
    await page.locator('nav a[href="/projects"]').tap();
    await settle(page, "/projects", "#projects");
    assert.equal(await page.evaluate(() => scrollY), 0);
    assert.equal(await toggle.getAttribute("aria-expanded"), "false");
    await page.getByRole("button", { name: "ML", exact: true }).click();
    assert.equal(await page.locator("article").count(), projects.filter(p => p.filterCategories.includes("ML")).length);
    const opener = page.locator("button[aria-haspopup=dialog]").first();
    await opener.focus();
    await page.keyboard.press("Enter");
    const dialog = await checkDialog(page);
    assert.equal(await page.title(), metadata("/projects/" + projects[0].id).title);
    await page.goBack();
    await settle(page, "/projects", "#projects");
    assert.ok(await opener.evaluate(node => node === document.activeElement));
    assert.equal(await page.getByRole("button", { name: "ML", exact: true }).getAttribute("aria-pressed"), "true");
    await page.goForward();
    await dialog.waitFor();
    await page.mouse.click(3, 3);
    await settle(page, "/projects", "#projects");
    await page.goBack();
    await settle(page, "/", "#about");
    await page.waitForFunction(y => Math.abs(scrollY - y) <= 2, previous);
    await page.locator(".featured-work button").first().tap();
    await dialog.waitFor();
    await page.keyboard.press("Escape");
    await settle(page, "/", "#about");
    await go(page, "/skills");
    await page.locator("main a[aria-haspopup=dialog]").first().tap();
    await dialog.waitFor();
    await dialog.locator("button").first().tap();
    await settle(page, "/skills", "#skills");
  });
}

test("contact destinations, clipboard success, denial and unavailable API", async t => {
  const page = await openPage(t, 375, 812);
  await go(page, "/contact");
  for (const [label, href] of Object.entries({
    Email: "mailto:csarthak013@gmail.com",
    GitHub: "https://github.com/Sarthak0205",
    LinkedIn: "https://www.linkedin.com/in/sarthak-chaudhari/",
  })) {
    assert.equal(await page.locator(`main a[href="${href}"]`).count(), 1);
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
      configurable: true, value: { writeText: async value => { window.copied = value; } },
    }));
    const copy = page.getByRole("button", { name: "Copy " + label });
    await copy.click();
    await page.getByText(label + " copied.").waitFor();
    const expected = href.replace("mailto:", "");
    assert.equal(await page.evaluate(() => window.copied), expected);
    await page.evaluate(missing => Object.defineProperty(navigator, "clipboard", {
      configurable: true, value: missing ? undefined : { writeText: async () => { throw Error("Denied"); } },
    }), label === "Email");
    await copy.click();
    assert.equal(await page.getByRole("textbox").inputValue(), expected);
    await checkLayout(page);
  }
});

test("unknown URLs, failed images and unavailable PDF have recovery actions", async t => {
  const page = await openPage(t, 1366, 768);
  for (const path of ["/missing", "/projects/unknown"]) {
    const raw = await fetch(origin + path);
    assert.equal(raw.status, 404);
    assert.match(await raw.text(), /name="robots" content="noindex"/);
    await go(page, path, 404);
    assert.equal(await page.locator("h1").innerText(), "Page not found");
    assert.equal(await page.locator('meta[name=robots]').getAttribute("content"), "noindex");
    await page.getByText("Browse projects").click();
    await page.locator("#projects").waitFor();
    assert.equal(await page.title(), metadata("/projects").title);
  }
  await page.route("**/responsive/Myself-*", route => route.abort());
  await go(page, "/");
  await page.waitForFunction(() => {
    const img = document.querySelector(".profile-portrait img");
    return img?.naturalWidth && img.currentSrc.endsWith("/assets/Myself.webp");
  });
  await page.route("**/assets/Myself.webp", route => route.abort());
  await page.reload();
  await page.locator(".profile-portrait [role=status]").waitFor();
  await page.route("**/assets/S_Resume.pdf", route => route.fulfill({ status: 404 }));
  await go(page, "/resume");
  await page.locator('[role=alert] a[href="/contact"]').waitFor();
  assert.equal(await page.locator("iframe").count(), 0);
});

test("missing lazy route chunk offers recovery and keeps navigation usable", async t => {
  const page = await openPage(t, 1366, 768, "no-preference");
  await page.route("**/assets/Skills-*.js", route => route.abort());
  await page.goto("/skills");
  await page.getByRole("alert").waitFor();
  await page.locator('nav a[href="/"]').first().click();
  await page.locator(".profile-hero").waitFor();
  assert.equal(await page.locator("[role=alert]").count(), 0);
});

test("animated navigation waits for the destination and restores the homepage", async t => {
  const page = await openPage(t, 1366, 768, "no-preference");
  await go(page, "/");
  const previous = await page.evaluate(() => {
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    return scrollY;
  });
  // Both pages show the paper. Only the credentials route has the filter.
  await page.locator('nav a[href="/credentials"]').click();
  await settle(page, "/credentials", '[aria-label="Filter credentials and publications"]');
  assert.equal(await page.evaluate(() => scrollY), 0);
  await page.goBack();
  await settle(page, "/", "#about");
  assert.ok(Math.abs(await page.evaluate(() => scrollY) - previous) <= 2);
});

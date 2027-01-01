import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.use({ baseURL: async ({}, use) => use(process.env.CLINIC_TEST_URL) });

test.beforeEach(async ({ page, context, baseURL }, info) => {
  if (info.title.startsWith("guest navigation")) return;
  const payload = { role: "user", kind: "access", exp: Math.floor(Date.now() / 1000) + 600 };
  const value = "header." + Buffer.from(JSON.stringify(payload)).toString("base64url") + ".signature";
  if (!info.title.startsWith("shared patient navigation")) {
    await context.addCookies([{ url: baseURL!, name: "accessToken", value, httpOnly: true }]);
  }
  let visit: unknown = null;
  await page.route("**/api/visits/current", route => {
    const request = route.request();
    if (request.method() === "PUT") visit = request.postDataJSON();
    if (request.method() === "DELETE") visit = null;
    return route.fulfill({ json: { success: true, data: visit } });
  });
});

test("guest navigation preserves visit selections and protects the portal", async ({ page }) => {
  for (const path of ["/book?doctor=ellis&service=implants", "/portal"]) {
    await page.goto(path);
    await expect(page.getByLabel("Mobile number")).toBeVisible();
    expect(new URL(page.url()).searchParams.get("next")).toBe(path);
  }
});

test("select care, book, reload, reschedule and cancel", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("link", { name: /^Dental implants / }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("implants");
  await page.getByRole("combobox", { name: "Dentist", exact: true }).selectOption("Dr. Sara Ellis");
  await page.getByRole("combobox", { name: "Visit date" }).selectOption({ index: 1 });
  await page.getByText("9:00 am", { exact: true }).click();
  await page.getByRole("button", { name: "Request a visit" }).click();
  await page.getByRole("link", { name: /Manage visit/ }).click();
  await expect(page).toHaveURL(/\/portal$/);
  await page.reload();
  const visit = page.locator("main");
  for (const value of ["Dental implants", "Dr. Sara Ellis", "9:00 am"]) await expect(visit).toContainText(value);
  await expect(visit.getByText("Emma")).toHaveCount(0);
  await page.getByRole("link", { name: /Reschedule/ }).click();
  await page.getByText("10:30 am", { exact: true }).click();
  await page.getByRole("button", { name: "Update request" }).click();
  await page.getByRole("link", { name: /Manage visit/ }).click();
  await expect(visit).toContainText("10:30 am");
  await page.getByText("Cancel request").click();
  await page.getByText("Keep visit").click();
  await expect(visit).toContainText("10:30 am");
  await page.getByText("Cancel request").click();
  await page.getByText("Confirm cancellation").click();
  await expect(page.getByText("Request cancelled")).toBeVisible();
  await page.reload();
  await expect(page.getByText("No visit requested")).toBeVisible();
});

test("menu, gallery keyboard controls and focus restoration", async ({ page, isMobile }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  if (isMobile) {
    await toggle.click();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await toggle.click();
  }
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.getByText("Explore", { exact: true }).click();
  await nav.getByText("Gallery").click();
  const opener = page.getByRole("button", { name: "Enlarge Reception" });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("Treatment room");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

for (const scheme of ["light", "dark"] as const) {
  test("layout and accessibility: " + scheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    for (const path of ["/", "/services", "/doctors", "/gallery", "/about", "/contact", "/book", "/portal", "/first-visit"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      if (scheme === "light") await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
      if (scheme === "light" && path === "/") {
        await expect(page.locator(".home-visit")).toHaveCSS("background-color", "rgb(255, 255, 255)");
      }
      if (path === "/") {
        const header = page.locator(".site-header");
        await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
        expect((await page.locator(".hero-backdrop").boundingBox())?.y).toBeLessThanOrEqual(1);
        await page.keyboard.press("PageDown");
        const pageColor = await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor);
        await expect(header).toHaveCSS("background-color", pageColor);
      }
      await expect(page.locator("[data-header-shell]")).toBeVisible();
      if (path === "/book") await expect(page.getByLabel("Type of care")).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(1);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const issues = violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => [n.target, n.failureSummary])]);
      if (issues.length) console.log(path, JSON.stringify(issues));
      expect.soft(issues, path).toHaveLength(0);
    }
  });
}

test("home interaction metrics and reverse page turn", async ({ page, isMobile }) => {
  await page.goto("/");
  const gaps = await page.locator(".hero, .home-overview > section, .footer-page").evaluateAll(slides =>
    slides.slice(1).map((slide, i) => slide.getBoundingClientRect().top - slides[i].getBoundingClientRect().bottom));
  expect(gaps.length).toBeGreaterThan(0);
  expect(gaps[0]).toBeGreaterThanOrEqual(18);
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual(0);
  await expect(page.locator(".home-overview > section").first()).toHaveCSS("overflow-y", isMobile ? "hidden" : "clip");
  await expect.poll(() => page.evaluate(() => {
    const nav = document.querySelector(".site-header")!.getBoundingClientRect();
    const scene = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scene-height"));
    return Math.abs(scene + Math.ceil(nav.height) - innerHeight);
  })).toBeLessThanOrEqual(1);
  await page.addScriptTag({ path: "node_modules/web-vitals/dist/web-vitals.iife.js" });
  await page.evaluate(() => {
    const vitals = (window as Window & { webVitals?: typeof import("web-vitals") }).webVitals!;
    const report = ({ name, value }: { name: string; value: number }) => {
      document.documentElement.dataset[name.toLowerCase()] = String(value);
    };
    vitals.onINP(report, { reportAllChanges: true });
    vitals.onCLS(report, { reportAllChanges: true });
    vitals.onLCP(report, { reportAllChanges: true });
  });
  await page.getByRole("button", { name: "Our Services" }).click();
  await page.getByRole("button", { name: "Reset Emma’s greeting" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-inp", /\d+/);
  await page.evaluate(() => {
    const faq = document.querySelector(".home-faq")!;
    window.scrollBy({ top: faq.getBoundingClientRect().top + 90, behavior: "instant" });
  });
  await expect.poll(() => page.evaluate(() => {
    const faq = document.querySelector(".home-faq")!.getBoundingClientRect();
    const header = document.querySelector(".site-header")!.getBoundingClientRect();
    return Math.max(faq.top - header.bottom, innerHeight - faq.bottom);
  })).toBeLessThanOrEqual(2);
  const shell = page.locator("[data-header-shell]");
  const shellRadius = await shell.evaluate(el => getComputedStyle(el).borderTopLeftRadius);
  console.log("Lab metrics", await page.evaluate(() => ({ ...document.documentElement.dataset })));
  await page.keyboard.press("End");
  const footer = page.locator("footer");
  await expect(footer).toBeInViewport();
  const pageColor = await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor);
  await expect(page.locator(".site-header")).toHaveCSS("background-color", pageColor);
  await expect(shell).toBeVisible();
  await expect(shell).toHaveCSS("border-top-left-radius", shellRadius);
  await page.keyboard.press("PageUp");
  const fold = page.locator("#page-fold");
  await expect(fold).toBeVisible();
  await expect(fold).toHaveCSS("clip-path", /^inset\(/);
  await expect(fold).toBeHidden();
  await expect(footer).not.toBeInViewport();
  await expect(page.locator(".home-faq")).toBeInViewport();
  await page.keyboard.press("PageDown");
  await expect(footer).toBeInViewport();
  const closingSlide = page.locator(".footer-page");
  await expect(closingSlide.getByRole("heading", { name: "Ready for your next checkup?" })).toBeInViewport();
  const planner = closingSlide.getByRole("button", { name: "Plan with Emma" });
  await planner.click();
  await expect(closingSlide.getByRole("dialog", { name: "Plan with Emma" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(planner).toBeFocused();
});

test("navigation and content fit narrow and tablet widths", async ({ page, isMobile }) => {
  for (const width of isMobile ? [320, 768] : [1152, 1360]) {
    await page.setViewportSize({ width, height: 740 });
    for (const path of ["/", "/book", "/portal", "/gallery", "/services", "/contact", "/doctors", "/about", "/first-visit"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      if (path === "/book") await expect(page.getByLabel("Type of care")).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect.soft(overflow, path + " at " + width).toBeLessThanOrEqual(1);
    }
  }
});

test("hero downloads one AVIF per picture and clinic photos decode", async ({ page, isMobile }) => {
  const requests: string[] = [];
  page.on("request", request => {
    if (request.resourceType() === "image") requests.push(decodeURIComponent(request.url()));
  });
  await page.goto("/");
  const pictures = page.locator(".hero picture img");
  await expect(pictures).toHaveCount(2);
  await pictures.evaluateAll(images => Promise.all(images.map(image => (image as HTMLImageElement).decode())));
  const hero = requests.filter(url => /\/(reception|emma)(-\d+)?\.(avif|webp)/.test(url));
  expect(hero).toHaveLength(2);
  expect(hero.every(url => url.endsWith(".avif"))).toBeTruthy();
  if (isMobile) {
    expect(hero.some(url => url.endsWith("reception-1080.avif"))).toBeTruthy();
    expect(hero.some(url => url.endsWith("emma-512.avif"))).toBeTruthy();
  }
  for (const path of ["/", "/gallery", "/doctors", "/contact", "/services", "/about"]) {
    if (path !== "/") await page.goto(path);
    const images = page.locator("main img");
    await expect(images.first()).toBeAttached();
    await images.evaluateAll(nodes => Promise.all(nodes.map(node => {
      const image = node as HTMLImageElement;
      image.loading = "eager";
      return image.decode().catch(() => { throw new Error("Failed to decode " + image.currentSrc + " on " + location.pathname); });
    })));
  }
});

test("booking stays visible and Emma announces only the answer", async ({ page, isMobile }) => {
  for (const width of isMobile ? [320, 375, 580] : [1024, 1440]) {
    await page.setViewportSize({ width, height: 740 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const header = page.locator(".site-header");
    await expect(header).toHaveAttribute("data-hero-overlay", "true");
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    expect((await page.locator(".hero-backdrop").boundingBox())?.y).toBeLessThanOrEqual(1);
    await expect(header.locator("[data-header-shell]")).toBeVisible();
    const cta = page.locator(".site-header").getByRole("link", { name: "Request a visit" });
    await expect(cta).toBeInViewport({ ratio: 1 });
    await expect(cta).toHaveText("Request a visit");
    await expect(page.locator("h1")).toBeInViewport({ ratio: 1 });
    expect(await page.locator("h1").evaluate(el => el.clientWidth)).toBeGreaterThan(80);
    const guide = page.locator(".hero-stage").getByRole("group", { name: "Ask Emma for help" });
    await expect(guide).toHaveCSS("backdrop-filter", /^blur\(/);
    expect(await guide.evaluate(el => parseFloat(getComputedStyle(el).borderTopLeftRadius))).toBeGreaterThanOrEqual(20);
    const inset = await guide.evaluate(el => {
      const bar = el.getBoundingClientRect();
      const stage = el.closest(".hero-stage")!.getBoundingClientRect();
      return Math.min(bar.left - stage.left, stage.right - bar.right, stage.bottom - bar.bottom);
    });
    expect(inset).toBeGreaterThanOrEqual(12);
    await expect(guide.getByRole("button")).toHaveCount(3);
    await expect.poll(async () => {
      const portrait = await page.locator(".emma-portrait").boundingBox();
      const bar = await guide.boundingBox();
      return portrait && bar ? portrait.y + portrait.height - bar.y : 0;
    }).toBeGreaterThan(30);
    const title = page.locator("#hero-title");
    const titleSize = await title.evaluate(el => getComputedStyle(el).fontSize);
    await guide.getByText("Opening hours").click();
    await expect(title).toHaveCSS("font-size", titleSize);
    await expect(page.getByRole("link", { name: "See reception details" })).toHaveAttribute("href", "#footer-reception");
    await expect(page.locator("#emma [aria-live]")).toHaveText("Monday to Friday, 9 am to 5 pm ET.");
    await expect(page.locator("#emma [aria-live]")).not.toHaveAttribute("aria-atomic", "true");
    const boxes = await page.locator("#emma, .hero [role=group]").evaluateAll(nodes =>
      nodes.map(el => el.getBoundingClientRect().toJSON()));
    expect(boxes[0].bottom).toBeLessThanOrEqual(boxes[1].top);
    await cta.click();
    await expect(page.getByRole("heading", { name: "Request a visit" })).toBeVisible();
    await page.getByRole("link", { name: /View sample contact details/ }).click();
    await expect(page).toHaveURL(/\/contact$/);
  }
});

test("Emma's banner links reach the requested sections", async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const guide = page.getByRole("group", { name: "Ask Emma for help" });
  const panel = page.locator("#emma");
  for (const [label, target] of [
    ["Our Services", "#care"],
    ["Find a dentist", "#home-doctors-title"],
    ["Opening hours", "#footer-reception"],
  ] as const) {
    const button = guide.getByRole("button", { name: label });
    if (isMobile) await button.tap();
    else await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const link = panel.getByRole("link");
    await expect(link).toHaveAttribute("href", target);
    if (isMobile) await link.tap();
    else await link.click();
    await expect(page.locator(target)).toBeInViewport();
    await expect(page.locator(target)).toBeFocused();
    await page.keyboard.press("Home");
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await panel.getByRole("button", { name: "Reset Emma’s greeting" }).click();
    await expect(panel.getByRole("button", { name: "Plan with Emma" })).toBeVisible();
  }
});

test("Emma suggests an editable time without saving it", async ({ page }) => {
  await page.goto("/");
  const start = page.locator(".hero").getByRole("button", { name: "Plan with Emma" });
  await start.click();
  const dialog = page.getByRole("dialog", { name: "Plan with Emma" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(start).toBeFocused();
  await start.click();
  await dialog.getByRole("combobox").selectOption("kids");
  const slot = dialog.getByText(/ · .* ET$/);
  await expect(slot).toContainText("9:00 am ET");
  const [date, time] = (await slot.innerText()).replace(" ET", "").split(" · ");
  const audit = await new AxeBuilder({ page }).include("dialog[open]").analyze();
  expect(audit.violations.map(v => v.id)).toEqual([]);
  await dialog.getByRole("link", { name: "Review visit" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("kids");
  await expect(page.getByRole("combobox", { name: "Visit date" })).toHaveValue(date);
  await expect(page.getByRole("radio", { name: time, exact: true })).toBeChecked();
  await page.getByText("10:30 am", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "10:30 am" })).toBeChecked();
  await page.goto("/portal");
  await expect(page.getByText("No visit requested")).toBeVisible();
});


test("the services slide starts below the header without showing the hero", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect.poll(async () => {
    const hero = await page.locator(".hero").boundingBox();
    const care = await page.locator("#care").boundingBox();
    return hero && care ? care.y - (hero.y + hero.height) : 0;
  }).toBeGreaterThanOrEqual(18);
  await page.keyboard.press("PageDown");
  await expect.poll(() => page.evaluate(() => {
    const headerBottom = document.querySelector(".site-header")!.getBoundingClientRect().bottom;
    const heroBottom = document.querySelector(".hero")!.getBoundingClientRect().bottom;
    const careTop = document.querySelector("#care")!.getBoundingClientRect().top;
    return Math.max(heroBottom - headerBottom, Math.abs(careTop - headerBottom));
  })).toBeLessThanOrEqual(2);
  await expect(page.locator("#page-fold")).toBeHidden();
  const pageColor = await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor);
  await expect(page.locator(".site-header")).toHaveCSS("background-color", pageColor);
  await page.keyboard.press("PageUp");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThanOrEqual(2);
  await expect(page.locator("#page-fold")).toBeHidden();
});

test("the services slide stays below the first viewport with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect.poll(() => page.locator("#care").evaluate(el =>
    el.getBoundingClientRect().top - innerHeight
  )).toBeGreaterThanOrEqual(12);
});

test("a mobile page turn follows the drag and can be cancelled", async ({ context, page, isMobile }) => {
  test.skip(!isMobile, "Requires a touch viewport");
  await page.setViewportSize({ width: 393, height: 742 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-mobile-pages", "");
  await page.evaluate(() => document.fonts.ready);
  const touch = await context.newCDPSession(page);
  const send = (type: "touchStart" | "touchMove" | "touchEnd", y?: number) =>
    touch.send("Input.dispatchTouchEvent", { type, touchPoints: y === undefined ? [] : [{ x: 190, y }] });
  const fold = page.locator("#page-fold");
  const crease = fold.locator("#page-edge");

  await send("touchStart", 590);
  await send("touchMove", 563);
  await expect(fold).toBeVisible();
  await send("touchEnd");
  await expect(fold).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(2);

  await send("touchStart", 590);
  await send("touchMove", 560);
  const first = await crease.getAttribute("points");
  await send("touchMove", 480);
  await expect(crease).not.toHaveAttribute("points", first!);
  await send("touchEnd");
  await expect(fold).toBeHidden();
  await expect.poll(() => page.evaluate(() => {
    const header = document.querySelector(".site-header")!.getBoundingClientRect();
    return Math.abs(document.querySelector("#care")!.getBoundingClientRect().top - header.bottom);
  })).toBeLessThanOrEqual(2);
  await touch.detach();
});

test("one swipe switches between the first visit and questions with an answer open", async ({ page, context, isMobile }) => {
  test.skip(!isMobile, "Requires a touch viewport");
  await page.goto("/#home-visit-title");
  await expect(page.locator("html")).toHaveAttribute("data-mobile-pages", "");
  const touch = await context.newCDPSession(page);
  const visit = page.locator(".home-visit");
  const faq = page.locator(".home-faq");
  const fold = page.locator("#page-fold");
  for (const [width, height] of [[393, 742], [320, 568], [360, 705], [667, 375], [640, 360]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    await visit.evaluate(el => window.scrollBy({
      top: el.getBoundingClientRect().top - document.querySelector(".site-header")!.getBoundingClientRect().bottom,
      behavior: "instant",
    }));
    await expect(visit).toBeInViewport({ ratio: .99 });
    for (const direction of [1, -1]) {
      const start = Math.round(height * .65);
      const point = (y: number) => [{ x: Math.round(width / 2), y }];
      await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(start) });
      for (const dy of [42, 85]) {
        await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(start - dy * direction) });
      }
      await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await expect(fold).toBeHidden();
      const destination = direction > 0 ? faq : visit;
      await expect(destination).toBeInViewport({ ratio: .99 });
      if (direction > 0) {
        await faq.locator("summary").first().tap();
        await expect(faq.locator("details[open]")).toHaveCount(1);
        await expect.poll(() => faq.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(2);
        await expect(faq.locator("summary").last()).toBeInViewport({ ratio: .99 });
      }
    }
    await faq.locator("details[open]").evaluate(el => { el.removeAttribute("open"); });
  }
  await touch.detach();
});

test("mobile sections fill the screen and longer content turns within its section", async ({ page, context, isMobile }) => {
  test.skip(!isMobile, "Requires a touch viewport");
  await page.setViewportSize({ width: 320, height: 660 });
  await page.goto("/#implant-title");
  await expect(page.locator("html")).toHaveAttribute("data-mobile-pages", "");
  await expect(page.locator("html")).toHaveCSS("overflow-y", "hidden");
  const sections = page.locator(".home-overview > section, .footer-page");
  const sizes = await sections.evaluateAll(elements => {
    const header = document.querySelector(".site-header")!.getBoundingClientRect().bottom;
    return elements.map(element => Math.abs(element.getBoundingClientRect().height - (innerHeight - header)));
  });
  expect(Math.max(...sizes)).toBeLessThanOrEqual(2);

  const implant = page.locator(".home-implant");
  await expect(implant).toHaveCSS("overflow-y", "hidden");
  await expect(implant.locator("svg").first().locator("..")).toHaveCSS("background-image", /48% 49%/);
  await implant.evaluate(el => {
    // Keep the overflow branch covered even when the real implant layout fits on one page.
    const continuation = document.createElement("div");
    continuation.setAttribute("aria-hidden", "true");
    continuation.style.minHeight = "160px";
    el.firstElementChild!.append(continuation);
    const headerBottom = document.querySelector(".site-header")!.getBoundingClientRect().bottom;
    window.scrollBy({ top: el.getBoundingClientRect().top - headerBottom, behavior: "instant" });
    el.scrollTop = 0;
  });
  await expect.poll(() => implant.evaluate(el => el.scrollHeight - el.clientHeight)).toBeGreaterThan(40);
  const pagePosition = await page.evaluate(() => window.scrollY);
  const touch = await context.newCDPSession(page);
  async function dragImplant(direction: number) {
    const y = direction > 0 ? 565 : 350;
    await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 160, y }] });
    for (const distance of [43, 75]) {
      await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 160, y: y - distance * direction }] });
    }
  }

  const abutment = implant.getByRole("button", { name: "Abutment", exact: true });
  await abutment.tap();
  await expect(abutment).toHaveAttribute("aria-pressed", "true");
  await dragImplant(1);
  await expect(page.locator("#page-fold")).toBeVisible();
  await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect(page.locator("#page-fold")).toBeHidden();
  await expect(implant).toHaveCount(1);
  await expect(abutment).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => implant.evaluate(el => el.scrollTop)).toBeGreaterThan(40);
  expect(await page.evaluate(() => window.scrollY)).toBe(pagePosition);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("overflow-y", "hidden");
  await page.keyboard.press("PageDown");
  await expect(page.locator("#dentures")).toBeInViewport({ ratio: .95 });
  await expect(page.locator("#page-fold")).toBeHidden();
  await touch.detach();
});

test("the checkup and footer fit on the final page", async ({ page, isMobile }) => {
  const viewports = isMobile
    ? [{ width: 320, height: 568 }, { width: 393, height: 742 }, { width: 667, height: 375 }]
    : [{ width: 1280, height: 680 }, { width: 1520, height: 728 }];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    if (isMobile) await expect(page.locator("html")).toHaveAttribute("data-mobile-pages", "");
    await page.evaluate(() => document.fonts.ready);
    await page.keyboard.press("End");
    const closingPage = page.locator(".footer-page");
    const overflow = await closingPage.evaluate(el => {
      const availableHeight = innerHeight - document.querySelector(".site-header")!.getBoundingClientRect().bottom;
      return el.scrollHeight - availableHeight;
    });
    expect(overflow, `${viewport.width} × ${viewport.height}`).toBeLessThanOrEqual(1);
    await expect(closingPage.getByRole("heading", { name: "Ready for your next checkup?" })).toBeInViewport();
    await expect(closingPage.getByRole("button", { name: "Plan with Emma" })).toBeInViewport();
    await expect(closingPage.getByRole("navigation", { name: "Footer navigation" })).toBeInViewport({ ratio: .99 });
    await expect(closingPage.getByText("hello@nivora.example")).toBeInViewport();
    const backToTop = closingPage.getByRole("link", { name: "Back to top" });
    await expect(backToTop).toBeInViewport({ ratio: .99 });
    await backToTop.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator("#main")).toBeFocused();
    await expect(page.locator(".site-header")).toHaveAttribute("data-hero-overlay", "true");
  }
});

test("the children's teeth animate automatically and booking stays reachable", async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/#kids");
  const section = page.getByRole("region", { name: "Children’s dentistry" });
  await section.scrollIntoViewIfNeeded();
  const heading = section.getByRole("heading", { name: "Children’s dentistry" });
  const marks = await heading.evaluate(el => ["::before", "::after"].map(pseudo => getComputedStyle(el, pseudo).maskImage));
  expect(marks).toEqual(["none", "none"]);
  const centerOffset = await heading.evaluate(el => {
    const title = el.getBoundingClientRect();
    const container = el.closest("section")!.getBoundingClientRect();
    return Math.abs(title.left + title.width / 2 - container.left - container.width / 2);
  });
  expect(centerOffset).toBeLessThanOrEqual(1);
  await expect(section.getByRole("button", { name: "Make them giggle" })).toHaveCount(0);
  const teeth = section.locator('svg > g > g:has(> use[href$="-laugh"])');
  await expect(teeth).toHaveCount(2);
  await expect(teeth.first()).toHaveCSS("animation-name", "kids-bump");
  await expect(teeth.first()).toHaveCSS("animation-play-state", "running");
  await expect(section.getByText("Before the visit", { exact: true })).toBeInViewport();
  await expect(section.getByText("At the clinic", { exact: true })).toBeInViewport();
  await expect(section.getByRole("link", { name: "Request a child’s checkup" })).toBeInViewport();
  if (isMobile) await expect.poll(() => section.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(teeth.first()).toHaveCSS("animation-name", "none");
  await section.getByRole("link", { name: "Request a child’s checkup" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("kids");
});

test("veneers and bonding are available in services and visit planning", async ({ page }) => {
  await page.goto("/#veneers");
  const section = page.getByRole("region", { name: "Veneers & composite bonding" });
  await expect(section.getByRole("heading", { name: "Porcelain veneers" })).toBeVisible();
  const comparison = section.getByRole("img", { name: /simulated before-and-after smiles/i });
  await comparison.scrollIntoViewIfNeeded();
  await comparison.evaluate((image: HTMLImageElement) => image.decode());
  await section.getByRole("link", { name: "Request a consultation" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("veneers");

  await page.goto("/services#veneers");
  await page.getByRole("link", { name: /^Veneers & composite bonding / }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("veneers");

  await page.goto("/");
  await page.locator(".hero").getByRole("button", { name: "Plan with Emma" }).click();
  const planner = page.getByRole("dialog", { name: "Plan with Emma" });
  await planner.getByRole("combobox").selectOption("veneers");
  await planner.getByRole("link", { name: "Review visit" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("veneers");
});

test("care cards use the new order and past visits still reopen", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#care .service-options a")).toHaveText([
    "Checkups & general care", "Preventive care", "Children’s dentistry", "Orthodontics",
    "Dental implants", "Dentures", "Cosmetic consultation", "Veneers & composite bonding",
  ]);
  await page.route("**/api/visits/current", route => route.fulfill({ json: { success: true, data: {
    service: "Cosmetic dentistry", doctor: "Dr. Sara Ellis", day: "Tue, Jan 8, 2030", time: "9:00 am",
  } } }));
  await page.goto("/portal");
  await page.getByRole("link", { name: /Reschedule/ }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("cosmetic");
});


test("the first visit guide connects Home to booking", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Read the first visit guide" }).click();
  await expect(page.getByRole("heading", { name: "Your first visit" })).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Request a visit", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Request a visit", exact: true })).toBeVisible();
});

test("shared patient navigation follows the current account", async ({ page, context, isMobile }) => {
  const header = page.locator("header.site-header");
  const openMobile = async () => {
    if (isMobile) await header.getByRole("button", { name: "Open menu" }).click();
  };
  await page.goto("/services");
  await page.locator('aside[aria-label="Emma introduces dental services"] img').evaluate((img: HTMLImageElement) => img.decode());
  await openMobile();
  await expect(header.locator('a[href="/portal"]')).toHaveCount(0);
  await expect(header.getByLabel("Patient links")).toHaveCount(0);
  await header.getByRole("link", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByLabel("Mobile number")).toBeVisible();
  const url = new URL(page.url()).origin;
  for (const role of ["user", "admin"]) {
    const claims = { role, kind: "access", exp: Math.floor(Date.now() / 1000) + 600 };
    const value = "header." + Buffer.from(JSON.stringify(claims)).toString("base64url") + ".signature";
    await context.addCookies([{ url, name: "accessToken", value, httpOnly: true }]);
    await page.goto("/account");
    await expect(page).toHaveURL(/\/portal$/);
    await expect(header).toHaveCount(0);
    await expect(page.locator(".site-footer")).toHaveCount(0);
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await openMobile();
    await expect(header.getByRole("link", { name: "My account" })).toHaveAttribute("href", "/portal");
    if (!isMobile && role === "admin") await header.getByLabel("Patient links").click();
    if (role === "user") await expect(header.getByLabel("Patient links")).toHaveCount(0);
    await expect(header.getByRole("link", { name: "Administration" })).toHaveCount(role === "admin" ? 1 : 0);
    await expect(header.getByRole("link", { name: "First visit guide" })).toHaveCount(0);
    await page.goto("/contact");
    await openMobile();
    await header.getByRole("link", { name: "My account" }).click();
    await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
    await expect(page).toHaveURL(/\/portal$/);
  }
  await page.goto("/contact");
  for (const width of isMobile ? [320, 390] : [1152, 1280, 1360, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await header.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});

test("guest navigation shows API error and success notifications", async ({ page }) => {
  let failed = true;
  await page.route("**/api/auth/send-code", route => route.fulfill(failed
    ? { status: 429, json: { message: "Please wait before retrying." } }
    : { json: { success: true } }));
  await page.goto("/login");
  await page.getByLabel("Mobile number").fill("+12125550155");
  const toast = page.locator("[data-api-toast]");
  await page.getByRole("button", { name: "Send code" }).click();
  await expect(toast).toHaveText("Please wait before retrying.");
  await toast.getByRole("button").click();
  await expect(toast).toHaveCount(0);
  failed = false;
  await page.getByRole("button", { name: "Send code" }).click();
  await expect(toast).toHaveText("Verification code sent.");
  await expect(toast).toHaveClass(/bg-green-700/);
  await expect(toast.locator("p")).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(page.getByLabel("Six-digit code")).toBeVisible();
});

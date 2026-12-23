import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.use({ baseURL: async ({}, use) => use(process.env.CLINIC_TEST_URL) });

test("select care, book, reload, reschedule and cancel", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("link", { name: /^Dental implants / }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("implants");
  await page.getByRole("combobox", { name: "Dentist", exact: true }).selectOption("Dr. Sara Ellis");
  await page.getByRole("combobox", { name: "Visit date" }).selectOption({ index: 1 });
  await page.getByText("9:00 am", { exact: true }).click();
  await page.getByRole("button", { name: "Book demo visit" }).click();
  await page.getByRole("link", { name: /Manage visit/ }).click();
  await expect(page).toHaveURL(/\/portal$/);
  await page.reload();
  const summary = page.locator("main dl");
  for (const value of ["Dental implants", "Dr. Sara Ellis", "9:00 am"]) await expect(summary).toContainText(value);
  await page.getByRole("link", { name: /Reschedule/ }).click();
  await page.getByText("10:30 am", { exact: true }).click();
  await page.getByRole("button", { name: "Replace demo visit" }).click();
  await page.getByRole("link", { name: /Manage visit/ }).click();
  await expect(summary).toContainText("10:30 am");
  await page.getByText("Cancel demo visit").click();
  await page.getByText("Keep visit").click();
  await expect(summary).toContainText("10:30 am");
  await page.getByText("Cancel demo visit").click();
  await page.getByText("Confirm cancellation").click();
  await expect(page.getByText("Demo visit cancelled")).toBeVisible();
  await page.reload();
  await expect(page.getByText("No demo visit booked")).toBeVisible();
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
  await page.getByRole("navigation", { name: "Main navigation" }).getByText("Gallery").click();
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
        await page.evaluate(() => window.scrollTo(0, 160));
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

test("home interaction metrics and reverse page turn", async ({ page }) => {
  await page.goto("/");
  const gaps = await page.locator(".hero, .home-overview > section, .footer-page").evaluateAll(slides =>
    slides.slice(1).map((slide, i) => slide.getBoundingClientRect().top - slides[i].getBoundingClientRect().bottom));
  expect(gaps.length).toBeGreaterThan(0);
  expect(gaps[0]).toBeGreaterThanOrEqual(18);
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual(0);
  await expect(page.locator(".home-overview > section").first()).toHaveCSS("overflow-y", "clip");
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
      return image.decode();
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
    const cta = page.locator(".site-header").getByRole("link", { name: "Book a demo" });
    await expect(cta).toBeInViewport({ ratio: 1 });
    await expect(cta).toHaveText("Book a demo");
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
    await expect(page.getByRole("heading", { name: "Demo booking" })).toBeVisible();
    await page.getByRole("link", { name: /View sample contact details/ }).click();
    await expect(page).toHaveURL(/\/contact$/);
  }
});

test("Emma suggests an editable demo time without saving it", async ({ page }) => {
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
  await dialog.getByRole("link", { name: "Review demo visit" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("kids");
  await expect(page.getByRole("combobox", { name: "Visit date" })).toHaveValue(date);
  await expect(page.getByRole("radio", { name: time, exact: true })).toBeChecked();
  await page.getByText("10:30 am", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "10:30 am" })).toBeChecked();
  await page.goto("/portal");
  await expect(page.getByText("No demo visit booked")).toBeVisible();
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

test("veneers and bonding are available in services and demo planning", async ({ page }) => {
  await page.goto("/#veneers");
  const section = page.getByRole("region", { name: "Veneers & composite bonding" });
  await expect(section.getByRole("heading", { name: "Porcelain veneers" })).toBeVisible();
  await section.getByRole("img", { name: /simulated before-and-after smiles/i }).evaluate(
    (image: HTMLImageElement) => image.decode()
  );
  await section.getByRole("link", { name: "Plan a demo consultation" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("veneers");

  await page.goto("/services#veneers");
  await page.getByRole("link", { name: /^Veneers & composite bonding / }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("veneers");

  await page.goto("/");
  await page.locator(".hero").getByRole("button", { name: "Plan with Emma" }).click();
  const planner = page.getByRole("dialog", { name: "Plan with Emma" });
  await planner.getByRole("combobox").selectOption("veneers");
  await planner.getByRole("link", { name: "Review demo visit" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("veneers");
});

test("care cards use the new order and past demo visits still reopen", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#care .service-options a")).toHaveText([
    "Checkups & general care", "Preventive care", "Children’s dentistry", "Orthodontics",
    "Dental implants", "Dentures", "Cosmetic consultation", "Veneers & composite bonding",
  ]);
  await page.evaluate(() => sessionStorage.setItem("nivora.demo.visit", JSON.stringify({
    service: "Cosmetic dentistry", doctor: "Dr. Sara Ellis", day: "Tue, Jan 8, 2030", time: "9:00 am",
  })));
  await page.goto("/portal");
  await page.getByRole("link", { name: /Reschedule/ }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("cosmetic");
});


test("the first visit guide connects Home to demo booking", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Read the first visit guide" }).click();
  await expect(page.getByRole("heading", { name: "Your first visit" })).toBeVisible();
  await page.getByRole("link", { name: "Book a demo visit", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Demo booking", exact: true })).toBeVisible();
});

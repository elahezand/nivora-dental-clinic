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
    for (const path of ["/", "/services", "/doctors", "/gallery", "/about", "/contact", "/book", "/portal"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready.then(() => true));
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
  console.log("Lab metrics", await page.evaluate(() => ({ ...document.documentElement.dataset })));
  await page.keyboard.press("End");
  const footer = page.locator("footer");
  await expect(footer).toBeInViewport();
  await page.keyboard.press("PageUp");
  const fold = page.locator("#page-fold");
  await expect(fold).toBeVisible();
  await expect(fold).toHaveCSS("clip-path", /^inset\(/);
  await expect(fold).toBeHidden();
  await expect(page.locator("[data-turning-page]")).toHaveCount(0);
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
    for (const path of ["/", "/book", "/portal", "/gallery", "/services", "/contact", "/doctors", "/about"]) {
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
    const cta = page.locator(".site-header").getByRole("link", { name: "Book a demo" });
    await expect(cta).toBeInViewport({ ratio: 1 });
    await expect(cta).toHaveText("Book a demo");
    await expect(page.locator("h1")).toBeInViewport({ ratio: 1 });
    expect(await page.locator("h1").evaluate(el => el.clientWidth)).toBeGreaterThan(80);
    const guide = page.getByRole("group", { name: "Ask Emma for help" });
    await expect(guide.getByRole("button")).toHaveCount(3);
    await expect.poll(async () => {
      const portrait = await page.locator(".emma-portrait").boundingBox();
      const bar = await guide.boundingBox();
      return portrait && bar ? Math.abs(portrait.y + portrait.height - bar.y) : Infinity;
    }).toBeLessThanOrEqual(1);
    await guide.getByText("Opening hours").click();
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
  await dialog.getByRole("button", { name: "Afternoon" }).click();
  const slot = dialog.locator("[aria-live]");
  await expect(slot).toContainText("pm ET");
  const first = await slot.innerText();
  await dialog.getByRole("button", { name: "Try another day" }).click();
  await expect(slot).not.toHaveText(first);
  const [date, time] = (await slot.innerText()).replace(" ET", "").split(" · ");
  const audit = await new AxeBuilder({ page }).include("dialog[open]").analyze();
  expect(audit.violations.map(v => v.id)).toEqual([]);
  await dialog.getByRole("link", { name: "Review demo visit" }).click();
  await expect(page.getByLabel("Type of care")).toHaveValue("kids");
  await expect(page.getByRole("combobox", { name: "Visit date" })).toHaveValue(date);
  await expect(page.getByRole("radio", { name: time, exact: true })).toBeChecked();
  await page.getByText("9:00 am", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "9:00 am" })).toBeChecked();
  await page.goto("/portal");
  await expect(page.getByText("No demo visit booked")).toBeVisible();
});

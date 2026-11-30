import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/treatments", "/gallery", "/about", "/contact", "/privacy"];

test.describe("every page", () => {
  for (const path of pages) {
    test(`${path} loads with one h1, a title, no console errors and no axe violations`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));

      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Posh Beauty/);
      expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBeTruthy();

      // Wait for entrance animations so contrast is measured on final colours.
      await page.waitForTimeout(1200);
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);

      // No horizontal scrolling at any viewport.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
});

test("all internal links resolve", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    hrefs.forEach((h) => seen.add(h.split("#")[0] || "/"));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("booking buttons point to the verified Instagram DM link", async ({ page }) => {
  await page.goto("/contact");
  const first = page.locator("#book a").first();
  await expect(first).toHaveAttribute("href", "https://ig.me/m/poshbeauty_klaudiazawrocka");
  await expect(first).toHaveAttribute("target", "_blank");
  await expect(first).toHaveAttribute("rel", /noopener/);
});

test("navigation works", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
    await toggle.click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Treatments" }).click();
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Treatments" }).click();
  }
  await expect(page).toHaveURL(/\/treatments$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Treatments");
});

test("gallery lightbox opens, navigates and closes", async ({ page }) => {
  await page.goto("/gallery");
  const thumbs = page.getByRole("button", { name: /^View larger/ });
  test.skip((await thumbs.count()) === 0, "No approved photos in content/gallery.json yet");

  await thumbs.first().click();
  const dialog = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img")).toBeVisible();
  if ((await thumbs.count()) > 1) {
    await expect(dialog).toContainText(`1 / ${await thumbs.count()}`);
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("2 /");
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("SEO files are served", async ({ request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/treatments");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toContain("image/png");
});

test("security headers are set", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("Instagram posts load only after consent, and the choice is remembered", async ({ page }) => {
  await page.goto("/gallery");
  // Nothing is requested from Instagram before consent.
  expect(await page.locator('script[src*="instagram.com"]').count()).toBe(0);
  await expect(page.locator(".instagram-media")).toHaveCount(0);

  await page.getByRole("button", { name: "Show Instagram posts" }).click();
  await expect(page.getByRole("list", { name: "Instagram posts" }).locator("li")).toHaveCount(12);

  await page.reload();
  await expect(page.getByRole("button", { name: "Show Instagram posts" })).toHaveCount(0);
  await expect(page.getByRole("list", { name: "Instagram posts" }).locator("li")).toHaveCount(12);
});

test("face areas selector switches content", async ({ page }) => {
  await page.goto("/#areas");
  const tabs = page.getByRole("tablist", { name: "Face areas" }).getByRole("tab");
  await expect(tabs).toHaveCount(4);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  const panel = page.getByRole("tabpanel");
  await expect(panel.getByRole("link", { name: "Dermal Filler" })).toBeVisible();
  await tabs.nth(1).press("ArrowDown");
  await expect(tabs.nth(2)).toBeFocused();
  await expect(panel.getByRole("link", { name: "Anti-wrinkle Consultation" })).toBeVisible();
  await panel.getByRole("link", { name: "Anti-wrinkle Consultation" }).click();
  await expect(page).toHaveURL(/\/treatments#price-anti-wrinkle-consultation$/);
  await expect(page.locator("#price-anti-wrinkle-consultation")).toBeVisible();
});

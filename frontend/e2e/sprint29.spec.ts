import { expect, test, type Page } from "@playwright/test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import unchanged from "./sprint29.unchanged.json" with { type: "json" };
import { auditControls } from "./sprint29.probe";
import { chooseTab, gold, openMenu } from "./sprint29.data";

const settingNames = ["eBay connection", "Connection health", "Listing defaults", "Publishing recovery", "Fees & profit engine", "AI provider", "Order triage", "Audit log"];
const profitNames = ["Ledger", "Charts & trends", "Accountant export"];
async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
}
async function usable(page: Page, control: ReturnType<Page["locator"]>) {
  await control.scrollIntoViewIfNeeded();
  await expect(control).toBeVisible(); await expect(control).toBeEnabled();
  const box = await control.boundingBox(); expect(box!.width).toBeGreaterThan(0); expect(box!.height).toBeGreaterThan(0);
}

test("all original 256 inventory IDs remain; the six deferred screens and Sprint26 gate are byte unchanged", () => {
  expect(auditControls).toHaveLength(256); expect(new Set(auditControls.map(row => row.id)).size).toBe(256);
  const files = new Set(auditControls.filter(row => ["listings", "lots", "lot-detail", "buy", "orders", "add"].includes(row.screen)).map(row => row.source));
  for (const file of ["SPRINT26_CONTROL_INVENTORY.md", "frontend/e2e/sprint26.spec.ts", "frontend/src/features/inventory/reachabilityInventory.test.ts", "frontend/src/features/inventory/ItemDetail.reachability.test.tsx", ...files]) {
    const current = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
    expect(createHash("sha256").update(current).digest("hex"), file).toBe((unchanged as Record<string, string>)[file]);
  }
});

test("Items page/filter URL survives item navigation, Back, Forward and invalid page values", async ({ page }) => {
  const proof = await openMenu(page, "/inventory?status=listed&page=2", { paginated: true });
  await expect(page.getByRole("heading", { name: "Items", exact: true })).toBeVisible();
  await expect(page.getByLabel("Status", { exact: true })).toHaveValue("listed");
  await page.locator(`main a[href="/inventory/${gold.id}"]`).click();
  await page.evaluate(() => (window as any).s29Back());
  await expect(page.getByTestId("destination")).toHaveText("/inventory?status=listed&page=2");
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await expect(page.getByTestId("destination")).toContainText("page=1");
  await page.evaluate(() => (window as any).s29Back());
  await expect(page.getByTestId("destination")).toContainText("page=2");
  await page.evaluate(() => (window as any).s29Forward());
  await expect(page.getByTestId("destination")).toContainText("page=1");
  await page.evaluate(() => (window as any).s29Back());
  await page.getByLabel("Condition", { exact: true }).selectOption("ungraded");
  await expect(page.getByTestId("destination")).not.toContainText("page=");
  expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true); expect(proof.errors).toEqual([]);
});

test("invalid Items page values safely request page one", async ({ page }) => {
  for (const value of ["0", "-1", "not-a-number", "2.5"]) {
    const proof = await openMenu(page, `/inventory?page=${value}`, { paginated: true });
    await expect(page.getByRole("button", { name: "Previous", exact: true })).toBeDisabled();
    expect(proof.calls.some(call => /\/api\/items\/\?.*page=1(?:&|$)/.test(call))).toBe(true);
    expect(proof.errors).toEqual([]);
  }
});

test("tab keyboard navigation retains filters and never invokes an action", async ({ page }) => {
  const proof = await openMenu(page, "/profit?range=this_month&chart_channel=manual");
  await page.getByRole("tab", { name: "Ledger", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Charts & trends", exact: true })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Accountant export", exact: true })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("destination")).toContainText("range=this_month");
  await expect(page.getByTestId("destination")).toContainText("chart_channel=manual");
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: "Ledger", exact: true })).toBeFocused();
  expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true);
});

test("Profit keeps dirty adjustments, independent filters and every panel mounted across tabs and Back", async ({ page }) => {
  const proof = await openMenu(page, "/profit?range=this_month");
  const visible = page.locator('summary:visible').filter({ hasText: "Record fee adjustment" }).first();
  await visible.click();
  const form = visible.locator("..");
  await form.getByLabel("Signed fee change", { exact: true }).fill("0.01");
  await form.locator("textarea").fill("Unsaved audit reason");
  const original = await form.locator("textarea").evaluate(el => { (window as any).s29Dirty = el; return true; }); expect(original).toBe(true);
  await chooseTab(page, "Charts & trends");
  await page.getByRole("group", { name: "Chart filters" }).getByRole("combobox", { name: "Range", exact: true }).selectOption("custom");
  await page.getByLabel("Start", { exact: true }).fill("2026-01-01");
  await chooseTab(page, "Accountant export");
  const csv = page.getByRole("link", { name: "Download CSV" }); await usable(page, csv);
  expect(await csv.getAttribute("href")).not.toContain("chart_");
  await chooseTab(page, "Ledger");
  await expect(form.locator("textarea")).toHaveValue("Unsaved audit reason");
  expect(await form.locator("textarea").evaluate(el => el === (window as any).s29Dirty)).toBe(true);
  await chooseTab(page, "Charts & trends"); await expect(page.getByLabel("Start", { exact: true })).toHaveValue("2026-01-01");
  await page.evaluate(() => (window as any).s29Back());
  await expect(page.getByRole("tab", { name: "Ledger", exact: true })).toHaveAttribute("aria-selected", "true");
  expect(await page.getByRole("tabpanel", { includeHidden: true }).count()).toBe(3);
  expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true); expect(proof.errors).toEqual([]);
});

test("Settings keeps AI, defaults, fee revision and queue buffers mounted; switching never invokes actions", async ({ page }) => {
  const proof = await openMenu(page, "/settings/ebay", { urgent: true });
  await expect(page.getByText("eBay is disconnected.", { exact: false }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Open publishing recovery", exact: true })).toBeVisible();
  const attention = page.locator(".menu-urgent");
  expect(await attention.evaluate(el => !!(el.compareDocumentPosition(document.querySelector('.menu-tabs-shell')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await chooseTab(page, "AI provider"); await page.getByLabel("Model", { exact: true }).fill("Unsaved model");
  await expect(page.locator('input[type="password"]')).toHaveValue("");
  await chooseTab(page, "Listing defaults"); await page.locator('[aria-label="Listing defaults"] button').filter({ hasText: "Gold" }).first().click();
  await page.getByLabel("Default format", { exact: true }).selectOption("auction");
  await chooseTab(page, "Fees & profit engine"); await page.getByRole("button", { name: "Create revised calendar", exact: true }).click();
  await page.getByLabel("Version label", { exact: true }).fill("Unsaved version");
  await chooseTab(page, "Order triage"); await page.getByLabel("Item ID", { exact: true }).fill("Unsaved item reference");
  for (const name of settingNames) await chooseTab(page, name);
  await chooseTab(page, "AI provider"); await expect(page.getByLabel("Model", { exact: true })).toHaveValue("Unsaved model");
  await chooseTab(page, "Listing defaults"); await expect(page.getByLabel("Default format", { exact: true })).toHaveValue("auction");
  await chooseTab(page, "Fees & profit engine"); await expect(page.getByLabel("Version label", { exact: true })).toHaveValue("Unsaved version");
  await chooseTab(page, "Order triage"); await expect(page.getByLabel("Item ID", { exact: true })).toHaveValue("Unsaved item reference");
  expect(await page.getByRole("tabpanel", { includeHidden: true }).count()).toBe(8);
  expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true); expect(proof.errors).toEqual([]);
});

test("section scroll arrows and urgent links reach the named Settings section without actions", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  const proof = await openMenu(page, "/settings/ebay", { urgent: true });
  const strip = page.locator(".menu-tabs");
  await page.getByRole("button", { name: "Scroll sections right", exact: true }).click();
  await expect.poll(() => strip.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Scroll sections left", exact: true }).click();
  await expect.poll(() => strip.evaluate(el => el.scrollLeft)).toBe(0);
  for (const [link, tab] of [["Open publishing recovery", "Publishing recovery"], ["Open eBay connection", "eBay connection"], ["Review duplicate orders", "Order triage"]]) {
    await page.getByRole("link", { name: link, exact: true }).click();
    await expect(page.getByRole("tab", { name: tab, exact: true })).toHaveAttribute("aria-selected", "true");
  }
  expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true);
  expect(proof.errors).toEqual([]);
});

for (const [entry, selected, heading] of [
  ["/profit?range=this_month#profit-summary", "Ledger", "Realised profit"],
  ["/profit#estimate-vs-actual", "Charts & trends", "Estimate vs actual"],
  ["/profit#listing-opportunities", "Charts & trends", "What's worth listing next"],
  ["/profit#fy-export", "Accountant export", "Accountant export"],
  ["/profit?tab=export#pnl", "Charts & trends", "Realised P&L over time"],
  ["/settings/ebay#ebay-connect", "eBay connection", "Connect"],
  ["/settings/ebay#connection-health", "Connection health", "eBay connection health"],
  ["/settings/ebay#order-triage", "Order triage", "Order Sync"],
  ["/settings/ebay?tab=ai-provider#ebay-connect", "eBay connection", "Connect"],
] as const) test(`existing destination ${entry} reveals ${selected}`, async ({ page }) => {
  const proof = await openMenu(page, entry);
  await expect(page.getByRole("tab", { name: selected, exact: true })).toHaveAttribute("aria-selected", "true");
  if (heading !== "Realised profit") await expect(page.getByRole("heading", { name: heading, exact: true })).toBeInViewport();
  expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true); expect(proof.errors).toEqual([]);
});

for (const width of [320, 390]) for (const large of [false, true]) test(`five-screen geometry and all tab controls ${width} ${large ? "larger" : "normal"}`, async ({ page }, info) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width, height: 844 });
  for (const entry of ["/inventory", "/sales", "/ebay", "/profit", "/settings/ebay"]) {
    const proof = await openMenu(page, entry);
    if (large) await page.addStyleTag({ content: "html { font-size: 20px !important; }" });
    const tabs = entry === "/profit" ? profitNames : entry === "/settings/ebay" ? settingNames : [""];
    for (const tab of tabs) {
      if (tab) await chooseTab(page, tab);
      await fits(page);
      const name = `${entry.replace(/\//g, "-")}-${tab.replace(/[^a-z0-9]/gi, "-")}-${width}-${large ? "large" : "normal"}`;
      await page.screenshot({ path: info.outputPath(name + ".png"), fullPage: true });
      if (tab) {
        const button = page.getByRole("tab", { name: tab, exact: true });
        const box = (await button.boundingBox())!, strip = (await page.locator(".menu-tabs").boundingBox())!;
        expect(box.height).toBeGreaterThanOrEqual(44);
        expect(box.width).toBeLessThanOrEqual(strip.width + 1);
        expect(box.x).toBeGreaterThanOrEqual(strip.x - 1);
        expect(box.x + box.width).toBeLessThanOrEqual(strip.x + strip.width + 1);
        expect(await button.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      }
      for (const control of await page.locator('.menu-tab-panel:not([hidden]) summary, main a[href^="/inventory/"]').all()) {
        if (await control.isVisible()) expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
    }
    expect(proof.errors).toEqual([]); expect(proof.calls.every(call => call.startsWith("GET "))).toBe(true);
  }
});

import { expect, test, type Page } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { auditControls } from "./sprint29.probe";
import { chooseTab, gold, openMenu } from "./sprint29.data";

test("five-screen inventory gate: every original control has a usable rendered home and destination", async ({ page }, info) => {
  test.setTimeout(180000);
  const required = auditControls.filter(row => ["items", "sales", "profit", "hub", "settings"].includes(row.screen));
  const seen = new Map<string, { tag: string; destination: string; enabled: boolean; home: string }>();
  async function collect(home: string) {
    const visibleIds = await page.locator("[data-s29-controls]").evaluateAll(nodes => [...new Set(nodes.filter(node => node.checkVisibility() && getComputedStyle(node).visibility !== "hidden").flatMap(node => node.getAttribute("data-s29-controls")!.split(" ")))]);
    for (const id of visibleIds) {
      if (!required.some(row => row.id === id) || seen.get(id)?.enabled) continue;
      // Bind to the stable inventory ID, not an index in a changing :visible list.
      const ready = page.locator(`[data-s29-controls~="${id}"]:visible:not(:disabled)`).first();
      const el = await ready.count() ? ready : page.locator(`[data-s29-controls~="${id}"]:visible`).first();
      // Queries can settle between the snapshot and lookup. Closed disclosures
      // are covered explicitly below; every required ID must pass the final gate.
      if (!(await el.count())) continue;
      await el.evaluate(node => node.scrollIntoView({ block: "center", inline: "nearest" }));
      await expect(el, `${id} at ${home}`).toBeVisible();
      const box = await el.boundingBox(); expect(box!.width, id).toBeGreaterThan(0); expect(box!.height, id).toBeGreaterThan(0);
      const tag = await el.evaluate(node => node.tagName.toLowerCase());
      const href = await el.getAttribute("href") || "";
      if (tag === "a") {
        expect(href, `${id} has a destination`).not.toBe("");
        const destination = new URL(href, "http://127.0.0.1:4179");
        expect(destination.protocol).toMatch(/^https?:$/);
        if (destination.origin === "http://127.0.0.1:4179") expect(destination.pathname).toMatch(/^\/(inventory|settings|ebay|listings|sales|profit|buy-calculator|api|fixture)/);
      }
      const enabled = !(await el.isDisabled());
      if (enabled || !seen.has(id)) seen.set(id, { tag, destination: href, enabled, home });
    }
  }
  await openMenu(page, "/inventory", { inventory: true, paginated: true });
  await expect(page.getByRole("button", { name: "Next", exact: true })).toBeEnabled();
  await collect("Items / page 1");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByRole("button", { name: "Previous", exact: true })).toBeEnabled();
  await collect("Items / page 2");
  for (const width of [390, 1440]) { await page.setViewportSize({ width, height: 844 }); await openMenu(page, "/sales"); await collect(`Sales / ${width}px`); }
  await page.setViewportSize({ width: 390, height: 844 });
  await openMenu(page, "/profit", { inventory: true });
  await page.locator('summary:visible').filter({ hasText: "Record fee adjustment" }).first().click();
  await collect("Profit / Ledger / fee adjustment");
  await chooseTab(page, "Charts & trends");
  await page.getByRole("combobox", { name: "Range", exact: true }).selectOption("custom"); await collect("Profit / Charts / custom dates");
  await chooseTab(page, "Accountant export"); await collect("Profit / Accountant export");
  await page.setViewportSize({ width: 1440, height: 1000 }); await chooseTab(page, "Ledger"); await collect("Profit / desktop Ledger");
  await page.setViewportSize({ width: 390, height: 844 });
  await openMenu(page, "/ebay", { inventory: true, urgent: true });
  const quantity = page.getByRole("region", { name: `eBay quantity ${gold.sku}` });
  await quantity.getByRole("checkbox").check();
  await collect("Hub / recorded allocation / explicit quantity review");
  await page.locator('summary:visible').filter({ hasText: "Published and archived" }).click(); await collect("Hub / history");
  await openMenu(page, "/ebay", { inventory: true, quantityZero: true }); await collect("Hub / zero stock take-down link");
  await openMenu(page, "/ebay", { hubUnavailable: true }); await page.getByRole("button", { name: "Retry", exact: true }).waitFor(); await collect("Hub / unavailable owned records / retry");
  await openMenu(page, "/settings/ebay", { inventory: true });
  await page.getByRole("button", { name: "Connect", exact: true }).click();
  await expect(page.locator('a[href="/fixture-consent"]')).toBeVisible();
  await page.getByLabel("Redirected URL", { exact: true }).fill("/fixture-return"); await collect("Settings / connection / mocked consent");
  for (const name of ["Connection health", "Listing defaults", "Publishing recovery", "Fees & profit engine", "AI provider", "Order triage", "Audit log"]) {
    await chooseTab(page, name);
    if (name === "Order triage") await page.getByLabel("Item ID", { exact: true }).fill("fixture-owned-item");
    await collect(`Settings / ${name}`);
  }
  await chooseTab(page, "Connection health");
  await page.locator('.menu-tab-panel:not([hidden]) details').evaluateAll(nodes => nodes.forEach(node => { (node as HTMLDetailsElement).open = true; }));
  await collect("Settings / health / scopes and diagnostics expanded");
  await chooseTab(page, "Listing defaults");
  await page.locator('[aria-label="Listing defaults"] button').filter({ hasText: "Gold" }).first().click();
  await page.getByLabel("Default format", { exact: true }).waitFor();
  await page.getByLabel("Search eBay category", { exact: true }).fill("nugget");
  await page.locator('.menu-tab-panel:not([hidden]) details').evaluateAll(nodes => nodes.forEach(node => { (node as HTMLDetailsElement).open = true; }));
  await collect("Settings / defaults / all pickers and manual choices");
  await page.getByRole("button", { name: "Review and save defaults", exact: true }).click();
  await expect(page.getByRole("button", { name: "Confirm defaults changes", exact: true })).toBeVisible();
  await collect("Settings / defaults / mocked preview / confirm and cancel");
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await page.getByRole("button", { name: "Browse categories", exact: true }).click();
  await page.getByLabel("Browse from category ID", { exact: true }).fill("139965"); await collect("Settings / category browse / starts");
  await page.getByRole("button", { name: "Open branch", exact: true }).click();
  await expect(page.getByRole("button", { name: "Select Fixture branch", exact: true })).toBeVisible();
  await collect("Settings / category browse / leaf and breadcrumb");
  await page.getByRole("button", { name: "eBay AU", exact: true }).click();
  await page.getByRole("region", { name: "Browse eBay categories", exact: true }).getByRole("button", { name: /^Browse / }).first().click();
  await expect(page.getByRole("region", { name: "Browse eBay categories", exact: true }).getByRole("button", { name: "Select Nugget", exact: true })).toBeVisible();
  await collect("Settings / category browse / child selection");
  await chooseTab(page, "Fees & profit engine");
  await page.locator('.menu-tab-panel:not([hidden]) details').evaluateAll(nodes => nodes.forEach(node => { (node as HTMLDetailsElement).open = true; }));
  await collect("Settings / fee histories and sample");
  await page.getByRole("button", { name: "Create revised calendar", exact: true }).click();
  await collect("Settings / fee revision / copied periods and rate fields");
  await page.getByLabel("Version label", { exact: true }).fill("Synthetic local review");
  await page.locator('label').filter({ hasText: /^Source \/ provenance/ }).locator("textarea").fill("Fixture only; no save");
  await page.getByRole("button", { name: "Review new version", exact: true }).click();
  await collect("Settings / fee revision / immutable confirmation");
  await openMenu(page, "/settings/ebay", { inventory: true, urgent: true });
  await chooseTab(page, "Publishing recovery"); await collect("Settings / interrupted publish / explicit reconcile");
  await openMenu(page, "/probe/editor");
  await collect("Existing editor-only shared readiness and field-diagnostic controls");
  await page.getByRole("button", { name: "Go to title", exact: true }).click();
  await expect(page.getByLabel("Diagnostic destination")).toBeFocused();
  const report = info.outputPath("inventory-coverage.json");
  writeFileSync(report, JSON.stringify(Object.fromEntries(seen), null, 2));
  await info.attach("inventory-coverage", { path: report, contentType: "application/json" });
  const missing = required.filter(row => !seen.has(row.id));
  expect(missing.map(row => `${row.id} ${row.component} ${row.tag}`)).toEqual([]);
  expect([...seen].filter(([, row]) => !row.enabled).map(([id, row]) => ({ id, ...row }))).toEqual([]);
});

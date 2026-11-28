import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { phase6Fixture } from "./phase6.fixture";

export const snapshots = JSON.parse(readFileSync(new URL("../../docs/evidence/sprint29/phase0/owned-snapshots.json", import.meta.url), "utf8"));
export const gold = snapshots["/api/items/"].results.find((row: { sku: string }) => row.sku === "GOLD-00002");
export const goldCategory = gold.category;
const blank = { count: 0, next: null, previous: null, results: [] };
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
export async function openMenu(page: Page, entry: string, options: { urgent?: boolean; paginated?: boolean; permission?: boolean; inventory?: boolean; quantityZero?: boolean; hubUnavailable?: boolean } = {}) {
  const fixture = phase6Fixture("unlisted"), calls: string[] = [], errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const byPath = new Map(Object.entries(snapshots).map(([url, value]) => [new URL(url, "http://fixture.test").pathname, value]));
  await page.route("**/*", async route => {
    const req = route.request(), url = new URL(req.url()), path = url.pathname;
    if (url.origin !== "http://127.0.0.1:4179") { errors.push("External request blocked"); return route.abort(); }
    if (path.startsWith("/media/")) return route.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#cbd5e1"/></svg>' });
    if (!path.startsWith("/api/")) return route.continue();
    calls.push(`${req.method()} ${path}${url.search}`);
    // Exercise result-state waits even when a CI runner renders faster than APIs.
    if (options.inventory && (path === "/api/items/" || path.includes("/category-children/") || path.endsWith("/preview/"))) await new Promise(resolve => setTimeout(resolve, 40));
    if (options.hubUnavailable && path === "/api/ebay/hub/") return route.fulfill({ status: 503, json: { detail: "Synthetic unavailable hub records" } });
    if (options.permission && path === "/api/ebay/connection-health/") return route.fulfill({ status: 403, json: { detail: "Synthetic session restriction" } });
    let value: any = clone(snapshots[path + url.search] ?? byPath.get(path) ?? null);
    if (options.inventory && path === "/api/ebay/connection-health/") {
      const diagnostic = { operation: "inventory.items", time: "2026-11-28T01:00:00Z", http_status: 403, issues: [{ kind: "permission", error_id: 1100, domain: "API_INVENTORY", category: "REQUEST", field: null, severity: "error", message: "Permission denied; cause not confirmed." }] };
      value.alerts = [diagnostic]; value.operations = [{ operation: "inventory.items", api: "Inventory", principal: "seller", last_success: null, current_failure: diagnostic, warnings: null }];
    }
    if (options.inventory && path === `/api/listing-defaults/${goldCategory}/`) {
      value.values.category_name = "";
      value.editor.metadata.category_snapshot.condition_policy = { required: true, conditions: [{ conditionId: "1000", conditionDescription: "Synthetic condition" }] };
      value.editor.metadata.category_search.suggestions = [{ category_id: "139965", category_name: "Nugget", is_leaf: true, category_tree_id: "15", category_path: ["Fixture", "Nugget"] }];
    }
    if (options.inventory && path === "/api/fee-engine/") for (const version of value.versions ?? []) version.source_url = "/fixture-source";
    if (options.inventory && path.endsWith("/ebay-quantity/") && path.includes(gold.id)) value = { item_id: gold.id, sku: gold.sku, state: options.quantityZero ? "take_down" : "update_required", label: "Synthetic quantity review", urgent: true, can_write: !options.quantityZero, allocation_id: "fixture-allocation", allocated: 5, target: 3, remaining: options.quantityZero ? 0 : 3, inventory_available: 5, offer_available: 5, pending_units: 0, unlinked_orders: 1, stock_revision: 4, stock_fingerprint: "fixture-stock", allocation_revision: 1, attempt_id: null };
    const pending = { id: "fixture-pending", sku: "AUDIT-ORDER", ebay_order_id: "fixture-order", ebay_line_item_id: "fixture-line", quantity: 1, line_price: "1.00", actual_fee: null, fee_status: "estimated_or_unmapped", sale_date: "2026-11-28", buyer_region: "AU", status: "pending", title: "Synthetic unmatched order", raw_payload: {} };
    if ((options.urgent || options.inventory) && path === "/api/ebay/order-staging/") value = { ...blank, count: 1, results: [pending] };
    if ((options.urgent || options.inventory) && path === "/api/ebay/order-duplicates/") value = { ...blank, count: 1, results: [{ ...pending, id: "fixture-duplicate", item_sku: gold.sku, item: gold.id }] };
    if (options.urgent && path === "/api/ebay/connection-health/") { value.connected = false; value.refresh.state = "not_connected"; value.account = null; }
    if (options.urgent && path === "/api/ebay/status/") value.connected = false;
    if (options.paginated && path === "/api/items/") { const pageNumber = Number(url.searchParams.get("page") || 1); value.count = 60; value.next = pageNumber === 1 ? "/api/items/?page=2" : null; value.previous = pageNumber > 1 ? "/api/items/?page=1" : null; }
    if (path === "/api/items/" && url.searchParams.get("search")) { value.results = value.results.filter((row: any) => `${row.sku} ${row.title}`.toLowerCase().includes(url.searchParams.get("search")!.toLowerCase())); }
    const interrupted = { id: "fixture-unknown", item_id: gold.id, sku: gold.sku, title: "Synthetic uncertain result", status: "publish_unknown", offer_id: "fixture-offer", listing_id: "", updated_at: "2026-11-28T01:00:00Z", publish_started_at: "2026-11-28T01:00:00Z", has_publish_error: true, started_at: "2026-11-28T01:00:00Z", attempt: null, message: "Do not retry publishing." };
    if (options.urgent && path === "/api/ebay/hub/") { value.connection.connected = false; value.drafts.unshift(interrupted); }
    if (path === "/api/listing-drafts/publish-health/") value = { drafts: options.urgent ? [interrupted] : [] };
    if (path.includes("/category-children/")) value = { category: { category_id: url.searchParams.get("category_id"), category_name: "Fixture branch", is_leaf: url.searchParams.get("category_id") === "139965" }, children: [{ category_id: "139965", category_name: "Nugget", is_leaf: true }], provenance: "Synthetic category browse", fetched_at: "2026-11-28T01:00:00Z" };
    if (req.method() !== "GET") {
      if (path.endsWith("/preview/") && path.includes("listing-defaults")) return route.fulfill({ json: { values: {}, expected_revision: "fixture", category_name: "Gold", changes: [{ field: "category_id", label: "eBay category", before: "Old category", after: "Fixture category", clears: false }] } });
      if (path === "/api/ebay/connect/start/") return route.fulfill({ json: { consent_url: "/fixture-consent" } });
      if (path.endsWith("/refresh-metadata/")) return route.fulfill({ json: clone(snapshots[`/api/listing-defaults/${goldCategory}/`]) });
      return route.fulfill({ status: 409, json: { detail: "Synthetic action blocked; no real write" } });
    }
    if (value !== null) return route.fulfill({ json: value });
    if (path === "/api/listing-boilerplates/" || path === "/api/field-suggestions/" || path === "/api/comparables/" || path === "/api/research-records/" || path.startsWith("/api/valuation-reports/")) return route.fulfill({ json: blank });
    if (/^\/api\/items\/[^/]+\/$/.test(path)) return route.fulfill({ json: { ...snapshots[`/api/items/${gold.id}/`], ...snapshots["/api/items/"].results.find((row: any) => path.includes(row.id)) } });
    if (path.endsWith("/ebay-quantity/")) return route.fulfill({ json: { item_id: gold.id, sku: gold.sku, state: "allocation_not_recorded", can_write: false } });
    try { return route.fulfill({ json: fixture.response(url.href) }); }
    catch { errors.push(`Unmapped read ${path}`); return route.fulfill({ json: blank }); }
  });
  await page.goto(`/e2e/sprint29.html?entry=${encodeURIComponent(entry)}`);
  await page.getByRole("heading", { level: 1 }).first().waitFor();
  return { calls, errors };
}

export async function chooseTab(page: Page, name: string) {
  await page.getByRole("tab", { name, exact: true }).click();
}

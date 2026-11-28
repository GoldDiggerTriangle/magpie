import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AppShell } from "../src/components/AppShell";
import { Dashboard } from "../src/features/dashboard/Dashboard";
import { ProfitPage } from "../src/features/profit/ProfitPage";
import { InventoryGrid } from "../src/features/inventory/InventoryGrid";
import { ItemDetail } from "../src/features/inventory/ItemDetail";
import { SalesList } from "../src/features/sales/SalesList";
import { AddItem } from "../src/features/capture/AddItem";
import { EbayHub } from "../src/features/ebay/EbayHub";
import { EbayOrders } from "../src/features/ebay/EbayOrders";
import { EbaySettings } from "../src/features/settings/EbaySettings";
import { ChannelListingsPage } from "../src/features/listings/ChannelListingsPage";
import { LotsPage, LotDetail } from "../src/features/profit/LotsPage";
import { BuyCalculator } from "../src/features/profit/BuyCalculator";
import { EditorReadiness } from "../src/components/ListingMetadataFields";
import { EbayDiagnostics } from "../src/components/EbayConnectionHealth";
import editorFixture from "../src/fixtures/listingEditor.json";
import "../src/styles/index.css";

function Destination() {
  const here = useLocation(), navigate = useNavigate();
  Object.assign(window, { s29Back: () => navigate(-1), s29Forward: () => navigate(1) });
  return <output hidden data-testid="destination">{here.pathname}{here.search}{here.hash}</output>;
}
const entry = new URLSearchParams(location.search).get("entry") || "/";
const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
createRoot(document.getElementById("root")!).render(<QueryClientProvider client={client}><MemoryRouter initialEntries={[entry]}>
  <Destination /><Routes><Route element={<AppShell />}>
    <Route index element={<Dashboard />} /><Route path="dashboard" element={<Dashboard />} />
    <Route path="profit" element={<ProfitPage />} /><Route path="inventory" element={<InventoryGrid />} />
    <Route path="inventory/:id" element={<ItemDetail />} /><Route path="sales" element={<SalesList />} />
    <Route path="add" element={<AddItem />} /><Route path="ebay" element={<EbayHub />} />
    <Route path="ebay/orders" element={<EbayOrders />} /><Route path="settings/ebay" element={<EbaySettings />} />
    <Route path="listings" element={<ChannelListingsPage />} /><Route path="lots" element={<LotsPage />} />
    <Route path="lots/:id" element={<LotDetail />} /><Route path="buy-calculator" element={<BuyCalculator />} />
    <Route path="probe/editor" element={<><h1>Editor-only shared controls</h1><EditorReadiness draft={editorFixture.draft as any} context={{ checks: [{ key: "fixture-fail", level: "fail", field: "title", message: "Synthetic required title" }, { key: "fixture-pass", level: "pass", message: "Synthetic passed check" }] } as any} /><EbayDiagnostics value={{ operation: "fixture.validation", time: "2026-11-28T01:00:00Z", http_status: 400, issues: [{ kind: "validation", field: "title", error_id: 1, category: "REQUEST", domain: "INVENTORY", severity: "error", message: "Synthetic field error" }] }} onField={field => { document.getElementById("fixture-field")?.focus(); }} /><input id="fixture-field" aria-label="Diagnostic destination" /></>} />
    <Route path="*" element={<h1>Existing task destination</h1>} />
  </Route></Routes>
</MemoryRouter></QueryClientProvider>);

# Magpie — Sprint 29 spec (v1.1 LOCKED): Consistent, decluttered menu pages (phone-first) — Delivery 1

**Audience:** Codex. **Author:** Claude, with a ChatGPT cross-check (D-143; six corrections adopted). **Status:** LOCKED v1.1 (2026-11-28). v1.1 adds the Phase 0 review decisions (§8): Regan chose **“biggest wins first”**, so this sprint is **Delivery 1**; Delivery 2 becomes Sprint 30, locked and cross-checked separately. v1.0 (same day) was the ChatGPT-cross-checked lock. Regan: “lets tidy up the other tabs”, chose **all ten pages, one consistent pass**, against **clutter / confusing controls** and **too much scrolling**. Home (Sprint 28) and the item page (Sprint 26) are done.
**Decision:** **D-148** (this sprint).
**Locks carried forward:** D-126 (legibility, contrast, 44px targets); D-145 (item page), D-146 (sold-out guard, keyboard-aware nav), D-147 (Home; the two-row phone nav unchanged); the Sprint 18–22 profit rules and fee engine (sale-time snapshots, scrap losses, unknown costs, provenance, accountant export); Sprint 25 Phase 5/7 eBay safety; §0 rules 10–12.
**Baseline:** `main` @ `35f0906` (handoff v5.11).

**Authorisation:** Phase 0 delivered (`47ce6ca`) and reviewed. **Delivery 1 (§8) is authorised.**

---

## 0. Screens in scope (eleven)

Items (`InventoryGrid`) · Sales (`SalesList`) · Profit (`ProfitPage`) · Listings (`ChannelListingsPage`) · Lots (`LotsPage`) and Lot detail (`LotDetail`) · Buy calculator (`BuyCalculator`) · eBay hub (`EbayHub`) and eBay Orders (`EbayOrders`) · Add (`AddItem`) · Settings (`EbaySettings`, about 870 lines: eBay connection, connection health, listing defaults, fees and profit engine, AI provider, order triage, audit log and more).
**Out of scope:** Home, the item page, the two-row bottom nav, backend behaviour, eBay writes. **No migrations expected.**

## 1. Phase 0 — audit all eleven screens together, then stop

1. 320/390px screenshots of each screen in its main states (empty, typical, urgent where it exists).
2. Page heights at 320/390px with normal and larger text.
3. **Task baselines:** for each screen’s frequent tasks, from a fixed starting state, record taps and scroll distance **to the usable control** (including keyboard-open Save where a form is involved). Include **Home → Record a sale → choose item → Sales form**.
4. **A control inventory per screen** (a new inventory, separate from and in addition to Sprint 26’s 76-row item-page table): every control, link, filter, form and destination.
5. A developer-label list for all eleven screens.
6. **Unsaved-state findings:** which screens hold form state that could be lost on a tab switch, navigation or background refresh.
7. A proposed section map per screen, including **named** Settings sections (§4.2).
8. **Stop and report.** Regan and Claude choose per-screen changes and decide one delivery or two (§2).

## 2. One delivery or two: split by risk, not page count

Keep one delivery if changes are mainly labels, spacing and grouping within existing flows. **Split** if Settings or Orders need controls moved between routes, or if several screens need new rules for preserving unsaved work. Both deliveries use the same design pattern and the same inventory. **No backend or migration change may enter as “decluttering”.**

## 3. Phase 1 — shared page pattern

1. **A flexible page header:** title, a one-line purpose, and **zero or one primary action**. Sales is a history page and gets none; don’t invent actions.
2. **Urgent states stay visible above any collapsed content or tabs:** a disconnected eBay connection, unknown publish outcomes, duplicate orders and genuine take-downs.
3. **Opening a tab or section never syncs, reconciles, publishes or dismisses anything.** Existing confirmations are kept. “Marked active in Magpie” stays distinct from verified-on-eBay wording.
4. Consistent section cards, empty states and plain labels under the Sprint 26 truth rules (missing money is never shown as $0.00; calculated and actual stay distinct; uncertainty is kept).

## 4. Phases 2–3 — per-screen changes (final list set after Phase 0)

1. **Profit:** tabs (e.g. Ledger · Charts & trends · Export) are acceptable provided Home’s monthly tile still opens the matching ledger period, “What to list next” stays one tap from Home, and chart filters cannot change the accountant export. Cents, scrap losses, unknown costs and fee provenance stay visible.
2. **Settings:** **named** sections (no “Other”), e.g. eBay connection · Connection health · Listing defaults · Fees & profit engine · AI provider · Order triage · Audit log. Map every control before retiring any duplicate (Settings and Orders both handle duplicate resolution). Reconnect links and queue links open the correct section directly.
3. **Buy calculator:** keep the distinction between a what-if and “Bought it”. **Lots:** keep allocations locked after a sale or scrap.
4. **Other screens:** declutter within existing flows: grouping, labels, spacing, empty states.
5. Deep links, filters in the URL and browser Back keep working.

## 5. Phase 4 — gate, tests and measurement

1. **Keep the Sprint 26 behavioural gate unchanged** and add the new eleven-screen inventory as its own gate. Tests assert usable controls and destinations, not just headings.
2. Complete-task tests: Home → Record a sale → choose item → Sales form; browser Back with filters intact; **a tab switch or background refresh while a form is dirty does not lose the edit**.
3. **Repeat the Phase 0 measurements** from the same starting states at 320/390px with normal and larger text. **If a screen gets shorter but a frequent task takes longer, flag the trade-off for Regan’s decision.**
4. D-126 contrast, 44px targets, safe areas, no horizontal overflow; the Sprint 27 keyboard behaviour stays intact.

## 6. Acceptance (closure gate)

Phase 0 reviewed before any layout code; the agreed per-screen changes delivered; both gates green (the Sprint 26 gate unchanged, plus the new inventory); no lost unsaved work; truthful wording; before/after measurements with any trade-offs decided by Regan; both Validation lanes green; Administrator restart; Regan’s iPhone acceptance with screenshots of each changed screen; closure note with the final head and Validation run; independent review (D-143) before CLOSED.

## 7. For Codex

Reasoning: High. **Phase 0 now, then stop.** No live saves, no eBay calls. Never echo `.env` values or tokens.

## 8. Phase 0 review decisions (v1.1, 2026-11-28): Delivery 1 = biggest wins first

Phase 0 (`47ce6ca`): 88 screenshots, 164 task measurements, a per-screen control inventory, labels, state risks and proposed sections. Typical heights at 390px normal text: **Settings 15,449px, Profit 12,015px**, Items 4,922, Buy 2,790, eBay hub 2,706, all others 1,230–1,787. Seven route-away/Back experiments lost local edits (Add, Lots, Listings, Buy, Orders, Settings, Lot detail; plus a Profit fee-adjustment amount). Settings and Orders both resolve order lines and duplicates, but differently (Orders has an item search and notes; Settings takes a raw item ID and has no notes). Codex recommended a split by risk with the stateful pages second; **Regan chose “biggest wins first”**, which applies ChatGPT’s one-delivery rule (grouping within existing routes and mounted flows) to the two longest pages.

**Delivery 1 (this sprint):**
1. **Shared page pattern** (spec §3), applied to the five screens below. The other six get it in Sprint 30.
2. **Items, Sales, eBay hub:** shared header (Items page titled “Items”; Sales with no primary action), grouping and the audit’s proposed plain labels for these screens under the Sprint 26 truth rules. **Items pagination moves into the URL** so Back keeps the page. eBay hub: urgent connection and publish states first; explicit reconcile only; local records not described as verified on eBay.
3. **Profit: three tabs — Ledger · Charts & trends · Accountant export** — per the audit’s section map. **All tab panels stay mounted** (hidden, not unmounted), so a dirty fee-adjustment form or filter survives a tab switch. The tab is in the URL. Home’s monthly tile opens Ledger at the matching period; old chart anchors and the listing-priority jump open Charts & trends at the right section; chart filters never change the export; cents, scrap losses, unknown costs and fee provenance stay visible.
4. **Settings: eight named sections — eBay connection · Connection health · Listing defaults · Publishing recovery · Fees & profit engine · AI provider · Order triage · Audit log** — as tabs (a horizontally scrollable tab bar on the phone, as on the item page). **All panels stay mounted.** Urgent states (eBay disconnected or needing reconnect, stuck or unknown publishes, pending duplicates) show **above** the tabs. The existing `#ebay-connect` anchor keeps working; each section gets its own anchor, and reconnect and queue links open the right section. **Opening a section never checks the connection, syncs, reconciles, publishes, dismisses or saves.** Secret inputs stay blank and write-only. **No control moves between routes**; both order-triage variants (Settings and Orders) stay as they are. The listing-defaults editor’s existing close-unmounts behaviour is unchanged in this delivery.
5. **Gate:** the Sprint 26 gate unchanged; the new inventory rows for these five screens asserted as usable controls and destinations; the other six screens’ inventory rows asserted **unchanged** (no regression). Dirty-form tests on Profit and Settings across tab switches; Back with filters and pagination; urgent states visible with all sections collapsed.
6. **Remeasure** the Phase 0 tasks for these five screens from the same states; flag any shorter-page-but-longer-task trade-off to Regan.

**Deferred to Sprint 30 (Delivery 2, its own lock and D-143 cross-check):** Add, Lots, Lot detail, Buy, Listings and Orders decluttering; a consistent policy so typed work is not lost on leaving a page (the seven observed losses); the Settings/Orders parity and consolidation decision; the listing-defaults editor’s unmount-on-close; refresh-overwrite risks in Lot detail, Buy and Settings.

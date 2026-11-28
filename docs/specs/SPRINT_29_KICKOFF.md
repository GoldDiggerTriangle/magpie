# Sprint 29 kickoff (v1.1): Consistent, decluttered menu pages

**To Codex. Reasoning: High.** The controlling document is `SPRINT_29_SPEC.md` **v1.1 (LOCKED 2026-11-28, D-148)**. Read it in full. **v1.1: Phase 0 reviewed; Delivery 1 authorised (spec §8): the shared pattern plus Items, Sales, eBay hub, and Profit and Settings as named tabs with all panels mounted. Delivery 2 is Sprint 30.**

## What it is
One consistent, phone-first pass over the eleven remaining screens (Items, Sales, Profit, Listings, Lots and Lot detail, Buy calculator, eBay hub and Orders, Add, Settings), against clutter and too much scrolling, with a shared page pattern.

## What it builds on
Sprint 26’s audit-then-stop method, its truth rules for wording and its 76-row behavioural gate (kept unchanged); Sprint 28’s Home and profit parity; the fee engine; Sprint 25’s eBay safety.

## Must not break
- Urgent states (disconnected eBay, unknown publish outcomes, duplicate orders, genuine take-downs) stay visible above any collapsed content.
- Opening a tab never syncs, reconciles, publishes or dismisses anything.
- Financial meaning: cents, scrap losses, unknown costs, fee provenance; chart filters never change the accountant export; Buy’s what-if vs “Bought it”; locked lot allocations.
- Deep links, URL filters, Back; unsaved form edits across tab switches and refreshes.
- No backend or migration change disguised as decluttering. The two-row nav stays.

## Order of work
**Phase 0 audit of all eleven screens (spec §1), then stop.** After Regan’s review: shared pattern → per-screen changes → gate, tests and remeasurement, in one delivery or two (spec §2).

## Guardrails
No migrations expected (§0 rule 12 if one appears). No eBay writes or live saves. **Never print token or `.env` values.**

## Closure gate
Spec §6.

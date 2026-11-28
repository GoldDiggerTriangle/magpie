# Sprint 29 Evidence

## 2026-11-28: Phase 0 Audit Only - Awaiting Review

**Phase 0 COMPLETE; STOP for Regan/Claude's review. Sprint 29 is OPEN, not built or closed.** No Phase 1-4 work is authorised by this evidence. Controlling spec/kickoff v1.0, D-148; handoff v5.12. Audit/application-source baseline: `35f0906c0ffda94d7db713b75f25469c5cdc80d7` on main.

### Imported Contract

- Downloads `SPRINT_29_SPEC.md` and `SPRINT_29_KICKOFF.md` copied byte-for-byte under those names in `docs/specs/`; README version/source rows added. Source/copy SHA256 verified, including the staged Git blobs.
- `MASTER_HANDOFF_UPDATE_2026-11-28_SPRINT29_LOCKED.md`: all eight Find texts matched exactly once on v5.11, then were replaced verbatim. Handoff v5.12; required metadata date updated under AGENTS.md; own section 9 entry added. No other handoff rewrite.
- Scope is eleven screens, with Lots/Lot detail and hub/Orders separate. Home/item page are out of layout scope; only the expressly required Home-to-sale route was measured through them. Sprint 26's 76-row inventory and every existing behavioural assertion remain unchanged.

### Phase 0 Checklist (Spec Section 1)

| Item | Audit Status | Evidence / Qualification |
|---|---|---|
| 1. Eleven-screen main-state screenshots at 320/390 | PASS | [88-image index](docs/evidence/sprint29/phase0/SCREENSHOTS.md): 80 main-state captures plus 8 expanded Settings. All eleven typical states at both sizes/text sizes, empty and relevant urgent variants at both widths. Synthetic cases are explicitly labelled; no real-iPhone or new provider claim. |
| 2. Normal/larger page heights | PASS | Table below; raw `captures.json`. Normal/larger means 16/20px root, height844, not device Dynamic Type. All 80 main-state captures have document scrollWidth == clientWidth. |
| 3. Frequent tasks to usable controls, including keyboard and Home sale route | PASS | [41 task families / 164 measurements](SPRINT29_TASK_BASELINES.md), all targets usable. Prepared inputs, logical-activation counting and keyboard-height emulation are explicit; no final save/action. Home route 2 activations in every format. |
| 4. Separate per-screen control inventory | PASS | [256 source control/form sites](SPRINT29_CONTROL_INVENTORY.md), 85 local state declarations, DOM samples and Settings expansion captures. Repeated/composite/mobile/full-health sites are distinguished from unique capabilities. Shared auth link and conditional families are mapped. No new gate implemented. |
| 5. Developer-label list for all eleven | PASS | [Per-screen label review](SPRINT29_LABELS_AND_STATE.md#developer-style-or-ambiguous-label-candidates). Retain financial/source/unknown-state meaning; Add's default form has no invented developer-label issue. These are candidates, not approved replacements. |
| 6. Unsaved-state findings | PASS | Same document plus `dirty-navigation.json` and `additional-state-findings.json`: eight screens lose a dirty buffer on route-away/Back; defaults close/reopen loses format; native Profit disclosure and Items search/Back preserve their tested state. Background overwrite risks are source-inspected, not live-induced. |
| 7. Proposed map, named Settings sections | PASS | [Eleven-screen map and eight Settings sections](SPRINT29_LABELS_AND_STATE.md#proposed-section-map); all are proposals. Preserve confirmations, deep links, urgency, financial basis and Settings/Orders parity before retiring anything. |
| 8. Report and stop; one/two-delivery decision | PASS for stop; OWNER REVIEW OPEN | Recommend two deliveries under section2, below. Regan/Claude choose changes and delivery split before code. No closure/implementation/phone acceptance asserted. |

### Typical-State Document Heights (px)

| Screen | 320 Normal | 320 Larger | 390 Normal | 390 Larger |
|---|---|---|---|---|
| Items | 4397 | 4890 | 4922 | 5415 |
| Sales | 1673 | 2159 | 1593 | 2084 |
| Profit | 12996 | 16979 | 12015 | 15738 |
| Listings | 1745 | 2263 | 1641 | 2117 |
| Lots | 1280 | 1615 | 1230 | 1539 |
| Lot detail | 1881 | 2350 | 1787 | 2269 |
| Buy calculator | 2906 | 3769 | 2790 | 3622 |
| eBay hub | 2913 | 3567 | 2706 | 3228 |
| eBay Orders | 1430 | 1860 | 1358 | 1785 |
| Add | 1339 | 1671 | 1339 | 1671 |
| Settings | 15926 | 21893 | 15449 | 19112 |

Normal/larger text and prepared states are fixed in the [protocol](docs/evidence/sprint29/phase0/README.md). Counts are not directly comparable with a different sprint's data/protocol. Items can be taller at 390 because larger photo/card widths increase each single-column card's height. Profit and Settings dominate the scroll burden; Settings's audit history contributes substantially. Expanded Settings states are measured separately, not substituted for the default baseline.

### Tasks And State Risks

The required full route **Home -> Record a sale -> choose GOLD-00002 -> usable Sales form** takes **2 activations**. Scroll at 320 normal/larger is **839/1332px**; at 390 normal/larger **779/1241px**. It ends at the existing `#item-sales` form before Record sale; no sale is recorded. The [full task table](SPRINT29_TASK_BASELINES.md) includes filters, CSV/chart access, tracking, lot allocation, calculator, order-linking, Add Save and the Settings controls, with local-only keyboard variants.

Observed route-away/Back losses: Add title, Lots create buffer, Listings note, Buy descriptor terms, Orders notes, Settings model and Lot detail manual share; additional Profit adjustment amount also resets. Add's selected files and Buy's remaining what-if inputs also live in component state, a source-inspected loss risk rather than an extra observed experiment. Profit's native details collapse/reopen keeps its buffer; Gold defaults editor close/reopen discards an unsaved format change. Items URL search survives item navigation and Back. No refresh was triggered on live forms. Source effects additionally expose changed-query overwrite risks in Lot detail, Buy and Settings; root focus refetch is not enabled, so this is not presented as a proven focus-only bug.

Settings/Orders duplication is not safe to retire by matching button labels: Orders has inventory search/picker and per-line notes, whereas Settings uses item UUID input and lacks notes. Both link/quick-create/external and duplicate link/dismiss actions must retain a confirmed home and dirty-state protection. Settings's proposed sections are **eBay connection; Connection health; Listing defaults; Publishing recovery; Fees & profit engine; AI provider; Order triage; Audit log**. No Other catch-all.

### Delivery Recommendation (Spec Section 2)

**Two deliveries recommended, by state/route risk, not eleven-screen count.**

1. Shared pattern and read-only/navigation surfaces: Items, Sales, eBay hub. Keep urgent state visible, all destinations and saved-vs-live wording.
2. Stateful/transactional surfaces: Profit, Listings, Lots, Lot detail, Buy, Add, Orders, Settings. Agree mounted/buffered dirty-form rules first; review Settings/Orders route parity and Profit chart/export independence before regrouping.

The trigger is several screens needing unsaved-work rules and possible Settings/Orders route consolidation. One delivery remains an owner option only for labels/spacing/grouping within unchanged mounted flows/routes, not a waiver of state preservation. Regan/Claude must choose the per-screen changes and resolve any shorter-page-but-longer-task trade-off after same-protocol remeasurement. No backend/migration work may enter as decluttering.

### Read-Only And Verification Record

- Frozen capture: **42 in-process local GETs; all57 table digests unchanged; zero SQLite writes**. Owned counts:10 items/4 sales/0 lots/1 configured default. Network denied in capture process. No login/session/user created.
- Browser: every API response replayed, all non-GETs and external origins intercepted. Completed-stage diagnostics: **0 mutation attempts, 0 external requests, 0 page errors**. Two incidental read fallbacks (stamp quantity panel / old valuation detail) are disclosed in the protocol, not claimed as provider/business verification.
- **88 PNGs**, SHA256/dimensions manifest; no image alteration after generation. **164/164 task endpoints usable**; **80/80 main-state documents without horizontal overflow**. Expanded Settings and dirty-buffer checks are additional evidence, not app changes.
- Final local-only verification: health200; both existing served assets200 and byte-identical to the local compiled build. [Verification summary](docs/evidence/sprint29/phase0/verification.json) also records the exact-update/import/scope/secret checks. This is frontend replay provenance, not a new backend-build or provider-health claim.
- Known local secret values and credential patterns checked across changed documentation/raw evidence before staging; no credential input populated. No code, dependency, settings, .env, migration, live save, eBay/provider call, restart or collectstatic change. All existing code/tests and Sprint 26 gate unchanged.
- No fresh suite or dual-Validation claim: historical code baseline `6a824671` / [Validation44900255869](https://github.com/GoldDiggerTriangle/magpie/actions/runs/44900255869) passed both lanes before this docs-only audit (SQLite565/1 existing skip, PostgreSQL553/13 existing skips, frontend257/browser44). New implementation and new eleven-screen CI gate belong to later authorised phases.

**Remaining:** Regan/Claude review this audit, choose per-screen changes and decide one delivery or two. No deployment/restart/phone check is needed for this documentation-only Phase 0. STOP; do not start Phase 1 without a separate instruction.

## 2026-11-28: Delivery 1 Built - Awaiting Restart And Phone Acceptance

**Sprint 29 remains OPEN. Delivery 1 only; no Sprint 30 work.** Regan reviewed Phase0 and selected the biggest wins first. The earlier proposal above is historical, not the current authorisation: spec v1.1 section8 now controls the five-screen delivery. Independent review and owner trade-off decisions remain outstanding.

### Contract And Scope

- Downloads `SPRINT_29_SPEC (1).md` / `SPRINT_29_KICKOFF (1).md`, both v1.1, copied byte-for-byte to the existing canonical names; README updated. Source and staged-blob comparison required before commit.
- `MASTER_HANDOFF_UPDATE_2026-11-28_SPRINT29_PHASE0_REVIEW.md`: all seven Find texts matched exactly once on v5.12, then replaced verbatim to v5.13. Only the required own section9 completion line is added separately. No independent rewrite of locked decisions/log history.
- Shared pattern on Items, Sales, eBay hub, Profit and Settings only. No backend, dependency, migration, Home/item layout, two-row nav, sale/profit calculation, listing gate, price-source or eBay action change. No route consolidation or control retirement.

### Delivery 1 Checklist (Spec Section 8)

| Item | Status | Evidence |
|---|---|---|
| 1. Shared flexible header / purpose, zero-or-one primary action | PASS automated | `MenuPageHeader`; all five screens use it, including hub loading/unavailable states. Sales remains history-only, without an invented action. Normal/larger geometry captures and browser tests. |
| 2. Items / Sales / hub, URL pagination and honest labels | PASS automated | Items title, named filters and plain status choices; Next/Previous/filter changes preserve correct URL/Back/Forward. Invalid pages safely request1. Sales labels distinguish sale proceeds, after fees AND postage, unknown cost/profit and known zero. Hub urgent connection/publish groups precede full summaries; failed/uncertain results remain distinct and local records are not called live-verified. |
| 3. Profit three tabs, all mounted, deep links and financial parity | PASS automated | Ledger / Charts & trends / Accountant export; query-backed selection, all3 panels mounted, dirty adjustment and custom chart dates retained. Home monthly link, listing-priority and chart/export anchors select/reveal the correct section; conflicting tab/hash canonicalises to the anchor. CSV filters remain independent. Ledger failure does not orphan Charts. All existing financial assertions retained. |
| 4. Settings eight named mounted sections, urgency and explicit actions | PASS automated | eBay connection / Connection health / Listing defaults / Publishing recovery / Fees & profit engine / AI provider / Order triage / Audit log. AI, defaults, fee-revision and order buffers survive all tab switches; secret input blank/write-only. Disconnected/reconnect, stuck publish and duplicate links remain above tabs and click to the correct section. No check/sync/reconcile/dismiss/save occurs on tab/arrow navigation. Confirmations and the two order-triage variants stay on their original routes. |
| 5. Existing Sprint26 gate plus new inventory gate | PASS automated, both Validation lanes | Sprint26 inventory/e2e/behavioural files unchanged. Original256 source sites retained; all160 original five-screen sites have enabled rendered homes/destinations in the new gate;96 deferred-screen rows retain unchanged source/handlers. [Current-home checklist](SPRINT29_CONTROL_INVENTORY.md#delivery-1-implemented-homes-and-ci-gate-2026-11-28), [coverage](docs/evidence/sprint29/delivery1/inventory-coverage.json). Counts include composite/shared/desktop/mobile sites, not unique capabilities. Final Validation46112442971 below. |
| 6. Same-protocol remeasurement / trade-offs | PASS measurement; OWNER DECISION PENDING | [Full before/after tables](SPRINT29_DELIVERY1_MEASUREMENTS.md), all23 families /92 endpoints usable, same frozen data and four viewport/text formats. Shorter Profit/Settings pages add a tab activation for several tasks; horizontal panning is explicitly excluded by the original protocol, not claimed free. Items/Sales/hub get taller, and some within-Ledger/Orders access needs more scroll. Regan must decide these trade-offs. |

### Geometry, State And Regression Evidence

- [80-image index](docs/evidence/sprint29/delivery1/SCREENSHOTS.md) and [SHA256/dimension manifest](docs/evidence/sprint29/delivery1/manifest.json):36 main-state,36 non-default-tab and8 expanded Settings captures.320/390px, root16/20px; no document horizontal overflow in measured main/tab states. These are Chromium replay captures, not iPhone acceptance.
- Long tab names wrap inside their strip; the selected tab is revealed after selection AND viewport resize. Regression checks cover selected-label bounds, 44px tab targets, Sales item links and Profit/Settings disclosure targets. Sprint27 keyboard/nav logic is unchanged.
- Dirty buffers are retained by keeping panels mounted, not by submitting or flushing them. Existing defaults-editor close-unmount, changed-data overwrite effects and route-away/Back loss remain expressly deferred under spec8. Secret fields are never seeded or made readable.
- Existing test assertions remain, including copy packs, take-down checklist, Home full sale path, chart/export independence, item-page state matrix and publishing/quantity safeguards. Sprint28's existing export comparison now explicitly selects Export and Charts tabs; its financial/destination assertions are not removed or weakened.
- Test-only probes connect original source IDs to actual controls, including shared full-health controls now at Settings -> Connection health and editor-only dependency sites in their existing editor. The supplemental `/probe/editor` fixture is not a new production route or a claim that those fields are Settings controls.

### Safety And Remaining Acceptance

All measurement API responses are frozen local replay. No live save, check, sync, reconcile, publish, metadata refresh, OAuth start, eBay/provider call, migration, service restart or user-variable change. Completed-stage diagnostics, source/import/secret verification and the production static deployment record are cited in the completion entry below. Live schema/business data are not edited.

**Remaining:** latest dual Validation success; frontend static deployment; Regan's Administrator restart and hard-refresh; real iPhone checks/screenshots for all five changed screens, old links and dirty tabs; Regan's decision on the measured trade-offs; then independent review before CLOSED. This task stops for that acceptance and does not start Sprint30.

**Remeasurement qualification:** the Home sale route still takes2 activations and has unchanged normal-text scroll, but its larger-text cumulative route/anchor scroll increased1332 ->3270px at320 and1241 ->2827px at390. This is an additional owner-visible trade-off, not a claim that the unchanged item page was redesigned. The full raw/table values control over the earlier generic same-scroll statement, corrected in the measurements note.

### Final Compiled-Build Verification And CI Correction

All80 captures and92 task endpoints were repeated against the compiled production assets on an isolated preview, matching Phase0's compiled-assets mode rather than the earlier dev server. [Compiled asset provenance](docs/evidence/sprint29/delivery1/compiled-preview.json) verifies the exact JS/CSS bytes. The final measurements and image manifest supersede the development-server versions; larger-text Home-route scrolling remains a disclosed trade-off. No application change was made during this final run.

Initial [Validation46111161096](https://github.com/GoldDiggerTriangle/magpie/actions/runs/46111161096), implementation115d2a9: PostgreSQL passed; SQLite backend565/1 existing skip and frontend259 passed, but browser64/65 passed. The new inventory collector observed the mocked defaults preview and category browse before their asynchronous result controls rendered on the faster CI runner, missing5 sites. Added explicit waits for Confirm defaults changes, the current leaf and returned child before collection; no application change, skipped assertion or reduced160-site gate. The corrected focused gate passes locally with all160; replacement dual Validation is required below before deployment.

[Validation46111951255](https://github.com/GoldDiggerTriangle/magpie/actions/runs/46111951255), head27c5148: PostgreSQL passed; SQLite again reached64/65 browser passes. Every original site was found, but Previous was collected while page2's request was still pending, leaving its page1 disabled snapshot. Added explicit Next-ready / page2 Previous-enabled waits and consent-link readiness, with40ms mocked latency on the affected inventory/preview/category endpoints. All160 sites must still be enabled in an appropriate scenario; failure diagnostics now include the ID. The delay-stressed focused gate passed locally. Application source and compiled measurements are unchanged; a fresh dual Validation remains mandatory before deployment.

### Final Green And Static Deployment (2026-11-28, 16:36 Sydney)

- Application implementation: `115d2a977a7aabec13d0470301b43d47f3eeb59d`; final tested head, including inventory timing corrections: **`3551ea0cc1123792fea9624a6d53019e07a5cde4`**. Application source/build inputs are byte-unchanged between these heads; the intervening changes are tests and evidence only.
- **[Validation46112442971](https://github.com/GoldDiggerTriangle/magpie/actions/runs/46112442971): SUCCESS on both lanes.** SQLite565 passed/1 existing skip; PostgreSQL553 passed/13 existing skips; frontend259; browser65, including every original inventory site and the unchanged Sprint26 gate; type-check/build, static/deploy checks and production smoke passed. No new skips or weakened behavioural assertions.
- Final local verification:259 unit tests, type-check/build, all21 new browser cases and the final4 geometry cases passed; the delay-stressed160-site gate passed.80 image hashes match,92/92 compiled-build task endpoints usable,72/72 main/tab documents without horizontal overflow. The complete task/height table controls; owner trade-off approval is still pending.
- `collectstatic` only, using the tested compiled `index-AQKPRx2y.js` / `index-oXQPFpIv.css`; collected bytes match the compiled preview/build. All57 live-table row digests and the complete schema are unchanged; integrity_check OK, foreign_key_check empty. `.env` and all64 owned media files unchanged.0 blocked external attempts,0 provider calls,0 live saves,0 migrations,0 Codex service restarts.
- Actual local health200. Both new asset URLs return404 from the old worker's WhiteNoise map before restart. **Administrator restart and hard-refresh REQUIRED; the new assets are not claimed as served yet.** No further application change follows the green run; final notes are documentation only.
- Supplied-update caveat: the seven edits leave the handoff kickoff artifact-index row labelled v1.0. Actual imported spec AND kickoff headers/bytes and `docs/specs/README.md` are v1.1, as explicitly instructed. The supplied update was preserved verbatim; this stale index label is flagged for a later source update, not silently rewritten.

**STOP. Sprint29 remains OPEN pending Regan's restart, five-screen iPhone acceptance/screenshots, explicit task trade-off decisions and independent review. No Sprint30 work.**

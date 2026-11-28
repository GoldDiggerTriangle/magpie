# Sprint 29 Phase 0: Reproducible Baseline

2026-11-28, Australia/Sydney. Spec/kickoff v1.0; D-148; application source baseline `35f0906c0ffda94d7db713b75f25469c5cdc80d7`. Audit only, not an implementation, CI gate or phone-acceptance result.

## Provenance And Safety

- The production frontend is the existing compiled app served at local port 8000, not a newly built preview. Its script is `index-D9aeatgJ.js` and stylesheet `index-C4v03QMP.css`. No restart, collectstatic, dependency installation or application source edit occurred.
- `owned-snapshots.json` is a frozen, sanitised export from 42 in-process local API reads against SQLite opened with `mode=ro`/query-only. A separate Django test client used in-process force authentication with an existing user object; no login, session or user was created. Network connections were denied in that capture process. It is not an authenticated network response capture from the running service.
- All 57 table digests matched before/after capture; SQLite changes were zero. Read counts: 10 items, 4 sales, 0 lots, 1 configured listing-default category. The export strips credential-bearing keys and audit payloads; known local credential values were checked before writing. No token/key/passphrase was entered in a browser.
- Playwright intercepted every browser `/api/` GET and replayed that export or the named fixtures below. Every non-GET and every external origin was blocked; no blocked mutation or external request was actually attempted in completed runs. Only local HTML, assets and owned photo GETs reached the service. The Add photo was selected in browser memory, never uploaded.
- Thus none of these screenshots proves a new provider response, a live write or an iPhone interaction. They are Chromium baseline geometry with frozen owned reads and explicitly synthetic missing/urgent states. No eBay call, sync, check, reconcile, save, OAuth start or listing action was submitted.

## Browser And Measurement Protocol

1. Fresh isolated Chromium context for every case; no login cookies or storage preferences; viewport 320x844 or 390x844, device scale 1, `en-AU`, `Australia/Sydney`, reduced motion, service workers blocked.
2. Normal text is the existing 16px root; larger text sets only the root to 20px. This is a repeatable text-size surrogate, not Safari Dynamic Type, pinch zoom or a real iPhone keyboard.
3. Start at the route's top, with default disclosures and the same frozen data. Wait for local data and two animation frames. Some tasks explicitly prepare browser-only inputs, listed in the task-baseline document; those prerequisites are not disguised as blank-to-save work.
4. Capture full-page PNGs. The existing fixed bottom navigation appears at its real viewport position within a full-page image; it was not hidden for the screenshot. Image height is document height, not a claim that every control is simultaneously visible above that navigation.
5. For a task, count logical UI activations (links, disclosures, field focus/selection), not keystrokes, native-picker internal taps, finger swipes or the final mutating action. Fill local prerequisites only. Scroll the target into view, then require a visible, enabled control with its first 44px above the navigation/visible bottom. Record cumulative absolute window-scroll movement, not just final scrollY. Pixel values are protocol-specific, not physical swipe counts.
6. Keyboard cases focus an eligible writable field and reduce viewport height from 844 to 500 before rechecking the action. They are emulations only; no business value is submitted. No new real-phone evidence is claimed.
7. The full Home task starts at Home, clicks Record a sale, chooses GOLD-00002 and stops at that item's usable Record sale control. It does not record a sale. Home/item page are measured only for this required route; neither is changed or proposed for redesign.
8. Remeasure later from this exact frozen data, text sizes, prepared inputs, default disclosures, task targets and stop points. A future change in scroll strategy, seeded data or text size is a protocol change, not an improvement.

The temporary audit drivers remain outside the repository at `D:\Magpie\scratch\sprint29-phase0\capture.py` and `audit.cjs`. They are not application or CI changes. Their hashes are recorded in `manifest.json`. They must retain the network/write interception if reused. Source inventory is TypeScript-AST-derived, not a new behavioural gate.

## State Definitions

| Screen | Typical State | Other Captures / Qualifications |
|---|---|---|
| Items `/inventory` | 10 frozen owned items, default filters | Empty results fixture; real URL-backed filter/Back behaviour examined separately. |
| Sales `/sales` | 4 frozen owned sale records, including legacy/unknown-cost history | Empty sale results fixture. This is a history page, not a sales-entry form. |
| Profit `/profit` | Frozen ledger, analytics and fee provenance, default periods | Empty ledger and empty analytics collections; loss/unknown fixture changes summary flags only, not a fabricated reconciled ledger. It demonstrates warning geometry, not financial parity. |
| Listings `/listings` | 2 saved active channel rows; no genuine current take-down | Empty board fixture; urgent fixture adds one sold-out active listing and one partially sold item. These are synthetic and are not the old STM-00002 false alert. |
| Lots `/lots` | One fixture from existing `LotsPage.test.tsx` | Live owned data has 0 lots; empty captures reflect that case. No lot was created. |
| Lot detail `/lots/lot-1` | Existing test's mixed sold/unsold members, one locked share | Empty-member fixture retains the $100 total/unallocated cost with no sales; over-allocation fixture changes only the unlocked share to $80, alongside the locked $40. No allocation/scrap was submitted. |
| Buy `/buy-calculator` | Existing Gold fee category; owned GOLD target $375/acquisition $260 as explicitly transient what-if inputs | Empty inputs/evidence; auction + lot mode. No evidence/rate was seeded, no Bought it or comparable capture was submitted. The price inputs are owned figures, not AI estimates. |
| Hub `/ebay` | Frozen local drafts/history and active saved listings | Empty collections; disconnected/unknown-publish/pending-order fixtures. Publish-health empty state is derived from the owned hub's absence of in-flight drafts, not a fresh provider probe. |
| Orders `/ebay/orders` | One synthetic unmatched order line | Actual pending/duplicate queues are empty. Empty queue and urgent duplicate-candidate fixtures. No import or resolution was run. |
| Add `/add` | Browser-only title `Offline audit item - not saved` and one existing owned photo selected in memory | Blank form; selected file/title are discarded with context, never saved. |
| Settings `/settings/ebay` | Frozen connection/health, Gold defaults, existing calendar, AI metadata and audit summaries | Disconnected; urgent unknown-publish and queue fixtures. Eight supplemental images show expanded defaults, fee revision, fee sample and disconnect confirmation at both widths; confirmation is never accepted. All credential inputs remain empty. |

Typical state has both widths and both text sizes (44 images); other main states have both widths at normal text (36); expanded Settings adds 8 normal-text images. Large-text coverage is the typical-state height baseline, not every synthetic state. No separate urgent state was invented for pages without one.

## Files And Limits

- `captures.json`: 80 main-state screenshots, dimensions, headings and visible DOM control geometry.
- `expanded-settings.json`: 8 supplemental Settings screenshots and expanded control geometry.
- `screenshots/`: 88 unchanged generated PNGs; all paths, dimensions and SHA256 values in `manifest.json` and linked in `SCREENSHOTS.md`.
- `tasks.json`: raw task measurements; readable grouped table and fixed prerequisites in `../../../../SPRINT29_TASK_BASELINES.md`.
- `source-inventory.json`: 256 JSX control/form sites and 85 local state declarations, with source lines/columns. Native/composite and desktop/mobile render sites are not unique capabilities. Dynamic schema/rate/repeated-row families and shared auth navigation are identified in the readable inventory.
- `dirty-navigation.json`, `additional-state-findings.json`: observed local-buffer outcomes. Source-inspected background-refresh risks are labelled separately in the labels/state document; no actual live refresh was induced.
- `audit-diagnostics-*.json`: completed-stage safety/error summaries. The task flow's two read fallbacks are the linked stamp item's quantity panel and an old valuation-report detail. They return empty local fixtures for incidental panels, not the measured target. No successful backend valuation/provider/quantity verification is inferred from them. Source line/DOM inventories cover the conditional controls independently.
- No tests or Validation lanes were rerun for Phase 0. Prior green Validation44900255869 is historical baseline evidence only. Future implementation must retain Sprint 26's gate and add the eleven-screen gate; neither was edited here.

Phase 0 stops for Regan/Claude's review and delivery decision. These files do not authorise Phase 1.

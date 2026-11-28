# Sprint 29 Phase 0: Task Baselines

2026-11-28; application baseline `35f0906`; spec v1.0; Phase 0 only. [Protocol and fixtures](docs/evidence/sprint29/phase0/README.md), [raw 164 measurements](docs/evidence/sprint29/phase0/tasks.json).

## Counting And Starting States

Cells are **logical activations / cumulative vertical scroll px to a usable control**, not final submissions. A zero activation means the control can be reached by scrolling without opening another control; it is not a completed sale/save. Keystrokes, native-picker internals, finger swipes and the final write are excluded. All 164 targets were visible/enabled and above the viewport/navigation at their stop point. A disabled or absent control would be reported, not counted as a zero-tap success.

Normal/larger text is 16/20px root at viewport height 844. Keyboard rows focus a writable field and use height 500; they are not real-iOS results. They include the scroll incurred in reaching/preparing the same task first, so compare a keyboard row only with its future same-protocol keyboard row. Prepared inputs below are explicit prerequisites; the table is not a claim to measure every keystroke from blank through a server save.

| Screen | Fixed Starting State / Local Preparation |
|---|---|
| Items | Inventory top; 10 owned items; default filters. |
| Sales | Sales history top; 4 owned records; first visible linked item. |
| Profit | Profit top, all-time/default FY and 90 stale days. Adjustment: open first visible Record fee adjustment, fill 0.00 plus harmless audit reason; never confirm. |
| Listings | Board top. Add: select GOLD-00002 (default channel/date, URL/note blank). Urgent action: synthetic sold-out active-listing fixture. |
| Lots | One existing test fixture; create readiness fills Offline audit lot, 2026-11-28 and fixture-only 100.00 locally. |
| Lot detail | Existing test fixture, one sold locked share and one unsold unlocked share. No allocation change required for reachability; no save. |
| Buy calculator | Top, owned GOLD target 375 and acquisition 260 prepared as transient what-if; Gold fee category; no evidence selection. Bought it is never pressed. |
| eBay hub | Saved-record hub top. Reconcile uses synthetic unknown-outcome draft, not a real interrupted publish. |
| eBay Orders | One synthetic pending line. Link readiness selects GOLD-00002; duplicate uses synthetic urgent candidate. No resolution. |
| Add | Top after browser-only title and one owned photo selected in memory; not a blank-to-save count. No upload/save. |
| Settings | Top, frozen connected health/defaults/AI/fee metadata. AI replacement key blank. Defaults: expand Gold. Fee revision: copy existing periods/rates, fill audit-only version/source text, local Review; no new rate entered. Fee sample: expand, use owned 375/260; no calculation submitted. |
| Home sale route | Home top, default quick actions; Record a sale -> choose GOLD-00002 -> item's Sales form, stopping before Record sale. |

## Baselines

All cells below are USABLE. `[keyboard]` abbreviates the raw task's `[keyboard viewport]` suffix. No final command, API POST/PUT/DELETE, download or external link was activated.

| Screen / Task | 320 Normal | 320 Larger | 390 Normal | 390 Larger |
|---|---|---|---|---|
| Items: Search inventory | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Sales: Open linked sale item | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Profit: Reach accountant CSV | 0 / 7007 | 0 / 9291 | 0 / 6686 | 0 / 8410 |
| Profit: Reach chart range | 0 / 7655 | 0 / 10137 | 0 / 7334 | 0 / 9201 |
| Profit: Ready Confirm audited adjustment | 3 / 1883 | 3 / 2576 | 3 / 1783 | 3 / 2354 |
| Profit: Ready Confirm audited adjustment [keyboard] | 4 / 2055 | 4 / 2748 | 4 / 1955 | 4 / 2526 |
| Listings: Ready Add listing | 1 / 454 | 1 / 792 | 1 / 430 | 1 / 672 |
| Listings: Ready Add listing [keyboard] | 2 / 626 | 2 / 964 | 2 / 602 | 2 / 844 |
| Listings: Reach Mark ended | 0 / 846 | 0 / 1281 | 0 / 790 | 0 / 1135 |
| Listings: Reach take-down action (urgent fixture) | 0 / 269 | 0 / 528 | 0 / 160 | 0 / 381 |
| Lots: Ready Create lot | 3 / 350 | 3 / 592 | 3 / 326 | 3 / 542 |
| Lots: Ready Create lot [keyboard] | 4 / 522 | 4 / 764 | 4 / 498 | 4 / 714 |
| Lots: Open lot detail | 0 / 436 | 0 / 771 | 0 / 386 | 0 / 695 |
| Lot detail: Reach unlocked allocation | 0 / 1037 | 0 / 1506 | 0 / 943 | 0 / 1425 |
| Lot detail: Ready Save manual allocation | 0 / 756 | 0 / 1088 | 0 / 662 | 0 / 1006 |
| Lot detail: Ready Save manual allocation [keyboard] | 1 / 928 | 1 / 1752 | 1 / 834 | 1 / 1672 |
| Buy calculator: Expected sell price | 0 / 550 | 0 / 822 | 0 / 458 | 0 / 792 |
| Buy calculator: Reach Bought it | 0 / 2061 | 0 / 2791 | 0 / 1945 | 0 / 2679 |
| eBay hub: Reach Orders link | 0 / 2069 | 0 / 2723 | 0 / 1862 | 0 / 2384 |
| eBay hub: Reach reconcile (urgent fixture) | 0 / 1006 | 0 / 1344 | 0 / 900 | 0 / 1103 |
| eBay Orders: Ready Link to item | 1 / 40 | 1 / 176 | 1 / 40 | 1 / 156 |
| eBay Orders: Reach duplicate decision (urgent fixture) | 0 / 820 | 0 / 1292 | 0 / 692 | 0 / 1221 |
| Add: Ready Save item | 0 / 495 | 0 / 827 | 0 / 495 | 0 / 827 |
| Add: Ready Save item [keyboard] | 1 / 839 | 1 / 1161 | 1 / 839 | 1 / 1161 |
| Settings: Reach Check connection | 0 / 0 | 0 / 31 | 0 / 0 | 0 / 0 |
| Settings: Reach listing defaults category | 0 / 3514 | 0 / 4185 | 0 / 3344 | 0 / 3869 |
| Settings: Ready Save profit settings | 0 / 6708 | 0 / 8118 | 0 / 6401 | 0 / 7697 |
| Settings: Ready Save profit settings [keyboard] | 1 / 6880 | 1 / 8290 | 1 / 6573 | 1 / 7869 |
| Settings: Reach audit filter | 0 / 7412 | 0 / 9028 | 0 / 7058 | 0 / 8575 |
| Settings: Reach AI save (key not entered) | 0 / 5131 | 0 / 6202 | 0 / 4962 | 0 / 5811 |
| Settings: Reach fee revision | 0 / 5598 | 0 / 6744 | 0 / 5350 | 0 / 6348 |
| Home sale route: Home -> Record a sale -> GOLD-00002 -> usable Sales form | 2 / 839 | 2 / 1332 | 2 / 779 | 2 / 1241 |
| Buy calculator: Reach Bought it [keyboard] | 1 / 2233 | 1 / 2963 | 1 / 2117 | 1 / 2851 |
| eBay Orders: Ready Link to item [keyboard] | 2 / 770 | 2 / 1130 | 2 / 212 | 2 / 1110 |
| Settings: Reach AI save (key not entered) [keyboard] | 1 / 5303 | 1 / 6374 | 1 / 5134 | 1 / 5983 |
| Settings: Reach defaults review | 1 / 6683 | 1 / 8445 | 1 / 6315 | 1 / 7558 |
| Settings: Reach defaults review [keyboard] | 2 / 11701 | 2 / 15333 | 2 / 11031 | 2 / 13396 |
| Settings: Reach Save confirmed fee version | 4 / 7668 | 4 / 9217 | 4 / 7262 | 4 / 8581 |
| Settings: Reach Save confirmed fee version [keyboard] | 5 / 11558 | 5 / 13843 | 5 / 10836 | 5 / 12717 |
| Settings: Ready Calculate fee what-if | 3 / 6198 | 3 / 7490 | 3 / 5949 | 3 / 7068 |
| Settings: Ready Calculate fee what-if [keyboard] | 4 / 6370 | 4 / 7662 | 4 / 6121 | 4 / 7240 |

## Required Complete Route

Home -> Record a sale -> choose GOLD-00002 -> item Sales form is **2 activations** in all four formats; cumulative scroll is **839 / 1332 / 779 / 1241px**, respectively. Destination is the existing item's `#item-sales`, with the Record sale control usable. The final sale was not recorded; no item or sale changed. This is route/reachability evidence, not provider, stock-mutation or keyboard acceptance evidence.

## Later Comparison Rule

Keep these states, targets, disclosures, data, text sizes and counts fixed when remeasuring. In particular, do not compare Add's prepared-state count against a future blank form, or an urgent fixture against a typical empty queue. If grouping shortens a page but adds activations or scrolling to a frequent task, report the trade-off to Regan rather than calling the shorter page an unconditional improvement. No after measurements exist yet.

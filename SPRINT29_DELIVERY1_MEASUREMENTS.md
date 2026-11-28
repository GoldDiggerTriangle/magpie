# Sprint 29 Delivery 1: Same-Protocol Remeasurement

2026-11-28; spec v1.1 section 8; Phase 0 source/data baseline `47ce6ca` (application `35f0906`). Delivery 1 only; owner trade-off decision and iPhone acceptance pending.

## Protocol

The [Phase 0 protocol](docs/evidence/sprint29/phase0/README.md#browser-and-measurement-protocol) is unchanged: fresh Chromium contexts, 844px height, 320/390px width, root16/20px, same frozen owned API data, fixture states, prepared local inputs, cumulative absolute window scroll and usable-action stop points. Logical activations exclude typing, native-picker internals, horizontal panning and the final command. Keyboard variants shrink height to500 after writable-field focus; not real iOS evidence. Tab selection is counted. Home/item pages are unchanged, used only for the required end-to-end sale path. No command is submitted.

## Typical Document Height (px)

Each cell is before -> after. Profit and Settings are the default visible tab, not all content combined; every panel remains mounted.

| Screen | 320 Normal | 320 Larger | 390 Normal | 390 Larger |
|---|---|---|---|---|
| items | 4397 -> 4460 | 4890 -> 4962 | 4922 -> 4985 | 5415 -> 5487 |
| sales | 1673 -> 1813 | 2159 -> 2466 | 1593 -> 1669 | 2084 -> 2311 |
| profit | 12996 -> 7739 | 16979 -> 9999 | 12015 -> 7416 | 15738 -> 9129 |
| hub | 2913 -> 3034 | 3567 -> 3705 | 2706 -> 2801 | 3228 -> 3340 |
| settings | 15926 -> 1917 | 21893 -> 2501 | 15449 -> 1840 | 19112 -> 2399 |

## All Tab Heights (px)

| Screen / Tab | 320 Normal | 320 Larger | 390 Normal | 390 Larger |
|---|---|---|---|---|
| profit / Ledger | 7739 | 9999 | 7416 | 9129 |
| profit / Charts & trends | 4773 | 5915 | 4746 | 5837 |
| profit / Accountant export | 1353 | 1804 | 1326 | 1632 |
| settings / eBay connection | 1917 | 2501 | 1840 | 2399 |
| settings / Connection health | 3167 | 3654 | 3035 | 3340 |
| settings / Listing defaults | 1256 | 1536 | 1256 | 1459 |
| settings / Publishing recovery | 844 | 844 | 844 | 844 |
| settings / Fees & profit engine | 1997 | 2451 | 1858 | 2395 |
| settings / AI provider | 1466 | 1862 | 1446 | 1814 |
| settings / Order triage | 885 | 1144 | 860 | 1088 |
| settings / Audit log | 7860 | 12061 | 7814 | 9784 |

## Frequent Tasks

**92/92 endpoints usable**, 23 task families repeated in all four formats. Each cell is **before taps/scroll -> after taps/scroll**; scroll is px. These are access-to-control measurements, not a successful save/check/publish claim.

| Screen / Task | 320 Normal | 320 Larger | 390 Normal | 390 Larger |
|---|---|---|---|---|
| items / Search inventory | 0/0 -> 0/0 | 0/0 -> 0/0 | 0/0 -> 0/0 | 0/0 -> 0/0 |
| sales / Open linked sale item | 0/0 -> 0/0 | 0/0 -> 0/0 | 0/0 -> 0/0 | 0/0 -> 0/0 |
| profit / Reach accountant CSV | 0/7007 -> 1/212 | 0/9291 -> 1/432 | 0/6686 -> 1/185 | 0/8410 -> 1/315 |
| profit / Reach chart range | 0/7655 -> 1/212 | 0/10137 -> 1/377 | 0/7334 -> 1/185 | 0/9201 -> 1/300 |
| profit / Ready Confirm audited adjustment | 3/1883 -> 3/1969 | 3/2576 -> 3/2647 | 3/1783 -> 3/1866 | 3/2354 -> 3/2397 |
| profit / Ready Confirm audited adjustment [keyboard viewport] | 4/2055 -> 4/2141 | 4/2748 -> 4/2819 | 4/1955 -> 4/2038 | 4/2526 -> 4/2569 |
| hub / Reach Orders link | 0/2069 -> 0/2190 | 0/2723 -> 0/2861 | 0/1862 -> 0/1957 | 0/2384 -> 0/2496 |
| hub / Reach reconcile (urgent fixture) | 0/1006 -> 0/799 | 0/1344 -> 0/1055 | 0/900 -> 0/694 | 0/1103 -> 0/865 |
| settings / Reach Check connection | 0/0 -> 1/58 | 0/31 -> 1/187 | 0/0 -> 1/32 | 0/0 -> 1/109 |
| settings / Reach listing defaults category | 0/3514 -> 1/27 | 0/4185 -> 1/150 | 0/3344 -> 1/27 | 0/3869 -> 1/99 |
| settings / Ready Save profit settings | 0/6708 -> 1/1153 | 0/8118 -> 1/1607 | 0/6401 -> 1/1014 | 0/7697 -> 1/1551 |
| settings / Ready Save profit settings [keyboard viewport] | 1/6880 -> 2/1423 | 1/8290 -> 2/1797 | 1/6573 -> 2/1306 | 1/7869 -> 2/1741 |
| settings / Reach audit filter | 0/7412 -> 1/0 | 0/9028 -> 1/41 | 0/7058 -> 1/0 | 0/8575 -> 1/16 |
| settings / Reach AI save (key not entered) | 0/5131 -> 1/622 | 0/6202 -> 1/1018 | 0/4962 -> 1/602 | 0/5811 -> 1/970 |
| settings / Reach fee revision | 0/5598 -> 1/141 | 0/6744 -> 1/251 | 0/5350 -> 1/83 | 0/6348 -> 1/220 |
| home-sale-flow / Home -> Record a sale -> GOLD-00002 -> usable Sales form | 2/839 -> 2/839 | 2/1332 -> 2/3270 | 2/779 -> 2/779 | 2/1241 -> 2/2827 |
| settings / Reach AI save (key not entered) [keyboard viewport] | 1/5303 -> 2/879 | 1/6374 -> 2/1191 | 1/5134 -> 2/879 | 1/5983 -> 2/1143 |
| settings / Reach defaults review | 1/6683 -> 2/3196 | 1/8445 -> 2/4408 | 1/6315 -> 2/2998 | 1/7558 -> 2/3760 |
| settings / Reach defaults review [keyboard viewport] | 2/11701 -> 3/8214 | 2/15333 -> 3/11292 | 2/11031 -> 3/7714 | 2/13396 -> 3/9558 |
| settings / Reach Save confirmed fee version | 4/7668 -> 5/2212 | 4/9217 -> 5/2723 | 4/7262 -> 5/1995 | 4/8581 -> 5/2453 |
| settings / Reach Save confirmed fee version [keyboard viewport] | 5/11558 -> 6/6102 | 5/13843 -> 6/7349 | 5/10836 -> 6/5569 | 5/12717 -> 6/6589 |
| settings / Ready Calculate fee what-if | 3/6198 -> 4/741 | 3/7490 -> 4/996 | 3/5949 -> 4/683 | 3/7068 -> 4/940 |
| settings / Ready Calculate fee what-if [keyboard viewport] | 4/6370 -> 5/913 | 4/7662 -> 5/1168 | 4/6121 -> 5/855 | 4/7240 -> 5/1112 |

## Trade-Offs Requiring Regan

- Profit CSV and chart controls, and the measured non-default Settings tasks, need **one extra tab activation**, in exchange for substantially less vertical scrolling. Check connection also changes from directly exposed to one tab selection. The tab strip may require horizontal panning on a phone; that physical gesture is excluded on both sides of the original activation protocol and is not claimed to be free.
- Items, Sales and hub get slightly taller from the shared header and clearer labels. Profit adjustment access is slightly longer vertically; hub Orders access is longer, while urgent reconcile is higher. These are reported, not silently counted as improvements.
- Home -> Record a sale -> choose GOLD-00002 -> Sales form remains **2 activations**; its exact before/after cumulative route/anchor scroll is reported in all four table cells above. No sale was recorded.
- Settings Audit log is still long within its own tab; no history was removed. All original controls remain on their routes. Regan must decide these trade-offs during phone acceptance; no closure is asserted.

These final measurements use the **compiled production build** on an isolated preview, matching Phase0's compiled-assets mode. Earlier dev-server measurements are superseded by this compiled-build comparison.

Raw evidence: [tasks](docs/evidence/sprint29/delivery1/tasks.json), [main states](docs/evidence/sprint29/delivery1/captures.json), [tabs](docs/evidence/sprint29/delivery1/tabs.json).

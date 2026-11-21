# Sprint 28: Original iPhone Evidence

Received from Regan on 2026-11-21. The message described two screenshots (Home; Profit -> Charts & trends), but five JPEGs were attached. All five were filed unchanged from attachment directory `9D1F7167-D5B2-4C84-8837-49916BC19ACF`; source/destination SHA256 matches. No cropping, conversion, redaction or recompression.

Supplement received on 2026-11-21: the Charts & trends original from attachment directory `E7C071B0-FCC2-4500-A595-589499FE42F3`, filed as image 6 unchanged with matching SHA256.

Post-fix restart evidence received on 2026-11-22: three originals from attachment directory `87FD96DE-6C3B-452A-BA50-BDD8824DEA3C`, filed unchanged as images 7-9 with matching source/copy SHA256. Nine real iPhone images are now filed. Regan explicitly confirms STM-00002 no longer appears in Home's alert strip or the Listings board take-down checklist after restarting for fix `6a82467`.

| Source | Filed Image | Bytes | SHA256 | Visible Evidence |
|---|---|---:|---|---|
| 1-Photo-1.jpg | [Image 1](01-home-quick-stats.jpg) | 100895 | 33a4ed428d237c50eeab3919e5b2c83ae1f73d9d1b93567c0d73023ddfe2ed1e | Home header, monthly no-sales/zero-units states, two-column stats and stock/eBay tiles. |
| 2-Photo-2.jpg | [Image 2](02-home-actions-alert.jpg) | 99060 | 5897e36758d44ff417fc48f5322ad3cbeb66c653bf0b295798c8ecfe391aa0b1 | Home stock-cost/local-eBay wording, all six quick actions and one sold-out take-down alert. |
| 3-Photo-3.jpg | [Image 3](03-profit-ledger-overview.jpg) | 95456 | fb7850daf32e7dd898eaec15fcb177bb5a1bd28e548aa5708cf21248facc84ee | Profit ledger overview, period/FY controls and all-time realised profit. |
| 4-Photo-4.jpg | [Image 4](04-profit-cash-lock-summary.jpg) | 81290 | 360be0175a07f86f899e4d620029f9db8de85d8eeb6569b956ccb82f57ae85fa | Profit velocity/cash-lock/loss summary and per-sale ledger heading. |
| 5-Photo-5.jpg | [Image 5](05-profit-sale-cents.jpg) | 97824 | 3a68e8b41a39c201bce7857f31acf7eab461d2b3415ae1a6eaf451e1ef8b48e7 | Per-sale ledger showing recorded fees and $0.34 profit with cents. |
| 1-Photo-1.jpg (supplement) | [Image 6](06-profit-charts-and-trends.jpg) | 90270 | b0a939fbe5ad7e6c922e56aaa901d82a893096f424f0fe1a63d6432a5b05fb7c | Charts & trends heading; range, category, channel and unknown-cost controls; Realised P&L over time section heading and known-cost caveat. |
| 1-Photo-1.jpg (post-fix) | [Image 7](07-post-fix-home-stats.jpg) | 101164 | 8def1495bb9331ed1bafea78ded6241ac66a386939a367deb184aadb574ef111 | Post-restart Home stats with the period through 22 Nov 2026. |
| 2-Photo-2.jpg (post-fix) | [Image 8](08-post-fix-home-no-alert.jpg) | 93535 | 1279e9719a94c1b6b648ae391ccec23653d57e09235bb1f8f9d95ca2ed9a651c | Home quick actions with no Needs attention/take-down strip below. |
| 3-Photo-3.jpg (post-fix) | [Image 9](09-post-fix-listings-board.jpg) | 94641 | 270f6f43a6cd8213e8ff568695d46bb6e22480bb2f871f80594814a3485ded90 | Active Listings board showing STM-00003 and GOLD-00002, not STM-00002. |

## Coverage And Limits

Images1-2 are Home; images3-5 are the Profit ledger. Image 6 supplies the previously missing Charts & trends view: its heading, range (Last 12 months), category (0 Items), channel (All), unknown-cost (Revenue only) controls and the Realised P&L over time section heading/caveat are visible. The plots and other chart sections are below this crop; no filter interaction, all-chart coverage or financial recomputation is inferred. Existing automated chart proofs and Regan's earlier general "worked well" acceptance remain separate evidence; no extra phone action or per-control confirmation is inferred.

Home's No sales this month and Profit's $1.02 All time total are different date windows, not a screenshot-based parity comparison. The displayed $0.34 is visual cents evidence, not a new fee/profit recomputation. The take-down alert is visible, but no link click or listing-ending action is inferred. No credential/secret is visible in the supplied views.

Images 7-9 supplement Regan's explicit post-fix phone report, not a new submitted action. Image 9 shows the active-board area, not a separately rendered empty-checklist panel; the empty take-down checklist is also confirmed by the read-only live API check recorded in the evidence file. No Mark ended, sale, preference save or eBay action is inferred. Image 2 is historical pre-fix alert-rendering evidence, not proof that its warning was genuine.

Earlier16 Chromium screenshots remain explicitly synthetic; these nine are the real-phone images for Sprint28. Current acceptance/closure citations: [SPRINT28_EVIDENCE.md](../../../../SPRINT28_EVIDENCE.md). Post-fix restart/live/phone checks PASS; independent re-review remains pending, not CLOSED.

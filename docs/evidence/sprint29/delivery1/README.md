# Sprint 29 Delivery 1: Evidence Protocol

2026-11-28; spec/kickoff v1.1, D-148, handoff v5.13. Delivery 1 only; no Sprint 30 implementation or closure claim. The [Phase 0 audit](../phase0/README.md) remains unchanged historical evidence. Its two-delivery recommendation was reviewed and superseded by Regan's "biggest wins first" choice in spec section8.

## Safety And Provenance

- Final browser measurements use the compiled production assets on an isolated preview, matching Phase0's compiled-assets mode; [asset bytes/hashes](compiled-preview.json) match the local build. They replay the unchanged Phase 0 `owned-snapshots.json`, not fresh live API data. Synthetic empty/urgent/conditional states retain their explicit Phase 0 meanings. All browser API requests are intercepted; non-GETs and external origins are blocked. Local HTML/compiled assets and existing owned-photo GETs alone reach local servers. No credential field is populated, no provider call or live save is made.
- Separate CI fixtures also intercept every API/external request. Only specifically tested actions receive synthetic responses. Test-only source probes and `/probe/editor` are not production routes or attributes. Supplemental shared editor controls are not claimed to be on Settings.
- Source changes are confined to the five authorised screens, shared menu navigation and existing reconnect destinations. No backend, dependency, migration, Home/item layout, two-row nav, financial formula, listing gate or eBay action implementation changes. The six deferred screens and Sprint26 gate are protected by baseline source digests.

## Same-Protocol Measurements

Fresh Chromium contexts, 320/390x844, scale1, `en-AU`, Australia/Sydney, reduced motion and blocked service workers. Normal/larger text means root16/20px, not Safari Dynamic Type. The same owned fixtures, default disclosures, prepared browser-only fields, task stop points and cumulative absolute window-scroll protocol as Phase 0 are used. A new tab activation counts; horizontal panning, typing, native-picker internals and final submissions do not. Keyboard cases focus a writable field and shrink height844 to500; not physical iPhone evidence. No final action is submitted.

The Home -> Record a sale -> choose GOLD-00002 -> usable Sales form task still goes through the unchanged Home/item pages. All other tasks are the five-screen subset of the original41 families. Full-page captures retain the fixed bottom navigation at its real viewport position; they do not imply that all content is simultaneously visible above it.

## Artifacts

- `captures.json`:36 main-state captures and DOM geometry; `tabs.json`:36 non-default tab captures; `expanded-settings.json`:8 expanded Settings cases. `SCREENSHOTS.md` and `manifest.json`:80 PNG paths, dimensions and SHA256 hashes, including the external audit-driver hash.
- `tasks.json`:92 usable endpoints,23 families across all four formats. [Before/after tables](../../../../SPRINT29_DELIVERY1_MEASUREMENTS.md) report extra activations, increased heights and scroll trade-offs explicitly; owner decision pending.
- `source-inventory.json`:fresh AST inventory for review, not a new unique-capability count. The controlling original256 IDs stay in [the inventory](../../../../SPRINT29_CONTROL_INVENTORY.md); `inventory-coverage.json` maps all160 original five-screen sites to rendered homes. Six deferred screens retain their96 original rows and source.
- `audit-diagnostics-*.json`:completed-stage safety summaries. The incidental old stamp quantity/valuation reads use the same empty local fallbacks as Phase 0, not successful live/provider verification. No financial/provider inference is made from these fallbacks.

## Acceptance Still Needed

Automated geometry, mounted-state and mocked-action checks are not real iPhone acceptance. Regan must restart after the static deployment, hard-refresh, check all five changed screens, follow existing deep links and confirm the task trade-offs and dirty-form tab retention without submitting anything. Route-away typing loss, defaults close-unmount and changed-data refresh overwrite risks remain explicitly deferred to Sprint 30 under spec section8. Independent review is needed before CLOSED.

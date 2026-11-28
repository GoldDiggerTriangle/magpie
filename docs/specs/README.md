# Sprint Sources

Regan supplied the current Markdown documents in `C:\Users\Regan\Downloads\files.zip` on 2026-11-13. Both entries were checked for known local secrets and credential patterns before extraction, then copied byte-for-byte without editing their contents.

| Canonical File | Version / Header | Source File |
| --- | --- | --- |
| `SPRINT_29_SPEC.md` | v1.1 LOCKED: Consistent, decluttered menu pages - Delivery 1 | `C:\Users\Regan\Downloads\SPRINT_29_SPEC (1).md` |
| `SPRINT_29_KICKOFF.md` | v1.1: Consistent, decluttered menu pages | `C:\Users\Regan\Downloads\SPRINT_29_KICKOFF (1).md` |
| `SPRINT_28_SPEC.md` | v1.0 LOCKED: Home - quick stats and quick buttons (phone-first) | `C:\Users\Regan\Downloads\SPRINT_28_SPEC.md` |
| `SPRINT_28_KICKOFF.md` | v1.0: Home - quick stats and quick buttons | `C:\Users\Regan\Downloads\SPRINT_28_KICKOFF.md` |
| `SPRINT_27_SPEC.md` | v1.0 LOCKED: Small fixes - sold-out draft guard and keyboard-aware nav | `C:\Users\Regan\Downloads\SPRINT_27_SPEC.md` |
| `SPRINT_27_KICKOFF.md` | v1.0: Small fixes - sold-out draft guard and keyboard-aware nav | `C:\Users\Regan\Downloads\SPRINT_27_KICKOFF.md` |
| `SPRINT_25_SPEC.md` | v3.4 LOCKED: eBay listing, end to end | `C:\Users\Regan\Downloads\SPRINT_25_SPEC_v3.4.md` |
| `SPRINT_25_KICKOFF.md` | v3.4: eBay listing, end to end | `C:\Users\Regan\Downloads\SPRINT_25_KICKOFF_v3.4.md` |
| `SPRINT_26_SPEC.md` | v1.1 LOCKED: Item page - tabs and decluttering (phone-first) | `C:\Users\Regan\Downloads\SPRINT_26_SPEC.md` |
| `SPRINT_26_KICKOFF.md` | v1.1: Item page - tabs and decluttering (phone-first) | `C:\Users\Regan\Downloads\SPRINT_26_KICKOFF.md` |

The Sprint 29 v1.0 spec/kickoff were supplied on 2026-11-28, checked for known secrets and credential patterns, and copied byte-for-byte from Downloads. They authorise Phase 0 only: audit all eleven remaining menu screens, then stop for Regan's review and the delivery-risk decision (D-148).

The newer Sprint 29 v1.1 copies (Downloads names ending in `(1)`) replace v1.0 byte-for-byte after the Phase 0 review on 2026-11-28. Section 8 authorises Delivery 1 on five screens, with all Profit/Settings panels mounted and no route consolidation; Delivery 2 is a separately locked Sprint 30.

The Sprint 28 v1.0 spec/kickoff were supplied on 2026-11-21, checked for known secrets and credential patterns, and copied byte-for-byte from Downloads. They control Home quick stats/buttons, ledger profit parity and moving charts to Profit (D-147).

The Sprint 27 v1.0 spec/kickoff were supplied on 2026-11-20, checked for known secrets and credential patterns, and copied byte-for-byte from Downloads. They control the sold-out draft guard, keyboard-aware navigation and read-only drawer attribution check (D-146).

The Sprint 26 v1.1 sources were supplied on 2026-11-19, checked for known secrets and credential patterns, and copied byte-for-byte. They replace v1.0 after Regan's Phase 0 review and authorise Phases 1-5, including the decisions in section 11.

The initial D-141 commit `e1ae1059b1d4ed474215822a57edd720d51faf6e` contained clearly marked v2.0 PDF fallbacks because the Markdown sources were not yet available. Those historical PDFs are removed from this directory now that the actual v3.4 sources are present; they remain available in Git history. No PDF content was used to reconstruct these Markdown files.

The imported master handoff remains unchanged, as Regan required for this D-141 import. No session-log entry was added to it during this task because Regan explicitly prohibited editing it. This document import performs no Gate 0, staging, publishing, UI or implementation work.

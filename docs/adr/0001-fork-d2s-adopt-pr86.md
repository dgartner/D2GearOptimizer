# ADR-0001: Fork @dschu012/d2s and adopt PR #86 for v105 parsing

Date: 2026-07-02. Status: accepted.

## Context

RotW saves are format v105. No released open-source parser decodes v105 *item* data (`@dschu012/d2s` stops at v99; halbu handles v105 characters but treats items as opaque bytes). Empirical work against the owner's saves narrowed the v99→v105 item misalignment to ~one extra header bit. Hosted parsers (D2Emu, D2Runewizard) require uploading saves — rejected.

Then we found **dschu012/d2s PR #86** (viniciusrezende, `feat/support-reign-of-warlock`, opened 2026-02-15): a 3-file patch containing exactly the fix — one skipped bit after the durability fields, an optional flag+8-bit field at item end, the v105 header offsets, and a bundled `105_constant_data.ts`. Upstream appears dormant (no review since February; all other open PRs are stale dependabot bumps).

## Decision

Fork `dschu012/d2s` on GitHub, pull in PR #86's branch, and validate/harden it against the owner's real saves (which cover PR #86's untested areas: Warlock characters, stackables, new RotW items). Do **not** clean-room a new parser and do **not** wait for upstream.

**Standing rule: no PR or other outbound contribution goes upstream without the owner's explicit approval.**

## Consequences

- The foundational task shrinks from "reverse-engineer a bit format" to "validate someone's working patch".
- We own a fork and must track upstream manually if it ever revives.
- PR #86 skips (rather than decodes) the new v105 fields — acceptable, since resist/FCR/FHR/skills/MF/FRW all live in the unchanged stat list.

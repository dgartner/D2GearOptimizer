# D2app — Context

A standalone analysis app (not a game mod, not an overlay) that reads offline **Diablo II Resurrected: Reign of the Warlock** save files and helps optimize gear across the entire character roster. Personal tool first; architected to become a community app later.

Decisions live in `docs/adr/`. `projectSummary.md` is a superseded early braindump — where it disagrees with this file or an ADR, this file wins.

## The problem

The owner actively mules gear between characters. Resistance is valuable up to the 75% cap and wasted above it; class breakpoints (FCR/FHR) are step functions; wearability depends on str/dex/level. Optimizing across a whole roster of characters plus shared stash is exactly the bookkeeping computers are for.

Priority order (default objective): **resist-to-cap → +skills & FCR → Magic Find → FRW**.

## Glossary

- **Roster** — all characters on the account, read from every `.d2s` file in the save directory.
- **Account-wide item index** — every item the account owns (equipped, inventory, cube, personal stash, shared stash), each knowing its stats, slot, requirements, and current **location**.
- **Overcap** — resistance above the 75% cap (net of max-res modifiers); treated as waste to be redistributed.
- **Breakpoint** — per-class FCR/FHR threshold where frame count changes; only crossing a breakpoint has value. Warlock tables are new in RotW.
- **Wearability** — whether a character meets an item's str/dex/level requirements.
- **Upgrade candidate** — an owned item, anywhere on the account, that beats a character's currently equipped item in a slot under the priority order (deferred until after Milestone 0).
- **v105** — the RotW save format version (`0x69`). Character saves are `.d2s`; the shared stash is `ModernSharedStashSoftCoreV2.d2i`.
- **Constant data** — the game's static tables (stat definitions, item codes, uniques, sets, runewords, skills) the parser needs to interpret raw stat IDs.

## Current milestone

**Milestone 0 — account-wide item dump.** Parse every character save + shared stash via the d2s fork (PR #86) and print every item with its stats and location. Purpose: validate the parser against real saves (including Warlock characters and new RotW items, which PR #86's author never tested). Report design and upgrade-candidate logic are deliberately **not designed yet** — they get re-grilled once real parsed data exists.

## Explicitly out of scope

- Item value tiers in tooltips — solved by an existing D2RMM mod using MrLlamaSC's ratings.
- Online (Battle.net) characters — server-side, unreadable by design.

## Constraints

- **No upstream PR or any outbound contribution without the owner's explicit approval.**
- Real save files (`samples/`) are gitignored — repos are public; saves never get committed.
- Dev environment: TypeScript/Node 18 in WSL; saves read from `/mnt/c/Users/david/Saved Games/Diablo II Resurrected/`; no Rust toolchain.

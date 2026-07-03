# ADR-0004: Adopt PR #86's constant data; breakpoints hand-transcribed

Date: 2026-07-02. Status: accepted.

## Context

Interpreting parsed items requires the game's static tables (stat definitions, item codes → names, uniques, sets, runewords, skills). d2s's bundled constant data stops at v99. PR #86 ships `105_constant_data.ts` (~34k lines) already in the parser's format, provenance unverified. Alternatives: build our own extraction pipeline from the RotW game files (repeatable, but real up-front work), or per-user extraction on each machine (fragile; unnecessary for a personal-first tool).

## Decision

Adopt PR #86's `105_constant_data.ts` as the data source. Validate it against the owner's roster during Milestone 0; hand-patch gaps (missing RotW uniques/sets/runewords, Warlock skills) as found.

Class breakpoint tables (FCR/FHR, including the new Warlock tables) are game *code*, not data tables — transcribe them from the DiabloBytes breakpoint calculator into our own breakpoint model regardless.

## Consequences

- Zero extraction work now; data is already wired to the parser.
- A repeatable extraction pipeline remains the hardening path if a future game patch changes the data.
- Shipping Blizzard-derived data follows long-standing d2s-ecosystem practice; revisit if the community release raises concerns.

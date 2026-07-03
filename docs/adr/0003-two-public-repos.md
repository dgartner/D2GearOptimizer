# ADR-0003: Two public repos; fork consumed as a git dependency

Date: 2026-07-02. Status: accepted.

## Context

The parser is a fork of an existing public project; the app is our own code. Options considered: vendoring the parser into a monorepo (loses the fork relationship), a git submodule (day-to-day friction), or separate repos.

## Decision

Two **public** GitHub repos:

1. **`dgartner/d2s`** — a true fork of `dschu012/d2s`; branch `rotw-v105` = upstream 2.0.36 + PR #86 + our hardening commits. Keeps upstream tracking and the option to contribute back (only with explicit owner approval, per ADR-0001).
2. **`dgartner/D2GearOptimizer`** (local dir `D2app`) — consumes the fork as a git dependency (`"@dschu012/d2s": "github:dgartner/d2s#rotw-v105"`), internally structured as packages: `core` (item index + advisor logic), `cli`, later `electron`.

## Consequences

- Public from day one makes the later community transition seamless; nothing needs re-publishing.
- **Real save files must never be committed** — `samples/` is gitignored; git history is forever on a public repo.
- Cross-repo versioning overhead is accepted (pin the fork by ref).

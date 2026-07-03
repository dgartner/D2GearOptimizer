# ADR-0002: Personal-first; CLI now, Electron later

Date: 2026-07-02. Status: accepted.

## Context

An earlier framing made this a community app from day one, which drove an Electron-desktop choice (non-technical Windows gamers won't use a terminal). The owner walked that back: the app must work for *him* first, with community release as a later goal. He works in a WSL terminal.

## Decision

Build a **CLI first**; an Electron desktop app is the future community milestone. Core logic (parser integration, account-wide item index, advisor) lives in UI-free TypeScript packages so the CLI and any future GUI are thin shells over the same core.

## Consequences

- Zero UI tax before the advisor logic is validated; usable weeks sooner.
- Community-facing polish (installer, save-folder picker, file watching, SmartScreen signing) is deferred, not designed now.
- d2rHolyGrail (Electron/React/TS, uses d2s) remains the architecture reference for the eventual GUI.

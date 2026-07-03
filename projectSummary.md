D2app — What It Should Do

Purpose

A standalone desktop/CLI analysis app (not a game mod, not an overlay) that reads my offline Diablo 2 Resurrected: Reign of the Warlock save files and helps me optimize gear across my entire roster of characters, which I actively mule and swap gear between.

Core behavior

- Read the whole account: every character .d2s (equipped, inventory/charms, personal stash, cube) plus the shared stash (ModernSharedStashSoftCoreV2.d2i), into one account-wide item index that knows each item's stats, slot, requirements, and current location.
- Resistances, done right: treat resistance as valuable up to 75% and wasted above it. Show, per character, how far over/under cap I am on each element — and where I can pull gear (from any character or stash) to move overcapped resist into deficient elements.
- Respect the hard rules automatically: resist caps (incl. max-res modifiers), class breakpoints for FCR/FHR (including the new Warlock tables), and wearability (str/dex/level requirements) — so I don't have to remember or hand-calculate them.
- My priority order is the default objective: resist-to-cap → +skills & FCR → Magic Find → FRW.

Phases

1. Advisor (read-only): per-character report of current stats, resist over/under-cap, breakpoint status, and a ranked list of upgrade candidates from items I already own anywhere on the account. ("Where's my better ring hiding?")
2. Optimizer: constrained search that solves for a best full loadout under my toggled constraints, plus a MF-vs-survivability Pareto frontier so I can pick a point on the tradeoff curve instead of pre-quantifying it.
3. Charms/inventory knapsack + set-swap reasoning.

Explicitly out of scope

Showing an item's value tier in the tooltip — already solved by an existing D2RMM mod using MrLlamaSC's ratings. Not rebuilding that.

The one hard dependency

Reign of the Warlock saves are format v105, and no open-source parser currently decodes v105 item data (item stats like resistances/FCR). Cracking the v105 item bit-format is the foundational task; the advisor logic is easy once items parse.

---
Open-Source Projects to Build From

Save parsing (the engine)

- @dschu012/d2s (TypeScript) — the best base for us. Fully decodes item stat lists, but only through save v99; we extend its item reader to v105. Its huffman item-code logic is credited to d07riv (below).
- feored/halbu (Rust) — already handles v105 characters (class incl. Warlock, attributes, skills, quests, mercs) but treats items as raw bytes. Useful as a cross-check/oracle for the header layout, and for character-level data.
- nokka/d2s (Go) — independent item-format implementation; good second reference when decoding the bit layout.
- dschu012/D2SLib (C#) — same author's C# port; another reference impl.
- Paladijn/d2rsavegameparser (Java) — actively maintained parser (last release pre-RotW as of Jul 2025); watch for a v105 update.
- d07riv's d2r.html (source) — the canonical huffman item-code table reference that d2s itself builds on.

File-format documentation

- WalterCouto/D2CE — d2s_File_Format.md — the most detailed written .d2s/item bit-format spec; essential for the v105 crack.
- krisives/d2s-format — older but clear format notes (checksum, layout).
- squeek502/d2itemreader (format docs) — clean item/.d2i structure docs.
- Phrozen Keep — "Save file format in D2R" — community reverse-engineering discussion.

Prior art / architecture reference

- zeddicus-pl/d2rHolyGrail (Electron/React/TS) — the holygrail.link app; excellent reference for the save-folder watching + parse pipeline (it uses d2s).
- Paladijn/D2Rcharviewer — character viewer built on the Java parser.
- d2-stash-organizer — cross-character item/stash management (muling, grail); prior art for the account-wide item index.

Game data (to interpret affixes → stats)

- locbones D2R Data Guide — reference for the game's TXT data (itemstatcost, uniqueitems, setitems, runes).
- d2s ships its own constant_data JSON (v96/v99); we'll need an updated set covering RotW's new items.

Reference data (not code)

- DiabloBytes breakpoint calculator — FCR/FHR/FBR tables incl. Warlock; transcribe these into our breakpoint model.
- maxroll: valuable unique/set items + new RotW items — item value tiers (optional column in the advisor).

Fallback (only if self-hosting the parser stalls)

- D2Emu Hero Editor and D2Runewizard Hero Editor — hosted parsers that already read RotW saves. Privacy tradeoff (uploads save data); use only if reverse-engineering v105 proves intractable.
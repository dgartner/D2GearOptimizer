// Milestone 0 spike: account-wide item dump via the d2s fork (dgartner/d2s#rotw-v105).
const fs = require("fs");
const path = require("path");

const d2s = require("@dschu012/d2s");
const stash = require("@dschu012/d2s/lib/d2/stash.js");
const { constants: c105 } = require("@dschu012/d2s/lib/data/versions/105_constant_data.js");

d2s.setConstantData(105, c105);

const SAMPLES = path.join(__dirname, "..", "samples");

function baseName(code) {
  const it = c105.other_items[code] || c105.armor_items[code] || c105.weapon_items[code];
  return (it && it.n) || code;
}

function fmtItem(item, where) {
  const special = [item.runeword_name, item.unique_name, item.set_name, item.rare_name, item.rare_name2]
    .filter(Boolean)
    .join(" ")
    .trim();
  const base = baseName(item.type);
  const name = special ? `${special} — ${base}` : base;
  const mods = (item.magic_attributes || [])
    .map((a) => `${a.name}${a.values ? "=" + a.values.join(",") : ""}`)
    .join("; ");
  const sockets = (item.socketed_items || [])
    .map((s) => baseName(s.type).replace(" Rune", ""))
    .join("+");
  return `  [${where}] ${name}${item.level ? ` (ilvl ${item.level})` : ""}${
    sockets ? ` {${sockets}}` : ""
  }${mods ? `\n      ${mods}` : ""}`;
}

const LOCATION = { 0: "stored", 1: "equipped", 2: "belt", 4: "cursor", 6: "socketed" };
const STORAGE = { 1: "inventory", 4: "cube", 5: "stash" };

function whereOf(item) {
  if (item.location_id === 1) return `equipped:${item.equipped_id}`;
  if (item.location_id === 0) return STORAGE[item.alt_position_id] || `alt${item.alt_position_id}`;
  return LOCATION[item.location_id] || `loc${item.location_id}`;
}

async function main() {
  for (const f of fs.readdirSync(SAMPLES).filter((f) => f.endsWith(".d2s"))) {
    const buf = fs.readFileSync(path.join(SAMPLES, f));
    try {
      const char = await d2s.read(buf);
      const h = char.header;
      const items = char.items || [];
      console.log(
        `\n=== ${f}: ${h.name} — ${h.class}, level ${char.attributes?.level ?? "?"} (save v${h.version}) — ${items.length} items, ${(char.merc_items || []).length} merc, ${(char.corpse_items || []).length} corpse`
      );
      for (const it of items) console.log(fmtItem(it, whereOf(it)));
      for (const it of char.merc_items || []) console.log(fmtItem(it, "merc"));
    } catch (e) {
      console.log(`\n=== ${f}: FAILED — ${e.message}`);
    }
  }

  const stashFile = path.join(SAMPLES, "ModernSharedStashSoftCoreV2.d2i");
  try {
    const buf = fs.readFileSync(stashFile);
    const st = await stash.read(buf, c105, 105);
    console.log(`\n=== shared stash: ${st.pages.length} pages`);
    st.pages.forEach((p, i) => {
      console.log(` page ${i + 1} (${p.items.length} items):`);
      for (const it of p.items) console.log(fmtItem(it, "shared"));
    });
  } catch (e) {
    console.log(`\n=== shared stash: FAILED — ${e.message}`);
  }
}

main();

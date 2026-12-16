/* The block world behind the page. Pure logic: no DOM in here.
   A cell is (x, y, d): column, row, and how deep you have dug (d = 0 is the page itself). */
(() => {
  const BLOCKS = {
    // name: [sprite index, hardness, min pickaxe tier, drop, drop min, drop max, xp min, xp max]
    snow: [0, 0.2, 0, "snowball", 1, 4, 0, 0],
    snowgrass: [1, 0.6, 0, "dirt", 1, 1, 0, 0],
    dirt: [2, 0.5, 0, "dirt", 1, 1, 0, 0],
    stone: [3, 1.5, 0, "cobble", 1, 1, 0, 0],
    deepslate: [5, 3, 0, "cobbled_deepslate", 1, 1, 0, 0],
    bedrock: [6, -1, 9, null, 0, 0, 0, 0],
    ice: [8, 0.5, 0, null, 0, 0, 0, 0],
    coal: [9, 3, 0, "coal", 1, 1, 0, 2],
    iron: [10, 3, 1, "raw_iron", 1, 1, 0, 0],
    gold: [11, 3, 2, "raw_gold", 1, 1, 0, 0],
    redstone: [12, 3, 2, "redstone", 4, 5, 1, 5],
    lapis: [13, 3, 1, "lapis", 4, 9, 2, 5],
    emerald: [14, 3, 2, "emerald", 1, 1, 3, 7],
    diamond: [15, 3, 2, "diamond", 1, 1, 3, 7],
    present: [23, 0.8, 0, "present", 1, 1, 1, 4],
    lights: [24, 0.2, 0, null, 0, 0, 0, 1],
    wood: [25, 2, 0, null, 0, 0, 0, 0],
    leaves: [26, 0.2, 0, null, 0, 0, 0, 0],
    amethyst: [3, 1.5, 0, null, 0, 0, 0, 0],
    page: [-1, 0.5, 0, null, 0, 0, 0, 0],
  };
  const ORES = ["coal", "iron", "gold", "redstone", "lapis", "emerald", "diamond"];
  for (const ore of ORES) {
    const base = BLOCKS[ore];
    BLOCKS[`deep_${ore}`] = [base[0] + 7, 4.5, ...base.slice(2)];
  }

  const TIERS = [
    { id: "wooden_pickaxe", label: "Wooden Pickaxe", speed: 2 },
    { id: "stone_pickaxe", label: "Stone Pickaxe", speed: 4, cost: ["cobble", 3] },
    { id: "iron_pickaxe", label: "Iron Pickaxe", speed: 6, cost: ["raw_iron", 3] },
    { id: "diamond_pickaxe", label: "Diamond Pickaxe", speed: 8, cost: ["diamond", 3] },
  ];

  // Share of back tiles per zone. Roughly the 1.21 ore distribution, squeezed onto a page.
  const ZONES = [
    [38, { coal: .04, iron: .03, lapis: .003, emerald: .002 }],
    [4, { coal: .03, iron: .035, lapis: .01, gold: .006, redstone: .005, emerald: .003, diamond: .002 }],
    [-30, { iron: .015, lapis: .012, gold: .012, redstone: .016, diamond: .007 }],
    [-Infinity, { iron: .006, lapis: .006, gold: .012, redstone: .03, diamond: .016 }],
  ];
  const VEIN_FILL = .55;
  const MAX_DEPTH = 7; // the layer that is always bedrock

  function hash(seed, a, b, c) {
    let h = seed ^ Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 2147483629);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h = Math.imul(h ^ (h >>> 16), 2246822519);
    return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
  }

  class World {
    /** surface: first row of the cliff. rows: total rows on the page. */
    constructor({ seed, surface, rows }) {
      this.seed = seed;
      this.surface = surface;
      this.rows = rows;
      this.forced = new Map();
    }

    yAt(row) {
      if (row <= this.surface) return 64 + (this.surface - row);
      return Math.round(64 - 128 * (row - this.surface) / Math.max(1, this.rows - 1 - this.surface));
    }

    force(x, y, d, name) { this.forced.set(`${x},${y},${d}`, name); }

    /** The block at a cell, or "cave" for open air. */
    at(x, y, d) {
      const forced = this.forced.get(`${x},${y},${d}`);
      if (forced) return forced;
      const s = this.seed;
      const Y = this.yAt(y);
      const under = y - this.surface; // rows below the surface
      const r = hash(s, x, y, d);

      if (d >= MAX_DEPTH) return "bedrock";
      if (Y <= -64 || (Y <= -60 && r < .45)) return "bedrock";
      if (under < 0) {
        if (d <= 1) return r < .12 ? "ice" : "snow";
        if (d === 2) return r < .02 ? "present" : "dirt";
        if (d === 3 && r < .5) return "dirt";
      } else if (under === 0 && d <= 1) return "snowgrass";
      else if (under <= 2 + Math.floor(hash(s, x, 7, d) * 2)) return r < .012 ? "present" : "dirt";

      const deep = Y < 0 || (Y < 8 && r < .5);
      // Caves: smooth-ish pockets that only start behind the first stone layer.
      if (d >= 2 && d <= 4 && under > 4) {
        const pocket = hash(s + 11, Math.floor(x / 4), Math.floor(y / 3), 0);
        if (pocket < .16 && hash(s + 12, x, y, 0) < .85) {
          return d === 4 && r < .12 ? "lights" : "cave";
        }
      }
      if (d >= 1 && r < .004) return "present";

      const shares = ZONES.find(([min]) => Y >= min)[1];
      let roll = hash(s + 3, Math.floor(x / 2), Math.floor(y / 2), d >> 1);
      for (const ore of ORES) {
        const p = (shares[ore] || 0) / VEIN_FILL;
        if (roll < p) {
          if (hash(s + 5, x, y, d) < VEIN_FILL) return deep ? `deep_${ore}` : ore;
          break;
        }
        roll -= p;
      }
      return deep ? "deepslate" : "stone";
    }

    /** First solid layer at or behind d, skipping cave air. */
    solidFrom(x, y, d) {
      while (d < MAX_DEPTH && this.at(x, y, d) === "cave") d += 1;
      return d;
    }
  }

  const MAX_SECONDS = 2.5;

  /** Seconds to break, after Minecraft's formula, or Infinity. Canonical times above 2.5s are shortened. */
  function breakSeconds(name, tier) {
    const [, hardness] = BLOCKS[name];
    if (hardness < 0) return Infinity;
    const ticks = Math.ceil(hardness * 30 / TIERS[tier].speed);
    return Math.min(MAX_SECONDS, Math.max(1, ticks) / 20);
  }

  const canHarvest = (name, tier) => tier >= BLOCKS[name][2];

  window.MineWorld = { BLOCKS, TIERS, MAX_DEPTH, World, hash, breakSeconds, canHarvest };
})();

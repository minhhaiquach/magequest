// The Ice batch of the wider roster: eight locked characters (unlock "gacha"), in the pattern of
// the first batch. Their looks are in roster-ice-looks.js. party-manager.js spreads ICE_ROSTER_DEFS
// into CHARACTER_DEFS, and character-abilities.js calls buildIceAbilities() for the rest of
// CHARACTER_ABILITIES. Load after player-stats.js (BASE_SPEED), before party-manager.js.

const ICE_ROSTER_IDS = Object.freeze(["rimewyn", "borrin", "sleetha", "hiemis", "glacira", "tundrel",
  "hailen", "wintra"]);

// Their sheets, spread into PLAYER_ART's partySheets (player-art.js). Written out in full so the
// asset check can see that each file is loaded.
const ICE_PARTY_SHEETS = Object.freeze({
  tall: Object.freeze({
    rimewyn: "assets/player/party/rimewyn-tall.png",
    borrin: "assets/player/party/borrin-tall.png",
    sleetha: "assets/player/party/sleetha-tall.png",
    hiemis: "assets/player/party/hiemis-tall.png",
    glacira: "assets/player/party/glacira-tall.png",
    tundrel: "assets/player/party/tundrel-tall.png",
    hailen: "assets/player/party/hailen-tall.png",
    wintra: "assets/player/party/wintra-tall.png"
  }),
  short: Object.freeze({
    rimewyn: "assets/player/party/rimewyn-short.png",
    borrin: "assets/player/party/borrin-short.png",
    sleetha: "assets/player/party/sleetha-short.png",
    hiemis: "assets/player/party/hiemis-short.png",
    glacira: "assets/player/party/glacira-short.png",
    tundrel: "assets/player/party/tundrel-short.png",
    hailen: "assets/player/party/hailen-short.png",
    wintra: "assets/player/party/wintra-short.png"
  })
});

const ICE_ROSTER_DEFS = Object.freeze([
  Object.freeze({
    id: "rimewyn", name: "Rimewyn", element: "Ice", weaponType: "staff", weapon: "Freezer",
    color: "#c4b4ff", maxEnergy: 70, unlock: "gacha",
    lore: "A bell-ringer of the white monasteries whose chants settle on a battlefield like hoarfrost.",
    base: Object.freeze({ hp: 8, atk: 9, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "borrin", name: "Borrin", element: "Ice", weaponType: "melee", weapon: "DefaultSword",
    color: "#8cd8e8", maxEnergy: 60, unlock: "gacha",
    lore: "An ice-cutter who learned that every shield is just a thick winter, and winters crack.",
    base: Object.freeze({ hp: 11, atk: 10, def: 6, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "sleetha", name: "Sleetha", element: "Ice", weaponType: "melee", weapon: "DefaultSword",
    color: "#3c5ca8", maxEnergy: 60, unlock: "gacha",
    lore: "A frozen-lake fencing champion. She wins in the first three steps or she does not stay.",
    base: Object.freeze({ hp: 8, atk: 11, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "hiemis", name: "Hiemis", element: "Ice", weaponType: "staff", weapon: "Freezer",
    color: "#a8f0e0", maxEnergy: 70, unlock: "gacha",
    lore: "A paper-lantern maker who lets small snow spirits do the work while she tends the lamps.",
    base: Object.freeze({ hp: 8, atk: 10, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "glacira", name: "Glacira", element: "Ice", weaponType: "staff", weapon: "Freezer",
    color: "#ff7a8c", maxEnergy: 70, unlock: "gacha",
    lore: "A mapmaker of crevasses who one day stopped measuring the cold and started aiming it.",
    base: Object.freeze({ hp: 8, atk: 11, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "tundrel", name: "Tundrel", element: "Ice", weaponType: "melee", weapon: "DefaultSword",
    color: "#5a8a6c", maxEnergy: 60, unlock: "gacha",
    lore: "A sled-line warden of the northern flats, broad as a doorway and just as hard to get past.",
    base: Object.freeze({ hp: 11, atk: 9, def: 7, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "hailen", name: "Hailen", element: "Ice", weaponType: "melee", weapon: "DefaultSword",
    color: "#f0c030", maxEnergy: 60, unlock: "gacha",
    lore: "A storm-chaser who rides out the worst hail of the year and swings back with all of it.",
    base: Object.freeze({ hp: 9, atk: 11, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "wintra", name: "Wintra", element: "Ice", weaponType: "staff", weapon: "Freezer",
    color: "#b8e8ff", maxEnergy: 70, unlock: "gacha",
    lore: "A night-watch keeper who hushes the cold into a veil that shelters whoever stands near.",
    base: Object.freeze({ hp: 9, atk: 9, def: 6, speed: BASE_SPEED })
  })
]);

// Each skill or burst as [builder, name, cooldown (skill) or cost (burst), sound, options]; the
// builders (ringSkill, waveSkill, sparkSkill, blastBurst, fieldBurst) are in character-abilities.js.
// Sounds are borrowed from the first four.
const ICE_ABILITY_SPECS = Object.freeze({
  rimewyn: Object.freeze({
    skill: Object.freeze(["wave", "Hoarfrost Chant", 280, "frost_skill", { damage: 4, range: 180 }]),
    burst: Object.freeze(["field", "Silent Blizzard", 70, "frost_burst",
      { kind: "domain", radius: 100, damage: 2, interval: 40, frames: 280 }])
  }),
  borrin: Object.freeze({
    skill: Object.freeze(["ring", "Pickaxe Quake", 340, "pyra_skill", { radius: 52, damage: 6, push: 2 }]),
    burst: Object.freeze(["blast", "Glacier Drop", 60, "widow_crush", { radius: 76, damage: 15, push: 3 }])
  }),
  sleetha: Object.freeze({
    skill: Object.freeze(["wave", "Icicle Lunge", 270, "frost_skill", { damage: 6, range: 130, finishes: true }]),
    burst: Object.freeze(["blast", "Thousand Cuts", 60, "frost_burst", { radius: 64, damage: 14 }])
  }),
  hiemis: Object.freeze({
    skill: Object.freeze(["spark", "Snowflake Wisps", 380, "marin_skill",
      { damage: 2, turns: [-0.7, -0.25, 0.25, 0.7] }]),
    burst: Object.freeze(["field", "Drift Lanterns", 70, "frost_burst",
      { kind: "storm", radius: 80, damage: 3, interval: 45, frames: 270 }])
  }),
  glacira: Object.freeze({
    skill: Object.freeze(["spark", "Needle Hail", 400, "volt_skill", { damage: 3, turns: [-0.3, 0, 0.3] }]),
    burst: Object.freeze(["blast", "Absolute Zero", 70, "frost_burst", { radius: 84, damage: 16 }])
  }),
  tundrel: Object.freeze({
    skill: Object.freeze(["ring", "Permafrost Stomp", 320, "widow_crush", { radius: 58, damage: 5, push: 3 }]),
    burst: Object.freeze(["field", "Frozen Bastion", 60, "frost_burst",
      { kind: "domain", radius: 90, damage: 3, interval: 55, frames: 240 }])
  }),
  hailen: Object.freeze({
    skill: Object.freeze(["ring", "Sleet Slash", 300, "frost_skill", { radius: 54, damage: 5, frames: 24 }]),
    burst: Object.freeze(["field", "Hailstorm", 60, "pyra_burst",
      { kind: "domain", radius: 70, damage: 2, interval: 30, frames: 180 }])
  }),
  wintra: Object.freeze({
    skill: Object.freeze(["wave", "Glimmer Veil", 320, "marin_skill", { damage: 3, range: 200 }]),
    burst: Object.freeze(["field", "Aurora Hush", 70, "frost_burst",
      { kind: "domain", radius: 104, damage: 2, interval: 50, frames: 300 }])
  })
});

// CHARACTER_ABILITIES' rows for the batch. Called from character-abilities.js, where the builders live.
function buildIceAbilities() {
  const skills = { ring: ringSkill, wave: waveSkill, spark: sparkSkill };
  const bursts = { blast: blastBurst, field: fieldBurst };
  const make = (table, [type, name, number, sound, options]) => table[type](name, number, sound, options);
  return Object.fromEntries(ICE_ROSTER_IDS.map((id) => [id, Object.freeze({
    skill: make(skills, ICE_ABILITY_SPECS[id].skill),
    burst: make(bursts, ICE_ABILITY_SPECS[id].burst)
  })]));
}

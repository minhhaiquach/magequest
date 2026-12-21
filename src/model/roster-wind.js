// Wind roster, batch 2: eight more locked (gacha) Wind characters. Every name, look, line of lore and
// skill name here is original. Data lives in this file so the shared tables only spread it in:
//   WIND_ROSTER_DEFS    into CHARACTER_DEFS (party-manager.js)
//   WIND_ROSTER_LOOKS   into CHARACTER_LOOKS (character-looks.js)
//   WIND_ROSTER_SHEETS  into PLAYER_ART's partySheets (player-art.js), as { tall, short }
//   windRosterAbilities the builders of character-abilities.js hand it, and get CHARACTER_ABILITIES rows
// Wind never leaves an aura; on one it Swirls. Plain data, no dependencies: load before
// character-looks.js. tools/make-party-art.mjs reads this file too, to draw the sheets.

const WIND_ROSTER_DEFS = Object.freeze([
  Object.freeze({
    id: "cirrel", name: "Cirrel", element: "Wind", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#c9b8ff", maxEnergy: 70, unlock: "gacha",
    lore: "A cloud-watcher who maps weather by tugging on it. Whatever drifts near her ends up closer.",
    base: Object.freeze({ hp: 8, atk: 10, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "galewyn", name: "Galewyn", element: "Wind", weaponType: "melee", weapon: "DefaultSword",
    color: "#9ad8ff", maxEnergy: 60, unlock: "gacha",
    lore: "A windmill-keeper's heir who swings a blade as if he were turning a sail.",
    base: Object.freeze({ hp: 10, atk: 10, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "pinnet", name: "Pinnet", element: "Wind", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#d8f070", maxEnergy: 70, unlock: "gacha",
    lore: "A fletcher's daughter who would rather loose a flock of darts than a single arrow.",
    base: Object.freeze({ hp: 8, atk: 10, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "skyvane", name: "Skyvane", element: "Wind", weaponType: "melee", weapon: "DefaultSword",
    color: "#e0e8f4", maxEnergy: 60, unlock: "gacha",
    lore: "A weathervane-smith's apprentice who points at trouble and then goes to meet it.",
    base: Object.freeze({ hp: 10, atk: 9, def: 6, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "breezlin", name: "Breezlin", element: "Wind", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#ffb8c8", maxEnergy: 80, unlock: "gacha",
    lore: "A lullaby-seller who hums a cooling draft over tired travelers and tired fights alike.",
    base: Object.freeze({ hp: 8, atk: 9, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "haleth", name: "Haleth", element: "Wind", weaponType: "melee", weapon: "DefaultSword",
    color: "#c8c0a0", maxEnergy: 60, unlock: "gacha",
    lore: "A dust-road caravan guard who has outlasted a hundred sandstorms by leaning into them.",
    base: Object.freeze({ hp: 11, atk: 10, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "quillon", name: "Quillon", element: "Wind", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#ffc060", maxEnergy: 70, unlock: "gacha",
    lore: "A scribe of the high libraries whose quill moves the air before it moves the page.",
    base: Object.freeze({ hp: 8, atk: 10, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "thermia", name: "Thermia", element: "Wind", weaponType: "melee", weapon: "DefaultSword",
    color: "#7fe8d8", maxEnergy: 60, unlock: "gacha",
    lore: "A hot-air balloon pilot who rides the rising column and fights on the way up.",
    base: Object.freeze({ hp: 9, atk: 11, def: 4, speed: BASE_SPEED })
  })
]);

const WIND_ROSTER_LOOKS = Object.freeze({
  cirrel: Object.freeze({
    hair: "bun", hat: "hood", outfit: "cape",
    palette: Object.freeze({ hair: "#6a5acd", hairLight: "#a99cf0", accent: "#e8e0ff", accentDark: "#a89cd8", cloth: "#8878d8", clothDark: "#5a4aa8", trim: "#e8e0ff" })
  }),
  galewyn: Object.freeze({
    hair: "spiky", hat: "band", outfit: "scarf",
    palette: Object.freeze({ hair: "#3a6a9a", hairLight: "#7ab0dc", accent: "#f8f0d0", accentDark: "#c8b878", cloth: "#9ad8ff", clothDark: "#5a98c8", trim: "#f8f0d0" })
  }),
  pinnet: Object.freeze({
    hair: "short", hat: "feather", outfit: "none",
    palette: Object.freeze({ hair: "#8a6a1c", hairLight: "#d8b048", accent: "#e84a3c", accentDark: "#a82c20", cloth: "#c8d848", clothDark: "#8a9a20", trim: "#fcfcfc" })
  }),
  skyvane: Object.freeze({
    hair: "long", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#d8dce8", hairLight: "#fcfcff", accent: "#6a7a98", accentDark: "#3c4a68", cloth: "#a8b4cc", clothDark: "#68788c", trim: "#f0d878" })
  }),
  breezlin: Object.freeze({
    hair: "long", hat: "pointed", outfit: "scarf",
    palette: Object.freeze({ hair: "#e87898", hairLight: "#ffb0c4", accent: "#fff0b8", accentDark: "#d8b868", cloth: "#f088a8", clothDark: "#b84868", trim: "#fff0b8" })
  }),
  haleth: Object.freeze({
    hair: "short", hat: "hood", outfit: "cape",
    palette: Object.freeze({ hair: "#6a5a40", hairLight: "#9a8660", accent: "#d8a848", accentDark: "#9a7428", cloth: "#b8aa84", clothDark: "#7a6c48", trim: "#f0e0a8" })
  }),
  quillon: Object.freeze({
    hair: "spiky", hat: "feather", outfit: "cape",
    palette: Object.freeze({ hair: "#c8561c", hairLight: "#f08a3c", accent: "#fcfcfc", accentDark: "#c0c0c0", cloth: "#e8902c", clothDark: "#a85a14", trim: "#fcfcfc" })
  }),
  thermia: Object.freeze({
    hair: "bun", hat: "band", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#1c6a6a", hairLight: "#3cb0a8", accent: "#f0b838", accentDark: "#b8841c", cloth: "#2c9a96", clothDark: "#1a6462", trim: "#f0b838" })
  })
});

const WIND_ROSTER_SHEETS = Object.freeze({
  tall: Object.freeze({
    cirrel: "assets/player/party/cirrel-tall.png",
    galewyn: "assets/player/party/galewyn-tall.png",
    pinnet: "assets/player/party/pinnet-tall.png",
    skyvane: "assets/player/party/skyvane-tall.png",
    breezlin: "assets/player/party/breezlin-tall.png",
    haleth: "assets/player/party/haleth-tall.png",
    quillon: "assets/player/party/quillon-tall.png",
    thermia: "assets/player/party/thermia-tall.png"
  }),
  short: Object.freeze({
    cirrel: "assets/player/party/cirrel-short.png",
    galewyn: "assets/player/party/galewyn-short.png",
    pinnet: "assets/player/party/pinnet-short.png",
    skyvane: "assets/player/party/skyvane-short.png",
    breezlin: "assets/player/party/breezlin-short.png",
    haleth: "assets/player/party/haleth-short.png",
    quillon: "assets/player/party/quillon-short.png",
    thermia: "assets/player/party/thermia-short.png"
  })
});

// h is the builders (ringSkill, waveSkill, sparkSkill, blastBurst, fieldBurst) from character-abilities.js.
// Sounds are borrowed from the first four.
function windRosterAbilities(h) {
  return {
    cirrel: Object.freeze({
      skill: h.waveSkill("Eddy Pull", 300, "marin_skill", { damage: 3, range: 190 }),
      burst: h.fieldBurst("Vortex Hold", 70, "volt_burst",
      { kind: "storm", radius: 100, damage: 2, interval: 30, frames: 240 })
    }),
    galewyn: Object.freeze({
      skill: h.ringSkill("Sail Turn", 270, "frost_skill", { radius: 60, damage: 4, push: 3 }),
      burst: h.blastBurst("Millwind", 60, "frost_burst", { radius: 86, damage: 11, push: 4 })
    }),
    pinnet: Object.freeze({
      skill: h.sparkSkill("Flock Volley", 330, "marin_skill", { damage: 2, turns: [-0.6, -0.3, 0, 0.3, 0.6] }),
      burst: h.fieldBurst("Featherstorm", 70, "volt_burst",
      { kind: "storm", radius: 80, damage: 3, interval: 40, frames: 280 })
    }),
    skyvane: Object.freeze({
      skill: h.ringSkill("Vane Strike", 330, "frost_skill", { radius: 52, damage: 6, push: 1 }),
      burst: h.blastBurst("Windshear", 60, "frost_burst", { radius: 74, damage: 14, push: 2 })
    }),
    breezlin: Object.freeze({
      skill: h.waveSkill("Cool Draft", 360, "marin_skill", { damage: 3, range: 150 }),
      burst: h.fieldBurst("Lullaby Gale", 80, "marin_burst",
      { kind: "rain", radius: 104, damage: 2, interval: 36, frames: 300 })
    }),
    haleth: Object.freeze({
      skill: h.ringSkill("Dustwall", 300, "frost_skill", { radius: 64, damage: 3, push: 4, frames: 26 }),
      burst: h.blastBurst("Sandstorm Fall", 60, "frost_burst", { radius: 90, damage: 10, push: 5 })
    }),
    quillon: Object.freeze({
      skill: h.sparkSkill("Quill Script", 390, "marin_skill", { damage: 3, turns: [-0.2, 0.2], range: 380 }),
      burst: h.fieldBurst("Open Page", 70, "volt_burst",
      { kind: "domain", radius: 88, damage: 3, interval: 45, frames: 270 })
    }),
    thermia: Object.freeze({
      skill: h.ringSkill("Rising Column", 280, "frost_skill", { radius: 56, damage: 5, push: 2, frames: 24 }),
      burst: h.blastBurst("Thermal Burst", 60, "frost_burst", { radius: 80, damage: 13, push: 3 })
    })
  };
}

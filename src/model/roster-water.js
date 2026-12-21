// Eight Water characters of the wider roster (locked until the gacha grants them). Plain data and a
// couple of builders so this file can sit on its own: party-manager.js, character-looks.js,
// character-abilities.js and player-art.js spread what is here into their tables.
// Load before character-looks.js, party-manager.js and player-art.js.

// A function, not a constant, because BASE_SPEED is not defined yet when this file loads.
function rosterWaterDefs() {
  return [
    Object.freeze({
      id: "rilla", name: "Rilla", element: "Water", weaponType: "staff", weapon: "Tidecaller",
      color: "#5ac8e8", maxEnergy: 70, unlock: "gacha",
      lore: "A reservoir surveyor who maps a dam by the way the water leans on it.",
      base: Object.freeze({ hp: 8, atk: 10, def: 5, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "brinar", name: "Tartaglia", element: "Water", weaponType: "melee", weapon: "DefaultSword",
      color: "#2c6e9e", maxEnergy: 60, unlock: "gacha",
      lore: "A salt-pan raker who fights like he rakes: long, level strokes and no wasted motion.",
      base: Object.freeze({ hp: 10, atk: 10, def: 6, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "kelpa", name: "Kokomi", element: "Water", weaponType: "staff", weapon: "Tidecaller",
      color: "#3aa88a", maxEnergy: 70, unlock: "gacha",
      lore: "A tide-pool keeper who talks to the small things nobody else stops to look at.",
      base: Object.freeze({ hp: 9, atk: 9, def: 6, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "wavren", name: "Ayato", element: "Water", weaponType: "melee", weapon: "DefaultSword",
      color: "#4890e0", maxEnergy: 60, unlock: "gacha",
      lore: "A harbor duelist who counts the swell between blows and strikes on the seventh.",
      base: Object.freeze({ hp: 9, atk: 11, def: 4, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "estra", name: "Mona", element: "Water", weaponType: "staff", weapon: "Tidecaller",
      color: "#7ab0f0", maxEnergy: 80, unlock: "gacha",
      lore: "A lighthouse scholar whose lenses bend sea-glare into something that cuts.",
      base: Object.freeze({ hp: 8, atk: 11, def: 4, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "skerrin", name: "Skerrin", element: "Water", weaponType: "melee", weapon: "DefaultSword",
      color: "#2a4a78", maxEnergy: 60, unlock: "gacha",
      lore: "A reef-wall guard who has held the same breakwater through forty named storms.",
      base: Object.freeze({ hp: 11, atk: 9, def: 7, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "lagune", name: "Yelan", element: "Water", weaponType: "staff", weapon: "Tidecaller",
      color: "#58d0c8", maxEnergy: 70, unlock: "gacha",
      lore: "A salt-marsh ferrywoman who poles through fog and never once admits to being lost.",
      base: Object.freeze({ hp: 9, atk: 10, def: 5, speed: BASE_SPEED })
    }),
    Object.freeze({
      id: "drizel", name: "Xingqiu", element: "Water", weaponType: "melee", weapon: "DefaultSword",
      color: "#8ac4e8", maxEnergy: 60, unlock: "gacha",
      lore: "A rain-gutter apprentice with a quick blade and a habit of arriving mid-shower.",
      base: Object.freeze({ hp: 9, atk: 10, def: 5, speed: BASE_SPEED })
    })
  ];
}

// The look choices (see character-looks.js for what each word means).
const ROSTER_WATER_LOOKS = Object.freeze({
  rilla: Object.freeze({
    hair: "short", hat: "pointed", outfit: "none",
    palette: Object.freeze({ hair: "#1a5f7a", hairLight: "#4fb0cc", accent: "#e8fbff", accentDark: "#8fc4d4", cloth: "#2a8cb0", clothDark: "#17566e", trim: "#e8fbff" })
  }),
  brinar: Object.freeze({
    hair: "spiky", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#e8eef2", hairLight: "#ffffff", accent: "#3fa0c8", accentDark: "#216c8c", cloth: "#2c6e9e", clothDark: "#1a4468", trim: "#cfe8f2" })
  }),
  kelpa: Object.freeze({
    hair: "long", hat: "hood", outfit: "none",
    palette: Object.freeze({ hair: "#1f6e56", hairLight: "#58b894", accent: "#c8f0d8", accentDark: "#7ab898", cloth: "#2e8a72", clothDark: "#1c5848", trim: "#c8f0d8" })
  }),
  wavren: Object.freeze({
    hair: "short", hat: "band", outfit: "cape",
    palette: Object.freeze({ hair: "#18305c", hairLight: "#3c68b0", accent: "#f4d878", accentDark: "#b8982c", cloth: "#4890e0", clothDark: "#2c5c9c", trim: "#f4d878" })
  }),
  estra: Object.freeze({
    hair: "bun", hat: "pointed", outfit: "cape",
    palette: Object.freeze({ hair: "#f0e4c8", hairLight: "#fffaf0", accent: "#4a78d8", accentDark: "#2c4c98", cloth: "#7ab0f0", clothDark: "#4a78b8", trim: "#fffaf0" })
  }),
  skerrin: Object.freeze({
    hair: "short", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#4a3424", hairLight: "#7a5a40", accent: "#c8d4e0", accentDark: "#8494a8", cloth: "#2a4a78", clothDark: "#182c4c", trim: "#c8d4e0" })
  }),
  lagune: Object.freeze({
    hair: "long", hat: "feather", outfit: "scarf",
    palette: Object.freeze({ hair: "#3a5a68", hairLight: "#7ea8b8", accent: "#f8e0a0", accentDark: "#c8a850", cloth: "#58d0c8", clothDark: "#2c8c88", trim: "#f8e0a0" })
  }),
  drizel: Object.freeze({
    hair: "bun", hat: "hood", outfit: "scarf",
    palette: Object.freeze({ hair: "#a0b4c8", hairLight: "#d8e4f0", accent: "#2c78b8", accentDark: "#184c78", cloth: "#8ac4e8", clothDark: "#4c88b0", trim: "#2c78b8" })
  })
});

// Where each one's sheets are, as player-art.js lists them (written out so the unused-art check sees them).
const ROSTER_WATER_SHEETS = Object.freeze({
  tall: Object.freeze({
    rilla: "assets/player/party/rilla-tall.png",
    brinar: "assets/player/party/brinar-tall.png",
    kelpa: "assets/player/party/kelpa-tall.png",
    wavren: "assets/player/party/wavren-tall.png",
    estra: "assets/player/party/estra-tall.png",
    skerrin: "assets/player/party/skerrin-tall.png",
    lagune: "assets/player/party/lagune-tall.png",
    drizel: "assets/player/party/drizel-tall.png"
  }),
  short: Object.freeze({
    rilla: "assets/player/party/rilla-short.png",
    brinar: "assets/player/party/brinar-short.png",
    kelpa: "assets/player/party/kelpa-short.png",
    wavren: "assets/player/party/wavren-short.png",
    estra: "assets/player/party/estra-short.png",
    skerrin: "assets/player/party/skerrin-short.png",
    lagune: "assets/player/party/lagune-short.png",
    drizel: "assets/player/party/drizel-short.png"
  })
});

// A function for the same reason: the ability builders live in character-abilities.js, which
// calls this while it builds its table.
function rosterWaterAbilities() {
  return {
    rilla: Object.freeze({
      skill: sparkSkill("Brook Wisps", 330, "marin_skill", { damage: 2, turns: [-0.3, 0.3] }),
      burst: fieldBurst("Spring Flood", 70, "marin_burst", { kind: "rain", radius: 90, damage: 2, interval: 40, frames: 260 })
    }),
    brinar: Object.freeze({
      skill: ringSkill("Brine Spray", 320, "marin_skill", { radius: 54, damage: 5 }),
      burst: blastBurst("Saltfall", 60, "widow_crush", { radius: 74, damage: 15 })
    }),
    kelpa: Object.freeze({
      skill: waveSkill("Slackwater", 340, "marin_skill", { damage: 3, range: 150 }),
      burst: fieldBurst("Pool of Calm", 70, "frost_burst", { kind: "domain", radius: 98, damage: 2, interval: 45, frames: 260 })
    }),
    wavren: Object.freeze({
      skill: waveSkill("Seventh Swell", 300, "frost_skill", { damage: 5, range: 175 }),
      burst: fieldBurst("Rip Current", 60, "marin_burst", { kind: "rain", radius: 80, damage: 3, interval: 50, frames: 240 })
    }),
    estra: Object.freeze({
      skill: sparkSkill("Glare Shards", 360, "frost_skill", { damage: 2, turns: [-0.4, -0.15, 0.15, 0.4] }),
      burst: blastBurst("Beacon Break", 80, "widow_crush", { radius: 82, damage: 17 })
    }),
    skerrin: Object.freeze({
      skill: ringSkill("Breakwater", 360, "frost_skill", { radius: 58, damage: 4, push: 2 }),
      burst: fieldBurst("Storm Surge", 60, "marin_burst", { kind: "storm", radius: 84, damage: 3, interval: 50, frames: 240 })
    }),
    lagune: Object.freeze({
      skill: waveSkill("Ferry Wake", 320, "marin_skill", { damage: 4, range: 165 }),
      burst: fieldBurst("Fogbank", 70, "frost_burst", { kind: "domain", radius: 94, damage: 3, interval: 55, frames: 250 })
    }),
    drizel: Object.freeze({
      skill: ringSkill("Pattering Rush", 300, "marin_skill", { radius: 50, damage: 4 }),
      burst: fieldBurst("Cloudburst", 60, "marin_burst", { kind: "rain", radius: 88, damage: 3, interval: 45, frames: 240 })
    })
  };
}

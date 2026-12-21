// Batch of eight more Earth characters, locked until the gacha grants them. Their data lives here
// so the shared tables only spread it in: CHARACTER_DEFS (party-manager.js) takes ROSTER_EARTH_DEFS,
// CHARACTER_LOOKS (character-looks.js) takes ROSTER_EARTH_LOOKS and CHARACTER_ABILITIES
// (character-abilities.js) takes buildRosterEarthAbilities(), which needs that file's skill and
// burst helpers and so is called from there. Plain data, no dependencies. Load before party-manager.js.
// Earth on an aura is Crystallize (a party shield), so this batch leans on shields, walls and weight.

const ROSTER_EARTH_DEFS = Object.freeze([
  Object.freeze({
    id: "quarrik", name: "Quarrik", element: "Earth", weaponType: "melee", weapon: "DefaultSword",
    color: "#a67c3d", maxEnergy: 60, unlock: "gacha",
    lore: "A shaft captain who shores up a tunnel with his own back and counts heads at every landing.",
    base: Object.freeze({ hp: 11, atk: 9, def: 7, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "gemmara", name: "Gemmara", element: "Earth", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#c8588c", maxEnergy: 70, unlock: "gacha",
    lore: "A lapidary who cuts light into shapes and swears every stone remembers the cutter.",
    base: Object.freeze({ hp: 8, atk: 11, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "cairnel", name: "Cairnel", element: "Earth", weaponType: "staff", weapon: "Fireballer",
    color: "#8a9099", maxEnergy: 80, unlock: "gacha",
    lore: "A trail-marker who stacks small stones that stand up and follow orders when asked nicely.",
    base: Object.freeze({ hp: 9, atk: 10, def: 6, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "basalda", name: "Basalda", element: "Earth", weaponType: "melee", weapon: "DefaultSword",
    color: "#4a4e5c", maxEnergy: 70, unlock: "gacha",
    lore: "A deep-vein hauler who swings a slab of black rock the way others swing a door.",
    base: Object.freeze({ hp: 12, atk: 10, def: 6, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "claymar", name: "Claymar", element: "Earth", weaponType: "staff", weapon: "Tidecaller",
    color: "#c4683c", maxEnergy: 60, unlock: "gacha",
    lore: "A kiln-town potter who fires blessings into jars and hands them out to anyone who looks tired.",
    base: Object.freeze({ hp: 9, atk: 9, def: 6, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "flintra", name: "Flintra", element: "Earth", weaponType: "melee", weapon: "DefaultSword",
    color: "#7c8a5a", maxEnergy: 60, unlock: "gacha",
    lore: "A spark-hunter who reads a ridge for flint and fights as if every step were a strike.",
    base: Object.freeze({ hp: 9, atk: 11, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "geodrin", name: "Geodrin", element: "Earth", weaponType: "staff", weapon: "Freezer",
    color: "#8e5cd0", maxEnergy: 70, unlock: "gacha",
    lore: "A cavern cartographer who knocks on walls until they tell him what is hiding inside.",
    base: Object.freeze({ hp: 8, atk: 10, def: 6, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "schistel", name: "Schistel", element: "Earth", weaponType: "melee", weapon: "DefaultSword",
    color: "#5f8f7a", maxEnergy: 80, unlock: "gacha",
    lore: "A retired wall-builder who layers armor like slate and thinks every fight is a masonry problem.",
    base: Object.freeze({ hp: 11, atk: 9, def: 8, speed: BASE_SPEED })
  })
]);

// Where this batch's sheets are, for PLAYER_ART (view/player-art.js) to spread into partySheets.
const ROSTER_EARTH_SHEETS = Object.freeze({
  tall: Object.freeze({
    quarrik: "assets/player/party/quarrik-tall.png",
    gemmara: "assets/player/party/gemmara-tall.png",
    cairnel: "assets/player/party/cairnel-tall.png",
    basalda: "assets/player/party/basalda-tall.png",
    claymar: "assets/player/party/claymar-tall.png",
    flintra: "assets/player/party/flintra-tall.png",
    geodrin: "assets/player/party/geodrin-tall.png",
    schistel: "assets/player/party/schistel-tall.png"
  }),
  short: Object.freeze({
    quarrik: "assets/player/party/quarrik-short.png",
    gemmara: "assets/player/party/gemmara-short.png",
    cairnel: "assets/player/party/cairnel-short.png",
    basalda: "assets/player/party/basalda-short.png",
    claymar: "assets/player/party/claymar-short.png",
    flintra: "assets/player/party/flintra-short.png",
    geodrin: "assets/player/party/geodrin-short.png",
    schistel: "assets/player/party/schistel-short.png"
  })
});

const ROSTER_EARTH_LOOKS = Object.freeze({
  quarrik: Object.freeze({
    hair: "short", hat: "band", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#3a2a1c", hairLight: "#6a4c30", accent: "#e0b050", accentDark: "#9a7428",
      cloth: "#8a6a38", clothDark: "#58401c", trim: "#f4dc90" })
  }),
  gemmara: Object.freeze({
    hair: "long", hat: "pointed", outfit: "scarf",
    palette: Object.freeze({ hair: "#6a1c4c", hairLight: "#c4589c", accent: "#78e0e8", accentDark: "#3a9ca8",
      cloth: "#a8407c", clothDark: "#6c2450", trim: "#f8d0ec" })
  }),
  cairnel: Object.freeze({
    hair: "bun", hat: "hood", outfit: "cape",
    palette: Object.freeze({ hair: "#b8bcc4", hairLight: "#eef0f4", accent: "#88c070", accentDark: "#4c8038",
      cloth: "#70767f", clothDark: "#454a52", trim: "#d8dce2" })
  }),
  basalda: Object.freeze({
    hair: "spiky", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#202432", hairLight: "#4c5470", accent: "#e8683c", accentDark: "#a03c1c",
      cloth: "#3a3e4c", clothDark: "#22252f", trim: "#e8683c" })
  }),
  claymar: Object.freeze({
    hair: "bun", hat: "band", outfit: "none",
    palette: Object.freeze({ hair: "#7a3a1c", hairLight: "#b8683c", accent: "#f4e0b8", accentDark: "#c0a070",
      cloth: "#b85c30", clothDark: "#7c3a1c", trim: "#f4e0b8" })
  }),
  flintra: Object.freeze({
    hair: "spiky", hat: "feather", outfit: "scarf",
    palette: Object.freeze({ hair: "#2c3820", hairLight: "#607a40", accent: "#f0e8c8", accentDark: "#b0a880",
      cloth: "#5c6e3c", clothDark: "#38461f", trim: "#f0e8c8" })
  }),
  geodrin: Object.freeze({
    hair: "short", hat: "hood", outfit: "cape",
    palette: Object.freeze({ hair: "#d8c8f4", hairLight: "#ffffff", accent: "#b88cf8", accentDark: "#7448b8",
      cloth: "#6a40a8", clothDark: "#42266c", trim: "#e8dcff" })
  }),
  schistel: Object.freeze({
    hair: "long", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#a8b0a0", hairLight: "#e0e6d8", accent: "#3c8c78", accentDark: "#226050",
      cloth: "#48786a", clothDark: "#2a4a40", trim: "#c8dcd0" })
  })
});

// Their skills and bursts, from the shapes character-abilities.js already has (its helpers are
// global, so this is called from there). Sounds are borrowed from the first four.
function buildRosterEarthAbilities() {
  return {
    quarrik: Object.freeze({
      skill: ringSkill("Bulwark Pulse", 360, "pyra_skill", { radius: 54, damage: 4, push: 2 }),
      burst: blastBurst("Cave-in", 60, "widow_crush", { radius: 76, damage: 14, push: 3 })
    }),
    gemmara: Object.freeze({
      skill: sparkSkill("Facet Scatter", 360, "volt_skill", { damage: 2, turns: [-0.6, -0.2, 0.2, 0.6] }),
      burst: fieldBurst("Prism Vault", 70, "volt_burst",
        { kind: "domain", radius: 90, damage: 3, interval: 45, frames: 270 })
    }),
    cairnel: Object.freeze({
      skill: sparkSkill("Cairn Guard", 420, "pyra_skill", { damage: 3, turns: [-0.25, 0.25], range: 360 }),
      burst: fieldBurst("Standing Stones", 80, "widow_crush",
        { kind: "storm", radius: 78, damage: 4, interval: 50, frames: 300 })
    }),
    basalda: Object.freeze({
      skill: waveSkill("Slab Sweep", 330, "widow_crush", { damage: 6, range: 130, finishes: true }),
      burst: blastBurst("Obsidian Drop", 70, "widow_crush", { radius: 66, damage: 18, push: 4 })
    }),
    claymar: Object.freeze({
      skill: ringSkill("Kiln Bloom", 300, "marin_skill", { radius: 60, damage: 3, push: 1, frames: 26 }),
      burst: fieldBurst("Glaze Circle", 60, "marin_burst",
        { kind: "rain", radius: 100, damage: 2, interval: 40, frames: 280 })
    }),
    flintra: Object.freeze({
      skill: waveSkill("Spark Strike", 270, "pyra_skill", { damage: 5, range: 180 }),
      burst: blastBurst("Ridgebreaker", 60, "pyra_burst", { radius: 72, damage: 13, push: 2 })
    }),
    geodrin: Object.freeze({
      skill: waveSkill("Echo Knock", 330, "frost_skill", { damage: 4, range: 200 }),
      burst: fieldBurst("Hollow Resonance", 70, "frost_burst",
        { kind: "domain", radius: 98, damage: 3, interval: 55, frames: 250 })
    }),
    schistel: Object.freeze({
      skill: ringSkill("Slate Plating", 390, "frost_skill", { radius: 48, damage: 5, push: 3, frames: 24 }),
      burst: fieldBurst("Masonry Storm", 80, "volt_burst",
        { kind: "storm", radius: 72, damage: 4, interval: 50, frames: 250 })
    })
  };
}

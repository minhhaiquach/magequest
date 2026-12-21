// Eight more Electric characters, locked until the gacha grants them. Plain data plus two small
// builders, kept apart from the shared roster tables, which spread them in:
//   CHARACTER_DEFS (party-manager.js)      ...electricCharacterDefs()
//   CHARACTER_LOOKS (character-looks.js)   ...ROSTER_ELECTRIC.looks
//   CHARACTER_ABILITIES (character-abilities.js)  ...buildElectricAbilities()
// Load before character-looks.js. tools/make-party-art.mjs reads ROSTER_ELECTRIC.looks too, so
// this file must stay free of anything but data and functions that are called later.
// abilities: skill and burst as [shape, name, cooldown or cost, sound, options], where shape is
// one of the builders in character-abilities.js (ring, wave, spark, blast or field).

const ROSTER_ELECTRIC = Object.freeze({
  defs: Object.freeze([
    { id: "zaprin", name: "Zaprin", weaponType: "staff", weapon: "Dreamcatcher", color: "#ffb347",
      maxEnergy: 70, lore: "A telegraph-line mender who learned to throw sparks down a wire and then off the end of it.",
      base: { hp: 8, atk: 10, def: 4 } },
    { id: "corvane", name: "Corvane", weaponType: "melee", weapon: "DefaultSword", color: "#d0743c",
      maxEnergy: 60, lore: "A copper-smith's duelist whose blade rings like a struck bell and answers just as fast.",
      base: { hp: 9, atk: 11, def: 4 } },
    { id: "thunrik", name: "Thunrik", weaponType: "melee", weapon: "DefaultSword", color: "#5a6cc8",
      maxEnergy: 80, lore: "A mountain-pass guard who holds the line until the sky agrees with him.",
      base: { hp: 11, atk: 9, def: 6 } },
    { id: "galvaya", name: "Galvaya", weaponType: "staff", weapon: "Dreamcatcher", color: "#58d8c8",
      maxEnergy: 70, lore: "A salvage diver who coats everything she carries in a thin, humming sheen.",
      base: { hp: 8, atk: 10, def: 5 } },
    { id: "ohmara", name: "Ohmara", weaponType: "staff", weapon: "Dreamcatcher", color: "#e8e0f8",
      maxEnergy: 80, lore: "A lamp-lighter who keeps a ledger of every storm and which of them owe her a favor.",
      base: { hp: 9, atk: 9, def: 6 } },
    { id: "fulgar", name: "Fulgar", weaponType: "melee", weapon: "DefaultSword", color: "#f4e04c",
      maxEnergy: 60, lore: "A courier who is never where the lightning is, only where it was a moment ago.",
      base: { hp: 8, atk: 11, def: 4 } },
    { id: "nimbra", name: "Nimbra", weaponType: "staff", weapon: "Dreamcatcher", color: "#8a8cb8",
      maxEnergy: 80, lore: "A rain-reader from the cloud terraces who waits for the whole sky to lean her way.",
      base: { hp: 8, atk: 10, def: 5 } },
    { id: "kestrix", name: "Kestrix", weaponType: "melee", weapon: "DefaultSword", color: "#3cb0e8",
      maxEnergy: 70, lore: "A falconer who trained a storm petrel instead and has never regretted the noise.",
      base: { hp: 10, atk: 10, def: 5 } }
  ]),

  looks: Object.freeze({
    zaprin: Object.freeze({
      hair: "bun", hat: "band", outfit: "scarf",
      palette: Object.freeze({ hair: "#7a3c10", hairLight: "#c8782c", accent: "#fcd24c", accentDark: "#b8901c",
        cloth: "#e08a2c", clothDark: "#a05c18", trim: "#fcd24c" })
    }),
    corvane: Object.freeze({
      hair: "short", hat: "none", outfit: "cape",
      palette: Object.freeze({ hair: "#2c1c14", hairLight: "#5a3c2c", accent: "#e8a060", accentDark: "#a8643c",
        cloth: "#b8582c", clothDark: "#78381c", trim: "#f0c890" })
    }),
    thunrik: Object.freeze({
      hair: "long", hat: "none", outfit: "pauldrons",
      palette: Object.freeze({ hair: "#c8d0e0", hairLight: "#f0f4fc", accent: "#8ca0f0", accentDark: "#4c5cb0",
        cloth: "#3c4c98", clothDark: "#242e68", trim: "#d0d8f8" })
    }),
    galvaya: Object.freeze({
      hair: "long", hat: "hood", outfit: "none",
      palette: Object.freeze({ hair: "#1c6c68", hairLight: "#48c8b8", accent: "#c8fcf0", accentDark: "#74b8ac",
        cloth: "#2c9c94", clothDark: "#1c6460", trim: "#c8fcf0" })
    }),
    ohmara: Object.freeze({
      hair: "bun", hat: "pointed", outfit: "cape",
      palette: Object.freeze({ hair: "#e8e4f4", hairLight: "#ffffff", accent: "#a878f0", accentDark: "#6c44b0",
        cloth: "#5c3c98", clothDark: "#3a2468", trim: "#e8e4f4" })
    }),
    fulgar: Object.freeze({
      hair: "spiky", hat: "band", outfit: "none",
      palette: Object.freeze({ hair: "#f8f0a0", hairLight: "#ffffe8", accent: "#2c2c3c", accentDark: "#14141c",
        cloth: "#e8c828", clothDark: "#a88c10", trim: "#2c2c3c" })
    }),
    nimbra: Object.freeze({
      hair: "short", hat: "hood", outfit: "scarf",
      palette: Object.freeze({ hair: "#585c78", hairLight: "#9498b8", accent: "#f0f0fc", accentDark: "#a8a8c8",
        cloth: "#686c98", clothDark: "#40446c", trim: "#f0f0fc" })
    }),
    kestrix: Object.freeze({
      hair: "spiky", hat: "feather", outfit: "pauldrons",
      palette: Object.freeze({ hair: "#14507c", hairLight: "#3c9cd8", accent: "#fcfcfc", accentDark: "#b0c8d8",
        cloth: "#2c88c0", clothDark: "#1c5880", trim: "#fcfcfc" })
    })
  }),

  abilities: Object.freeze({
    zaprin: { skill: ["spark", "Arc Darts", 330, "volt_skill", { damage: 2, turns: [-0.5, 0, 0.5] }],
      burst: ["field", "Live Wire", 70, "volt_burst", { kind: "storm", radius: 80, damage: 3, interval: 40, frames: 240 }] },
    corvane: { skill: ["ring", "Copper Flash", 270, "volt_skill", { radius: 50, damage: 4, push: 1 }],
      burst: ["blast", "Tempering Strike", 60, "volt_burst", { radius: 72, damage: 14, push: 2 }] },
    thunrik: { skill: ["ring", "Pass Guard", 360, "volt_skill", { radius: 58, damage: 5, push: 3 }],
      burst: ["field", "Stormfront", 80, "volt_burst", { kind: "domain", radius: 88, damage: 4, interval: 50, frames: 260 }] },
    galvaya: { skill: ["wave", "Plating Pulse", 300, "volt_skill", { damage: 4, range: 150 }],
      burst: ["field", "Galvanic Bloom", 70, "volt_burst", { kind: "domain", radius: 90, damage: 3, interval: 50, frames: 250 }] },
    ohmara: { skill: ["ring", "Resist Ring", 390, "volt_skill", { radius: 62, damage: 3, push: 2 }],
      burst: ["field", "Grid Lock", 80, "volt_burst", { kind: "storm", radius: 96, damage: 3, interval: 45, frames: 270 }] },
    fulgar: { skill: ["wave", "Afterimage", 240, "volt_skill", { damage: 4, range: 190 }],
      burst: ["blast", "Forked Verdict", 60, "volt_burst", { radius: 64, damage: 16, push: 1 }] },
    nimbra: { skill: ["spark", "Static Seeds", 390, "volt_skill", { damage: 2, turns: [-0.7, -0.25, 0.25, 0.7] }],
      burst: ["field", "Anvil Cloud", 80, "volt_burst", { kind: "storm", radius: 72, damage: 5, interval: 55, frames: 240 }] },
    kestrix: { skill: ["wave", "Petrel Dive", 300, "volt_skill", { damage: 5, range: 170 }],
      burst: ["blast", "Eye of the Gale", 70, "volt_burst", { radius: 84, damage: 12, push: 3 }] }
  })
});

// CHARACTER_DEFS rows for these. Called from party-manager.js, where BASE_SPEED exists.
function electricCharacterDefs() {
  return ROSTER_ELECTRIC.defs.map((def) => Object.freeze({
    ...def, element: "Electric", unlock: "gacha",
    base: Object.freeze({ ...def.base, speed: BASE_SPEED })
  }));
}

// The sheet paths for PLAYER_ART's partySheets, size being "tall" or "short". Written out in full
// so tools/check-assets.mjs can see the art is loaded.
function electricPartySheets(size) {
  const tall = {
    zaprin: "assets/player/party/zaprin-tall.png",
    corvane: "assets/player/party/corvane-tall.png",
    thunrik: "assets/player/party/thunrik-tall.png",
    galvaya: "assets/player/party/galvaya-tall.png",
    ohmara: "assets/player/party/ohmara-tall.png",
    fulgar: "assets/player/party/fulgar-tall.png",
    nimbra: "assets/player/party/nimbra-tall.png",
    kestrix: "assets/player/party/kestrix-tall.png"
  };
  const short = {
    zaprin: "assets/player/party/zaprin-short.png",
    corvane: "assets/player/party/corvane-short.png",
    thunrik: "assets/player/party/thunrik-short.png",
    galvaya: "assets/player/party/galvaya-short.png",
    ohmara: "assets/player/party/ohmara-short.png",
    fulgar: "assets/player/party/fulgar-short.png",
    nimbra: "assets/player/party/nimbra-short.png",
    kestrix: "assets/player/party/kestrix-short.png"
  };
  return size === "tall" ? tall : short;
}

// CHARACTER_ABILITIES entries for these. Called from character-abilities.js, whose builders
// (ringSkill, waveSkill, sparkSkill, blastBurst, fieldBurst) it uses.
function buildElectricAbilities() {
  const make = ([shape, name, number, sound, options]) => {
    switch (shape) {
      case "ring": return ringSkill(name, number, sound, options);
      case "wave": return waveSkill(name, number, sound, options);
      case "spark": return sparkSkill(name, number, sound, options);
      case "blast": return blastBurst(name, number, sound, options);
      default: return fieldBurst(name, number, sound, options);
    }
  };
  return Object.fromEntries(Object.entries(ROSTER_ELECTRIC.abilities).map(([id, spec]) =>
    [id, Object.freeze({ skill: make(spec.skill), burst: make(spec.burst) })]));
}

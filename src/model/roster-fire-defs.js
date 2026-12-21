// The Fire batch of the roster: eight locked characters (unlock "gacha"), spread into CHARACTER_DEFS
// in party-manager.js. Names are Genshin Impact characters; lore is original; the kits are in roster-fire-abilities.js and the
// looks in roster-fire-looks.js. Load after player-stats.js (BASE_SPEED) and before party-manager.js.
const ROSTER_FIRE_DEFS = Object.freeze([
  Object.freeze({
    id: "cindrel", name: "Amber", element: "Fire", weaponType: "staff", weapon: "Fireballer",
    color: "#e0501c", maxEnergy: 70, unlock: "gacha",
    lore: "A caldera archer who fires slag-tipped darts and counts the embers that land.",
    base: Object.freeze({ hp: 8, atk: 11, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "magmara", name: "Thoma", element: "Fire", weaponType: "melee", weapon: "BurnBall",
    color: "#6a4a4a", maxEnergy: 60, unlock: "gacha",
    lore: "A furnace-door warden who stands in the doorway so the heat stays on the right side.",
    base: Object.freeze({ hp: 11, atk: 9, def: 7, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "embrix", name: "Klee", element: "Fire", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#ffa030", maxEnergy: 60, unlock: "gacha",
    lore: "A bellows-boy who never stops flicking sparks, and does not quite know he is doing it.",
    base: Object.freeze({ hp: 8, atk: 9, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "pyrrhok", name: "Yoimiya", element: "Fire", weaponType: "staff", weapon: "Fireballer",
    color: "#9a3020", maxEnergy: 70, unlock: "gacha",
    lore: "A lookout from the ash ridge who waits all day for one clean shot.",
    base: Object.freeze({ hp: 7, atk: 12, def: 3, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "slagan", name: "Diluc", element: "Fire", weaponType: "melee", weapon: "DefaultSword",
    color: "#a09890", maxEnergy: 60, unlock: "gacha",
    lore: "A foundry hammerhand who settles arguments the way he settles ingots.",
    base: Object.freeze({ hp: 10, atk: 11, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "kilnara", name: "Yanfei", element: "Fire", weaponType: "staff", weapon: "Dreamcatcher",
    color: "#c04028", maxEnergy: 80, unlock: "gacha",
    lore: "A potter-mage who fires her spells slowly, at the temperature that makes them stay.",
    base: Object.freeze({ hp: 8, atk: 11, def: 4, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "tuyere", name: "Xiangling", element: "Fire", weaponType: "melee", weapon: "BurnBall",
    color: "#d07830", maxEnergy: 70, unlock: "gacha",
    lore: "A blowpipe duelist who thrusts a jet of white heat down the length of the room.",
    base: Object.freeze({ hp: 9, atk: 10, def: 5, speed: BASE_SPEED })
  }),
  Object.freeze({
    id: "forgeth", name: "Bennett", element: "Fire", weaponType: "staff", weapon: "Fireballer",
    color: "#7a4a30", maxEnergy: 60, unlock: "gacha",
    lore: "An old smith's tender who keeps a banked fire in her sleeve and a kind word for the cold.",
    base: Object.freeze({ hp: 10, atk: 9, def: 6, speed: BASE_SPEED })
  })
]);

// Where this batch's sheets are, for PLAYER_ART (view/player-art.js) to spread into partySheets.
const ROSTER_FIRE_SHEETS = Object.freeze({
  tall: Object.freeze({
    cindrel: "assets/player/party/cindrel-tall.png",
    magmara: "assets/player/party/magmara-tall.png",
    embrix: "assets/player/party/embrix-tall.png",
    pyrrhok: "assets/player/party/pyrrhok-tall.png",
    slagan: "assets/player/party/slagan-tall.png",
    kilnara: "assets/player/party/kilnara-tall.png",
    tuyere: "assets/player/party/tuyere-tall.png",
    forgeth: "assets/player/party/forgeth-tall.png"
  }),
  short: Object.freeze({
    cindrel: "assets/player/party/cindrel-short.png",
    magmara: "assets/player/party/magmara-short.png",
    embrix: "assets/player/party/embrix-short.png",
    pyrrhok: "assets/player/party/pyrrhok-short.png",
    slagan: "assets/player/party/slagan-short.png",
    kilnara: "assets/player/party/kilnara-short.png",
    tuyere: "assets/player/party/tuyere-short.png",
    forgeth: "assets/player/party/forgeth-short.png"
  })
});

// Looks for the Fire batch of the roster: same choices as character-looks.js (a palette plus hair,
// hat and outfit), spread into CHARACTER_LOOKS there. Plain data, so tools/make-party-art.mjs can
// read it on its own. Load before character-looks.js.
const ROSTER_LOOKS_FIRE = Object.freeze({
  cindrel: Object.freeze({
    hair: "long", hat: "feather", outfit: "scarf",
    palette: Object.freeze({ hair: "#3a1410", hairLight: "#a8402a", accent: "#ff9a2c", accentDark: "#b85c10",
      cloth: "#c8401c", clothDark: "#7a2410", trim: "#ffd070" })
  }),
  magmara: Object.freeze({
    hair: "short", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#2a2020", hairLight: "#5a4848", accent: "#ff7a1c", accentDark: "#a84808",
      cloth: "#4a3a3a", clothDark: "#2a1e1e", trim: "#ff7a1c" })
  }),
  embrix: Object.freeze({
    hair: "spiky", hat: "band", outfit: "scarf",
    palette: Object.freeze({ hair: "#ffb02c", hairLight: "#fff0a0", accent: "#e8301c", accentDark: "#8c1810",
      cloth: "#f06a2c", clothDark: "#a03a14", trim: "#fff0a0" })
  }),
  pyrrhok: Object.freeze({
    hair: "short", hat: "hood", outfit: "cape",
    palette: Object.freeze({ hair: "#6a1c14", hairLight: "#b8482c", accent: "#d8d0c0", accentDark: "#8c8478",
      cloth: "#7a2418", clothDark: "#4a120c", trim: "#e8c870" })
  }),
  slagan: Object.freeze({
    hair: "spiky", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#1c1414", hairLight: "#6a3a28", accent: "#ff5a1c", accentDark: "#a02c08",
      cloth: "#8a8078", clothDark: "#544c46", trim: "#ffb04c" })
  }),
  kilnara: Object.freeze({
    hair: "bun", hat: "pointed", outfit: "none",
    palette: Object.freeze({ hair: "#8c2c1c", hairLight: "#d8603c", accent: "#ffd04c", accentDark: "#b8901c",
      cloth: "#a83020", clothDark: "#681810", trim: "#ffd04c" })
  }),
  tuyere: Object.freeze({
    hair: "long", hat: "band", outfit: "cape",
    palette: Object.freeze({ hair: "#f0e0c8", hairLight: "#ffffff", accent: "#ff8030", accentDark: "#b04c14",
      cloth: "#c06020", clothDark: "#80380c", trim: "#fff0d0" })
  }),
  forgeth: Object.freeze({
    hair: "bun", hat: "hood", outfit: "scarf",
    palette: Object.freeze({ hair: "#4a2a1c", hairLight: "#8a5a3c", accent: "#ffa040", accentDark: "#b86a1c",
      cloth: "#5c3020", clothDark: "#341a10", trim: "#ffd8a0" })
  })
});

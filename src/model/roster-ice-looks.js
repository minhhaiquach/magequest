// How the Ice batch of the wider roster looks (see character-looks.js for what the choices mean).
// Plain data with no dependencies, so tools/make-party-art.mjs can read it on its own;
// character-looks.js spreads it into CHARACTER_LOOKS.

const ICE_ROSTER_LOOKS = Object.freeze({
  rimewyn: Object.freeze({
    hair: "long", hat: "band", outfit: "scarf",
    palette: Object.freeze({ hair: "#b8a8f0", hairLight: "#e4dcff", accent: "#ff9ad0", accentDark: "#c05a94",
      cloth: "#5a4ca8", clothDark: "#382c78", trim: "#ffd8ec" })
  }),
  borrin: Object.freeze({
    hair: "short", hat: "none", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#3c4a5c", hairLight: "#6a7c94", accent: "#8cd8e8", accentDark: "#4a96aa",
      cloth: "#6a7a8c", clothDark: "#444f5e", trim: "#e8f4ff" })
  }),
  sleetha: Object.freeze({
    hair: "spiky", hat: "feather", outfit: "none",
    palette: Object.freeze({ hair: "#101c3c", hairLight: "#3c5ca8", accent: "#e8f8ff", accentDark: "#9cb8d0",
      cloth: "#1c2c5c", clothDark: "#101a38", trim: "#e8f8ff" })
  }),
  hiemis: Object.freeze({
    hair: "bun", hat: "pointed", outfit: "cape",
    palette: Object.freeze({ hair: "#7a3c78", hairLight: "#b070ac", accent: "#a8f0e0", accentDark: "#5cb8a4",
      cloth: "#3c2c5c", clothDark: "#241a3c", trim: "#a8f0e0" })
  }),
  glacira: Object.freeze({
    hair: "short", hat: "hood", outfit: "scarf",
    palette: Object.freeze({ hair: "#e8d8c8", hairLight: "#fff4e8", accent: "#ff7a8c", accentDark: "#c04a5c",
      cloth: "#2c7a8c", clothDark: "#1c4c5a", trim: "#fff4e8" })
  }),
  tundrel: Object.freeze({
    hair: "spiky", hat: "band", outfit: "cape",
    palette: Object.freeze({ hair: "#8a6a4a", hairLight: "#b8946a", accent: "#d8e8f0", accentDark: "#8aa0b0",
      cloth: "#3c5a48", clothDark: "#263c30", trim: "#f0f8ff" })
  }),
  hailen: Object.freeze({
    hair: "long", hat: "feather", outfit: "pauldrons",
    palette: Object.freeze({ hair: "#c8d0d8", hairLight: "#f0f4f8", accent: "#f0c030", accentDark: "#a88418",
      cloth: "#2c3c6c", clothDark: "#1a2444", trim: "#f0c030" })
  }),
  wintra: Object.freeze({
    hair: "bun", hat: "none", outfit: "cape",
    palette: Object.freeze({ hair: "#1c2c3c", hairLight: "#4a6a8c", accent: "#b8e8ff", accentDark: "#6ca8cc",
      cloth: "#e8f0f8", clothDark: "#98b0c8", trim: "#5ca8d8" })
  })
});
